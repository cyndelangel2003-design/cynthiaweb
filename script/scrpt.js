document.addEventListener("DOMContentLoaded", function(){
    const boton = document.getElementById("miBoton");
    const t = document.getElementById("titulo");
    const formulario = document.getElementById("formulario");

    const imagenes = [
      "https://images.squarespace-cdn.com/content/v1/5b91733c9772ae9bb38e47c0/5ee8f502-e222-4eac-8319-1aaf6e94c371/dentista.jpg",
      "https://images.squarespace-cdn.com/content/v1/5b91733c9772ae9bb38e47c0/ce51d387-5ca4-4c44-a382-e9529117ef1f/female-dentista-and-patient-with-opened-mouth-2022-02-02-03-59-08-utc.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuIu6UmUdnXcZ-_5wONjJfuQepb83Xx7dRzJvbWaOGka43zERg6BlvN-Wc&s=10"
    ];
    let indiceActual = 0;

    const imagenPrincipal = document.getElementById("imagenPrincipal");
    const btnAnterior = document.getElementById("btnAnterior");
    const btnSiguiente = document.getElementById("btnSiguiente");

    function mostrarImagen(indice){
      imagenPrincipal.src = imagenes[indice];
    }

    btnSiguiente.addEventListener("click", function(){
      indiceActual++;
      if(indiceActual >= imagenes.length) indiceActual = 0;
      mostrarImagen(indiceActual);
    });

    btnAnterior.addEventListener("click", function(){
      indiceActual--;
      if(indiceActual < 0) indiceActual = imagenes.length -1;
      mostrarImagen(indiceActual);
    });

    mostrarImagen(indiceActual);
});

