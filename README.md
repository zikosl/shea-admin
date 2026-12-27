# Shea Admin

Mobile administration for Shea. The app uses Expo Router, React Native Paper and the Shea GraphQL backend.

## Setup

1. Install Node.js and npm compatible with Expo SDK 58.
2. Copy the API endpoint into `.env.local` as `EXPO_PUBLIC_APP_URL`, for example `http://192.168.1.10:4000/graphql`. Use an address reachable from the device. Keep secrets on the backend.
3. Run `npm ci`.
4. Run `npx expo run:android` or `npx expo run:ios` to build a development client, then use `npx expo start --dev-client`.

The SDK upgrade requires rebuilding existing native development clients. iOS builds require macOS and Xcode or an EAS build.

## Navigation

The five tabs are Dashboard, Orders, Partners, Drivers and More. More contains niches, categories, product types, brands, products, delivery configuration and appearance settings.

## Structure

- `app/` contains file-based routes and the authentication gate.
- `features/admin/` contains screens, reusable UI, GraphQL operations and image upload.
- `controller/auth.ts`, `model/` and `lib/session.ts` manage authentication and secure session persistence.
- `api/mutations/` contains GraphQL mutation documents.

## Checks

Run `npx tsc --noEmit` and `npx expo install --check`. The admin order list requires the matching backend with the `adminOrders` query. Generate the backend schema with `npm run generate:schema` from the backend directory.

Delivery accounts are registered from server-side configuration. Carrier credentials must remain on the backend.
