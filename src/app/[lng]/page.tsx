"use client";

import { IconButton } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { SettingsIcon } from "lucide-react";
import { SignInButton, SignOutButton } from "@/components/AuthButton";
import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";
import { useIsAuthenticated } from "@/utils/auth";

/**
 * Root index page (`/[lng]`) rendering a starter preview with navigation,
 * auth action button, and settings trigger.
 */
export default function IndexPage() {
    const { data: authenticated, isPending } = useIsAuthenticated();

    return (
        <div className={clsx("preview")}>
            <p>Index</p>

            <LinkButton href="/home" color="elevated">
                Home
            </LinkButton>

            {!isPending &&
                (authenticated ? <SignOutButton /> : <SignInButton />)}

            <Settings>
                <IconButton icon={SettingsIcon} color="outlined" />
            </Settings>
        </div>
    );
}
