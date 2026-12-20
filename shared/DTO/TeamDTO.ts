import type { PlayerDTO } from "./PlayerDTO";

export interface TeamDTO {
    id: number;
    players: (PlayerDTO | null)[];
}