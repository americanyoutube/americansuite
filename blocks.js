// Иконки блоков и отметки «Пройдено». Общий файл для главной и уроков.
const blockIcons = {
  "rules": "<path d=\"M50 12l24 9v17c0 15-10 24-24 31-14-7-24-16-24-31V21z\"/><path d=\"M39 39l8 8 15-18\" stroke=\"var(--red)\"/>",
  "0": "<g transform=\"translate(10 0)\"><circle cx=\"40\" cy=\"40\" r=\"22\"/><circle cx=\"40\" cy=\"40\" r=\"7\" fill=\"var(--red)\" stroke=\"none\"/><path d=\"M40 10v14M40 56v14M10 40h14M56 40h14\"/></g>",
  "1": "<g transform=\"translate(10 0)\"><path d=\"M13 64h55M19 54l15-18 12 9 19-25\"/><circle cx=\"34\" cy=\"36\" r=\"3\"/><circle cx=\"65\" cy=\"20\" r=\"3\"/></g>",
  "2": "<g transform=\"translate(10 0)\"><rect x=\"14\" y=\"18\" width=\"52\" height=\"44\" rx=\"8\"/><path d=\"M14 29h52M24 24h4M34 24h4M29 43l-6 5 6 5m22-10 6 5-6 5m-8-13-6 16\"/></g>",
  "3": "<g transform=\"translate(10 0)\"><rect x=\"13\" y=\"19\" width=\"54\" height=\"42\" rx=\"8\"/><path d=\"M13 30h54m-43-6h5\"/><path d=\"M34 38l15 8-15 9z\" fill=\"var(--red)\" stroke=\"none\"/></g>",
  "4": "<g transform=\"translate(10 0)\"><rect x=\"15\" y=\"15\" width=\"50\" height=\"50\" rx=\"7\"/><path d=\"M25 29h30M25 40h20M25 51h25\"/><circle cx=\"55\" cy=\"51\" r=\"5\" fill=\"var(--red)\" stroke=\"none\"/></g>",
  "5": "<g transform=\"translate(10 0)\"><rect x=\"13\" y=\"19\" width=\"48\" height=\"39\" rx=\"7\"/><path d=\"M61 29l8-5v29l-8-5\"/><path d=\"M31 30l15 9-15 9z\" fill=\"var(--red)\" stroke=\"none\"/></g>",
  "6": "<g transform=\"translate(10 0)\"><rect x=\"13\" y=\"18\" width=\"54\" height=\"43\" rx=\"7\"/><path d=\"M17 53l15-17 11 11 9-10 12 16\"/><circle cx=\"51\" cy=\"29\" r=\"5\" fill=\"var(--red)\" stroke=\"none\"/></g>",
  "7": "<g transform=\"translate(10 0)\"><circle cx=\"34\" cy=\"34\" r=\"19\"/><path d=\"M48 48l18 18m-43-32h22m-11-11v22\"/></g>",
  "8": "<g transform=\"translate(10 0)\"><path d=\"M16 53v10h48V53M40 49V16m-13 13 13-13 13 13\"/></g>",
  "9": "<g transform=\"translate(10 0)\"><path d=\"M15 64h53M22 58V42m15 16V31m15 27V21m14 37V14\"/><path d=\"M20 33l16-10 14 2 17-14\" stroke=\"var(--red)\"/></g>",
  "10": "<g transform=\"translate(10 0)\"><circle cx=\"40\" cy=\"40\" r=\"26\"/><path d=\"M48 27c-4-5-17-4-17 3 0 9 19 6 19 15 0 9-14 11-21 4m11-28v38\"/></g>"
};
const blockOrder = [modules.length-1, ...Array.from({length:modules.length-1},(_,i)=>i)];
const blockId = i => i === modules.length-1 ? "rules" : String(i);
function doneBlocks() { try { return JSON.parse(localStorage.getItem("american-youtube-done-v1") || "{}"); } catch { return {}; } }
function setDone(id,on) { const d = doneBlocks(); if (on) d[id] = 1; else delete d[id]; try { localStorage.setItem("american-youtube-done-v1",JSON.stringify(d)); } catch {} }
const blockIcon = i => `<svg class="icon" viewBox="10 4 80 72" aria-hidden="true">${blockIcons[blockId(i)]}</svg>`;
