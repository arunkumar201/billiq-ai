import { AuthHeader } from "@/components/auth/auth-header";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Create Account | BilliqAI - AI Chatbot Platform",
  description:
    "Create your BilliqAI account to start building document-based AI chatbots that can interact with your PDFs, web pages, and more.",
  keywords: "AI chatbots, create account, sign up, document chatbots, chatDocs",
};

export default async function SignUp() {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: {
      disableCookieCache: true,
    },
  });

  if (session) {
    redirect("/dashboard");
  }
  return (
    <>
      <AuthHeader
        title="Create an account"
        description="Sign up to start building AI-powered chatbots"
      />
      <SignUpForm />
    </>
  );
}
