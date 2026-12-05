"use client";

import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";
import { I18nProvider } from "next-i18next/client";
import type { ReactNode } from "react";
import { env } from "@/env";
import { currency, datetime, fileSize, number } from "@/i18n/formatters";
import { defaultLanguage, supportedLanguageKeys } from "@/i18n/languages";

const formattersPlugin = {
    type: "3rdParty" as const,
    // biome-ignore lint/suspicious/noExplicitAny: i18n instance type cast
    init(inst: any) {
        inst.services.formatter?.add("number", number);
        inst.services.formatter?.add("currency", currency);
        inst.services.formatter?.add("datetime", datetime);
        inst.services.formatter?.add("filesize", fileSize);
    },
};

/**
 * Client-side `next-i18next` provider configured with HTTP CDN translation loading,
 * browser language detection, and custom `i18next` formatters.
 *
 * @param props.children - Descendant components consuming client translations.
 * @param props.language - Active route locale resolved from the `[lng]` segment.
 */
export function NextI18nProvider({
    children,
    language,
}: {
    children: ReactNode;
    language: string;
}) {
    const loadPath = env.NEXT_PUBLIC_TRANSLATION_CDN;

    return (
        <I18nProvider
            language={language}
            defaultNS="common/settings"
            // biome-ignore lint/suspicious/noExplicitAny: supportedLngs type cast
            supportedLngs={supportedLanguageKeys as any}
            fallbackLng={defaultLanguage}
            use={[Backend, LanguageDetector, formattersPlugin]}
            i18nextOptions={{
                backend: {
                    loadPath: loadPath,
                    crossDomain: true,
                },
                interpolation: {
                    escapeValue: false,
                },
            }}
        >
            {children}
        </I18nProvider>
    );
}
