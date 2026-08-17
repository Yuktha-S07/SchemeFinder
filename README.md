<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Lin2PNIDNoJv0CUCnlhSp08HcTtjE9az

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `VITE_GEMINI_API_KEY` in [.env](.env) to your Gemini API key (used by the dev server)
3. Run the app:
   `npm run dev`

## Deploy to Vercel

The Gemini API key is kept private on the server via a serverless function (`api/schemes.ts`).

1. Set `GEMINI_API_KEY` (your Gemini API key) in **Vercel -> Project -> Settings -> Environment Variables**
   - Environments: Production and Preview
   - Do **not** add a `VITE_` prefix — this variable stays server-side
2. Make sure the project's Framework Preset is **Vite**
3. Deploy. The app calls `/api/schemes`, which proxies the request to Gemini.