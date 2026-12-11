import type { ReactNode } from "react";
import { PageContainer, StoreShell } from "@/components/store-shell";
import { requireSession } from "@/features/auth/server-session";

export const dynamic = "force-dynamic";

export default async function AccountLayout({ children }: { children: ReactNode }) {
  await requireSession("/account");
  return <StoreShell><PageContainer className="max-w-3xl py-12">{children}</PageContainer></StoreShell>;
}
