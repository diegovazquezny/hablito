import type { Conversation } from "../lib/conversation";
import { cafe } from "./cafe";
import { nuevoTrabajo } from "./nuevoTrabajo";
import { presentaciones } from "./presentaciones";

export const conversations: Conversation[] = [cafe, presentaciones, nuevoTrabajo];
