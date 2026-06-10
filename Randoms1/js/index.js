const cajita = document.getElementById("cajita");
const boton = document.getElementById("boton");

function Usuario() {

    fetch("https://randomuser.me/api/")

        .then(function(peticion) {
            return peticion.json();
        })

        .then(function(respuesta) {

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
            nombre.textContent =
                usuario.name.first + " " +
                usuario.name.last;

            const correo = document.createElement("p");
            correo.textContent =
                "Correo: " + usuario.email;

            const pais = document.createElement("p");
            pais.textContent =
                "País: " + usuario.location.country;

            tarjeta.appendChild(img);
            tarjeta.appendChild(nombre);
            tarjeta.appendChild(correo);
            tarjeta.appendChild(pais);

            cajita.appendChild(tarjeta);

        })

        .catch(function(error) {
            console.log("La conexion no funciono");
        });
}

Usuario();

boton.addEventListener("click", Usuario);