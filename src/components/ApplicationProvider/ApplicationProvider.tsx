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
import { useRouter } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState } from "react";
import { I18nProvider as ReactAriaI18nProvider } from "react-aria-components";
import { defaultLanguage } from "@/i18n/languages";
import { AUTH_STATUS_QUERY_KEY } from "@/utils/auth";
import { Devtools } from "../Devtools";
import styles from "./applicationProvider.module.css";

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
    const router = useRouter();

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
                        <ReactAriaI18nProvider locale={language}>
                            {children}
                            <Devtools />
                        </ReactAriaI18nProvider>
                    </Suspense>
                </ThemeProvider>
            </QueryClientProvider>
        </SnackbarRegion>
    );
};
