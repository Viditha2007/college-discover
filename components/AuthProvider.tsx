"use client";

import { SessionProvider } from "next-auth/react";
import { CompareProvider } from "@/context/CompareContext";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <CompareProvider>{children}</CompareProvider>
    </SessionProvider>
  );
}
