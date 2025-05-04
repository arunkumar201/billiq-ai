import { ZResetPasswordSchema } from "@/contracts/auth";
import { auth } from "@/lib/auth";
import { handleErrorResponse } from "@/utils/error-utils";
import { APIError } from "better-auth/api";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.token) {
      return NextResponse.json(
        {
          success: false,
          message: "Password reset token is required",
        },
        { status: 400 },
      );
    }

    const passwordResult = ZResetPasswordSchema.safeParse({
      password: body.password,
      confirmPassword: body.confirmPassword || body.password,
    });

    if (!passwordResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: passwordResult.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    await auth.api.resetPassword({
      body: {
        token: body.token,
        newPassword: passwordResult.data.password,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Password reset successful",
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
    console.error("Password reset failed:", error);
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
