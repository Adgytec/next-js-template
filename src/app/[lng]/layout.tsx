import { dir } from "i18next";
import type { Metadata } from "next";
import { ApplicationProvider } from "../../components/ApplicationProvider";
import { NextI18nProvider } from "../../components/NextI18nProvider";

import "@adgytec/adgytec-web-ui-components/styles/core.css";
import "@/styles/main.css";

/**
 * Default page metadata for routes under `[lng]`.
 */
export const metadata: Metadata = {
    title: "Adgytec",
};

/**
 * Localized root layout wrapping `[lng]` pages with i18n and application providers.
 *
 * @param props.children - Nested route segments.
 * @param props.params - Route parameters resolving to `{ lng }`.
 */
export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ lng: string }>;
}>) {
    const { lng } = await params;

    return (
        <html lang={lng} dir={dir(lng)}>
            <body>
                <NextI18nProvider language={lng}>
                    <ApplicationProvider language={lng}>
                        {children}
                    </ApplicationProvider>
                </NextI18nProvider>
            </body>
        </html>
    );
}
