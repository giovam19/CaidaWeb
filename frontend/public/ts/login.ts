import type { JWTResponse, BasicResponse, AuthResponse } from "../../../shared/dist/ResponseDTO";
import { Common } from "./common.js";

async function init() {
    if (!localStorage.getItem("token")) {
        return;
    }

    const result = await Common.sendRequest<JWTResponse>("GET", "/me", null, true);

    if (!Common.isErrorResponse(result) && result.token) {
        window.location.href = "/lobby";
    } else {
        localStorage.removeItem("token");
        console.log(result.message);
    }
}

init();

document.getElementById("loginForm")!.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = (document.getElementById("email") as HTMLInputElement).value;
    const password = (document.getElementById("password")! as HTMLInputElement).value;
    const errorMsg = document.getElementById("error-msg")!;

    errorMsg.style.display = "none";
    errorMsg.innerText = "";

    try {
        const body = { email, password };
        Common.sendRequest<AuthResponse>("POST", "/auth", body, false).then((result) => {
            if (Common.isErrorResponse(result)) {
                console.log(result.message);
                return;
            }
            if (!result.data.isError) {
                localStorage.setItem("token", result.token);
                window.location.href = "/lobby";
            } else {
                errorMsg.style.display = "block";
                errorMsg.innerText = result.data.message;
            }
        });
    } catch (err) {
        console.error(err);
        errorMsg.style.display = "block";
        errorMsg.innerText = "Error conectando con el servidor...";
    }
});

