const pokeList = document.getElementById("poke-list");

let pokemonData = [];

function createPokemonCard(pokemon, index) {
    const card = document.createElement("li");
    card.classList.add("pokemon-card");

    const image = document.createElement("img");
    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${index + 1}.png`;
    image.alt = pokemon.name;

    const number = document.createElement("span");
    number.classList.add("pokemon-number");
    number.textContent = `#${String(index + 1).padStart(3, "0")}`;

    const name = document.createElement("h2");
    name.classList.add("pokemon-name");
    name.textContent = pokemon.name;

    card.appendChild(image);
    card.appendChild(number);
    card.appendChild(name);

    pokeList.appendChild(card);
}

function renderPokemonList(list) {
    pokeList.innerHTML = "";

    list.forEach((pokemon, index) => {
        createPokemonCard(pokemon, pokemon.id - 1);
    });
}

function loadPokemonList() {
    pokeList.innerHTML = '<p class="loading">Carregando Pokédex...</p>';

    fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151")
        .then(response => response.json())
        .then(data => {
            pokemonData = data.results.map((pokemon, index) => ({
                ...pokemon,
                id: index + 1
            }));

            renderPokemonList(pokemonData);
        })
        .catch(() => {
            pokeList.innerHTML = '<p class="loading">Erro ao carregar os Pokémon.</p>';
        });
}

loadPokemonList();
