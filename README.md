# Next.js Template Setup

Requires these env variable setup

API endpoint

- NEXT_PUBLIC_ADGYTEC_FLOW_ENDPOINT

Translations CDN config

- NEXT_PUBLIC_TRANSLATION_CDN=https://cdn.jsdelivr.net/gh/Adgytec/translations@main/src/{{lng}}/{{ns}}.json
- NEXT_PUBLIC_TRANSLATION_TYPES=https://cdn.jsdelivr.net/gh/Adgytec/translations@main/types/i18n.d.ts

Cognito Auth config

- NEXT_PUBLIC_COGNITO_USER_POOL_ID
- NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID
- NEXT_PUBLIC_COGNITO_DOMAIN
- NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_IN
- NEXT_PUBLIC_COGNITO_REDIRECT_SIGN_OUT
