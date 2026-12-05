"use client";

import {
    ListItem,
    LinkButton as M3LinkButton,
    LinkIconButton as M3LinkIconButton,
    NavigationLink as M3NavigationLink,
    MenuItem,
    SelectItem,
} from "@adgytec/adgytec-web-ui-components";
import NextLink, { type LinkProps } from "next/link";
import { Link as AriaLink } from "react-aria-components";

declare module "react-aria-components" {
    interface RouterConfig {
        href: LinkProps["href"];
        routerOptions: Omit<LinkProps, "href" | "children">;
    }
}

/** Next.js `<Link>`-integrated React Aria `Link`. */
export const Link: React.FC<React.ComponentPropsWithRef<typeof AriaLink>> = ({
    routerOptions,
    ...props
}) => {
    return (
        <AriaLink
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <span {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `MenuItem` link. */
export const MenuItemLink: React.FC<
    React.ComponentPropsWithRef<typeof MenuItem>
> = ({ routerOptions, ...props }) => {
    return (
        <MenuItem
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <div {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `SelectItem` link. */
export const SelectItemLink: React.FC<
    React.ComponentPropsWithRef<typeof SelectItem>
> = ({ routerOptions, ...props }) => {
    return (
        <SelectItem
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <div {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `ListItem` link. */
export const ListItemLink: React.FC<
    React.ComponentPropsWithRef<typeof ListItem>
> = ({ routerOptions, ...props }) => {
    return (
        <ListItem
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <div {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `NavigationLink`. */
export const NavigationLink: React.FC<
    React.ComponentPropsWithRef<typeof M3NavigationLink>
> = ({ routerOptions, ...props }) => {
    return (
        <M3NavigationLink
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <span {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `LinkButton`. */
export const LinkButton: React.FC<
    React.ComponentPropsWithRef<typeof M3LinkButton>
> = ({ routerOptions, ...props }) => {
    return (
        <M3LinkButton
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <span {...renderProps} />;
            }}
            {...props}
        />
    );
};

/** Next.js `<Link>`-integrated M3 `LinkIconButton`. */
export const LinkIconButton: React.FC<
    React.ComponentPropsWithRef<typeof M3LinkIconButton>
> = ({ routerOptions, ...props }) => {
    return (
        <M3LinkIconButton
            render={(renderProps) => {
                if ("href" in renderProps) {
                    return <NextLink {...renderProps} {...routerOptions} />;
                }
                return <span {...renderProps} />;
            }}
            {...props}
        />
    );
};
