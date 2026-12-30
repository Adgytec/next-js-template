"use client";

import { configureAPI, configureAuth } from "@adgytec/adgytec-web-kit/auth";
import { env } from "@/env";

configureAPI({ endpoint: env.NEXT_PUBLIC_ADGYTEC_FLOW_ENDPOINT });

configureAuth({
    userPoolId: env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,
    userPoolClientId: env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID,
    domain: env.NEXT_PUBLIC_COGNITO_DOMAIN,
    redirectSignIn: env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN,
    redirectSignOut: env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT,
});
