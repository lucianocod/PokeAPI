import { Entrenador } from "./entrenador.js"

export function renderizarEntrenadores(lista){

    const contenedor = document.getElementById("contenedor")

    contenedor.innerHTML = ""

    lista.forEach(e => {

        const entrenador = new Entrenador(
            e.nombre,
            e.region,
            e.edad,
            e.pokemones
        )

        contenedor.appendChild(entrenador.crearCard())

    })
}