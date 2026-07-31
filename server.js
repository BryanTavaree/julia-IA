const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/chat", async (req, res) => {

    try {

        const mensagem = req.body.mensagem;

        console.log("Mensagem recebida:", mensagem);

        const resposta = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3.2",
                prompt: mensagem,
                stream: false
            })
        });

        const dados = await resposta.json();

        console.log("Resposta:", dados.response);

        res.json({
            resposta: dados.response
        });

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            resposta: "Erro ao conectar com o Ollama."
        });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});