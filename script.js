onload = () => {
  document.body.classList.remove("container");
};


const audio = document.getElementById('audio');
const lines = document.querySelectorAll('.line');
const duracion = 2.5; // segundos visibles
const espacio = 0.5;  // tiempo entre líneas

function mostrarLetraContinuo() {
  let index = 0;
  function mostrarSiguiente() {
    lines.forEach(line => line.classList.remove('active', 'fade'));
    const current = lines[index];
    current.classList.add('active');

    setTimeout(() => {
      current.classList.remove('active');
      current.classList.add('fade');
      index = (index + 1) % lines.length; // repetir desde la primera línea
      setTimeout(mostrarSiguiente, espacio*1000);
    }, duracion*1000);
  }
  mostrarSiguiente();
}

// Luciérnagas
for (let i = 0; i < 15; i++) {   // antes eran 40 o más
   const firefly = document.createElement('div');
   // código de luciérnagas
  firefly.classList.add('firefly');
  firefly.style.top=Math.random()*100+'vh';
  firefly.style.left=Math.random()*100+'vw';
  firefly.style.animationDuration=(5+Math.random()*10)+'s';
  firefly.style.setProperty('--x', Math.random()*100+'vw');
  firefly.style.setProperty('--y', Math.random()*100+'vh');
  firefly.style.background=`hsl(${Math.random()*360},100%,50%)`;
  document.body.appendChild(firefly);
}

// Corazón neon
const heart=document.getElementById('heart');
setInterval(()=>{
  heart.style.color=`hsl(${Math.random()*360},100%,50%)`;
  heart.style.textShadow=`0 0 20px ${heart.style.color}, 0 0 40px ${heart.style.color}, 0 0 60px ${heart.style.color}`;
},1000);

// Reproducción automática
function reproducirAutomatico() {
  audio.play().then(()=>mostrarLetraContinuo())
  .catch(()=>{
    const overlay=document.createElement('div');
    overlay.style.position='fixed';
    overlay.style.top='0';
    overlay.style.left='0';
    overlay.style.width='100%';
    overlay.style.height='100%';
    overlay.style.zIndex='1000';
    overlay.style.background='transparent';
    document.body.appendChild(overlay);
    overlay.addEventListener('click',()=>{
      audio.play();
      mostrarLetraContinuo();
      overlay.remove();
    },{once:true});
  });
}


document.addEventListener("click", () => {
  const musica = document.getElementById("musica");
  if (musica.paused) {
    musica.play();
  }
});
window.addEventListener('load', reproducirAutomatico);
