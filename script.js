async function buscarPokemon() {
    const nombre = document.getElementById("input").value.toLowerCase().trim();
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = "Cargando...";

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        const data = await res.json();

       
        const habilidades = data.abilities.map(a => a.ability.name);

        
        const stats = data.stats.map(s => `
            <p>${s.stat.name}: ${s.base_stat}</p>
        `).join("");

        resultado.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>
            <img src="${data.sprites.front_default}">
            <p><strong>ID:</strong> #${data.id}</p>
            <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
            <p><strong>Altura:</strong> ${data.height}</p>
            <p><strong>Peso:</strong> ${data.weight}</p>
            <p><strong>Habilidades:</strong> ${habilidades.join(", ")}</p>

            <p><strong>Stats:</strong></p>
            ${stats}
        `;
    } catch {
        resultado.innerHTML = "❌ Pokémon no encontrado";
    }
}

  document.getElementById("input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        buscarPokemon();
    }
});