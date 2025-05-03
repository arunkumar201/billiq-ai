import { ZSignInSchema } from '@/contracts/auth';
import { auth } from '@/lib/auth';
import { handleErrorResponse } from '@/utils/error-utils';
import { APIError } from 'better-auth/api';
import { type NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/v1/auth/login
 * Authenticates a user with email and password
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = ZSignInSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const response = await auth.api.signInEmail({
      body: {
        email: result.data.email,
        password: result.data.password,
        rememberMe: body.rememberMe || false,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'User authenticated successfully',
        data: {
          user: response.user,
          token: response.token,
        },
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
        { status: 401 },
      );
    }
    console.error('Sign in with email failed:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong.',
      },
      { status: 500 },
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    },
  });
}
