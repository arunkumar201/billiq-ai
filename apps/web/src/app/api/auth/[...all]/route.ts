import { arcjetInstance, botOptions, rateLimitOptions, signupOptions } from "@/lib/arcjet";
import { auth } from "@/lib/auth";
import ip from "@arcjet/ip";
import { type ArcjetDecision, detectBot, protectSignup, slidingWindow } from "@arcjet/next";
import { toNextJsHandler } from "better-auth/next-js";
import { NextRequest } from "next/server";

// // The arcjet instance is created outside of the handler
// const aj = arcjet({
//   key: env.ARCJET_KEY, // Get your site key from https://app.arcjet.com
//   characteristics: ["userId"],
//   rules: [
//     // Protect against common attacks with Arcjet Shield. Other rules are
//     // added dynamically using `withRule`.
//     shield({
//       mode: "LIVE", // will block requests. Use "DRY_RUN" to log only
//     }),
//   ],
// });

// const emailOptions = {
//   mode: "LIVE", // will block requests. Use "DRY_RUN" to log only
//   // Block emails that are disposable, invalid, or have no MX records
//   block: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS"],
// } satisfies EmailOptions;

// const botOptions = {
//   mode: "LIVE",
//   // configured with a list of bots to allow from
//   // https://arcjet.com/bot-list
//   allow: [], // prevents bots from submitting the form
// } satisfies BotOptions;

// const rateLimitOptions = {
//   mode: "LIVE",
//   interval: "1m", // counts requests over a 2 minute sliding window
//   max: 20, // allows 5 submissions within the window
// } satisfies SlidingWindowRateLimitOptions<[]>;

// const signupOptions = {
//   email: emailOptions,
//   // uses a sliding window rate limit
//   bots: botOptions,
//   // It would be unusual for a form to be submitted more than 5 times in 10
//   // minutes from the same IP address
//   rateLimit: rateLimitOptions,
// } satisfies ProtectSignupOptions<[]>;

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
async function protect(req: NextRequest, body?: any): Promise<ArcjetDecision> {
  const session = await auth.api.getSession({
    headers: req.headers,
  });

  // If the user is logged in we'll use their ID as the identifier. This
  // allows limits to be applied across all devices and sessions (you could
  // also use the session ID). Otherwise, fall back to the IP address.
  let userId: string;
  if (session?.user.id) {
    userId = session.user.id;
  } else {
    userId = ip(req) || "127.0.0.1"; // Fall back to local IP if none
  }

  // If this is a signup then use the special protectSignup rule
  // See https://docs.arcjet.com/signup-protection/quick-start
  if (req.nextUrl.pathname.startsWith("/api/auth/sign-up")) {
    // If the email is in the body of the request then we can run
    // the email validation checks as well. See
    // https://www.better-auth.com/docs/concepts/hooks#example-enforce-email-domain-restriction
    if (body && typeof body.email === "string") {
      return arcjetInstance
        .withRule(protectSignup(signupOptions))
        .protect(req, { email: body.email, userId });
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else {
      // Otherwise use rate limit and detect bot
      return arcjetInstance
        .withRule(detectBot(botOptions))
        .withRule(slidingWindow(rateLimitOptions))
        .protect(req, { userId });
    }
    // biome-ignore lint/style/noUselessElse: <explanation>
  } else {
    // For all other auth requests
    return arcjetInstance.withRule(detectBot(botOptions)).protect(req, { userId });
  }
}

const authHandlers = toNextJsHandler(auth.handler);

export const { GET } = authHandlers;

// Wrap the POST handler with Arcjet protections
export const POST = async (req: NextRequest) => {
  // Read the body once and store it
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  let body: any = null;
  let bodyText = "";

  try {
    bodyText = await req.text();
    if (bodyText) {
      body = JSON.parse(bodyText);
    }
  } catch (error) {
    // If parsing fails, continue with empty body
    console.warn("Failed to parse request body:", error);
  }

  // Create a new request with the same properties but fresh body
  const newReq = new NextRequest(req.url, {
    method: req.method,
    headers: req.headers,
    body: bodyText || undefined,
  });

  const decision = await protect(newReq, body);

  console.log("Arcjet Decision:", decision);

  if (decision.isDenied()) {
    if (decision.reason.isRateLimit()) {
      return new Response(null, { status: 429 });
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else if (decision.reason.isEmail()) {
      let message: string;

      if (decision.reason.emailTypes.includes("INVALID")) {
        message = "Email address format is invalid. Is there a typo?";
      } else if (decision.reason.emailTypes.includes("DISPOSABLE")) {
        message = "We do not allow disposable email addresses.";
      } else if (decision.reason.emailTypes.includes("NO_MX_RECORDS")) {
        message = "Your email domain does not have an MX record. Is there a typo?";
      } else {
        // This is a catch all, but the above should be exhaustive based on the
        // configured rules.
        message = "Invalid email.";
      }

      return Response.json({ message }, { status: 400 });
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else {
      return new Response(null, { status: 403 });
    }
  }

  // Create another fresh request for the auth handler
  const authReq = new NextRequest(req.url, {
    method: req.method,
    headers: req.headers,
    body: bodyText || undefined,
  });

  return authHandlers.POST(authReq);
};
