const list = document.getElementById("manga-list");
const searchInput = document.getElementById("search");


let mangas = [];


async function carregarMangas(nome = "") {
list.innerHTML = "Carregando...";


const url = `https://api.mangadex.org/manga?limit=20&title=${nome}`;
const res = await fetch(url);
const data = await res.json();


mangas = data.data;
mostrarMangas();
}


function mostrarMangas() {
list.innerHTML = "";


mangas.forEach(manga => {
const titulo = manga.attributes.title.en || "Sem título";


const div = document.createElement("div");
div.className = "manga";
div.innerText = titulo;


list.appendChild(div);
});
}


searchInput.addEventListener("input", e => {
carregarMangas(e.target.value);
});


carregarMangas();