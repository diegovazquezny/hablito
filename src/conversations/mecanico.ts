import type { Conversation } from "../lib/conversation";

// Bot = el papá. User = his son, whose car is making a strange noise.
export const mecanico: Conversation = {
  metadata: {
    id: "mecanico",
    title: "El ruido del carro",
    level: "intermediate",
    firstSpeaker: "user",
    voice: { languageCode: "es-US", name: "es-US-Neural2-B" }, // male: el papá
    userVoice: { languageCode: "es-US", name: "es-US-Neural2-C" }, // male: el hijo
  },
  conversation: [
    // 0 hijo
    "Papá, ¿tienes un momento? Mi carro está haciendo un ruido muy raro y no sé qué será.",
    // 1 papá
    "Claro, hijo. ¿Desde cuándo lo escuchas?",
    "Desde hace como tres días. Al principio era muy leve, pero ahora suena cada vez más fuerte.",
    "¿Y cómo es el ruido? Trata de describírmelo.",
    "Es como un chillido, un sonido muy agudo. También parece que algo está rozando.",
    "¿Lo oyes todo el tiempo o solo cuando haces algo en particular?",
    "Sobre todo cuando freno. Cuanto más despacio voy, más se nota.",
    "Entonces pueden ser los frenos. ¿Cuándo fue la última vez que cambiaste las pastillas?",
    "La verdad, no me acuerdo. Creo que no las he cambiado desde que compré el carro.",
    "¡Ay, hijo! Eso fue hace casi tres años. ¿Se ha encendido alguna luz en el tablero?",
    "Ayer se encendió una luz amarilla, pero se apagó después de un rato.",
    "Eso no me gusta. Cuando pisas el freno, ¿sientes algo diferente?",
    "Ahora que lo dices, sí. El pedal vibra un poco y el carro tarda más en detenerse.",
    "Puede que los discos también estén dañados. ¿Has revisado el líquido de frenos?",
    "No, no sabría cómo hacerlo. ¿Me puedes enseñar?",
    "Por supuesto. Abre el capó. Es ese recipiente pequeño de ahí. El nivel debería estar entre las dos líneas.",
    "Parece que está un poco bajo. ¿Eso es grave?",
    "Puede serlo. A lo mejor hay una fuga. ¿Has visto alguna mancha debajo del carro?",
    "No me he fijado. Déjame ver... No, el suelo está seco.",
    "Menos mal. Aun así, no deberías manejarlo mucho hasta que lo revise un mecánico.",
    "Pero lo necesito para ir al trabajo mañana. ¿No puedo esperar hasta el fin de semana?",
    "Ni se te ocurra. Con los frenos no se juega. Te presto mi carro mientras tanto.",
    "Gracias, papá. ¿Conoces algún mecánico de confianza?",
    "Sí, don Ramón. Lleva años arreglando mi carro y nunca me ha cobrado de más.",
    "¿Cuánto crees que me va a costar la reparación?",
    "Si son solo las pastillas, no mucho. Si hay que cambiar los discos, te saldrá más caro.",
    "Ojalá sean solo las pastillas. Este mes ando corto de dinero.",
    "No te preocupes. Si hace falta, yo te ayudo y me lo pagas cuando puedas.",
    "Te lo agradezco mucho. Voy a llamar a don Ramón ahora mismo para hacer una cita.",
    "Muy bien. Dile que vas de mi parte, y avísame lo que te diga.",
  ],
};
