const sectionCachorros = document.getElementById('cachorros')
const baseUrl = 'http://localhost:3000'
const cachorros = [
    { nome: "Buldogue Francês", idade: 3, raca: "Buldogue Francês", disponivel: true, imagem: "images/buldogue-frances.jpeg" },
    { nome: "Cacá", idade: 2, raca: "SRD", disponivel: false, imagem: "images/caca.jpeg" },
    { nome: "Cachorro WebP", idade: 1, raca: "SRD", disponivel: true, imagem: "images/cachorro.webp" },
    { nome: "Duchi", idade: 1, raca: "SRD", disponivel: true, imagem: "images/duchi.jpeg" },
    { nome: "Pastor Alemão", idade: 4, raca: "Pastor Alemão", disponivel: true, imagem: "images/pastor-alema.jpeg" }
];

async function fetchDogs() {
    try {
        const response = await fetch(baseUrl + '/dogs/all');
        const data = await response.json();
        await updateUI(data);
    } catch (error) {
        console.log(error.message);
    }
}

async function updateUI(cachorros) {
    let dataHtml = '';

    for (const cachorro of cachorros) {
        const fotoUrl =`./images/${cachorro.foto}`;
        console.log(fotoUrl)
        let cachorroHtml = `
        <div class="produtos">
            <div class="produto-card">
                <img src="${fotoUrl}" alt="Cachorro para adoção" width="100%" height="auto">
                <h3>${cachorro.nome}</h3>
                <p>Idade: ${cachorro.idade} ano(s) • Raça: ${cachorro.raca}</p>
                <p>Disponível: ${cachorro.disponivel ? 'Sim' : 'Não'}</p>
                ${cachorro.disponivel
                ? `<button class="btn-adotar" onClick="adopt('${cachorro.nome}')">Adotar</button>`
                : ''
            }
            </div>
        </div>`;
        dataHtml += cachorroHtml;
    }
    sectionCachorros.innerHTML = dataHtml;
}

async function adopt(cachorro) {
    try {
        const response = await fetch(`${baseUrl}/dogs/${cachorro}`, {
            method: 'PATCH'
        });

        if (response.ok) {
            fetchDogs();
            alert('Animal adotado com sucesso');
        }
    } catch (error) {
        alert(error.message);
    }
}
fetchDogs();