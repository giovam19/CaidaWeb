import type { TeamDTO } from "./TeamDTO";

export interface TableDTO {
    id: number;
    teams: TeamDTO[];
    gameId: string | null;
}