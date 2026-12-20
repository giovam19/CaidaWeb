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
document.getElementById("registerForm").addEventListener("submit", function (e) {
    return __awaiter(this, void 0, void 0, function* () {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const errorMsg = document.getElementById("error-msg");
        errorMsg.style.display = "none";
        errorMsg.innerText = "";
        try {
            const body = { name, username, email, password };
            Common.sendRequest("POST", "/register", body, false).then((result) => {
                if (Common.isErrorResponse(result)) {
                    console.log(result.message);
                    return;
                }
                if (!result.isError) {
                    localStorage.removeItem("token");
                    window.location.href = "/";
                }
                else {
                    errorMsg.style.display = "block";
                    errorMsg.innerText = result.message;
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
//# sourceMappingURL=register.js.map