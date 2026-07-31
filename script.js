const mensagens = document.getElementById("chat");
const input = document.getElementById("userInput");
const botao = document.getElementById("sendButton");


async function enviarMensagem() {

    const texto = input.value.trim();

    if (!texto) return;


    mensagens.insertAdjacentHTML(
    "beforeend",
    `
    <div class="mensagem usuario">
        <div><b>Você:</b> ${texto}</div>
    </div>
    `
);


    input.value = "";

    botao.disabled = true;


    try {

        const resposta = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                mensagem: texto
            })

        });


        const dados = await resposta.json();


        mensagens.insertAdjacentHTML(
    "beforeend",
    `
    <div class="mensagem ia">
        <div><b>Júlia:</b> ${dados.resposta}</div>
    </div>
    `
);


    } catch (erro) {

        console.log("Erro:", erro);

        mensagens.innerHTML += `
            <div class="mensagem ia">
                <div>
                    <b>Júlia:</b> Erro ao responder.
                </div>
            </div>
        `;

    }


    botao.disabled = false;

    mensagens.scrollTop = mensagens.scrollHeight;

}


botao.addEventListener("click", enviarMensagem);


input.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        enviarMensagem();
    }

});