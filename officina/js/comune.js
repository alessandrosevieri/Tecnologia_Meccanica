// Pezzi comuni alle missioni. La memoria usa il prefisso «tecmec.» per non mescolarsi con gli altri siti, che hanno lo stesso indirizzo di base.
export const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const num = (x, d = 0) => (+x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: Math.abs(x) >= 10000 });
export const memoria = pre => ({ leggi(k, d) { try { return JSON.parse(localStorage.getItem('tecmec.' + pre + k)) ?? d; } catch { return d; } }, scrivi(k, v) { try { localStorage.setItem('tecmec.' + pre + k, JSON.stringify(v)); } catch { /* memoria non disponibile */ } } });
export const dito = () => matchMedia('(pointer:coarse)').matches;
let avT; export function avvisa(t, ms = 3800) { const a = $('#avviso'); dispatchEvent(new CustomEvent('tm-avviso', { detail: t })); a.textContent = t; a.classList.toggle('su', !!t); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('su'), ms); }
export function foglio(h, largo) { const f = $('#foglio'); $('#foglioC').innerHTML = h; f.classList.toggle('largo', !!largo); if (!f.open) f.showModal(); f.scrollTop = 0; }
