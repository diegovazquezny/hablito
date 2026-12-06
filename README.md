# Hablito

A scripted Spanish conversation practice app. The bot speaks its lines aloud. On your turn, your line appears at the bottom of the screen: say it out loud, then click **I'm done**.

## Run it

```bash
npm install
npm run dev
```

Until you generate the MP3s, the bot speaks with your browser's built-in Spanish voice.

## Deployment

Pushes to `main`, including merged pull requests, deploy to GitHub Pages through `.github/workflows/deploy.yml`: <https://diegovazquezny.github.io/hablito/>

Commit any MP3s in `public/audio/` so the deployed site includes them.

## Generate natural Spanish audio (Google Cloud TTS)

1. Create a Google Cloud project and enable the **Cloud Text-to-Speech API**.
2. Create a service account, download its JSON key, and save it as `service-account.json` in this folder (git ignores it).
3. Run:

```bash
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json npm run generate-audio
```

This writes `public/audio/<id>/<index>.mp3` for every line. Bot lines play automatically, and user lines play when the learner taps 🔊 to hear the pronunciation. Lines that already have an MP3 are skipped. Add `-- --force` to regenerate them all, for example after changing a voice. The included scripts total about 3,000 characters, well inside Google's free tier.

## Adding a conversation

Create a file in `src/conversations/` and register it in `src/conversations/index.ts`:

```ts
{
  metadata: {
    id: "mercado",               // also the audio folder name
    title: "En el mercado",
    level: "beginner",
    firstSpeaker: "bot",          // who says conversation[0]
    voice: { languageCode: "es-US", name: "es-US-Neural2-A" },     // bot's lines
    userVoice: { languageCode: "es-US", name: "es-US-Neural2-B" }, // user's lines (optional; defaults to voice)
    // Check Google's voice list for current names: https://cloud.google.com/text-to-speech/docs/voices
  },
  conversation: ["line 0 (firstSpeaker)", "line 1 (other)", "..."],
}
```

Then run `npm run generate-audio` again.
