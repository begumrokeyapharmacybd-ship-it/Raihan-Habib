# Raihan Habib – Personal App (Web, Android, iOS)

Edit `data.ts` to change all text, links and videos.

## Web (Vercel)
Import this repository in Vercel. Settings are in `vercel.json`
(build: `npx expo export --platform web`, output: `dist`).

## Android APK (EAS)
    npm install
    npx eas-cli login
    npx eas-cli init
    npx eas-cli build -p android --profile preview

## iOS
Needs a paid Apple Developer account:
    npx eas-cli build -p ios --profile production
