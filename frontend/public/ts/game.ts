import type { Socket } from "socket.io-client";
import { Common } from "./common.js";
import type { JWTResponse } from "../../../shared/dist/ResponseDTO";
import type { GameDTO } from "../../../shared/dist/GameDTO"
import type { UserDTO } from "../../../shared/dist/UserDTO";

declare const io: (url: string, options?: any) => Socket;
var globalGame: GameDTO;
var globalUser: UserDTO;
let params = new URLSearchParams(document.location.search);
var tableId = parseInt(params.get("id")!);
var gameId = params.get("game")!;
var chatBody = document.getElementById('chat-body')!;
var messageArea = document.getElementById('chat-input') as HTMLInputElement;

async function init() {
    const result = await Common.sendRequest<JWTResponse>("GET", "/me", null, true);

    if (!Common.isErrorResponse(result) && !result.token) { //verify login token
        localStorage.removeItem("token");
        window.location.href = "/";
    } else if (!Common.isErrorResponse(result) && result.token) {
        globalUser = result.user as UserDTO;
    }

    let gameInfo = {
        tableId: tableId,
        gameId: gameId,
        user: globalUser
    }

    const game = await Common.sendRequest<GameDTO>("POST", `/checkGame`, gameInfo, false);
    if (Common.isErrorResponse(game)) { //verify game id validity and if player is originally in table
        window.location.href = "/lobby";
    } else {
        globalGame = game;
    }
}

init();

const socket = io(Common.BACK_URL_BASE, {
    auth: {
        token: localStorage.getItem("token")
    }
});

socket.emit('reconnect-game', tableId);

var table_cards = [
    document.getElementById('table_card1'),
    document.getElementById('table_card2'),
    document.getElementById('table_card3'),
    document.getElementById('table_card4'),
    document.getElementById('table_card5'),
    document.getElementById('table_card6'),
    document.getElementById('table_card7'),
    document.getElementById('table_card8'),
    document.getElementById('table_card9'),
    document.getElementById('table_card10'),
];

var p1_cards = [
    document.getElementById('p1_card1'),
    document.getElementById('p1_card2'),
    document.getElementById('p1_card3'),
]
var p2_cards = [
    document.getElementById('p2_card1'),
    document.getElementById('p2_card2'),
    document.getElementById('p2_card3'),
]
var p3_cards = [
    document.getElementById('p3_card1'),
    document.getElementById('p3_card2'),
    document.getElementById('p3_card3'),
]
var p4_cards = [
    document.getElementById('p4_card1'),
    document.getElementById('p4_card2'),
    document.getElementById('p4_card3'),
]

async function dealCards() {
    for (let i = 0; i < 3; i++) {
        await Common.sleep(500);
        p1_cards[i]!.style.display = 'block';
        await Common.sleep(500);
        p2_cards[i]!.style.display = 'block';
        await Common.sleep(500);
        p3_cards[i]!.style.display = 'block';
        await Common.sleep(500);
        p4_cards[i]!.style.display = 'block';

    }
}

function printMessage() {
    var chatMessage = messageArea.value;
    if (chatMessage == "")
        return;

    var message = `<div class="msg-cont">
                        <p class="msg-user">${globalUser.username}</p>
                        <p class="msg-txt">
                            ${chatMessage}
                        </p>
                    </div>`;
    chatBody.innerHTML += message;
}

messageArea.addEventListener('keydown', (event) => {
    var key = event.key;
    var isShift = event.shiftKey;

    if (key.toLowerCase() == 'enter' && !isShift) {
        event.preventDefault();
    }
});
messageArea.addEventListener('keypress', (event) => {
    var key = event.key;
    var isShift = event.shiftKey;

    if (key.toLowerCase() == 'enter' && !isShift) {
        event.preventDefault();
    }
});
messageArea.addEventListener('keyup', (event) => {
    var key = event.key;
    var isShift = event.shiftKey;

    if (key.toLowerCase() == 'enter' && !isShift) {
        event.preventDefault();
        printMessage();
        messageArea.value = "";
    }
});

//-------------------------------------- Buttons --------------------------------------//
var chatSendButton = document.getElementById('chat-send')!;
chatSendButton.addEventListener('click', (event) => {
    printMessage();
});

//-------------------------------------- Sockets --------------------------------------//
socket.on('lol', () => {

});
