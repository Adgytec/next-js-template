"use client";

import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";

export default function Home() {
    return (
        <>
            Index
            <LinkButton href="/home" color="elevated">
                home
            </LinkButton>
            <Settings />
        </>
    );
}
