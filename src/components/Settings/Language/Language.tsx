"use client";

import {
    Select,
    SelectItem,
    SelectList,
    SelectPopover,
    SelectTrigger,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import { useTSettings } from "@/hooks/translations";
import { isValidLanguageKey, supportedLanguages } from "@/i18n/languages";
import styles from "./language.module.css";

/**
 * Language selector panel allowing users to switch the active `[lng]` route locale.
 */
export const Language = () => {
    const { t, i18n } = useTSettings();
    const router = useRouter();
    const pathname = usePathname();

    return (
        <div className={clsx(styles["language"])}>
            <p>{t("language.description")}</p>

            <Select
                aria-label={t("language.heading")}
                selectionMode="single"
                allowsEmptyCollection={false}
                shouldCloseOnSelect={false}
                value={i18n.language}
                onChange={(key) => {
                    if (!key || !isValidLanguageKey(key)) return;

                    const segments = pathname.split("/");
                    if (segments.length >= 2) {
                        segments[1] = key;
                        router.push(segments.join("/"));
                    }
                }}
            >
                <SelectTrigger />

                <SelectPopover>
                    <SelectList
                        items={supportedLanguages}
                        dependencies={[i18n.resolvedLanguage, t]}
                    >
                        {(lang) => (
                            <SelectItem
                                id={lang.key}
                                label={t(`language.selection.${lang.key}`)}
                            />
                        )}
                    </SelectList>
                </SelectPopover>
            </Select>
        </div>
    );
};
