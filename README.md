# Landing Page Mode Femme (FR)

Template landing page mobile-first pour le Maroc (COD + WhatsApp), adapté au produit `Pantalon Palazzo`.

## Fichiers photos attendus

Déposez vos vraies photos dans `/Users/noa/Documents/Landing page/assets/` avec ces noms exacts:

- `pants-noir.png`
- `pants-marine.png`
- `pants-vert.png`
- `pants-rose.png`
- `pants-marron.png`

Le code est déjà branché sur ces noms via `/Users/noa/Documents/Landing page/config.js`.
Les images partagées dans le chat ne sont pas copiées automatiquement dans ce dossier: il faut les enregistrer localement puis les déposer ici.

## Personnalisation rapide

Modifiez seulement `/Users/noa/Documents/Landing page/config.js`:

- `product.name`, `headline`, `subheadline`
- `product.price` et `order.packs` (`149 / 269 / 369`)
- `order.options.colors`, `order.options.sizes`
- `order.contact.whatsappNumber`, `order.contact.phone`
- textes de `sections` (benefits, faq, policy, etc.)

## Lancer en local

```bash
python3 -m http.server 5173
```

Ouvrir ensuite: `http://localhost:5173`

## Notes techniques

- Fallback image configuré via `product.fallbackImage`.
- Événements front légers disponibles (CTA click, form start, submit success/fail) via `window.dataLayer` et événement `lp:event`.
