import type { Conversation } from "../lib/conversation";

export const cafe: Conversation = {
  metadata: {
    id: "cafe",
    title: "En el café",
    level: "beginner",
    firstSpeaker: "bot",
    voice: { languageCode: "es-US", name: "es-US-Neural2-A" }, // female: barista
    userVoice: { languageCode: "es-US", name: "es-US-Neural2-B" }, // male: customer
  },
  conversation: [
    "¡Hola! Bienvenido al café. ¿Qué te gustaría tomar?",
    "Hola. Quisiera un café con leche, por favor.",
    "¡Claro! ¿Lo quieres grande o pequeño?",
    "Grande, por favor.",
    "Perfecto. ¿Algo más para comer?",
    "Sí, un croissant, por favor.",
    "Muy bien. Son cinco dólares en total.",
    "Aquí tienes. Gracias.",
    "¡Gracias a ti! Que tengas un buen día.",
  ],
};
