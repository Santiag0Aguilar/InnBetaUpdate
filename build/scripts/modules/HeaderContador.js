function HeaderContador() {
  const contador = document.getElementById("contadorLimite");
  if (!contador) return;

  const limite = parseInt(contador.dataset.limite); // ← desde data-limite
  contador.textContent = "0";

  let iniciado = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !iniciado) {
        iniciado = true;
        animarContador(contador, limite, 4200);
        observer.disconnect();
      }
    });
  });

  observer.observe(contador);
}

function animarContador(elemento, limite, duracion) {
  let inicio = null;

  function animar(timestamp) {
    if (!inicio) inicio = timestamp;
    const progreso = timestamp - inicio;

    const ease = 1 - Math.pow(1 - Math.min(progreso / duracion, 1), 3);

    const valor = Math.floor(ease * limite);
    elemento.textContent = valor;

    if (progreso < duracion) {
      requestAnimationFrame(animar);
    } else {
      elemento.textContent = limite;
    }
  }

  requestAnimationFrame(animar);
}

export default HeaderContador;
