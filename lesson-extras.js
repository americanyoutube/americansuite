// Оформление урока: иконка, отметка «Пройдено», подсветка раздела в оглавлении.
(() => {
  const id = blockId(index), number = position+1, hero = document.querySelector("#lesson-hero");
  hero.classList.toggle("blank",Boolean(lesson.pending));
  document.querySelector("#lesson-number").textContent = number+" из "+order.length;
  const medal = document.querySelector("#lesson-medal"); medal.innerHTML = blockIcon(index);
  const links = [...document.querySelectorAll("#lesson-nav a")], button = document.querySelector("#done-button");
  links.forEach((a,p) => { a.firstChild.textContent = p+1; if (modules[order[p]].pending) a.classList.add("soon"); });
  const current = links[position], navBox = current.parentElement;
  if (navBox.scrollWidth > navBox.clientWidth) navBox.scrollLeft = current.offsetLeft-navBox.offsetLeft-16;
  function paint(fresh) {
    const done = doneBlocks(), on = Boolean(done[id]);
    links.forEach((a,p) => a.classList.toggle("done",Boolean(done[blockId(order[p])])));
    button.textContent = on ? "Снять отметку" : "Отметить блок пройденным"; button.classList.toggle("on",on);
    medal.classList.toggle("on",on); medal.classList.toggle("hit",on && fresh);
  }
  button.hidden = Boolean(lesson.pending);
  button.addEventListener("click", () => { const on = !doneBlocks()[id]; setDone(id,on); paint(on); if (on) { hero.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",block:"end"}); setTimeout(() => document.querySelector("#next-lesson").click(), 700); } });
  paint(false);
  const toc = [...document.querySelectorAll(".lesson-toc a")], seen = new Map(toc.map(a => [document.getElementById(a.getAttribute("href").slice(1)),a]));
  const watch = new IntersectionObserver(items => items.forEach(e => {
    if (e.isIntersecting) { toc.forEach(a => a.classList.remove("here")); seen.get(e.target)?.classList.add("here"); }
  }),{rootMargin:"-20% 0px -70% 0px"});
  seen.forEach((_,el) => { if (el) watch.observe(el); });
})();
