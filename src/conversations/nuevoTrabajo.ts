import type { Conversation } from "../lib/conversation";

// Bot = la tía Carmen. User = her nephew, a software engineer who just started a new job.
export const nuevoTrabajo: Conversation = {
  metadata: {
    id: "nuevo-trabajo",
    title: "El nuevo trabajo",
    level: "intermediate",
    firstSpeaker: "bot",
    voice: { languageCode: "es-US", name: "es-US-Neural2-A" }, // female: la tía
    userVoice: { languageCode: "es-US", name: "es-US-Neural2-B" }, // male: el sobrino
  },
  conversation: [
    // 0 tía
    "¡Mijo, qué alegría verte! Tu mamá me contó que empezaste un trabajo nuevo. ¿Cómo te ha ido?",
    // 1 sobrino
    "¡Hola, tía! Sí, empecé hace dos semanas. Me ha ido muy bien, aunque todavía me estoy acostumbrando.",
    // 2
    "¡Qué bueno! Recuérdame, ¿a qué te dedicas exactamente? Ya sabes que yo no entiendo nada de computadoras.",
    // 3
    "Soy ingeniero de software. Básicamente escribo código para crear aplicaciones que usa la gente.",
    // 4
    "¿Y qué tipo de aplicaciones hace tu empresa?",
    // 5
    "Es una empresa de salud. Estamos desarrollando una aplicación para que los pacientes puedan hacer citas con sus médicos.",
    // 6
    "¡Ay, qué útil! Ojalá hubiera existido eso cuando tu abuelo estaba enfermo. ¿Y cómo son tus compañeros?",
    // 7
    "Son muy amables. Mi equipo tiene seis personas, y todos me han ayudado mucho desde el primer día.",
    // 8
    "Me alegra mucho. ¿Y tu jefe? Espero que no sea muy exigente.",
    // 9
    "Mi jefa se llama Sofía. Es exigente, pero justa. Siempre explica bien lo que necesita.",
    // 10
    "Eso es lo más importante. ¿Tienes que ir a la oficina todos los días?",
    // 11
    "No, trabajo desde casa tres días a la semana y voy a la oficina los martes y los jueves.",
    // 12
    "¡Qué suerte! Así no pierdes tanto tiempo en el tráfico. ¿Y qué haces en un día normal?",
    // 13
    "Por la mañana tenemos una reunión corta para hablar de lo que vamos a hacer. Después, paso la mayor parte del día programando.",
    // 14
    "¿Y no te aburres de estar sentado frente a la computadora todo el día?",
    // 15
    "A veces me canso, pero me gusta resolver problemas. Cuando por fin funciona algo difícil, me siento muy satisfecho.",
    // 16
    "Siempre fuiste así, desde niño. Te encantaba armar y desarmar los juguetes. ¿Ha habido algo difícil en estas dos semanas?",
    // 17
    "Sí, lo más difícil ha sido entender el código que ya existía. Es un proyecto muy grande y hay mucho que aprender.",
    // 18
    "Bueno, es normal al principio. Nadie lo sabe todo el primer día. ¿Te dieron alguna capacitación?",
    // 19
    "Sí, me asignaron un mentor. Se llama Diego y me ayuda cuando tengo dudas.",
    // 20
    "Qué buena idea. ¿Y el sueldo? Perdona que pregunte, pero ya sabes cómo soy.",
    // 21
    "Jaja, no te preocupes, tía. Gano más que en mi trabajo anterior, y además tengo buenos beneficios.",
    // 22
    "¡Me alegro tanto! Entonces ya podrás ahorrar para comprar tu propia casa algún día.",
    // 23
    "Eso espero. Mi plan es ahorrar durante los próximos dos años y después buscar un apartamento.",
    // 24
    "Muy sensato. ¿Y tienes tiempo para descansar, o trabajas hasta muy tarde?",
    // 25
    "Normalmente termino a las cinco. Por las tardes voy al gimnasio o salgo con mis amigos.",
    // 26
    "Me parece perfecto. Es importante tener equilibrio. Tu tío trabajaba demasiado y luego se arrepintió.",
    // 27
    "Lo sé, tía. Por eso quiero cuidar mi tiempo libre desde el principio.",
    // 28
    "Bueno, mijo, estoy muy orgullosa de ti. Tienes que venir a cenar el domingo y contarme más.",
    // 29
    "¡Claro que sí! Gracias por preguntar, tía. Nos vemos el domingo.",
  ],
};
