import { Server } from "socket.io";
import { CustomSocket } from "../helper";
import Mutex from "../services/Mutex";
import GameController from "../controllers/GameController";
import LobbyController from "../controllers/LobbyController";

const logic = async (io: Server, socket: CustomSocket, mutex: Mutex, lobbyController: LobbyController, gameController: GameController) => {
    const reconnectGame = (tableId: number) => {
        socket.join(`table_${tableId}`);

        var game = gameController.GetGameByID(tableId-1)!;
        if (game.HasStarted()) {
            //TODO: send actual game status.
        }
    }

    const prepareGame = () => {
        
    }

    socket.on('prepare-game', prepareGame);
    socket.on('reconnect-game', reconnectGame);
}

export = {
    logic
}