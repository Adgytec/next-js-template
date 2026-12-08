"use client";

import "aws-amplify/auth/enable-oauth-listener";
import { Amplify, createConfigurationBuilder } from "aws-amplify";
import { env } from "@/env";

const config = createConfigurationBuilder()
    .auth({
        Cognito: {
            userPoolId: env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,
            userPoolClientId: env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID,
            loginWith: {
                oauth: {
                    domain: env.NEXT_PUBLIC_COGNITO_DOMAIN,
                    scopes: ["openid", "email"],
                    redirectSignIn: [env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN],
                    redirectSignOut: [
                        env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT,
                    ],
                    responseType: "code",
                },
            },
        },
    })
    .build();

Amplify.configure(config);
