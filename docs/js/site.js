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

/* ---------- Icons (Solar icon set via Iconify, https://icon-sets.iconify.design/solar/) ---------- */
const ic = {
 trap:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M21 11.9914C21 11.4234 21 10.8996 21 10.4167C21 7.21907 21 5.62028 20.6225 5.08241C20.245 4.54454 18.7417 4.02996 15.7351 3.00079L15.1623 2.80472C13.595 2.26824 12.8114 2 12 2C11.1886 2 10.405 2.26824 8.83772 2.80472L8.26491 3.00079C5.25832 4.02996 3.75503 4.54454 3.37752 5.08241C3 5.62028 3 7.21907 3 10.4167C3 10.8996 3 11.4234 3 11.9914C3 17.6294 7.23896 20.3655 9.89856 21.5273C10.62 21.8424 10.9807 22 12 22C13.0193 22 13.38 21.8424 14.1014 21.5273C16.761 20.3655 21 17.6294 21 11.9914Z"/><path stroke-linejoin="round" d="M9.5 12.4L10.9286 14L14.5 10"/></g>',
 plant:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M12 9.00005L16.4317 4.56839M12 14.5L18.6143 7.88579M12 19.5L19.811 11.689"/><path d="M12 22C16.4183 22 20 18.3541 20 13.8567C20 9.39453 17.4467 4.18759 13.4629 2.32555C12.9986 2.10852 12.4993 2 12 2M12 22C7.58172 22 4 18.3541 4 13.8567C4 9.39453 6.55332 4.18759 10.5371 2.32555C11.0014 2.10852 11.5007 2 12 2M12 22V2"/></g>',
 weed:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M16.4013 20.5L6 2M22 19C22 20.6569 20.6569 22 19 22C17.3431 22 16 20.6569 16 19C16 17.3431 17.3431 16 19 16C20.6569 16 22 17.3431 22 19Z"/><path d="M7.59865 20.5L18 2M2 19C2 20.6569 3.34315 22 5 22C6.65685 22 8 20.6569 8 19C8 17.3431 6.65685 16 5 16C3.34315 16 2 17.3431 2 19Z"/></g>',
 bird:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M7.00007 2H8.73372C9.83829 2 10.0001 2.89543 10.0001 4V20C10.0001 21.1046 9.10464 22 8.00007 22H4.00007C2.8955 22 2.00007 21.1046 2.00007 20C2.00007 20 1.84226 16.9462 2.00007 15C2.35991 10.5619 4.7696 5.22135 5.00007 4C5.23053 2.77865 5.50007 2 7.00007 2Z"/><path d="M17.0002 2H15.2665C14.162 2 14.0002 2.89543 14.0002 4V20C14.0002 21.1046 14.8956 22 16.0002 22H20.0002C21.1047 22 22.0002 21.1046 22.0002 20C22.0002 20 22.158 16.9462 22.0002 15C21.6403 10.5619 19.2306 5.22135 19.0002 4C18.7697 2.77865 18.5002 2 17.0002 2Z"/><path d="M14 15H10"/><path d="M9.99986 19H1.9601M22.0397 19H14.0002"/><path d="M14 9H10"/></g>',
 desk:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M19.6471 15.5357H4.35294M19.6471 15.5357V8C19.6471 6.11438 19.6471 5.17157 19.0613 4.58579C18.4755 4 17.5327 4 15.6471 4H8.35294C6.46732 4 5.52451 4 4.93873 4.58579C4.35294 5.17157 4.35294 6.11438 4.35294 8V15.5357M19.6471 15.5357L21.3911 17.3358C21.4356 17.3818 21.4579 17.4048 21.4787 17.4276C21.7998 17.7802 21.9843 18.2358 21.999 18.7124C22 18.7433 22 18.7753 22 18.8393C22 18.9885 22 19.0631 21.996 19.1261C21.9325 20.1314 21.1314 20.9325 20.1261 20.996C20.0631 21 19.9885 21 19.8393 21H4.16068C4.01148 21 3.93688 21 3.87388 20.996C2.86865 20.9325 2.06749 20.1314 2.00398 19.1261C2 19.0631 2 18.9885 2 18.8393C2 18.7753 2 18.7433 2.00096 18.7124C2.01569 18.2358 2.20022 17.7802 2.52127 17.4276C2.54208 17.4048 2.56438 17.3818 2.60888 17.3358L4.35294 15.5357"/><path d="M9.5 18.5H14.5"/><path stroke-linejoin="round" d="M12 6.75H12.0001"/></g>',
 cup:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M9.61333 22H10.3867C13.0475 22 14.3779 22 15.2429 21.1907C16.1079 20.3815 16.1964 19.054 16.3734 16.3991L16.7156 11.2661C16.8489 9.26687 16.9155 8.26726 16.3227 7.63363C15.7299 7 14.7281 7 12.7245 7H7.27555C5.27191 7 4.27009 7 3.67729 7.63363C3.08449 8.26726 3.15113 9.26687 3.28441 11.2661L3.62662 16.3991C3.80361 19.054 3.89211 20.3815 4.75712 21.1907C5.62212 22 6.95253 22 9.61333 22Z"/><path d="M16.2574 18H3.74268"/><path d="M6.05081 5.06131L6.46143 4.48565C6.6882 4.16771 6.61431 3.72614 6.29638 3.49936C5.97845 3.27258 5.90455 2.83101 6.13133 2.51307L6.54195 1.93741M14.0508 5.06131L14.4614 4.48565C14.6882 4.16771 14.6143 3.72614 14.2964 3.49936C13.9784 3.27258 13.9046 2.83101 14.1313 2.51307L14.5419 1.93741M10.0508 5.06131L10.4614 4.48565C10.6882 4.16771 10.6143 3.72614 10.2964 3.49936C9.97845 3.27258 9.90455 2.83101 10.1313 2.51307L10.5419 1.93741"/><path d="M16.3329 17H17.9999C20.2091 17 21.9999 15.2091 21.9999 13C21.9999 10.7909 20.2091 9 17.9999 9H16.7955"/></g>'};
const icon = k => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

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
 `<div class="card person"><div class="av" aria-hidden="true">Photo to come</div><div><b class="ph">Name to come</b><div class="note">${r}</div></div></div>`).join('');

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
