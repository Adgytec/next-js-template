import { useT } from "next-i18next/client";

/**
 * Translation hook scoped to the `common/settings` namespace.
 */
export const useTSettings = () => useT("common/settings");

/**
 * Translation hook scoped to the `common/errors/forms` namespace.
 */
export const useTFormErrors = () => useT("common/errors/forms");

/**
 * Translation hook scoped to the `common/errors/base` namespace.
 */
export const useTCommonErrors = () => useT("common/errors/base");
