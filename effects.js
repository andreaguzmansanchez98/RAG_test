// Efectos visuales. La página funciona igual sin este archivo.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Red de nodos en la portada: se conectan entre sí y con el cursor.
const canvas = document.getElementById("network");
const hero = canvas.parentElement;
const ctx = canvas.getContext("2d");
const mouse = { x: -999, y: -999 };
let nodes = [];
let heroVisible = true;

function resize() {
  canvas.width = hero.clientWidth;
  canvas.height = hero.clientHeight;
  const total = Math.min(90, Math.round((canvas.width * canvas.height) / 9000));
  nodes = Array.from({ length: total }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
  }));
  draw();
}

function link(a, b, max) {
  const distance = Math.hypot(a.x - b.x, a.y - b.y);
  if (distance >= max) return;
  ctx.strokeStyle = `rgba(127, 212, 223, ${0.35 * (1 - distance / max)})`;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nodes.forEach((node, i) => {
    ctx.fillStyle = "rgba(127, 212, 223, .6)";
    ctx.beginPath();
    ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
    ctx.fill();
    nodes.slice(i + 1).forEach((other) => link(node, other, 110));
    link(node, mouse, 170);
  });
}

function animate() {
  if (heroVisible) {
    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
      if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
    });
    draw();
  }
  requestAnimationFrame(animate);
}

hero.addEventListener("pointermove", (event) => {
  const box = canvas.getBoundingClientRect();
  mouse.x = event.clientX - box.left;
  mouse.y = event.clientY - box.top;
});
hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
// Se observa el tamaño de la portada porque cambia también al cambiar de idioma.
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; }).observe(hero);

if (!reduceMotion) {
  animate();

  // Texto que se escribe y se borra.
  const typed = document.getElementById("typed");
  const phrases = {
    en: ["Python", "Deep Learning", "Neural Networks", "Databricks", "Data Governance"],
    es: ["Python", "Deep Learning", "Redes neuronales", "Databricks", "Gobierno de datos"],
    fr: ["Python", "Deep Learning", "Réseaux de neurones", "Databricks", "Gouvernance des données"],
  };
  let index = 0;
  let length = 0;
  let deleting = false;
  (function type() {
    const list = phrases[document.documentElement.lang] ?? phrases.en;
    const phrase = list[index % list.length];
    length += deleting ? -1 : 1;
    typed.textContent = phrase.slice(0, length);
    let wait = deleting ? 40 : 90;
    if (!deleting && length >= phrase.length) {
      deleting = true;
      wait = 1500;
    } else if (deleting && length <= 0) {
      deleting = false;
      index += 1;
    }
    setTimeout(type, wait);
  })();

  // Cuenta desde cero hasta la cifra.
  function countUp(element) {
    const target = Number(element.dataset.count);
    const start = performance.now();
    (function step(now) {
      const progress = Math.min(Math.max((now - start) / 1200, 0), 1);
      element.textContent = Math.round(target * progress);
      if (progress < 1) requestAnimationFrame(step);
    })(start);
  }

  // Cada elemento aparece cuando entra en pantalla.
  const appear = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add("visible");
      target.querySelectorAll("[data-count]").forEach(countUp);
      appear.unobserve(target);
    });
  });
  document.querySelectorAll("main h2, .job, .stats li, .skills li, .timeline li, .faq details").forEach((element) => {
    element.classList.add("reveal");
    appear.observe(element);
  });
}
