# AI Business Assistant

This repository includes the original Streamlit app (`app.py`) and a Netlify-compatible version in `public/` with a serverless Gemini function in `netlify/functions/`.

## Deploy to Netlify

1. Import this GitHub repository into Netlify and deploy the `main` branch. Netlify reads the publish and functions directories from `netlify.toml`.
2. In the Netlify site settings, add the environment variable `GEMINI_API_KEY` with your Gemini API key. Do not commit the key or put it in frontend files.
3. Trigger a deploy. The static frontend calls the server-side function, which keeps the API key private.

The local `.env` file is ignored by Git and is not used by the deployed Netlify function.
