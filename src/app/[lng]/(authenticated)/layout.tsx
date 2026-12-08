import type { ReactNode } from "react";
import { AuthenticatedGuard } from "@/utils/auth";

/**
 * Route group layout guarding authenticated-only child pages under `[lng]`.
 */
export default function AuthenticatedLayout({
    children,
}: {
    children: ReactNode;
}) {
    return <AuthenticatedGuard>{children}</AuthenticatedGuard>;
}
