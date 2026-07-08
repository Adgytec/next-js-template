"use client";

import { LinkButton } from "@/components/Link";
import { Settings } from "@/components/Settings";

export default function HomeRoute() {
    return (
        <>
            Home
            <LinkButton to="/">Index</LinkButton>
            <Settings />
        </>
    );
}
