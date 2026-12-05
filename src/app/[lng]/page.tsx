"use client";

import { IconButton } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { SettingsIcon } from "lucide-react";
import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";

/**
 * Root index page (`/[lng]`) rendering a starter preview with navigation and settings trigger.
 */
export default function IndexPage() {
    return (
        <div className={clsx("preview")}>
            <p>Index</p>

            <LinkButton href="/home" color="elevated">
                Home
            </LinkButton>

            <Settings>
                <IconButton icon={SettingsIcon} color="outlined" />
            </Settings>
        </div>
    );
}
