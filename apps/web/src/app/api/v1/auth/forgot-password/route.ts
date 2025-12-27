import { ZForgotPasswordSchema } from "@/contracts/auth";
import { auth } from "@/lib/auth";
import { handleErrorResponse } from "@/utils/error-utils";
import { APIError } from "better-auth/api";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = ZForgotPasswordSchema.safeParse(body);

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

    const response = await auth.api.requestPasswordReset({
      body: {
        email: result.data.email,
        redirectTo: "/auth/reset-password",
      },
    });

    if (!response.status) {
      return NextResponse.json(
        {
          success: false,
          message: "Something went wrong.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Password reset instructions sent to your email",
      },
      { status: 200 },
    );
  } catch (error) {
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
    console.error("Password reset request failed:", error);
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
