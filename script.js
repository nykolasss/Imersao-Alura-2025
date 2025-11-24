let cardContainer = document.querySelector(".card-container");
let dados = [];
let botaoBusca = document.getElementById("botao-busca");
let caixaBusca = document.getElementById("caixa-busca");
let themeToggleButton = document.getElementById("theme-toggle");

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    botaoBusca.addEventListener("click", () => {
        const termoBuscado = caixaBusca.value.toLowerCase();

        // Easter Egg
        if (termoBuscado === 'carla') {
            cardContainer.innerHTML = `<h2 style="text-align: center; width: 100%; color: var(--primary-color);">oi meu amor, te amo! ❤️</h2>`;
            return;
        }

        const dadosFiltrados = dados.filter(dado => 
            dado.nome.toLowerCase().includes(termoBuscado) || 
            dado.descricao.toLowerCase().includes(termoBuscado)
        );
        renderizarCards(dadosFiltrados);
    });

    themeToggleButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggleButton.textContent = "Modo Escuro";
        } else {
            themeToggleButton.textContent = "Modo Claro";
        }
    });

}

function renderizarCards(dados) {
    // Limpa os cards existentes antes de renderizar os novos
    cardContainer.innerHTML = "";

    for (let dado of dados) {
     let article = document.createElement("article");
     article.classList.add("card");
        article.innerHTML= ` 
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}"target=_blank>Saiba mais</a>
    `
    cardContainer.appendChild(article);
    }
}

iniciarBusca();