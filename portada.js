
/*Generar luciérnagas*/
    for (let i = 0; i < 40; i++) {
      let firefly = document.createElement("div");
      firefly.classList.add("firefly");
      firefly.style.top = Math.random() * 100 + "vh";
      firefly.style.left = Math.random() * 100 + "vw";
      firefly.style.animationDuration = (5 + Math.random() * 10) + "s";
      document.body.appendChild(firefly);
    }

    let progress = document.querySelector(".progress");
    let percentageText = document.querySelector(".percentage");
    let loadingText = document.querySelector(".loading-text");
    let button = document.querySelector(".love-button");

    let count = 0;
    let loading = setInterval(() => {
      if (count < 100) {
        count++;
        progress.style.width = count + "%";
        percentageText.textContent = count + "%";
      } else {
        clearInterval(loading);
        loadingText.style.display = "none";
        percentageText.style.display = "none";
        button.style.display = "inline-block";
      }
    }, 50);

 function entrar(e) {
    let button = document.querySelector(".love-button");

    // Desaparece el botón
    button.style.opacity = "0";
    button.style.transform = "scale(0)";

    // Explosión de corazones
    setTimeout(() => {
      button.style.display = "none";
      for (let i = 0; i < 25; i++) {
        let heart = document.createElement("div");
        heart.classList.add("explosion");
        heart.textContent = "💕";
        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";
        heart.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
        heart.style.setProperty("--y", (Math.random() * 200 - 100) + "px");
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
      }
    }, 300);

    // Activar transición mágica
    setTimeout(() => {
      document.querySelector(".transition-overlay").classList.add("transition-active");
    }, 800);

    // Redirigir a la nueva página después de la transición
    setTimeout(() => {
      window.location.href = "flores.html"; // 👉 cambia aquí el nombre de tu página
    }, 2500);
  }

  
  
