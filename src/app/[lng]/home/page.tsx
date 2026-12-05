"use client";

import { IconButton } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { SettingsIcon } from "lucide-react";
import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";

/**
 * Home page (`/[lng]/home`) rendering a starter preview with navigation and settings trigger.
 */
export default function HomePage() {
    return (
        <div className={clsx("preview")}>
            <p>Home</p>

            <LinkButton href="/">Index</LinkButton>

            <Settings>
                <IconButton icon={SettingsIcon} color="outlined" />
            </Settings>
        </div>
    );
}
