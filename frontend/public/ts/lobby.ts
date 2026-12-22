import type { Socket } from "socket.io-client";
import { Common } from "./common.js";
import type { UserDTO } from "../../../shared/dist/UserDTO";
import type { GameData } from "../../../shared/dist/GameDTO";
import type { BasicResponse, JWTResponse } from "../../../shared/dist/ResponseDTO";
import type { TableDTO } from "../../../shared/dist/TableDTO";
import type { SeatDTO }from "../../../shared/dist/SeatDTO";

declare const io: (url: string, options?: any) => Socket;
var globalUser: UserDTO;

async function init() {
    const result = await Common.sendRequest<JWTResponse>("GET", "/me", null, true);

    if (!Common.isErrorResponse(result) && !result.token) {
        localStorage.removeItem("token");
        window.location.href = "/";
    } else if (!Common.isErrorResponse(result) && result.token) {
        globalUser = result.user!;
        document.getElementById('username')!.innerText = globalUser.username;
    } else {
        console.log(result.message);
    }
}

init();

const socket = io(Common.BACK_URL_BASE, {
    auth: {
        token: localStorage.getItem("token")
    }
});

function setButtonAsPlayer(username: string, button: HTMLElement) {
    var inButtonClass = 'isplayer';
    var inButtonInner = `<img src="res/img/serie/user_profile.png" alt="user_profile" class="team-player-profile"> ${username}`;
    var outButtonClass = 'noplayer';

    button.innerHTML = inButtonInner;
    button.classList.remove(outButtonClass);
    button.classList.add(inButtonClass);
}

function setButtonAsAvailable(button: HTMLElement) {
    var outButtonInner = 'Ingresar';
    var outButtonClass = 'noplayer';
    var inButtonClass = 'isplayer';

    button.innerHTML = outButtonInner;
    button.classList.remove(inButtonClass);
    button.classList.add(outButtonClass);
}

function showExitButton(mesa: number) {
    document.getElementById(`exitB${mesa}`)!.style.display = '';
}

function hideExitButton(mesa: number) {
    document.getElementById(`exitB${mesa}`)!.style.display = 'none';
}

function renderLobby(rooms: TableDTO[]) {
    var userTable = 0;
    
    rooms.forEach(room => {
        hideExitButton(room.id);

        room.teams.forEach(team => {
            team.players.forEach((player, count) => {
                if (player != null) {
                    var button = document.getElementById(`r${room.id}t${team.id}p${player.position}`)!;
                    setButtonAsPlayer(player.username, button);
                    if (player.username == globalUser.username && player.id == globalUser.id) {
                        userTable = room.id;
                    }
                } else {
                    if (team.id == 1) {
                        var button = document.getElementById(`r${room.id}t${team.id}p${count+1}`)!;
                        setButtonAsAvailable(button);
                    } else if (team.id == 2) {
                        var button = document.getElementById(`r${room.id}t${team.id}p${count+3}`)!;
                        setButtonAsAvailable(button);
                    }
                }
            });
        });
    });

    if (userTable != 0) {
        showExitButton(userTable);
    }
}

//-------------------------------------- Buttons --------------------------------------//
var buttonContainers = document.getElementById('rooms')!;
buttonContainers.addEventListener('click', function(event) {
    const target = event.target as HTMLElement;
    const button = target.closest("button");
    if (button == null) return;

    const action = button.dataset.action;
    if (action == "join") { /* ---- Añade jugador al equipo ---- */
        const seat: SeatDTO = {
            table: parseInt(button.dataset.table!),
            team: parseInt(button.dataset.team!),
            position: parseInt(button.dataset.pos!)
        };

        socket.emit('add-to-table', seat);
    }
    
    if (action == "leave") { /* ---- Elimina jugador del equipo ---- */
        socket.emit('remove-from-table');
    }
});

var logoutButton = document.getElementById('logout')!;
logoutButton.addEventListener('click', function(event) {
    localStorage.removeItem("token");
    window.location.href = "/";
});

//-------------------------------------- Sockets --------------------------------------//
socket.on('render-lobby', (rooms: TableDTO[]) => {
    renderLobby(rooms);
});

socket.on('error-found', (error: BasicResponse) => {
    console.error("Socket: " + error.message);
});

socket.on('game-start', (gameData: GameData) => {
    window.location.href = `/mesa?id=${gameData.tableId}&game=${gameData.gameId}`;
});
