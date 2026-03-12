export class Entrenador {

    constructor(nombre, region, edad, pokemones = []) {
        this.nombre = nombre
        this.region = region
        this.edad = edad
        this.pokemones = pokemones
    }

    crearCard(){

        const card = document.createElement("div")
        card.classList.add("card")

        const nombre = document.createElement("h3")
        nombre.textContent = this.nombre

        const region = document.createElement("p")
        region.textContent = "Región: " + this.region

        const edad = document.createElement("p")
        edad.textContent = "Edad: " + this.edad

        const lista = document.createElement("ul")

        this.pokemones.forEach(pokemon => {

            const li = document.createElement("li")

            li.textContent =
            `${pokemon.nombre} | Tipo: ${pokemon.tipo} | Altura: ${pokemon.altura}`

            lista.appendChild(li)

        })

        card.appendChild(nombre)
        card.appendChild(region)
        card.appendChild(edad)
        card.appendChild(lista)

        return card
    }

}