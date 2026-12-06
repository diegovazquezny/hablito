export type Speaker = "bot" | "user";

export interface ConversationMetadata {
  /** Stable id; also the folder name for pre-generated audio (public/audio/<id>/). */
  id: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
  /** Who speaks conversation[0]. Turns alternate from there. */
  firstSpeaker: Speaker;
  /** Google Cloud TTS voice used to pre-generate the bot's lines. */
  voice: Voice;
  /** Voice for the user's lines (heard via 🔊). Defaults to `voice` when omitted. */
  userVoice?: Voice;
}

export interface Voice {
  languageCode: string;
  name: string;
}

export interface Conversation {
  metadata: ConversationMetadata;
  /** Alternating lines: index 0 is metadata.firstSpeaker, index 1 is the other speaker, etc. */
  conversation: string[];
}

export function speakerAt(convo: Conversation, index: number): Speaker {
  const { firstSpeaker } = convo.metadata;
  if (index % 2 === 0) return firstSpeaker;
  return firstSpeaker === "bot" ? "user" : "bot";
}

/** The voice that reads the line at `index`. */
export function voiceAt(convo: Conversation, index: number): Voice {
  const { voice, userVoice } = convo.metadata;
  return speakerAt(convo, index) === "user" ? (userVoice ?? voice) : voice;
}

/** Path of the pre-generated MP3 for a line, relative to the app's base URL. */
export function audioPath(convo: Conversation, index: number): string {
  return `audio/${convo.metadata.id}/${index}.mp3`;
}
