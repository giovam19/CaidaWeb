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
function init() {
    return __awaiter(this, void 0, void 0, function* () {
        const result = yield Common.sendRequest("GET", "/me", null, true);
        if (!Common.isErrorResponse(result) && result.token) {
            window.location.href = "/lobby";
        }
        else {
            localStorage.removeItem("token");
            console.log(result.message);
        }
    });
}
init();
document.getElementById("loginForm").addEventListener("submit", function (e) {
    return __awaiter(this, void 0, void 0, function* () {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const errorMsg = document.getElementById("error-msg");
        errorMsg.style.display = "none";
        errorMsg.innerText = "";
        try {
            const body = { email, password };
            Common.sendRequest("POST", "/auth", body, false).then((result) => {
                if (Common.isErrorResponse(result)) {
                    console.log(result.message);
                    return;
                }
                if (!result.data.isError) {
                    localStorage.setItem("token", result.token);
                    window.location.href = "/lobby";
                }
                else {
                    errorMsg.style.display = "block";
                    errorMsg.innerText = result.data.message;
                }
            });
        }
        catch (err) {
            console.error(err);
            errorMsg.style.display = "block";
            errorMsg.innerText = "Error conectando con el servidor...";
        }
    });
});
//# sourceMappingURL=login.js.map