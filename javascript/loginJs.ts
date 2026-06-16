function alternarSenha(): void
{
    const senhaInput = document.getElementById("password") as HTMLInputElement;
    if(!senhaInput) return;
    if(senhaInput.type === "password") {
        senhaInput.type = "text";
    }
    else {
        senhaInput.type = "password";
    }
    const olho = document.getElementById("olho") as HTMLImageElement;
    if(!olho) return;
    if(olho.src.includes("corte-de-olho.png"))
    {
        olho.src = "imgLogin/olho_A.png";
    }
    else
    {
        olho.src = "imgLogin/corte-de-olho.png";
    }
}

const usuario: string[] = ["admin", "user", "guest"];
const senha: string[] = ["123", "user123", "guest123"];

function validarLogin(e: Event): void
{
    e.preventDefault();
    const usernameInput = document.getElementById("username") as HTMLInputElement;
    if(!usernameInput) return;
    const passwordInput = document.getElementById("password") as HTMLInputElement;
    if(!passwordInput) return;
    const indice = usuario.findIndex(u => u === usernameInput.value);

    if (indice === -1) {
        alert("Usuário ou senha incorretos. Tente novamente.");
        return;
    }

    if (senha[indice] === passwordInput.value) {
        subirETransicionar();
        return;
    }

    alert("Usuário ou senha incorretos. Tente novamente.");
}

function subirETransicionar(): void {
    const container = document.querySelector(".login-container") as HTMLElement;
    if(!container) return;
    container.classList.add("sumir-para-cima");
    setTimeout
    (
        function() 
            {
            window.location.href = "index.html";
            },
         700
    );
}