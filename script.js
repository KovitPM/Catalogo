let items = document.querySelectorAll('.slider .item');
let active = 0;
function loadShow(){
    items[active].style.transform = `none`;
    items[active].style.zIndex = 1;
    items[active].style.filter = 'none';
    items[active].style.opacity = 1;
    // show after
    let stt = 0;
    for(var i = active + 1; i < items.length; i ++){
        stt++;
        items[i].style.transform = `translateX(${120*stt}px) scale(${1 - 0.2*stt}) perspective(16px) rotateY(-1deg)`;
        items[i].style.zIndex = -stt;
        items[i].style.filter = 'blur(5px)';
        items[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
     stt = 0;
    for(var i = (active - 1); i >= 0; i --){
        stt++;
        items[i].style.transform = `translateX(${-120*stt}px) scale(${1 - 0.2*stt}) perspective(16px) rotateY(1deg)`;
        items[i].style.zIndex = -stt;
        items[i].style.filter = 'blur(5px)';
        items[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
}
loadShow();
let next = document.getElementById('next');
let prev = document.getElementById('prev');
next.onclick = function(){
   active = active + 1 < items.length ?  active + 1 : active;
   loadShow();
}
prev.onclick = function(){
    active = active - 1 >= 0 ? active -1 : active;
    loadShow();
}


 // Genera URLs de Drive robustas
  const driveLarge = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;  // grande y fiable
  const driveView  = (id) => `https://drive.google.com/uc?export=download&id=${id}`;   // fallback alternativo

  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.thumb');
    if (!btn) return;

    const product = btn.closest('[data-product]');
    const mainImg = product.querySelector('.product-photo');
    const newId   = btn.querySelector('img')?.dataset?.full;
    if (!newId || !mainImg) return;

    // Intento 1: thumbnail grande (estable)
    const primarySrc = driveLarge(newId);
    // Intento 2: uc?export=download (fallback si hubiera bloqueo)
    const fallbackSrc = driveView(newId);

    // Instala un onerror sólo para este cambio
    mainImg.onerror = function () {
      if (mainImg.src !== fallbackSrc) {
        mainImg.src = fallbackSrc;
      } else {
        // Si también falla, quita el handler para no entrar en bucle
        mainImg.onerror = null;
      }
    };

    mainImg.src = primarySrc;

    // Actualiza estado activo/aria
    product.querySelectorAll('.thumb').forEach(t => {
      const active = (t === btn);
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  });



document.getElementById("bottone5").addEventListener("click", function() {
  const phoneNumber = "+525614198702"; // tu número (por ejemplo México: 52 + número)
  const message = "Quiero más información sobre los uniformes";

  // codificamos el texto para URL
  const encodedMessage = encodeURIComponent(message);
  
  // creamos el enlace
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  // redirigimos
  window.open(url, "_blank");
});
