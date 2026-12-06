import type { Conversation } from "../lib/conversation";
import { cafe } from "./cafe";
import { mecanico } from "./mecanico";
import { nuevoTrabajo } from "./nuevoTrabajo";
import { presentaciones } from "./presentaciones";

export const conversations: Conversation[] = [cafe, presentaciones, nuevoTrabajo, mecanico];
