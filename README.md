# Raihan Habib – Personal App (Android, iOS, Web)

Edit `data.ts` to change all text and links, then rebuild.

## Run in GitHub Codespaces (browser terminal)
    npm install
    npx expo start --web        # preview

## Build an Android APK (installable file)
    npx eas-cli login
    npx eas-cli init            # answer Yes to create the project
    npx eas-cli build -p android --profile preview

## Build for iOS
Needs a paid Apple Developer account:
    npx eas-cli build -p ios --profile production
