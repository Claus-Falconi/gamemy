GAME TRANSLATOR - DEPLOYMENT PACKAGE

Project structure:
- public/index.html
- netlify/functions/session.mjs
- netlify.toml

Netlify environment variable required:
OPENAI_API_KEY = your OpenAI API key

Deploy the project with Netlify CLI or connect this folder through a Git repository.
A simple static-file drag-and-drop deploy may not publish Netlify Functions.

This build removes website password login and creates short-lived Realtime client secrets server-side.
The browser still uses the microphone or an audio input exposed by the browser. It cannot directly capture audio from another app such as PS Remote Play on Android.
