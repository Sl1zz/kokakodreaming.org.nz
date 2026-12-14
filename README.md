# Kōkako Dreaming website

The live site is everything in the `docs/` folder. It is plain HTML, so there is nothing to install or build.

## Files
| File | Page |
|---|---|
| `docs/index.html` | Home |
| `docs/about.html` | About us (vision, story, committee) |
| `docs/forest.html` | The Forest Area (map, facts, species) |
| `docs/support.html` | Support us: membership, volunteers, donate, sponsorship, newsletter |
| `docs/resources.html` | Resources: predator, weed and planting links, documents |
| `docs/gallery.html` | Gallery |
| `docs/events.html` | Events |
| `docs/contact.html` | Contact us |
| `docs/404.html` | "Page not found" |
| `docs/css/site.css` | All styling, shared by every page |
| `docs/js/site.js` | Menu, forms, and the lists for events, committee, volunteer roles, donation amounts, documents and gallery captions |
| `docs/js/motion.js` | Scroll animations and smooth scrolling (optional polish: the site works without it) |

`kokako-dreaming.html` in the main folder is the earlier one-page draft, kept for reference.

## Look and motion
The design follows Meng To's `build-awwwards-quality-sites` skill (saved in `.claude/skills/`). The design direction is written at the top of `docs/css/site.css`.
- Fonts: Fraunces (headings) and Alegreya Sans (text), from Google Fonts.
- Motion: GSAP with ScrollTrigger, and Lenis for smooth scrolling, loaded from the jsDelivr CDN at the bottom of each page. Visitors who turn on "reduce motion" on their device get no animation, and if the libraries can't load, the pages still show everything.
- Icons: the Solar set from Iconify, stored inside `site.js` and the home page.
- To animate a new heading word by word, nothing is needed: every `<h2>` in `<main>` and every page title animates. Words in an `<em>` stay italic.

## Common edits
- **Add or change an event:** edit the `events` list at the top of `docs/js/site.js`. Dates are `YYYY-MM-DD`; past events disappear by themselves, and the next three show on the home page.
- **Change the menu or footer:** it is repeated in every page file, so make the same change in each of the nine `.html` files.
- **Placeholders:** anything with `class="ph"` or `class="phbox"` is highlighted yellow as still needing real content. Before launch, remove the yellow "Draft preview" bar at the top of each page.

## Home page photo
The hero photo (`docs/images/hero/`) is "North Island kōkako, Tiritiri Matangi" by Duncan from Wellington, NZ, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Callaeas_wilsoni,_Tiritiri_Matangi_Island_1.jpg), licensed [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) and resized. The licence requires the credit line shown on the photo, so keep it if the photo stays. To swap in your own photo, replace the files in that folder (same names) and remove or change the credit in `docs/index.html`.

## Gallery photos
The nine gallery photos (`docs/images/gallery/`) are sample photos of native birds and bush from Wikimedia Commons. Each has its photographer and licence (CC0, public domain, CC BY or CC BY-SA) shown under it on the Gallery page and listed in the `gallery` list in `docs/js/site.js`. Keep those credits while the photos are used. To add the group's own photos, save them as `name-480.jpg` and `name-800.jpg` (4:3 shape) in that folder and add an entry to the list.

## Before launch
- Logo, photos, real text, map, committee names, membership fee, Givealittle link, bank account, contact email, charity number, iwi acknowledgement.
- Connect the forms (for example Netlify Forms: add `name="..." data-netlify="true"` to each `<form>` and remove the "draft" messages in `site.js`).
- Hosting: upload the `docs/` folder to Netlify (free tier) and point the domain at it.

## Preview locally
```
python -m http.server 8765 --directory docs
```
then open http://localhost:8765
