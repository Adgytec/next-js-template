import {
    signInWithRedirect as amplifySignInWithRedirect,
    type FetchAuthSessionOptions,
    fetchAuthSession,
    type SignInWithRedirectInput,
    type SignOutInput,
    signOut,
} from "aws-amplify/auth";

/**
 * Initiates the Cognito Managed Login OAuth redirect sign-in flow,
 * defaulting `options.lang` to the current document language when available.
 *
 * @param input - Optional Amplify `signInWithRedirect` parameters.
 */
export async function signInWithRedirect(
    input?: SignInWithRedirectInput
): Promise<void> {
    const documentLang =
        typeof document !== "undefined"
            ? document.documentElement.lang || undefined
            : undefined;
    const lang = input?.options?.lang ?? documentLang;

    await amplifySignInWithRedirect({
        ...input,
        options: {
            ...input?.options,
            lang,
        },
    });
}

/**
 * Signs out the current user and triggers the Cognito OAuth logout redirect.
 *
 * @param input - Optional Amplify `signOut` parameters (such as `global` or `oauth.redirectUrl`).
 */
export async function signOutWithRedirect(input?: SignOutInput): Promise<void> {
    await signOut(input);
}

async function getSessionToken(
    tokenKey: "idToken" | "accessToken",
    options?: FetchAuthSessionOptions
): Promise<string | undefined> {
    const session = await fetchAuthSession(options);
    return session.tokens?.[tokenKey]?.toString();
}

/**
 * Fetches the current Cognito ID token as a raw JWT string.
 *
 * @param options - Optional Amplify `fetchAuthSession` options (such as `forceRefresh`).
 * @returns The serialized ID token string, or `undefined` when unauthenticated or unavailable.
 */
export function getIdToken(
    options?: FetchAuthSessionOptions
): Promise<string | undefined> {
    return getSessionToken("idToken", options);
}

/**
 * Fetches the current Cognito access token as a raw JWT string.
 *
 * @param options - Optional Amplify `fetchAuthSession` options (such as `forceRefresh`).
 * @returns The serialized access token string, or `undefined` when unauthenticated or unavailable.
 */
export function getAccessToken(
    options?: FetchAuthSessionOptions
): Promise<string | undefined> {
    return getSessionToken("accessToken", options);
}
