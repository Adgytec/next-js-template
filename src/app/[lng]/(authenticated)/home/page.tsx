"use client";

import { IconButton } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { SettingsIcon } from "lucide-react";
import { CopyIdTokenButton, SignOutButton } from "@/components/AuthButton";
import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";

/**
 * Authenticated home page (`/[lng]/home`) rendering a starter preview with navigation,
 * copy ID token button, sign-out button, and settings trigger.
 */
export default function HomePage() {
    return (
        <div className={clsx("preview")}>
            <p>Home</p>

            <LinkButton href="/">Index</LinkButton>

            <CopyIdTokenButton />

            <SignOutButton />

            <Settings>
                <IconButton icon={SettingsIcon} color="outlined" />
            </Settings>
        </div>
    );
}
