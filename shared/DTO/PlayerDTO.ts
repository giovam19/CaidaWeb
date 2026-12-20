import type { CardDTO } from "./CardDTO";

export interface PlayerDTO {
    id: string;
    username: string;
    score : number;
    turn: boolean;
    cards: CardDTO[];
    cardToPlay: number;
    team: number;
    position: number;
}