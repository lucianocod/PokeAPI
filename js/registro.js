import { Entrenador } from "./entrenador.js"

const pokemonContainer = document.getElementById("pokemonContainer")
const regionesSelect = document.getElementById("regiones")

let pokemonesSeleccionados = []

async function cargarPokemones(){

    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12")
    const data = await response.json()

    for (let p of data.results){

        const res = await fetch(p.url)
        const detalle = await res.json()

        const card = document.createElement("div")
        card.classList.add("pokemonCard")

        card.innerHTML = `
            <img src="${detalle.sprites.front_default}">
            <p>${detalle.name}</p>
        `

        card.addEventListener("click", () => {

            const pokemon = {
                nombre: detalle.name,
                tipo: detalle.types[0].type.name,
                altura: detalle.height
            }

            if(card.classList.contains("seleccionado")){

                card.classList.remove("seleccionado")

                pokemonesSeleccionados =
                    pokemonesSeleccionados.filter(p => p.nombre !== pokemon.nombre)

            } else {

                card.classList.add("seleccionado")

                pokemonesSeleccionados.push(pokemon)

            }

        })

        pokemonContainer.appendChild(card)

    }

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

document
.getElementById("formEntrenador")
.addEventListener("submit", function(e){

    e.preventDefault()

    const nombre = document.getElementById("nombre").value
    const region = regionesSelect.value
    const edad = document.getElementById("edad").value

    const entrenador = new Entrenador(
        nombre,
        region,
        edad,
        pokemonesSeleccionados
    )

    let entrenadores =
        JSON.parse(localStorage.getItem("entrenadores")) || []

    entrenadores.push(entrenador)

    localStorage.setItem(
        "entrenadores",
        JSON.stringify(entrenadores)
    )

    alert("Entrenador registrado")

    window.location.href = "index.html"

})

cargarPokemones()
cargarRegiones()