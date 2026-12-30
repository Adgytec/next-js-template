"use client";

import { SettingsSheet, SettingsTabs } from "@adgytec/adgytec-web-kit/app";
import {
    useLanguageChoice,
    useSettingsLabels,
} from "@adgytec/adgytec-web-kit/i18n";
import { useParams, usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { supportedLanguageKeys } from "@/i18n/languages";

function SettingsHeadline() {
    return useSettingsLabels().heading ?? "Settings";
}

/** The language is in the address, so changing it opens the page in the other one. */
function useRouteLanguageChoice() {
    const choice = useLanguageChoice(supportedLanguageKeys);
    const { lng } = useParams<{ lng: string }>();
    const router = useRouter();
    const pathname = usePathname();

    return {
        ...choice,
        value: lng,
        onChange: (key: string) => {
            const segments = pathname.split("/");
            segments[1] = key;
            router.push(segments.join("/"));
        },
    };
}

function AppSettingsTabs() {
    return (
        <SettingsTabs
            labels={useSettingsLabels()}
            language={useRouteLanguageChoice()}
        />
    );
}

/** The settings of the app, which `children`, a button, opens. */
export function Settings({ children }: { children: ReactNode }) {
    return (
        <SettingsSheet trigger={children} headline={<SettingsHeadline />}>
            <AppSettingsTabs />
        </SettingsSheet>
    );
}
