"use client";

import "aws-amplify/auth/enable-oauth-listener";
import "@/integrations/amplify/amplify";

import {
    COLOR_ADGYTEC_BLUE,
    LoadingIndicator,
    SnackbarRegion,
    ThemeProvider,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Hub } from "aws-amplify/utils";
import clsx from "clsx";
import type { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import {
    type ReactNode,
    Suspense,
    useCallback,
    useEffect,
    useState,
} from "react";
import {
    I18nProvider as ReactAriaI18nProvider,
    RouterProvider as ReactAriaRouterProvider,
} from "react-aria-components";
import { defaultQualifiedLngFor, qualifiedLngFor } from "@/i18n/formatters";
import { defaultLanguage } from "@/i18n/languages";
import { AUTH_STATUS_QUERY_KEY } from "@/utils/auth";
import { Devtools } from "../Devtools";
import styles from "./applicationProvider.module.css";

function formatQueryParams(
    query: Exclude<LinkProps["href"], string>["query"]
): string {
    if (!query) {
        return "";
    }
    if (typeof query === "string") {
        return query;
    }

    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
        if (value == null) {
            continue;
        }
        if (Array.isArray(value)) {
            for (const item of value) {
                params.append(key, String(item));
            }
        } else {
            params.append(key, String(value));
        }
    }
    return params.toString();
}

function formatHref(href: LinkProps["href"]): string {
    if (typeof href === "string") {
        return href;
    }

    const pathname = href.pathname ?? "";
    const queryString = formatQueryParams(href.query);
    const search = href.search
        ? href.search.startsWith("?")
            ? href.search
            : `?${href.search}`
        : queryString
          ? `?${queryString}`
          : "";
    const hash = href.hash
        ? href.hash.startsWith("#")
            ? href.hash
            : `#${href.hash}`
        : "";

    return `${pathname}${search}${hash}`;
}

/**
 * Root client application provider configuring snackbars, TanStack Query,
 * Material 3 theming, body typography, Amplify auth Hub listener,
 * Suspense loading indicator, React Aria locale context, and devtools.
 *
 * @param props.children - Application content rendered inside the providers.
 * @param props.language - Active BCP 47 locale passed to React Aria; defaults to {@link defaultLanguage}.
 */
export const ApplicationProvider: React.FC<{
    children?: ReactNode;
    language?: string;
}> = ({ children, language = defaultLanguage }) => {
    const [queryClient] = useState(() => new QueryClient());
    // Start with the SSR-deterministic region tag, then upgrade to navigator preferences after mount.
    const [ariaLocale, setAriaLocale] = useState(() =>
        defaultQualifiedLngFor(language)
    );
    const router = useRouter();

    useEffect(() => {
        setAriaLocale(qualifiedLngFor(language));
    }, [language]);

    // React Aria interactive collection items (e.g. ListBoxItem) strip DOM onClick handlers
    // and delegate link navigation through React Aria's RouterContext instead.
    const handleAriaNavigate = useCallback(
        (
            href: LinkProps["href"],
            routerOptions?: Omit<LinkProps, "href" | "children">
        ) => {
            const target = formatHref(href);
            const navigateOptions =
                routerOptions?.scroll !== undefined
                    ? { scroll: routerOptions.scroll }
                    : undefined;

            if (routerOptions?.replace) {
                router.replace(target, navigateOptions);
                return;
            }

            router.push(target, navigateOptions);
        },
        [router]
    );

    useEffect(() => {
        document.body.classList.add(clsx(typography.bodyLarge));

        return () => {
            document.body.classList.remove(clsx(typography.bodyLarge));
        };
    }, []);

    useEffect(() => {
        const stopListening = Hub.listen("auth", ({ payload }) => {
            switch (payload.event) {
                case "signedIn":
                    queryClient.clear();
                    queryClient.setQueryData(AUTH_STATUS_QUERY_KEY, true);
                    router.refresh();
                    break;
                case "signedOut":
                    queryClient.clear();
                    queryClient.setQueryData(AUTH_STATUS_QUERY_KEY, false);
                    router.refresh();
                    break;
                case "signInWithRedirect":
                case "signInWithRedirect_failure":
                case "tokenRefresh":
                case "tokenRefresh_failure":
                case "customOAuthState":
                    break;
            }
        });

        return () => {
            stopListening();
        };
    }, [queryClient, router]);

    return (
        <SnackbarRegion>
            <QueryClientProvider client={queryClient}>
                <ThemeProvider
                    themeOptions={{
                        defaultSourceColor: COLOR_ADGYTEC_BLUE,
                    }}
                >
                    <Suspense
                        fallback={
                            <div className={clsx(styles["loading-fallback"])}>
                                <LoadingIndicator containment="contained" />
                            </div>
                        }
                    >
                        <ReactAriaRouterProvider navigate={handleAriaNavigate}>
                            <ReactAriaI18nProvider locale={ariaLocale}>
                                {children}
                                <Devtools />
                            </ReactAriaI18nProvider>
                        </ReactAriaRouterProvider>
                    </Suspense>
                </ThemeProvider>
            </QueryClientProvider>
        </SnackbarRegion>
    );
};
