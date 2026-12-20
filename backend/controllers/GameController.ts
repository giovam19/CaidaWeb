import crypto from "crypto"
import Game from "../models/Game"
import Deck from "../models/Deck"
import Player from "../models/Player";
import type { UserDTO } from "../../shared/dist/UserDTO";
import { BasicResponse } from "../../shared/dist/ResponseDTO";

class GameController {
    readonly NUM_GAMES = 2;
    private games: (Game|null)[];

    public constructor() {
        this.games = Array.from({ length: this.NUM_GAMES }, (_, i) => null);
    }

    public RegisterNewGame(id: number, players: Player[]): string {
        const gameId = crypto.randomUUID();
        this.games[id-1] = new Game(gameId, new Deck(), players, id);

        return gameId;
    }

    public CheckGameId(id: number, gameId: string): Game | BasicResponse {
        const game = this.games[id-1];

        if (game != null && game.IsAuthentic(id, gameId)) {
            return game;
        }

        return {code: 400, message: `Game en mesa ${id} con id ${gameId} no existe.`} as BasicResponse;
    }

    public IsPlayerInTable(id: number, user: UserDTO): boolean {
        var game = this.games[id-1]!;
        var player = game.GetPlayers().find(player => player.GetUsername() == user.username);

        return player instanceof Player;
    }

    public GetGameByID(id: number): Game | null {
        if (id > this.NUM_GAMES || id < 0)
            return null;

        return this.games[id]!;
    }
}

export = GameController;