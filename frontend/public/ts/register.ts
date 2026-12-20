import type { RegisterResponse } from "../../../shared/dist/ResponseDTO";
import { Common } from "./common.js";

document.getElementById("registerForm")!.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = (document.getElementById("name") as HTMLInputElement).value;
    const username = (document.getElementById("username") as HTMLInputElement).value;
    const email = (document.getElementById("email") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;
    const errorMsg = document.getElementById("error-msg")!;

    errorMsg.style.display = "none";
    errorMsg.innerText = "";

    try {
        const body = { name, username, email, password };
        Common.sendRequest<RegisterResponse>("POST", "/register", body, false).then((result) => {
            if (Common.isErrorResponse(result)) {
                console.log(result.message);
                return;
            }
            if (!result.isError) {
                localStorage.removeItem("token");
                window.location.href = "/";
            } else {
                errorMsg.style.display = "block";
                errorMsg.innerText = result.message;
            }
        });
    } catch (err) {
        console.error(err);
        errorMsg.style.display = "block";
        errorMsg.innerText = "Error conectando con el servidor...";
    }
});
