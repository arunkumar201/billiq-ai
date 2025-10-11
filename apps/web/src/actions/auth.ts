"use server";

import { type TSignUpSchema, ZSignUpSchema } from "@/contracts/auth";
import { auth } from "@/lib/auth";
import { validateInputs } from "@/lib/validator";

export async function signUpAction(data: TSignUpSchema) {
  try {
    validateInputs([data, ZSignUpSchema]);

    const response = await auth.api.signUpEmail({
      body: {
        email: data.email,
        name: `${data.firstName} ${data.lastName}`,
        password: data.password,
        termsAccepted: data.termsAccepted,
      } as any,
    });

    return {
      success: true,
      message: "Sign up successful",
      data: response.user,
    };
  } catch (error) {
    console.error("sign in with email has not worked", error);
    throw Error("Failed to sign up, please try again");
  }
}
