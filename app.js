const cards = document.querySelector("#cards"), done = doneBlocks();
blockOrder.forEach((i,position) => {
  const block = modules[i], id = blockId(i), card = document.createElement("a");
  card.href = "lesson.html?module="+id;
  card.className = "card"+(block.pending ? " off" : "")+(position < 2 || position > 9 ? " big" : "");
  card.innerHTML = blockIcon(i)+"<small></small><b></b>";
  card.querySelector("small").textContent = "Блок "+(position+1)+(block.pending ? ", скоро" : "");
  card.querySelector("b").textContent = block.title;
  if (done[id]) card.insertAdjacentHTML("beforeend",'<span class="done-tag">Пройдено</span>');
  cards.append(card);
});
const firstLeft = blockOrder.find(i => !modules[i].pending && !done[blockId(i)]);
document.querySelectorAll("[data-open]").forEach(b => {
  if (Object.keys(done).length && firstLeft !== undefined) b.textContent = "Продолжить обучение";
  b.href = "lesson.html?module="+blockId(firstLeft ?? blockOrder[0]);
});
cards.addEventListener("pointermove", e => {
  const card = e.target.closest(".card"); if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--x",e.clientX-r.left+"px"); card.style.setProperty("--y",e.clientY-r.top+"px");
});


document.querySelector("#hero").classList.toggle("no-gl",!startLogo(document.querySelector("#logo3d")));
const menu = document.querySelector(".menu"), nav = document.querySelector("#navlinks");
const toggleMenu = open => { nav.classList.toggle("show",open); menu.setAttribute("aria-expanded",String(open)); };
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("show")));
nav.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });
