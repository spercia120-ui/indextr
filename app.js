import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
import { SUPA_URL, SUPA_KEY } from "./config.js";

const db = createClient(SUPA_URL, SUPA_KEY);

async function cargarPlantas() {
    const { data } = await db.from("plantas").select("*");
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    data.forEach(p => {
        tbody.innerHTML += `<tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.tipo}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
        </tr>`;
    });
}

document.getElementById("agregar").onclick = async () => {
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipo").value;
    const precio = Number(document.getElementById("precio").value);
    const stock = Number(document.getElementById("stock").value);

    await db.from("plantas").insert([{ nombre, tipo, precio, stock }]);
    cargarPlantas();
};

cargarPlantas();
