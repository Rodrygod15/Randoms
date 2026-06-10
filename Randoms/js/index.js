const cajita = document.getElementById("cajita");
const boton = document.getElementById("boton");

async function Usuario() {

    try {

        const peticion = await fetch("https://randomuser.me/api/");
        const respuesta = await peticion.json();

        const usuario = respuesta.results[0];

        const tarjetaVieja = document.querySelector(".tarjeta");

        if (tarjetaVieja) {
            tarjetaVieja.remove();
        }

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        const img = document.createElement("img");
        img.src = usuario.picture.large;

        const nombre = document.createElement("h2");
        nombre.textContent = usuario.name.first + " " + usuario.name.last;

        const correo = document.createElement("p");
        correo.textContent = "Correo: " + usuario.email;

        const pais = document.createElement("p");
        correo.textContent = "Correo: " + usuario.email;

        pais.textContent = "País: " + usuario.location.country;

        tarjeta.appendChild(img);
        tarjeta.appendChild(nombre);
        tarjeta.appendChild(correo);
        tarjeta.appendChild(pais);

        cajita.appendChild(tarjeta);

    } catch (error) {

        console.log("La conexion no funciono");

    }

}

Usuario();

boton.addEventListener("click", Usuario);