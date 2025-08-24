import { ZSignUpSchema } from "@/contracts/auth";
import { auth } from "@/lib/auth";
import { handleErrorResponse } from "@/utils/error-utils";
import { APIError } from "better-auth/api";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = ZSignUpSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const response = await auth.api.signUpEmail({
      body: {
        email: result.data.email,
        password: result.data.password,
        termsAccepted: Boolean(result.data.termsAccepted),
        name: `${result.data.firstName} ${result.data.lastName}`,
      },
    } as any);

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        data: {
          user: response.user,
          token: response.token,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    if (error instanceof APIError) {
      const errorResponse = handleErrorResponse(error);
      return NextResponse.json(
        {
          ...errorResponse,
          data: null,
        },
        { status: 400 },
      );
    }
    console.error("sign in with email has not worked", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 },
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Max-Age": "86400",
    },
  });
}
