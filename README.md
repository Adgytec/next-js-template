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

## Side pane

`src/components/Pane` and `src/components/PaneFrame` hold a side pane that is opened by the application's own state, normally a search param, like a dialog is. Only one pane is open at a time. The code is the same in every app apart from `"use client"` in Next.js; opening is the app's concern, so no router code is included. The pane is beside the page when its content area is at least 840px wide, otherwise a full-page React Aria dialog.

- `PanePortal` wraps the page content in the app's layout. It measures the content area and gives the pane its place. Panes must be rendered inside it.
- `Pane` is the generic part: animation, the dialog when full page, and the `title` and `close` slots (`<Heading slot="title">`, `<Button slot="close">`). It has no design of its own.
- `PaneHost` and `SidePane` (`PaneFrame`) are the application's design: a Material 3 standard side sheet or a full page with an app bar. Change them for the app; they are not a library.
- Values are `undefined` while the pane is closed. `PaneHost` keeps the last value while the pane animates out and fades the content when the value changes while it stays open.

```tsx
// In the page that has the pane. `pane` comes from the app's search params.
<PaneHost value={pane} onClose={clearPane}>
    {(pane) => <NewItemPane {...pane} />}
</PaneHost>

// In NewItemPane. `useClosePane()` closes it, for example after saving.
<SidePane title={t("new.title")} closeLabel={t("close")}>
    {content}
</SidePane>
```

Open it with a link to the same page with the param added, and close it with `router.replace` to the same path without it (`useSearchParams`, `usePathname` and `useRouter` from `next/navigation`).
