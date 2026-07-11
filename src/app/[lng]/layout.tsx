import type { Metadata } from "next";
import { ApplicationProvider } from "../../components/ApplicationProvider";
import { NextI18nProvider } from "../../components/NextI18nProvider";

import "@/styles/core/theme/base/base.css";
import "@/styles/core/core.css";
import "@/styles/main.css";

export const metadata: Metadata = {
    title: "Adgytec",
};

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ lng: string }>;
}>) {
    const { lng } = await params;

    return (
        <html lang={lng}>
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
