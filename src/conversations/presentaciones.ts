import type { Conversation } from "../lib/conversation";

export const presentaciones: Conversation = {
  metadata: {
    id: "presentaciones",
    title: "Presentaciones",
    level: "beginner",
    firstSpeaker: "user",
    voice: { languageCode: "es-ES", name: "es-ES-Neural2-A" }, // female: Lucía
    userVoice: { languageCode: "es-ES", name: "es-ES-Neural2-B" }, // male: Alex
  },
  conversation: [
    "¡Hola! Me llamo Alex. ¿Cómo te llamas?",
    "¡Hola, Alex! Me llamo Lucía. Mucho gusto.",
    "Mucho gusto, Lucía. ¿De dónde eres?",
    "Soy de Madrid, España. ¿Y tú?",
    "Soy de Nueva York. Estoy aprendiendo español.",
    "¡Qué bien! Hablas muy bien. ¿Por qué estudias español?",
    "Porque quiero viajar a España el próximo año.",
    "¡Me encanta! Entonces nos vemos en Madrid. ¡Hasta luego!",
  ],
};
