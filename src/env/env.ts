import { z } from "zod";

const EnvSchema = z.object({
    NEXT_PUBLIC_ADGYTEC_FLOW_ENDPOINT: z.url(),
    NEXT_PUBLIC_CLIENT_ID: z.uuid(),
    NEXT_PUBLIC_TRANSLATION_CDN: z.url(),
    NEXT_PUBLIC_TRANSLATION_TYPES: z.url(),
    NEXT_PUBLIC_COGNITO_USER_POOL_ID: z.string().min(1),
    NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID: z.string().min(1),
    NEXT_PUBLIC_COGNITO_DOMAIN: z
        .string()
        .min(1)
        .refine((domain) => !/^https?:\/\//i.test(domain), {
            message:
                "NEXT_PUBLIC_COGNITO_DOMAIN must be a hostname without protocol.",
        }),
    NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN: z.url(),
    NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT: z.url(),
});

/**
 * Validated runtime environment variables parsed from `process.env`.
 * Throws at startup if any required public variable is missing or malformed.
 */
export const env = EnvSchema.parse({
    NEXT_PUBLIC_ADGYTEC_FLOW_ENDPOINT:
        process.env.NEXT_PUBLIC_ADGYTEC_FLOW_ENDPOINT,
    NEXT_PUBLIC_CLIENT_ID: process.env.NEXT_PUBLIC_CLIENT_ID,
    NEXT_PUBLIC_TRANSLATION_CDN: process.env.NEXT_PUBLIC_TRANSLATION_CDN,
    NEXT_PUBLIC_TRANSLATION_TYPES: process.env.NEXT_PUBLIC_TRANSLATION_TYPES,
    NEXT_PUBLIC_COGNITO_USER_POOL_ID:
        process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,
    NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID:
        process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID,
    NEXT_PUBLIC_COGNITO_DOMAIN: process.env.NEXT_PUBLIC_COGNITO_DOMAIN,
    NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN:
        process.env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN,
    NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT:
        process.env.NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT,
});
