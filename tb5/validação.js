const formulario = document.getElementById("formulario");
const erro = document.getElementById("erro");

formulario.addEventListener("submit", function(event) {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;

    let mensagem = "";

    if (nome.trim() === "") {
        mensagem = "O nome não pode estar vazio.";
    }
    else if (!email.includes("@")) {
        mensagem = "O email deve conter @.";
    }
    else if (idade < 18) {
        mensagem = "A idade deve ser maior ou igual a 18 anos.";
    }

    if (mensagem !== "") {
        event.preventDefault();
        erro.textContent = mensagem;
    } else {
        erro.textContent = "";
    }
});