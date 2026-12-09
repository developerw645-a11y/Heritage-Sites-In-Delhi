# Deployment status

No production hosting, release signing, or distribution account has been configured. The commands below produce build artifacts; they do not deploy the app.

## Use on devices without installing an app

The best fit for “open it on any device without installing” is the **hosted web version**: publish the static web export to an HTTPS host, then share its URL. Visitors can open it in a current desktop, tablet, or mobile browser without installing Expo, Android Studio, or a native app. This repository has not been deployed yet, so there is no public URL to share.

Developer setup still requires Node.js and npm to build or run the project. Android/iOS native packages, when added later, require the normal installation process. A browser page also needs an internet connection unless offline caching is separately implemented; no offline service worker is configured.

## Build the web export

From the project directory:

```sh
npm install
npm run build:web
```

The default web export is written to `dist/`. Host it with a static web host that supports Expo Router routes, and configure its documented single-page fallback before publishing direct links to nested routes.

For a static host such as Netlify or Vercel, connect the repository and configure:

- **Build command:** `npm run build:web`
- **Output directory:** `dist`
- **Routing:** use the host's SPA/history fallback instructions so direct links such as `/explore` and `/heritage/qutub-minar` resolve to the app.

After deployment, test the HTTPS URL in desktop Chrome/Firefox/Safari and mobile Chrome/Safari at narrow and wide viewport sizes. The hosting account and deployment have not been set up from this worktree.

## Android

The Expo Android JavaScript bundle was exported successfully during Phase 1. To open it during development, install Android Studio and the Android SDK, create/start an emulator, and run:

```sh
npm install
npm run android
```

A store-ready Android package, signing key, EAS Build setup, and Play Store publication have not been configured or verified.

## iOS

The shared Expo project contains no iOS-only feature requirement, but a simulator/native build has not been run in this Windows environment. iOS signing, EAS Build, and App Store publication remain unconfigured.

Keep all signing credentials and private service keys in a secure build/hosting secret manager; never commit them.
