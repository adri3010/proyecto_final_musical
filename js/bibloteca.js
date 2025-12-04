function reproducir(idAudio) {
  let audios = document.querySelectorAll("audio");

  audios.forEach(audio => {
    if (audio.id !== idAudio) {
      audio.pause();
      audio.currentTime = 0;
    }
  });

  let audioSeleccionado = document.getElementById(idAudio);
  audioSeleccionado.paused ? audioSeleccionado.play() : audioSeleccionado.pause();
}

function buscarCancion() {
  const input = document.getElementById("barraBusqueda").value.toLowerCase().trim();
  const contenedor = document.getElementById("resultadoCanciones");
  contenedor.innerHTML = "";

  const resultados = canciones.filter(c =>
    c.title.toLowerCase().includes(input) || c.artist.toLowerCase().includes(input)
  );

  if (resultados.length === 0) {
    contenedor.innerHTML = "<p style='color:#f5d142'>No se encontró ninguna canción.</p>";
    return;
  }

  resultados.forEach(cancion => {
    const card = document.createElement("div");
    card.className = "card resultado-dorado";

    card.onclick = () => abrirReproductor(cancion.id - 1);

    card.innerHTML = `
      <img src="${cancion.img}" alt="Portada">
      <div class="card-info">
        <h3>${cancion.title}</h3>
        <p>${cancion.artist}</p>
      </div>
      <button class="card-play">▶</button>
    `;

    contenedor.appendChild(card);
  });
}

