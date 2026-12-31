(() => {
const C = window.CARTA, B = window.BAJONAZO, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const soles = n => `S/ ${Number.isInteger(n) ? n : n.toFixed(2)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const suave = () => !matchMedia('(prefers-reduced-motion:reduce)').matches;
const LL = 'bajonazo3-pedido';

/* ---------- productos sueltos ---------- */
const PROD = {};
const alta = (id, nombre, precio) => (PROD[id] = { nombre, precio }, id);
const slug = s => s.normalize('NFD').replace(/[^\w]+/g, '').toLowerCase();
const boton = (id, txt) => `<button class="mas" type="button" data-mas="${id}" aria-label="Anotar ${esc(PROD[id].nombre)}, ${soles(PROD[id].precio)}">${txt}</button>`;
$$('[data-lista]').forEach(ul => {
  ul.innerHTML = ul.dataset.lista.split(',').flatMap(k => C[k]).sort((a, b) => ul.dataset.lista === 'salchipapas' ? a.precio - b.precio : 0).map(p => {
    const id = slug(p.nombre);
    const b = p.jarra
      ? `<div class="par">${boton(alta(id + '-jarra', p.nombre + ' (jarra)', p.jarra), 'Jarra ' + soles(p.jarra))}${boton(alta(id + '-vaso', p.nombre + ' (vaso)', p.vaso), 'Vaso ' + soles(p.vaso))}</div>`
      : boton(alta(id, p.nombre, p.precio), soles(p.precio));
    return `<li${ul.dataset.lista === 'salchipapas' ? ` style="--t:${((p.precio - 14.9) / 10).toFixed(2)}"` : ''}><div><strong>${esc(p.nombre)}</strong>${p.nuevo ? '<em>Nuevo</em>' : ''}</div>${p.descripcion ? `<p>${esc(p.descripcion)}</p>` : ''}${b}</li>`;
  }).join('');
});

/* ---------- alitas ---------- */
let tam = 2, sab = [];
const COLOR = ['#f9b823', '#f8a324', '#f58a25', '#f26f26', '#ef4e27', '#ec2c28'];
const MUESTRA = ['bbq', 'acevichada-media', 'parrillera', 'mango', 'teriyaki', 'rocoto', 'honey-mustard', 'crispy', 'al-olivo', 'ajo-parmesano'];
const ruma = $('[data-ruma]'), nombre = $('[data-nombre]');
ruma.innerHTML = '<img alt="">'.repeat(50); const alas = [...ruma.children];
$('[data-marcas]').innerHTML = C.alitas.map((a, i) => `<button type="button" data-nivel="${i}" aria-label="${a.nombre}, ${a.alas} alas">${a.alas}</button>`).join('');
const azar = i => ((Math.sin(i * 127.1 + 3) * 43758.5) % 1 + 1) % 1;
/* La ruma muestra la cantidad exacta de alas, con los sabores elegidos */
function pila() {
  const n = C.alitas[tam].alas, W = ruma.clientWidth, H = ruma.clientHeight; if (!W) return;
  let base = 1; while (base * (base + 1) / 2 < n) base++;
  let filas = 0; for (let q = n, f = base; q > 0; q -= f--) filas++;
  const w = Math.min(W * .3, H * .5, 200), paso = Math.min(w * .74, (W - w * 1.08) / Math.max(base - 1, 1)), sube = Math.min(w * .46, (H - w * .76) / Math.max(filas - 1, 1));
  ruma.style.setProperty('--w', w + 'px');
  const usa = sab.length ? sab : MUESTRA.slice(0, C.alitas[tam].max_sabores);
  let f = 0, col = 0, cupo = base, quedan = n;
  alas.forEach((im, i) => {
    if (i >= n) { im.style.opacity = 0; im.style.transform = `translate(${W / 2}px,${-H - w}px)`; return; }
    const enFila = Math.min(cupo, quedan), x = W / 2 - w / 2 + (col - (enFila - 1) / 2) * paso + (azar(i) - .5) * w * .1;
    const src = `img/s/${usa[i < usa.length ? i : Math.floor(azar(i + 200) * usa.length)]}.webp`; if (im.getAttribute('src') !== src) im.src = src;
    im.style.opacity = 1; im.style.transitionDelay = `${Math.min(i * 9, 330)}ms`;
    im.style.transform = `translate(${x}px,${-f * sube + w * .03}px) rotate(${(azar(i + 60) - .5) * 44}deg)`;
    if (++col >= enFila) { quedan -= enFila; cupo--; f++; col = 0; }
  });
}
function titula() {
  const W = nombre.clientWidth, c = document.createElement('p'); if (!W) return;
  c.className = 'nombre'; c.style.cssText = 'position:absolute;visibility:hidden;display:inline-block;height:auto;transition:none;font-size:100px'; c.textContent = C.alitas[tam].nombre; nombre.after(c);
  const real = c.getBoundingClientRect().width; c.remove();
  nombre.style.fontSize = Math.min(W * [.16, .185, .21, .235, .27, .31][tam], W * 97 / real) + 'px';
}
$('[data-sabores]').innerHTML = C.sabores.map(s => `<label class="sab"><input type="checkbox" value="${s.id}"><img src="img/s/${s.id}.webp" alt="" loading="lazy"><span>${s.nombre}</span></label>`).join('');
const nomSab = id => C.sabores.find(s => s.id === id).nombre;
const di = t => { $('[data-aviso]').textContent = ''; setTimeout(() => $('[data-aviso]').textContent = t, 40); };
function pintaAlitas() {
  const a = C.alitas[tam], lim = `hasta ${a.max_sabores} ${a.max_sabores > 1 ? 'sabores' : 'sabor'}`, r = $('[data-hambre]');
  $('[data-medidor]').style.setProperty('--c', COLOR[tam]); nombre.textContent = a.nombre; $('[data-precio]').textContent = soles(a.precio); $('[data-alas]').textContent = `${a.alas} alas, ${lim}`;
  r.value = tam; r.setAttribute('aria-valuetext', `${a.nombre}: ${a.alas} alas, ${soles(a.precio)}, ${lim}`);
  $$('[data-nivel]').forEach((b, i) => b.setAttribute('aria-pressed', i === tam)); titula(); pila();
  $$('.sab input').forEach(i => i.parentNode.classList.toggle('si', i.checked = sab.includes(i.value)));
  $('[data-cuenta]').textContent = `${sab.length} de ${a.max_sabores}`;
  $('[data-sabores]').classList.toggle('lleno', sab.length >= a.max_sabores && a.max_sabores > 1);
  $('[data-resumen]').textContent = sab.length ? `${a.nombre}, ${a.alas} alas: ${sab.map(nomSab).join(', ')}.` : `${a.nombre}, ${a.alas} alas. Elige al menos un sabor.`;
  const b = $('[data-sale]'); b.setAttribute('aria-disabled', !sab.length); b.textContent = `Anotar ${soles(a.precio)}`;
}
const mide = n => { if (n === tam) return; tam = n; sab = sab.slice(0, C.alitas[n].max_sabores); pintaAlitas(); };
$('[data-hambre]').addEventListener('input', e => mide(+e.target.value));
$('[data-marcas]').addEventListener('click', e => { const m = e.target.closest('[data-nivel]'); if (m) mide(+m.dataset.nivel); });
$('[data-sabores]').addEventListener('change', e => {
  const id = e.target.value, max = C.alitas[tam].max_sabores;
  if (!e.target.checked) sab = sab.filter(s => s !== id);
  else if (max === 1) sab = [id];
  else if (sab.length < max) sab.push(id);
  else di(`${C.alitas[tam].nombre} lleva hasta ${max} sabores. Quita uno para cambiarlo.`);
  pintaAlitas();
});
$('[data-sale]').addEventListener('click', () => {
  if (!sab.length) { di('Elige al menos un sabor.'); $('.sab input').focus(); return; }
  const a = C.alitas[tam];
  suma({ id: `a${tam}:${[...sab].sort()}`, nombre: `${a.nombre} (${a.alas} alas)`, precio: a.precio, det: sab.map(nomSab).join(', ') });
  sab = []; pintaAlitas();
});

/* ---------- pedido ---------- */
let lineas = [], nueva = null;
// Un pedido guardado vuelve con los nombres y precios de la carta actual; lo que ya no existe se quita.
const alDia = l => {
  if (!l || !Number.isInteger(l.cant) || l.cant < 1) return null;
  const id = String(l.id), m = id.match(/^a(\d):(.+)$/);
  if (!m) return Object.prototype.hasOwnProperty.call(PROD, id) ? { id, ...PROD[id], cant: l.cant } : null;
  const a = C.alitas[m[1]], ids = m[2].split(',');
  if (!a || ids.length > a.max_sabores || !ids.every(x => C.sabores.some(s => s.id === x))) return null;
  return { id, nombre: `${a.nombre} (${a.alas} alas)`, precio: a.precio, det: ids.map(nomSab).join(', '), cant: l.cant };
};
try { lineas = JSON.parse(localStorage.getItem(LL)).map(alDia).filter(Boolean); } catch {}
const total = () => lineas.reduce((t, l) => t + l.precio * l.cant, 0);
function suma(p) {
  const l = lineas.find(x => x.id === p.id);
  l ? l.cant++ : lineas.push({ ...p, cant: 1 });
  nueva = p.id; otra(); pinta(); di(`${p.nombre} anotado. Total ${soles(total())}.`);
  const a = $('[data-asoma]'); a.classList.remove('salta'); void a.offsetWidth; a.classList.add('salta');
}
function pinta() {
  try { localStorage.setItem(LL, JSON.stringify(lineas)); } catch {}
  const n = lineas.reduce((t, l) => t + l.cant, 0);
  $('[data-lineas]').innerHTML = lineas.map((l, i) => `<li class="${l.id === nueva ? 'nueva' : ''}"><span>${l.cant}</span><b>${esc(l.nombre)}</b><span>${soles(l.precio * l.cant)}</span>${l.det ? `<small>${esc(l.det)}</small>` : ''}<span class="cant"><button type="button" data-q="-1" data-i="${i}" aria-label="Quitar uno: ${esc(l.nombre)}">−</button><button type="button" data-q="1" data-i="${i}" aria-label="Agregar uno: ${esc(l.nombre)}">+</button></span></li>`).join('');
  nueva = null;
  $$('[data-total]').forEach(e => e.textContent = soles(total()));
  $('[data-vacia]').hidden = n > 0; $('[data-form]').hidden = !n;
  $('[data-asoma]').hidden = !n; document.body.classList.toggle('tiene-pedido', n > 0); $('[data-asoma-txt]').textContent = `Ver mi pedido (${n})`;
  $$('[data-mas]').forEach(b => b.classList.toggle('ya', lineas.some(l => l.id === b.dataset.mas)));
}
document.addEventListener('click', e => {
  const m = e.target.closest('[data-mas]'); if (m) return suma({ id: m.dataset.mas, ...PROD[m.dataset.mas] });
  const q = e.target.closest('[data-q]');
  if (q) {
    const { i, q: d } = q.dataset; lineas[i].cant += +d; if (lineas[i].cant < 1) lineas.splice(i, 1); pinta(); di(`Total ${soles(total())}.`);
    ($(`[data-i="${i}"][data-q="${d}"]`) || $('[data-comanda]')).focus({ preventScroll: true });
  }
  const s = e.target.closest('[data-pedir]');
  if (s) { eligeSede(s.dataset.pedir); lineas.length ? abre() : $('#alitas').scrollIntoView(); di('Sede elegida.'); }
});
const vacia = () => { lineas = []; pinta(); };
$('[data-vaciar]').addEventListener('click', () => { if (confirm('¿Borrar todo el pedido?')) { vacia(); cierra(); } });

/* ---------- hoja en celular ---------- */
const cel = matchMedia('(max-width:1019px)'), com = $('[data-comanda]');
const resto = () => $$('.riel,.hero,.carta,.sedes,footer,.dueno');
function abre() {
  if (!cel.matches) { com.scrollIntoView({ block: 'nearest' }); com.focus({ preventScroll: true }); return; }
  com.classList.add('abierta'); com.setAttribute('role', 'dialog'); com.setAttribute('aria-modal', 'true'); $('[data-fondo]').hidden = false; document.body.style.overflow = 'hidden'; resto().forEach(x => x.inert = true); com.focus({ preventScroll: true });
}
function cierra() {
  if (!com.classList.contains('abierta')) return;
  com.classList.remove('abierta'); com.removeAttribute('role'); com.removeAttribute('aria-modal'); $('[data-fondo]').hidden = true; document.body.style.overflow = ''; resto().forEach(x => x.inert = false);
  const a = $('[data-asoma]'); if (!a.hidden) a.focus({ preventScroll: true });
}
$('[data-asoma]').addEventListener('click', abre); $('[data-cerrar]').addEventListener('click', cierra); $('[data-fondo]').addEventListener('click', cierra);
document.addEventListener('keydown', e => e.key === 'Escape' && cierra()); cel.addEventListener('change', cierra);

/* ---------- sedes y envío ---------- */
const f = $('[data-form]');
$('[data-sedes-form]').insertAdjacentHTML('beforeend', B.sedes.map(s => `<label><input type="radio" name="sede" value="${s.id}"><span>${s.nombre}</span></label>`).join(''));
$('[data-sedes]').innerHTML = B.sedes.map(s => `<li><h3>${s.nombre}</h3><p>${s.direccion}</p><a href="${s.mapa}" target="_blank" rel="noopener" aria-label="Cómo llegar a ${s.nombre}">Cómo llegar</a><button type="button" data-pedir="${s.id}" aria-label="Pedir a ${s.nombre}">Pedir a esta sede</button></li>`).join('');
const eligeSede = id => { f.elements.sede.value = id; try { localStorage.setItem(LL + '-sede', id); } catch {} };
try { const g = localStorage.getItem(LL + '-sede'); if (B.sedes.some(s => s.id === g)) f.elements.sede.value = g; } catch {}
f.addEventListener('change', e => {
  if (e.target.name === 'sede') eligeSede(e.target.value);
  $('[data-dir]').hidden = f.elements.modo.value !== 'Delivery'; $('[data-error]').textContent = '';
});
function falla(t, el) { $('[data-error]').textContent = t; el.focus(); }
f.addEventListener('submit', e => {
  e.preventDefault();
  const v = k => f.elements[k].value.trim(), s = B.sedes.find(x => x.id === v('sede')), del = v('modo') === 'Delivery';
  if (!s) return falla('Elige la sede.', f.elements.sede[0]);
  if (!v('nombre')) return falla('Escribe tu nombre.', f.elements.nombre);
  if (del && !v('dir')) return falla('Escribe tu dirección.', f.elements.dir);
  const msg = ['*PEDIDO BAJONAZO*', `Sede: ${s.nombre}`, `Nombre: ${v('nombre')}`, `Entrega: ${v('modo')}`, del && `Dirección: ${v('dir')}`, '',
    ...lineas.map(l => `${l.cant} x ${l.nombre}: ${soles(l.precio * l.cant)}${l.det ? `\n   Sabores: ${l.det}` : ''}`), '',
    `*Total: ${soles(total())}*${del ? ' (sin delivery)' : ''}`, v('nota') && `Nota: ${v('nota')}`].filter(x => x !== false).join('\n').trim();
  const url = `https://wa.me/${B.usarWhatsappDeSede ? s.whatsapp : B.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener');
  $('[data-reabrir]').href = url;
  const fin = () => { $('[data-ticket]').classList.remove('arranca'); f.hidden = true; $('[data-lineas]').hidden = true; $('[data-salio]').hidden = false; com.scrollTop = 0; $('[data-reabrir]').focus({ preventScroll: true }); };
  if (suave()) { $('[data-ticket]').classList.add('arranca'); setTimeout(fin, 700); } else fin();
});
function otra() { $('[data-salio]').hidden = true; $('[data-lineas]').hidden = false; }
$('[data-nueva]').addEventListener('click', () => { otra(); vacia(); cierra(); });

/* ---------- fecha, avisos, vendedor ---------- */
const hoy = new Date(), tz = { timeZone: 'America/Lima' };
$('[data-fecha]').textContent = hoy.toLocaleDateString('es-PE', { ...tz, day: '2-digit', month: '2-digit', year: 'numeric' });
const iso = hoy.toLocaleDateString('sv-SE', tz), av = B.avisos.find(a => iso >= a.desde && iso <= a.hasta);
if (av) { $('[data-franja]').textContent = av.texto; $('[data-franja]').hidden = false; }
const v = B.vendedor;
if (v.mostrar) {
  const u = `https://wa.me/${v.whatsapp}?text=${encodeURIComponent(`Hola ${v.nombre} 👋 Soy el dueño de Bajonazo y vi la web que hiciste${v.webUrl ? ': ' + v.webUrl : ''}. Quiero acceder al plan de la web por ${v.plan}.`)}`;
  $$('[data-dueno]').forEach(a => a.href = u); $('[data-vendedor]').hidden = false;
  const d = $('[data-dueno-flota]'), zonas = $$('.control,.sale'), visto = new Map(); d.hidden = false;
  // Se aparta cuando quedaría encima del control de tamaño o del botón de anotar.
  const ojo = new IntersectionObserver(l => { l.forEach(x => visto.set(x.target, x.isIntersecting)); d.classList.toggle('aparta', [...visto.values()].some(Boolean)); }, { rootMargin: '-80% 0px 0px 0px' });
  zonas.forEach(x => ojo.observe(x));
}
pintaAlitas(); pinta();
new ResizeObserver(() => { titula(); pila(); }).observe(ruma); document.fonts?.ready.then(titula);
})();
