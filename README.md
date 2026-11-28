# Calbayog Events Hub
School simulation: sample events and local ticket bookings; no real payments.

## Run
Use Node 22 and an Expo Go version compatible with SDK 54. Open the extracted folder containing package.json. Run `npm install`, then `npx expo start --clear`. Scan the QR with Expo Go on Android or Camera on iOS. For web press w. If the installed Expo Go does not support SDK 54 (particularly on iOS), use a compatible development build or upgrade the project with Expo's SDK upgrade guide.

## Optional event server
In a second terminal run `cd server` then `npm start`. No server dependencies are needed. Copy `.env.example` to `.env` in the project root and replace the example IP with your computer's LAN IPv4 address (ipconfig on Windows). Use the same Wi-Fi, allow port 4000 through the private-network firewall, and restart Expo. For web on the same computer localhost:4000 works. For remote devices use a deployed HTTPS server; Expo tunnel alone does not expose this API. If unavailable the app shows bundled sample events. Bookings remain local per device.

## Course alignment
- Component lifecycles: EventListScreen mounts, updates with state, aborts initial fetch on unmount.
- useEffect: initial fetch and booking hydration use empty dependency arrays; event filtering depends on search/category/events.
- Data fetching: src/api/events.js uses fetch, async/await, HTTP status and JSON.
- Navigation: App.js uses bottom tabs and nested native stack.
- State/UI feedback: BookingsContext shares state, screens show loading/error/retry; search/category state is held by the list parent.
- Local persistence: BookingsContext uses AsyncStorage and JSON stringify/parse; create/read/update/delete bookings.

## Backend distinction
SineKampus uses Express/Prisma/PostgreSQL. This project uses Node HTTP and a JSON event catalog, with device-local booking CRUD. GET /health, GET /events, GET /events/:id. No accounts or shared booking database. Sample dates are retained from original.
