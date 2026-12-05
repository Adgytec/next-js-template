import { createProxy } from "next-i18next/proxy";
import { defaultLanguage, supportedLanguageKeys } from "./i18n/languages";

/**
 * Next.js proxy matcher excluding API routes, static assets, and Next.js internals.
 */
export const config = {
    matcher: "/((?!api|static|.*\\..*|_next).*)",
};

const i18nConfig = {
    supportedLngs: supportedLanguageKeys as unknown as string[],
    fallbackLng: defaultLanguage,
    localeInPath: true,
    defaultNS: "common/settings",
};

/**
 * Next.js `next-i18next` proxy handling locale detection and `[lng]` path routing.
 */
export default createProxy(i18nConfig);
