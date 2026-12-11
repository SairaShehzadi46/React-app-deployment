# CloudLaunch — React + Azure Static Web Apps

A small React + Vite starter app for practicing GitHub and Azure Static Web Apps CI/CD.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
```

Vite outputs the production website to `dist/`.

## Azure Static Web Apps settings

When creating the Static Web App and connecting this GitHub repository:

- Build Preset: React (or Custom if React is not listed)
- App location: `/`
- API location: leave blank
- Output location: `dist`

Azure can create the GitHub Actions workflow for the repository. Pushes to the configured production branch will trigger a build and deployment.
