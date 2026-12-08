"use client";

import { LoadingIndicator } from "@adgytec/adgytec-web-ui-components";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { getAccessToken } from "./auth";

/**
 * TanStack Query key tracking client-side Amplify authentication state.
 */
export const AUTH_STATUS_QUERY_KEY = ["auth", "authenticated"] as const;

/**
 * Checks whether the current user has an active Amplify auth session.
 *
 * @returns `true` when an access token is available; otherwise `false`.
 */
export async function isAuthenticated(): Promise<boolean> {
    try {
        return Boolean(await getAccessToken());
    } catch {
        return false;
    }
}

/**
 * Reactive hook reading the current Amplify authentication state via TanStack Query.
 */
export function useIsAuthenticated() {
    return useQuery({
        queryKey: AUTH_STATUS_QUERY_KEY,
        queryFn: isAuthenticated,
        staleTime: Number.POSITIVE_INFINITY,
    });
}

function resolveLocalizedPath(path: string, lng?: string): string {
    if (!lng) {
        return path;
    }
    if (path === "/") {
        return `/${lng}`;
    }
    if (path.startsWith(`/${lng}/`) || path === `/${lng}`) {
        return path;
    }
    return `/${lng}${path.startsWith("/") ? path : `/${path}`}`;
}

type AuthRouteGuardProps = {
    mode: "authenticated" | "unauthenticated";
    redirectTo: string;
    children: ReactNode;
};

function AuthRouteGuard({ mode, redirectTo, children }: AuthRouteGuardProps) {
    const router = useRouter();
    const params = useParams<{ lng?: string }>();
    const { data: authenticated, isPending } = useIsAuthenticated();

    const shouldRedirect =
        !isPending &&
        ((mode === "authenticated" && !authenticated) ||
            (mode === "unauthenticated" && Boolean(authenticated)));

    const target = resolveLocalizedPath(redirectTo, params?.lng);

    useEffect(() => {
        if (shouldRedirect) {
            router.replace(target);
        }
    }, [router, shouldRedirect, target]);

    if (isPending || shouldRedirect) {
        return <LoadingIndicator containment="contained" />;
    }

    return <>{children}</>;
}

/**
 * Client layout/route guard for authenticated-only routes.
 * Redirects unauthenticated users to `redirectTo` (defaults to `"/"`).
 */
export function AuthenticatedGuard({
    children,
    redirectTo = "/",
}: {
    children: ReactNode;
    redirectTo?: string;
}) {
    return (
        <AuthRouteGuard mode="authenticated" redirectTo={redirectTo}>
            {children}
        </AuthRouteGuard>
    );
}

/**
 * Client layout/route guard for unauthenticated-only routes.
 * Redirects authenticated users to `redirectTo` (defaults to `"/home"`).
 */
export function UnauthenticatedGuard({
    children,
    redirectTo = "/home",
}: {
    children: ReactNode;
    redirectTo?: string;
}) {
    return (
        <AuthRouteGuard mode="unauthenticated" redirectTo={redirectTo}>
            {children}
        </AuthRouteGuard>
    );
}
