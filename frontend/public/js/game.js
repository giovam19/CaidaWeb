var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Common } from "./common.js";
var globalGame;
var globalUser;
let params = new URLSearchParams(document.location.search);
var tableId = parseInt(params.get("id"));
var gameId = params.get("game");
var chatBody = document.getElementById('chat-body');
var messageArea = document.getElementById('chat-input');
function init() {
    return __awaiter(this, void 0, void 0, function* () {
        const result = yield Common.sendRequest("GET", "/me", null, true);
        if (!Common.isErrorResponse(result) && !result.token) { //verify login token
            localStorage.removeItem("token");
            window.location.href = "/";
        }
        else if (!Common.isErrorResponse(result) && result.token) {
            globalUser = result.user;
        }
        let gameInfo = {
            tableId: tableId,
            gameId: gameId,
            user: globalUser
        };
        const game = yield Common.sendRequest("POST", `/checkGame`, gameInfo, false);
        if (Common.isErrorResponse(game)) { //verify game id validity and if player is originally in table
            window.location.href = "/lobby";
        }
        else {
            globalGame = game;
        }
    });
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
];
var p2_cards = [
    document.getElementById('p2_card1'),
    document.getElementById('p2_card2'),
    document.getElementById('p2_card3'),
];
var p3_cards = [
    document.getElementById('p3_card1'),
    document.getElementById('p3_card2'),
    document.getElementById('p3_card3'),
];
var p4_cards = [
    document.getElementById('p4_card1'),
    document.getElementById('p4_card2'),
    document.getElementById('p4_card3'),
];
function dealCards() {
    return __awaiter(this, void 0, void 0, function* () {
        for (let i = 0; i < 3; i++) {
            yield Common.sleep(500);
            p1_cards[i].style.display = 'block';
            yield Common.sleep(500);
            p2_cards[i].style.display = 'block';
            yield Common.sleep(500);
            p3_cards[i].style.display = 'block';
            yield Common.sleep(500);
            p4_cards[i].style.display = 'block';
        }
    });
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
var chatSendButton = document.getElementById('chat-send');
chatSendButton.addEventListener('click', (event) => {
    printMessage();
});
//-------------------------------------- Sockets --------------------------------------//
socket.on('lol', () => {
});
//# sourceMappingURL=game.js.map