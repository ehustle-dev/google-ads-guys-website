import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to the Google Ads Guys client workspace (Firebase-ready).",
};

export default function LoginPage() {
  return <LoginForm />;
}
