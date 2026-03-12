import { renderizarEntrenadores } from "./dom.js"

async function cargarEntrenadores(){

    const response = await fetch("../data/entrenadores.json")
    const iniciales = await response.json()

    const guardados =
        JSON.parse(localStorage.getItem("entrenadores")) || []

    const todos = [...iniciales, ...guardados]

    renderizarEntrenadores(todos)

}

cargarEntrenadores()