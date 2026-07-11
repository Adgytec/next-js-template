"use client";

import {
    LinkButton as M3LinkButton,
    LinkIconButton as M3LinkIconButton,
    NavigationLink as M3NavigationLink,
    MenuItem,
    SelectItem,
} from "@adgytec/adgytec-web-ui-components";
import NextLink, { type LinkProps } from "next/link";
import { Link as AriaLink, ListBoxItem } from "react-aria-components";

declare module "react-aria-components" {
    interface RouterConfig {
        href: LinkProps["href"];
        routerOptions: Omit<LinkProps, "href" | "children">;
    }
}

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

export const ListBoxItemLink: React.FC<
    React.ComponentPropsWithRef<typeof ListBoxItem>
> = ({ routerOptions, ...props }) => {
    return (
        <ListBoxItem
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
