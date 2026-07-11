# WAYG - Where Are You Going

WAYG is a travel planning and cost estimation app built to reduce budget uncertainty before a trip. Users can choose destinations, estimate travel budgets based on transportation and accommodation preferences, save plans, favorite routes, explore destination details, and ask travel questions through WAYG AI.

The project includes both a web app and a React Native / Expo mobile app.

## Features

- Travel cost estimation
- Route suggestions based on budget
- Personalized destination recommendations for signed-in users
- Favorite destinations and saved travel plans
- Multi-route trip planner
- Destination details, weather, events, and community comments
- Community area with moderation support
- Exchange rate tracking and currency conversion
- Firebase Auth and Firestore integration
- AI assistant flow through Vercel API endpoints or a Cloudflare Worker
- Mobile app built with Expo and React Native

## Project Structure

```text
.
|-- api/                         Vercel serverless API endpoints
|   |-- communityAssistant.js    Authenticated WAYG AI assistant endpoint
|   |-- contact.js               Contact form endpoint
|   |-- exploreCity.js           City exploration endpoint
|   |-- moderateText.js          Community text moderation endpoint
|   `-- restaurantPriceSnapshot.js
|                                Admin cost-signal snapshot endpoint
|-- assets/                      Web images and SVG assets
|-- functions/                   Firebase Functions project
|   |-- index.js                 Firebase Functions entry point
|   |-- package.json             Functions dependencies and scripts
|   `-- .env.example             Functions environment template
|-- mobile/                      Expo / React Native mobile app
|   |-- App.js                   Main mobile application
|   |-- app.json                 Expo app configuration
|   |-- eas.json                 EAS build configuration
|   |-- assets/                  Mobile icons and splash assets
|   |-- scripts/                 Android and Metro helper scripts
|   |-- src/                     Mobile data, services, storage, and theme
|   |-- package.json             Mobile dependencies and scripts
|   `-- .env.example             Mobile environment template
|-- worker/                      Cloudflare Worker alternative
|   |-- wayg-ai-worker.js        Worker implementation
|   |-- wrangler.toml            Worker deployment config
|   `-- README.md                Worker notes
|-- app.js                       Main web app logic
|-- firebase.js                  Web Firebase initialization
|-- firebase.config.example.js   Example Firebase web config
|-- firebase.json                Firebase Hosting and Functions config
|-- firestore.rules              Firestore security rules
|-- index.html                   Main web interface
|-- mobile.css                   Web mobile responsive styles
|-- package.json                 Root web dependency manifest
|-- styles.css                   Main web styles
`-- vercel.json                  Vercel deployment config
```

## Local Setup

Install root dependencies:

```powershell
npm install
```

Create the Firebase config file:

```powershell
Copy-Item firebase.config.example.js firebase.config.js
```

Fill `firebase.config.js` with your own Firebase web app configuration.

Create local environment files from the examples:

```powershell
Copy-Item .env.example .env
Copy-Item functions/.env.example functions/.env
```

Run a simple static server for local web development:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:4173/
```

## Mobile App

The mobile application is located in `mobile/`.

Install mobile dependencies:

```powershell
cd mobile
npm install
```

Create your local mobile environment file:

```powershell
Copy-Item .env.example .env.local
```

Fill the Firebase values in `mobile/.env.local`.

Start the Expo development server:

```powershell
npm run start
```

Useful mobile scripts:

```powershell
npm run android
npm run web
npm run doctor
npm run build:android:local-apk
```

Generated APK files are intentionally ignored by Git. Use GitHub Releases or another artifact storage flow for distributing builds.

## Security

Real secrets and local-only files are intentionally excluded from the public repository.

Do not commit:

```text
.env
.env.local
.env.*.local
functions/.env
firebase.config.js
worker/.dev.vars
worker/.wrangler/
node_modules/
functions/node_modules/
mobile/node_modules/
mobile/.env.local
.firebase/
.vercel/
scratch/
*.apk
*.log
```

Firebase web config values are not traditional secrets, but production access should still be protected with Firestore Rules, Firebase Auth, and Google Cloud API key restrictions. For this public repository, the real web config remains in `firebase.config.js`, which is ignored by Git.

## Backend and AI

Vercel endpoints live in `api/`:

- `api/communityAssistant.js`
- `api/contact.js`
- `api/exploreCity.js`
- `api/moderateText.js`
- `api/restaurantPriceSnapshot.js`

Required environment variables should be configured on the deployment platform:

```text
OPENAI_API_KEY
OPENAI_MODEL
CONTACT_WEBHOOK_URL
SERPAPI_KEY
GOOGLE_PLACES_API_KEY
```

`api/restaurantPriceSnapshot.js` does not treat Google Places data as direct price data. It builds city-level cost snapshots from restaurant and cafe `priceLevel` signals. Google Places calls run only on the backend and are intended to be triggered manually by an admin.

For the Cloudflare Worker alternative:

```powershell
npx wrangler secret put OPENAI_API_KEY --cwd worker
npx wrangler deploy --cwd worker
```

## Firebase

Firestore rules:

```text
firestore.rules
```

Firebase Hosting and Functions configuration:

```text
firebase.json
functions/
```

Before deploying, review the Firebase project, Auth providers, and Firestore security rules.

## Git Workflow

The `.gitignore` file excludes local secrets, dependencies, logs, and generated APK files:

```powershell
git add .
git commit -m "Update project"
git push
```

If files are uploaded manually through the GitHub web interface, `.gitignore` will not automatically filter them. In that case, make sure the files listed in the security section are not uploaded.

## License

No root-level license file has been added yet. Add a `LICENSE` file before defining public usage and distribution terms for the full project.
