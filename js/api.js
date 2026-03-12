export async function obtenerPokemones(){

    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
    const data = await response.json()

    const promesas = data.results.map(async p => {

        const res = await fetch(p.url)
        const detalle = await res.json()

        return {
            nombre: detalle.name,
            tipo: detalle.types[0].type.name,
            altura: detalle.height
        }

    })

    return Promise.all(promesas)
}

async function cargarRegiones(){

    const response = await fetch("https://pokeapi.co/api/v2/region")
    const data = await response.json()

    data.results.forEach(region => {

        const option = document.createElement("option")

        option.value = region.name
        option.textContent = region.name

        regionesSelect.appendChild(option)

    })

}

cargarRegiones()