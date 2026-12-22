import type { CardDTO } from "./CardDTO";
import type { DeckDTO } from "./DeckDTO";
import type { PlayerDTO } from "./PlayerDTO";

export interface GameDTO {
    id: string;
    tableId: number;
    deck: DeckDTO;
    players: PlayerDTO[];
    cardsXPlayer: number;
    numPlayers: number;
    table: CardDTO[];
    startingPlayer: number;
}

export interface GameData {
    tableId: number;
    gameId: string;
}