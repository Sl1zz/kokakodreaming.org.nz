/* Kōkako Dreaming: shared script for every page.
   Each block only runs if its element is on the current page.
   To update events, committee, roles, gifts, documents or gallery captions, edit the lists below. */
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- Content lists (edit these) ---------- */

// Events: date as YYYY-MM-DD. Past events drop off automatically.
const events = [
 {date:'2027-02-14', t:'Trap line working bee', w:'Sat 14 Feb, 9am to 12pm', p:'Meet at the main gate', x:'Learn to check and reset traps with an experienced volunteer.'},
 {date:'2027-03-07', t:'Annual general meeting', w:'Sun 7 Mar, 2pm', p:'Local community hall', x:'Hear about the year, elect the committee and share afternoon tea.'},
 {date:'2027-06-05', t:'Winter planting day', w:'Sat 5 Jun, 9am to 1pm', p:'Northern gully', x:'Help plant native seedlings. Spades and gloves provided.'},
 {date:'2027-06-20', t:'Matariki dawn chorus walk', w:'Sun 20 Jun, 6:30am', p:'Meet at the main gate', x:'A guided walk to listen for birds as the forest wakes.'}];

const committee = ['Chair','Secretary','Treasurer','Trapping coordinator','Volunteer coordinator','Committee member'];

const roles = [
 ['trap','Trap checking','Walk a trap line once a fortnight, rebait and record catches.'],
 ['plant','Planting days','Join our winter planting crews.'],
 ['weed','Weed control','Help clear pest plants that smother the bush.'],
 ['bird','Monitoring','Bird counts, chew cards and tracking tunnels.'],
 ['desk','Behind the scenes','Newsletter, social media, grants and admin.'],
 ['cup','Events and catering','Help host working bees and community days.']];

const gifts = [
 ['$25','plant','Plants and guards for five native seedlings'],
 ['$60','trap','Bait and lures for a trap line for a year'],
 ['$150','trap','A new predator trap and its tunnel'],
 ['$500','bird','A season of bird and pest monitoring']];

const docs = [
 ['PDF','Volunteer handbook','Safety, sign-in and what to bring'],
 ['PDF','Trap checking guide','How to check, clear and rebait each trap type'],
 ['PDF','Restoration plan','Our long-term plan for the forest'],
 ['PDF','Annual report','The year in numbers'],
 ['PDF','Constitution','Our rules as an incorporated society'],
 ['DOC','Membership form (printable)','For people who prefer paper']];

// Gallery: sample photos from Wikimedia Commons, used under the licences shown, until the group's own photos are ready.
// file = name in images/gallery (without -480/-800 and extension). Keep the credit for any photo that has a licence.
const LIC = {
 'CC0':'https://creativecommons.org/publicdomain/zero/1.0/',
 'CC BY 2.0':'https://creativecommons.org/licenses/by/2.0/',
 'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/',
 'CC BY-SA 3.0':'https://creativecommons.org/licenses/by-sa/3.0/',
 'CC BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/'};
const gallery = [
 {file:'tui', cap:'Tūī feeding on harakeke flowers', alt:'A tūī with its white throat tufts perched on a flax flower stalk', by:'Bernard Spragg', lic:'CC0', src:'https://commons.wikimedia.org/wiki/File:The_Tui.NZ_(15057168499).jpg'},
 {file:'kereru', cap:'Kererū in a kahikatea', alt:'A kererū, green and white, perched on a mossy kahikatea branch', by:'Jacqui Geux', lic:'CC BY 4.0', src:'https://commons.wikimedia.org/wiki/File:Kereru_on_a_kahikatea_branch,_Murphy%27s_Bush.jpg'},
 {file:'bush', cap:'Dense native bush and tree ferns', alt:'A river running through a valley of dense native forest and tree ferns', by:'Pseudopanax', lic:'Public domain', src:'https://commons.wikimedia.org/wiki/File:View_from_Kaituna_Track_across_dense_native_bush_and_tree_ferns.jpg'},
 {file:'piwakawaka', cap:'Pīwakawaka (fantail)', alt:'A pīwakawaka with its tail fanned, perched on a branch', by:'Bernard Spragg', lic:'CC0', src:'https://commons.wikimedia.org/wiki/File:Fantail._(Rhipidura_fuliginosa)_(27153400250).jpg'},
 {file:'trap', cap:'A DOC 200 predator trap', alt:'A wooden DOC 200 trap box with a wire mesh end, set beside a gravel track', by:'Mike Dickison', lic:'CC BY 4.0', src:'https://commons.wikimedia.org/wiki/File:Brook_Waim%C4%81rama_MRD_11.jpg'},
 {file:'ponga', cap:'A ponga frond unfurling', alt:'The curled tip of a young silver fern frond', by:'Steve Evans', lic:'CC BY 2.0', src:'https://commons.wikimedia.org/wiki/File:Cyathea_dealbata_(silver_fern_or_ponga)_frond.jpg'},
 {file:'ruru', cap:'Ruru (morepork)', alt:'A ruru, a small brown owl, sitting among leafy branches', by:'JJ Harrison', lic:'CC BY-SA 3.0', src:'https://commons.wikimedia.org/wiki/File:Morepork_0A2A2534.jpg'},
 {file:'kauri', cap:'Kauri forest, Waipoua', alt:'Tall kauri trunks rising through a native forest', by:'Szilas', lic:'Public domain', src:'https://commons.wikimedia.org/wiki/File:Waipoua_Forest,_group_of_kauri_trees.jpg'},
 {file:'canopy', cap:'Bush canopy at sunset', alt:'Native forest canopy lit orange by the setting sun', by:'Michal Klajban', lic:'CC BY-SA 4.0', src:'https://commons.wikimedia.org/wiki/File:Bush_canopy_during_sunset_in_Lake_Kaniere_Scenic_Reserve,_West_Coast,_New_Zealand.jpg'}];

/* ---------- Placeholder toggle (draft only) ---------- */
const hp = $('#hideph');
if (hp) {
 try { if (localStorage.getItem('kd-clean') === '1') { hp.checked = true; document.body.classList.add('clean'); } } catch (e) {}
 hp.onchange = () => { document.body.classList.toggle('clean', hp.checked); try { localStorage.setItem('kd-clean', hp.checked ? '1' : '0'); } catch (e) {} };
}

/* ---------- Phone menu ---------- */
const hdr = $('header'), mb = $('.menu-btn');
if (hdr && mb) {
 const setMenu = open => { hdr.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); };
 mb.onclick = () => setMenu(!hdr.classList.contains('open'));
 $$('nav#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
 document.addEventListener('keydown', e => { if (e.key === 'Escape' && hdr.classList.contains('open')) { setMenu(false); mb.focus(); } });
 document.addEventListener('click', e => { if (!hdr.contains(e.target)) setMenu(false); });
 matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));
 // tablets: keep the current tab in view in the scrolling tab row
 const cur = $('nav#nav a[aria-current=page]'), n = $('nav#nav');
 if (cur && n.scrollWidth > n.clientWidth) n.scrollLeft = cur.offsetLeft - 24;
}

/* ---------- Icons ---------- */
const ic = {
 trap:'<rect x="6" y="18" width="40" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 24h40M18 18v-6h16v6" fill="none" stroke="currentColor" stroke-width="3"/>',
 plant:'<path d="M26 46V24M26 30c-10 0-16-6-16-14 10 0 16 6 16 14zM26 26c0-9 6-15 16-15 0 9-6 15-16 15z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 weed:'<path d="M10 44l14-14M18 36l6 6M30 8l14 14-10 10-14-14z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 bird:'<path d="M8 34c6-14 18-20 30-16l8-4-4 9c-2 12-14 18-26 16l-8 4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="22" r="2" fill="currentColor"/>',
 desk:'<rect x="8" y="10" width="36" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 44h16M26 34v10" stroke="currentColor" stroke-width="3"/>',
 cup:'<path d="M10 16h28v14a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12zM38 20h4a5 5 0 0 1 0 10h-4" fill="none" stroke="currentColor" stroke-width="3"/>'};
const icon = k => `<svg class="icon" viewBox="0 0 52 52" aria-hidden="true" style="color:var(--bush2)">${ic[k]}</svg>`;

/* ---------- Home: hero trees ---------- */
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const stamp = (id, sym, n, y0, y1, s0, s1) => {
 const el = $(id); if (!el) return;
 let o = '';
 for (let i = 0; i < n; i++) { const x = i * (1200 / n) + rnd() * 60 - 30, y = y0 + rnd() * (y1 - y0), s = s0 + rnd() * (s1 - s0);
  o += `<use href="#${sym}" x="${x - 60 * s}" y="${y - 200 * s}" width="${120 * s}" height="${200 * s}"/>`; }
 el.innerHTML = o;
};
stamp('#midtrees', 'tree', 16, 380, 420, .55, .8);
stamp('#neartrees', 'tree', 11, 455, 490, .8, 1.1);
stamp('#ferns', 'fern', 9, 590, 620, 1.1, 1.6);

/* ---------- Events (home strip + events page) ---------- */
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const today = new Date(); today.setHours(0, 0, 0, 0);
const upcoming = events.filter(e => new Date(e.date + 'T23:59:59') >= today).sort((a, b) => a.date.localeCompare(b.date));
const evHTML = e => { const [y, m, d] = e.date.split('-');
 return `<div class="ev"><div class="d"><b>${+d}</b><span>${MON[m - 1]} ${y}</span></div><div><h3>${e.t}</h3><div class="meta">${e.w} · ${e.p}</div><p style="margin:0">${e.x}</p></div></div>`; };
const none = '<p class="note">No upcoming events right now. Members and supporters are emailed when new dates are set.</p>';
if ($('#evAll')) $('#evAll').innerHTML = upcoming.length ? upcoming.map(evHTML).join('') : none;
if ($('#upnext')) $('#upnext').innerHTML = upcoming.length ? upcoming.slice(0, 3).map(evHTML).join('') : none;

/* ---------- About: committee ---------- */
if ($('#committee')) $('#committee').innerHTML = committee.map(r =>
 `<div class="card person"><div class="av" aria-hidden="true">?</div><div><b class="ph">Name to come</b><div class="note">${r}</div></div></div>`).join('');

/* ---------- Support: roles, gifts, membership buttons ---------- */
if ($('#roles')) $('#roles').innerHTML = roles.map(r => `<div class="card">${icon(r[0])}<h3>${r[1]}</h3><p class="ph" style="margin:0">${r[2]}</p></div>`).join('');
if ($('#v-role')) $('#v-role').innerHTML = roles.map(r => `<option>${r[1]}</option>`).join('') + '<option>Not sure yet</option>';
if ($('#gifts')) $('#gifts').innerHTML = gifts.map(g => `<div class="card">${icon(g[1])}<b class="ph" style="font-size:32px;font-weight:800">${g[0]}</b><p style="margin:6px 0 0">${g[2]}</p></div>`).join('');
$$('[data-type]').forEach(b => b.addEventListener('click', () => {
 const r = $(`input[name=kind][value=${b.dataset.type}]`); if (r) r.checked = true;
 setTimeout(() => $('#m-first') && $('#m-first').focus({preventScroll: true}), 400);
}));

/* ---------- Resources: documents ---------- */
if ($('#docs')) $('#docs').innerHTML = docs.map(d => `<div class="res"><span class="ft">${d[0]}</span><div><b class="ph">${d[1]}</b><div class="note">${d[2]}</div></div></div>`).join('');

/* ---------- Gallery ---------- */
if ($('#gal')) $('#gal').innerHTML = gallery.map(g => {
 const set = ext => `images/gallery/${g.file}-480.${ext} 480w, images/gallery/${g.file}-800.${ext} 800w`;
 const lic = LIC[g.lic] ? `<a href="${LIC[g.lic]}">${g.lic}</a>` : g.lic;
 return `<figure><a class="photo" href="images/gallery/${g.file}-800.jpg"><picture><source type="image/webp" srcset="${set('webp')}" sizes="(max-width:600px) 100vw, 400px"><img src="images/gallery/${g.file}-800.jpg" srcset="${set('jpg')}" sizes="(max-width:600px) 100vw, 400px" width="800" height="600" alt="${g.alt}" loading="lazy" decoding="async"></picture></a><figcaption>${g.cap}<span class="credit">Photo: <a href="${g.src}">${g.by}</a>, ${lic}</span></figcaption></figure>`;
}).join('');

/* ---------- Forest: placeholder map ---------- */
const m = $('#mapsvg');
if (m) {
 let contours = ''; for (let k = 0; k < 6; k++) { const r = 40 + k * 38; contours += `<ellipse cx="${430 + k * 6}" cy="${280 - k * 4}" rx="${r * 1.5}" ry="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>`; }
 m.innerHTML = `<rect width="800" height="560" fill="var(--panel)"/>${contours}
<path d="M0 420 C140 400 220 470 360 440 C500 410 600 480 800 450" fill="none" stroke="var(--wattle)" stroke-width="6" opacity=".5"/>
<path d="M60 560 C120 470 160 380 260 330 C330 296 360 220 420 170" fill="none" stroke="var(--slate)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
<path d="M230 150 L520 90 L640 200 L610 380 L420 430 L250 370 Z" fill="color-mix(in srgb,var(--bush2) 22%,transparent)" stroke="var(--bush2)" stroke-width="4" stroke-dasharray="14 8"/>
<g fill="var(--bush2)">${[[300,200],[360,250],[420,210],[470,290],[530,180],[560,300],[340,330],[440,370]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
<text x="430" y="270" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:5px">Restoration area</text>
<text x="40" y="44" font-size="16" fill="var(--muted)" style="paint-order:stroke;stroke:var(--panel);stroke-width:4px">Placeholder sketch, not to scale</text>
<g transform="translate(730 60)"><path d="M0 -26 L9 6 L0 0 L-9 6Z" fill="var(--ink)"/><text y="26" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">N</text></g>
<g font-size="15" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:4px"><circle cx="50" cy="490" r="6" fill="var(--bush2)" stroke="none"/><text x="64" y="495">Trap site</text><line x1="160" y1="490" x2="196" y2="490" stroke="var(--slate)" stroke-width="3" stroke-dasharray="2 6"/><text x="204" y="495">Walking track</text><line x1="320" y1="490" x2="356" y2="490" stroke="var(--wattle)" stroke-width="6" opacity=".5"/><text x="364" y="495">Stream</text></g>`;
}

/* ---------- Forms (draft: not connected yet) ---------- */
const hook = (f, ok, msg) => { const form = $(f); if (!form) return;
 form.addEventListener('submit', e => { e.preventDefault(); const o = $(ok); o.hidden = false; o.textContent = msg(); }); };
const nm = id => ($(id) && $(id).value.trim()) || 'there';
hook('#memForm', '#memOk', () => { const k = ($('input[name=kind]:checked') || {}).value;
 return `Thanks ${nm('#m-first')}. ${k === 'network' ? 'Once the site is live this will add you to the supporter network.' : 'Once the site is live this will go to the membership secretary, who will be in touch.'} This draft form isn't connected yet, so nothing was sent.`; });
hook('#volForm', '#volOk', () => `Thanks ${nm('#v-name')}. This draft form isn't connected yet, so nothing was sent.`);
hook('#newsForm', '#newsOk', () => `Thanks. This draft form isn't connected yet, so nothing was sent.`);
hook('#conForm', '#conOk', () => `Thanks ${nm('#c-name')}. This draft form isn't connected yet, so nothing was sent.`);
})();
