# W6D6 Daily Challenge — Recipe Finder

React 18, Create React App, Redux Toolkit and TypeScript.

## Run locally

Use Node.js and npm. From this directory:

```bash
npm install
npm start
```

Open http://localhost:3000. Run `npm run typecheck` and `npm run build` to verify the project before submission.

Search for `tomato`, `eggs`, or `lemon`. The local mock API returns recipes matching any entered ingredient (case-insensitive) after a 500 ms delay. No API key is needed. Click View Details and Back to Recipes. Try `xyz` for the empty-results case. Blank searches are disabled. The mock data is illustrative, not a comprehensive recipe database.

## GitHub

Extract the ZIP into `DI-HA/Week6/Day6` so that the `DailyChallenge` folder is next to `Exercise`. From the DI-HA root:

```bash
git add Week6/Day6/DailyChallenge
git commit -m "W6D6 Daily Challenge - Recipe Finder"
git push
```

Do not commit node_modules or build output. Commit the generated package-lock.json after npm install.
