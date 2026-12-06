/**
 * Pre-generates MP3s for every line (bot and user) using Google Cloud Text-to-Speech.
 *
 *   GOOGLE_APPLICATION_CREDENTIALS=./service-account.json npm run generate-audio
 *
 * Output: public/audio/<conversation id>/<line index>.mp3
 * Lines whose MP3 already exists are skipped; pass --force to regenerate all.
 */
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { TextToSpeechClient } from "@google-cloud/text-to-speech";
import { conversations } from "../src/conversations";
import { voiceAt } from "../src/lib/conversation";

const force = process.argv.includes("--force");
const outRoot = path.resolve("public/audio");
const client = new TextToSpeechClient();

let generated = 0;
let skipped = 0;
let chars = 0;

for (const convo of conversations) {
  const dir = path.join(outRoot, convo.metadata.id);
  await mkdir(dir, { recursive: true });

  // Every line gets audio: bot lines are spoken automatically, and user lines
  // can be played with the 🔊 button to hear the pronunciation.
  for (const [i, text] of convo.conversation.entries()) {
    const file = path.join(dir, `${i}.mp3`);
    if (!force && existsSync(file)) {
      skipped++;
      continue;
    }

    const [res] = await client.synthesizeSpeech({
      input: { text },
      voice: voiceAt(convo, i),
      audioConfig: { audioEncoding: "MP3", speakingRate: 0.9 },
    });
    if (!res.audioContent) throw new Error(`No audio returned for ${convo.metadata.id}[${i}]`);

    await writeFile(file, res.audioContent as Uint8Array);
    generated++;
    chars += text.length;
    console.log(`✓ ${convo.metadata.id}/${i}.mp3  ${text}`);
  }
}

console.log(`\nGenerated ${generated}, skipped ${skipped} (${chars} characters billed).`);
