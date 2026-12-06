/**
 * Plays a conversation line. Uses the pre-generated Google TTS MP3 when it exists and
 * falls back to the browser's built-in Spanish voice when it doesn't (e.g.
 * before `npm run generate-audio` has been run).
 *
 * Returns a function that stops playback. `onEnd` fires once, when playback finishes.
 */
export function speak(
  opts: { src: string; text: string; languageCode: string; pitch?: number },
  onEnd: () => void,
): () => void {
  let stopped = false;
  let finished = false;
  const finish = () => {
    if (stopped || finished) return;
    finished = true;
    onEnd();
  };

  const audio = new Audio(opts.src);
  let utterance: SpeechSynthesisUtterance | null = null;

  const fallback = () => {
    if (stopped || !("speechSynthesis" in window)) return finish();
    utterance = new SpeechSynthesisUtterance(opts.text);
    utterance.lang = opts.languageCode;
    utterance.rate = 0.9;
    utterance.pitch = opts.pitch ?? 1;
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  audio.onended = finish;
  audio.onerror = fallback; // 404 → no pre-generated file yet
  audio.play().catch((err: unknown) => {
    // Autoplay blocked or unsupported source; error handler covers 404s.
    if (err instanceof DOMException && err.name === "NotAllowedError") fallback();
  });

  return () => {
    stopped = true;
    audio.pause();
    audio.onended = null;
    audio.onerror = null;
    if (utterance) window.speechSynthesis.cancel();
  };
}
