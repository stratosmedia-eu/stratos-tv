<p align="center"><img src=".github/assets/stratos-banner.png" alt="Stratos Media Platform" width="900"></p>

# Stratos for Samsung and LG TVs

The [Stratos](https://github.com/stratosmedia-eu/stratos-server) app for **Samsung Tizen** and
**LG webOS** TVs, built with Enact.

> **Status: early development.** Not ready for general use yet.

## Based on Moonfin

This app is a fork of [Moonfin for Smart TVs](https://github.com/Moonfin-Client/Smart-TV) by the
Moonfin contributors, adapted to Stratos. Thank you to everyone who built it. Moonfin's licence and
notices are kept.

## Building

```bash
npm ci
npm run build:tizen   # Samsung Tizen (.wgt)
npm run build:webos   # LG webOS (.ipk)
```

Packaging for each TV platform is in `packages/` and `scripts/`.

## Licence

**MPL-2.0**, see [LICENSE](LICENSE). "Stratos" and its logo are covered by [TRADEMARK.md](TRADEMARK.md);
"Moonfin" is the name of the upstream project.
