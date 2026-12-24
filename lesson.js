const rulesIndex = modules.length - 1;
const order = [rulesIndex, ...Array.from({length:rulesIndex}, (_,i)=>i)];
const requested = new URLSearchParams(location.search).get("module");
const numeric = requested === null || requested === "rules" ? rulesIndex : Number(requested);
const index = Number.isInteger(numeric) && numeric >= 0 && numeric < modules.length ? numeric : rulesIndex;
const position = order.indexOf(index);
const lesson = modules[index];
const linkTo = i => "lesson.html?module=" + (i === rulesIndex ? "rules" : i);
document.title = lesson.title + " — American Youtube";
document.querySelector("#lesson-title").textContent = lesson.title;
document.querySelector("#lesson-number").textContent = String(position + 1).padStart(2, "0");
const nav = document.querySelector("#lesson-nav");
order.forEach((i, position) => {
  const item = modules[i];
  const link = document.createElement("a"); link.href = linkTo(i);
  if (i === index) { link.className = "current"; link.setAttribute("aria-current", "page"); }
  const number = document.createElement("span"); number.textContent = String(position + 1).padStart(2, "0");
  const title = document.createElement("b"); title.textContent = item.title;
  link.append(number, title); nav.append(link);
});
const article = document.querySelector("#lesson-article");
for (const text of lesson.article || (lesson.text ? [lesson.text] : [])) {
  const p = document.createElement("p"); p.textContent = text; article.append(p);
}
if (lesson.policyGuide) {
  const contents = document.createElement("nav"); contents.className = "lesson-toc"; contents.setAttribute("aria-label", "Разделы правил");
  lesson.policyGuide.forEach((group,i) => {
    const link = document.createElement("a"); link.href = "#policy-" + i; link.textContent = group.title; contents.append(link);
  });
  const checklistLink = document.createElement("a"); checklistLink.href = "#policy-checklist"; checklistLink.textContent = "Проверка перед публикацией"; contents.append(checklistLink);
  document.querySelector("#lesson-toc").append(contents);
  lesson.policyGuide.forEach((group,i) => {
    const section = document.createElement("section"); section.className = "policy-group"; section.id = "policy-" + i;
    const label = document.createElement("span"); label.className = "guide-number"; label.textContent = "Раздел " + (i+1);
    const heading = document.createElement("h2"); heading.textContent = group.title; section.append(label, heading);
    for (const topic of group.topics) {
      const detail = document.createElement("details"); detail.className = "policy-topic";
      const summary = document.createElement("summary");
      const title = document.createElement("strong"); title.textContent = topic.title;
      const tag = document.createElement("span"); tag.className = "type-tag"; tag.textContent = topic.tag;
      summary.append(title, tag); detail.append(summary);
      const text = document.createElement("p"); text.textContent = topic.text; detail.append(text);
      const links = document.createElement("div"); links.className = "method-links";
      for (const [name,url] of topic.links) {
        const a = document.createElement("a"); a.href = url; a.textContent = name; a.target = "_blank"; a.rel = "noopener noreferrer"; links.append(a);
      }
      detail.append(links); section.append(detail);
    }
    article.append(section);
  });
  const checklist = document.createElement("section"); checklist.className = "policy-group"; checklist.id = "policy-checklist";
  const heading = document.createElement("h2"); heading.textContent = "Проверка перед публикацией"; checklist.append(heading);
  const list = document.createElement("ul"); list.className = "policy-checklist";
  const tasks = ["Проверил права на видео, музыку и картинки.","Название и превью соответствуют ролику.","Добавил свою работу и проверил факты.","Указал аудиторию и при необходимости отметил использование ИИ и рекламу.","Проверил ссылки и правила монетизации."];
  tasks.forEach((task,i) => {
    const li = document.createElement("li"), label = document.createElement("label"), box = document.createElement("input");
    box.type = "checkbox"; const key = "american-youtube-policy-check-" + i;
    try { box.checked = localStorage.getItem(key) === "1"; } catch {}
    box.addEventListener("change", () => { try { localStorage.setItem(key, box.checked ? "1" : "0"); } catch {} });
    const caption = document.createElement("span"); caption.textContent = task; label.append(box, caption); li.append(label); list.append(li);
  });
  checklist.append(list); article.append(checklist);
}
if (lesson.pending) {
  document.querySelector("#lesson-kind").textContent = "Блок программы";
  const notice = document.createElement("div"); notice.className = "pending-note";
  const heading = document.createElement("h2"); heading.textContent = "Материал готовится";
  const text = document.createElement("p"); text.textContent = "Содержание этого блока будет добавлено позже.";
  notice.append(heading, text); article.append(notice);
}
function renderResourceCards(items, headingText, id) {
  const section = document.createElement("section"); section.className = "analysis-topics resource-cards"; section.id = id;
  const heading = document.createElement("h2"); heading.textContent = headingText; section.append(heading);
  const grid = document.createElement("div"); grid.className = "type-list";
  for (const item of items) {
    const card = document.createElement("div"); card.className = "type-card";
    const tag = document.createElement("span"); tag.className = "type-tag"; tag.textContent = item.tag;
    const title = document.createElement("h3"); title.textContent = item.title;
    const text = document.createElement("p"); text.textContent = item.text;
    const link = document.createElement("a"); link.className = "topic-link";
    if (item.url) {
      link.href = item.url; link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "Открыть сайт";
    } else {
      link.href = "#lesson-section-" + item.step; link.textContent = "Подробнее";
    }
    card.append(tag, title, text, link); grid.append(card);
  }
  section.append(grid); article.append(section);
}
if (lesson.conceptCards) renderResourceCards(lesson.conceptCards, lesson.conceptHeading || "Основные понятия", "concepts");
if (lesson.toolCards && !lesson.toolsAfter) renderResourceCards(lesson.toolCards, "Инструменты", "tools");
if (lesson.analysisGuide) {
  const guide = document.createElement("section"); guide.className = "niche-guide analysis-guide"; guide.id = "analysis-criteria";
  const heading = document.createElement("h2"); heading.textContent = lesson.guideHeading || "Критерии анализа"; guide.append(heading);
  const grid = document.createElement("div"); grid.className = "rule-grid";
  lesson.analysisGuide.forEach((item, i) => {
    const card = document.createElement("div"); card.className = "rule-card" + (i === 0 ? " rule-featured" : "");
    const number = document.createElement("span"); number.className = "guide-number";
    number.textContent = "Ориентир " + (i + 1);
    const title = document.createElement("h3"); title.textContent = item.title;
    const text = document.createElement("p"); text.textContent = item.text;
    card.append(number, title, text);
    if (item.metric) {
      const metric = document.createElement("div"); metric.className = "rule-metric";
      const value = document.createElement("strong"); value.textContent = item.metric;
      const label = document.createElement("span"); label.textContent = item.label;
      metric.append(value, label); card.append(metric);
    }
    grid.append(card);
  });
  guide.append(grid); article.append(guide);
}
if (lesson.analysisTopics) {
  const topics = document.createElement("section"); topics.className = "analysis-topics"; topics.id = "analysis-topics";
  const heading = document.createElement("h2"); heading.textContent = "Что изучать"; topics.append(heading);
  const grid = document.createElement("div"); grid.className = "type-list";
  for (const item of lesson.analysisTopics) {
    const card = document.createElement("div"); card.className = "type-card";
    const tag = document.createElement("span"); tag.className = "type-tag"; tag.textContent = item.tag;
    const title = document.createElement("h3"); title.textContent = item.title;
    const text = document.createElement("p"); text.textContent = item.text;
    const link = document.createElement("a"); link.className = "topic-link";
    link.href = "#analysis-step-" + item.step; link.textContent = "Подробнее";
    card.append(tag, title, text, link); grid.append(card);
  }
  topics.append(grid); article.append(topics);
}
(lesson.methods || []).forEach((method, i) => {
  const section = document.createElement("section"); section.className = "lesson-method";
  if (index === 1) section.id = "analysis-step-" + i;
  if (index > 1) section.id = "lesson-section-" + i;
  if (i === 0 && index === 0) section.id = "methods";
  const title = document.createElement("h2"); title.textContent = (i + 1) + ". " + method.title; section.append(title);
  for (const text of method.paragraphs) {
    const p = document.createElement("p"); p.textContent = text; section.append(p);
  }
  if (method.steps) {
    const list = document.createElement("ol"); list.className = "lesson-steps";
    for (const text of method.steps) {
      const item = document.createElement("li"); item.textContent = text; list.append(item);
    }
    section.append(list);
  }
  if (method.prompt) {
    const box = document.createElement("div"); box.className = "prompt-box";
    const label = document.createElement("strong"); label.textContent = "Промпт для нейронки";
    const input = document.createElement("textarea"); input.readOnly = true;
    input.value = method.prompt; input.setAttribute("aria-label", "Промпт для нейронки");
    const button = document.createElement("button"); button.type = "button"; button.textContent = "Скопировать промпт";
    const status = document.createElement("small"); status.setAttribute("role", "status");
    button.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(input.value); status.textContent = "Скопировано"; }
      catch { input.focus(); input.select(); status.textContent = "Текст выделен. Нажмите Ctrl+C."; }
    });
    box.append(label, input, button, status); section.append(box);
  }
  if (method.links) {
    const links = document.createElement("div"); links.className = "method-links";
    for (const [name, url] of method.links) {
      const a = document.createElement("a"); a.textContent = name; a.href = url;
      a.target = "_blank"; a.rel = "noopener noreferrer"; links.append(a);
    }
    section.append(links);
  }
  if (method.note) {
    const note = document.createElement("aside"); note.className = "lesson-note";
    const heading = document.createElement("strong"); heading.textContent = method.note.title;
    const text = document.createElement("p"); text.textContent = method.note.text;
    const [name, url] = method.note.link, link = document.createElement("a"); link.className = "topic-link"; link.textContent = name; link.href = url;
    if (url.startsWith("http")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    note.append(heading, text, link);
    if (method.note.extra) {
      const more = document.createElement("a"); more.className = "topic-link"; more.textContent = method.note.extra[0]; more.href = method.note.extra[1];
      if (method.note.extra[1].startsWith("http")) { more.target = "_blank"; more.rel = "noopener noreferrer"; }
      note.append(more);
    }
    section.append(note);
  }
  article.append(section);
});
if (lesson.toolCards && lesson.toolsAfter) renderResourceCards(lesson.toolCards, "Нейросети для YouTube", "tools");
if (index === 1 && lesson.methods) {
  const contents = document.createElement("nav"); contents.className = "lesson-toc";
  contents.setAttribute("aria-label", "Содержание урока");
  for (const [id, label] of [["analysis-criteria","Критерии"],["analysis-topics","Что изучать"]]) {
    const link = document.createElement("a"); link.href = "#" + id; link.textContent = label; contents.append(link);
  }
  for (const [i, method] of lesson.methods.entries()) {
    const link = document.createElement("a"); link.href = "#analysis-step-" + i;
    link.textContent = method.title; contents.append(link);
  }
  document.querySelector("#lesson-toc").append(contents);
}
if (index > 1 && lesson.methods) {
  const contents = document.createElement("nav"); contents.className = "lesson-toc"; contents.setAttribute("aria-label", "Содержание урока");
  const entries = [...(lesson.conceptCards ? [["concepts",lesson.conceptHeading || "Основные понятия"]] : []), ...(lesson.toolCards && !lesson.toolsAfter ? [["tools","Инструменты"]] : []), ...(lesson.analysisGuide ? [["analysis-criteria",lesson.guideHeading || "Критерии"]] : []), ...(lesson.methods || []).map((method,i)=>["lesson-section-"+i,method.title]), ...(lesson.toolsAfter ? [["tools","Нейросети"]] : [])];
  for (const [id,label] of entries) {
    const link = document.createElement("a"); link.href = "#" + id; link.textContent = label; contents.append(link);
  }
  document.querySelector("#lesson-toc").append(contents);
}
if (lesson.nicheGuide) {
  function addLink(parent, entry) {
    if (!entry.link) return;
    const link = document.createElement("a"); link.textContent = entry.link[0];
    link.href = entry.link[1]; link.target = "_blank"; link.rel = "noopener noreferrer";
    const links = document.createElement("div"); links.className = "method-links"; links.append(link); parent.append(links);
  }
  const guide = document.createElement("section"); guide.className = "niche-guide"; guide.id = "criteria";
  const heading = document.createElement("h2"); heading.textContent = "Критерии ниши"; guide.append(heading);
  const rules = document.createElement("div"); rules.className = "rule-grid";
  for (const [i, rule] of lesson.nicheGuide.rules.entries()) {
    const card = document.createElement("div"); card.className = "rule-card" + (i === 0 ? " rule-featured" : "");
    const number = document.createElement("span"); number.className = "guide-number"; number.textContent = "Правило " + (i + 1);
    const title = document.createElement("h3"); title.textContent = rule.title;
    const text = document.createElement("p"); text.textContent = rule.text;
    card.append(number, title, text); addLink(card, rule);
    if (rule.metric) {
      const visual = document.createElement("div"); visual.className = "rule-metric";
      const value = document.createElement("strong"); value.textContent = rule.metric;
      const label = document.createElement("span"); label.textContent = rule.label;
      visual.append(value, label);
      if (i === 0) {
        const bars = document.createElement("div"); bars.className = "rule-bars";
        bars.setAttribute("aria-label", "7 из 10 роликов");
        for (let j = 0; j < 10; j++) { const bar = document.createElement("i"); if (j < 7) bar.className = "hit"; bars.append(bar); }
        visual.append(bars);
      }
      card.append(visual);
    }
    rules.append(card);
  }
  guide.append(rules);
  const typeHeading = document.createElement("h2"); typeHeading.id = "types"; typeHeading.textContent = "Типы ниш"; guide.append(typeHeading);
  const intro = document.createElement("p"); intro.textContent = "Сравните ниши по продолжительности интереса и запасу тем для видео."; guide.append(intro);
  const types = document.createElement("div"); types.className = "type-list";
  for (const type of lesson.nicheGuide.types) {
    const card = document.createElement("div"); card.className = "type-card";
    const tag = document.createElement("span"); tag.className = "type-tag"; tag.textContent = type.tag;
    const title = document.createElement("h3"); title.textContent = type.name;
    const text = document.createElement("p"); text.textContent = type.text;
    card.append(tag, title, text); addLink(card, type); types.append(card);
  }
  guide.append(types); article.append(guide);
  const contents = document.createElement("nav"); contents.className = "lesson-toc"; contents.setAttribute("aria-label", "Содержание урока");
  for (const [id, label] of [["methods","Способы поиска"],["criteria","Критерии"],["types","Типы ниш"],["homework","Домашнее задание"]]) {
    const link = document.createElement("a"); link.href = "#" + id; link.textContent = label; contents.append(link);
  }
  document.querySelector("#lesson-toc").append(contents);
}
document.querySelector("#homework").hidden = index !== 0;
document.querySelector("#practice-tasks").hidden = index === 0 || !lesson.items;
if (index !== 0 && lesson.items) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("american-youtube-tasks-v1") || "{}"); } catch {}
  const list = document.querySelector("#modal-list"), progress = document.querySelector("#task-progress");
  function update() {
    progress.textContent = lesson.items.filter((_,i) => saved[index + ":" + i]).length + " из " + lesson.items.length;
  }
  lesson.items.forEach((text, i) => {
    const li = document.createElement("li"), label = document.createElement("label");
    const box = document.createElement("input"), caption = document.createElement("span");
    const key = index + ":" + i; box.type = "checkbox"; box.checked = Boolean(saved[key]); caption.textContent = text;
    box.addEventListener("change", () => {
      saved[key] = box.checked;
      try { localStorage.setItem("american-youtube-tasks-v1", JSON.stringify(saved)); } catch {}
      update();
    });
    label.append(box, caption); li.append(label); list.append(li);
  });
  update();
}
const prev = document.querySelector("#prev-lesson"), next = document.querySelector("#next-lesson");
prev.href = position > 0 ? linkTo(order[position - 1]) : "index.html#program";
prev.textContent = position > 0 ? "Предыдущий блок" : "К программе";
next.href = position < order.length - 1 ? linkTo(order[position + 1]) : "index.html#program";
next.textContent = position < order.length - 1 ? "Следующий блок" : "К программе";
const homeworkForm = document.querySelector("#homework-form");
const reviewButton = document.querySelector("#review-button");
const reviewStatus = document.querySelector("#review-status");
const reviewResult = document.querySelector("#review-result");
const channelInput = homeworkForm.elements.channel;
try { channelInput.value = localStorage.getItem("american-youtube-channel-draft") || ""; } catch {}
channelInput.addEventListener("input", () => {
  try { localStorage.setItem("american-youtube-channel-draft", channelInput.value); } catch {}
  reviewResult.hidden = true;
});
function reviewUnavailable() {
  homeworkForm.hidden = true; reviewResult.hidden = true;
  document.querySelector("#review-offline").hidden = false;
}
async function checkConnection() {
  if (!["http:", "https:"].includes(location.protocol)) { reviewUnavailable(); return; }
  try {
    const response = await fetch("/api/status");
    if (!response.ok) throw Error();
    const status = await response.json();
    reviewButton.disabled = !status.youtubeConfigured;
    reviewStatus.textContent = !status.youtubeConfigured ? "На сервере не настроен ключ YouTube Data API." :
      status.aiConfigured ? "Готово к проверке данных и получению ИИ-отзыва Gemini." : "Доступна проверка данных YouTube. Для ИИ-отзыва нужен ключ Gemini.";
  } catch { reviewUnavailable(); }
}
if (index === 0) checkConnection();
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}
const formatNumber = n => n == null ? "скрыто" : new Intl.NumberFormat("ru-RU").format(n);
function renderReview(result) {
  const c = result.channel;
  reviewResult.replaceChildren();
  const title = element("h3", c.title);
  const channelLink = element("a", "Открыть канал");
  channelLink.href = "https://www.youtube.com/channel/" + encodeURIComponent(c.id);
  channelLink.target = "_blank"; channelLink.rel = "noopener noreferrer";
  reviewResult.append(title, channelLink);
  const metrics = element("div", null, "review-metrics");
  for (const [label, value] of [
    ["Подписчики", formatNumber(c.subscribers)],
    ["До 5 000", c.small == null ? "Нет данных" : c.small ? "Да" : "Нет"],
    ["Просмотры ≥ 2×", c.doubleCount == null ? "Нет данных" : c.doubleCount + " из " + c.videos.length],
    ["Правило 7/10", c.sevenOfTen == null ? "Недостаточно данных" : c.sevenOfTen ? "Выполнено" : "Не выполнено"],
    ["За 14 дней", c.recentCount + " роликов"],
    ["Свежих с просмотрами > подписчиков", c.recentAbove == null ? "Нет данных" : String(c.recentAbove)]
  ]) {
    const card = element("div", null, "review-metric");
    card.append(element("span", label), element("strong", value)); metrics.append(card);
  }
  reviewResult.append(metrics, element("p", "YouTube округляет число подписчиков. Монетизация и перспективность всей ниши требуют отдельной проверки.", "review-note"));
  const list = element("ul", null, "review-videos");
  for (const video of c.videos) {
    const li = element("li");
    const link = element("a", video.title); link.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(video.id);
    link.target = "_blank"; link.rel = "noopener noreferrer";
    li.append(link, element("small", formatNumber(video.views) + " просмотров · " + (video.publishedAt ? new Date(video.publishedAt).toLocaleDateString("ru-RU") : "дата неизвестна")));
    list.append(li);
  }
  reviewResult.append(element("h4", "Последние публикации"), list);
  if (result.feedback) {
    const feedback = result.feedback;
    reviewResult.append(element("h3", "Отзыв ИИ"), element("p", feedback.summary));
    for (const [label, values] of [["Сильные стороны", feedback.strengths], ["Что проверить", feedback.improvements]]) {
      const ul = element("ul"); for (const value of values) ul.append(element("li", value));
      reviewResult.append(element("strong", label), ul);
    }
    reviewResult.append(element("p", "Следующий шаг. " + feedback.next_step));
  }
  if (result.warning) reviewResult.append(element("p", result.warning, "review-note"));
  reviewResult.hidden = false;
}
homeworkForm.addEventListener("submit", async event => {
  event.preventDefault();
  const url = channelInput.value.trim();
  if (!url) return;
  reviewButton.disabled = true; reviewResult.hidden = true;
  reviewStatus.textContent = "Получаем данные канала…";
  try {
    const response = await fetch("/api/review", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url})});
    const result = await response.json();
    if (!response.ok) throw Error(result.error || "Проверка не удалась.");
    renderReview(result); reviewStatus.textContent = "Проверка завершена.";
  } catch (error) { reviewStatus.textContent = error.message || "Проверка не удалась."; }
  finally { reviewButton.disabled = false; }
});

if (location.hash.length > 1) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"}));
}
