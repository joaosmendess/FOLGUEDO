# FOLGUEDO

A browser game set in the Brazilian backlands, with its own WebGL2 engine, real-time combat, weapons and magic — all in vanilla JavaScript, no dependencies. Source modules in `src/` are bundled into a single HTML file by `build.py`.

**Play it:** https://folguedo.vercel.app

> Portuguese documentation: [LEIA-ME.md](LEIA-ME.md)

## Features

- Custom WebGL2 engine written from scratch (shaders, instancing, fog, sky dome, day/night cycle)
- Combat with weapons and magic, and character animations
- Open world with terrain, vegetation and buildings from the Brazilian sertao
- Physics and collision handled in the engine itself
- Zero dependencies: the playable game is a single generated HTML file

## Tech stack

- Vanilla JavaScript (source modules in `src/`)
- WebGL2 for rendering
- HTML5 / CSS3 for the interface
- Python build script (`build.py`) that bundles everything into one HTML file

## Getting started

No prerequisites and nothing to install: open https://folguedo.vercel.app in a modern browser, or clone the repository and open `folguedo-praca.html` directly:

```bash
git clone https://github.com/joaosmendess/FOLGUEDO.git
```

## Project structure

```text
src/                  Game source modules (engine, world, combat, UI)
build.py              Bundles src/ into a single HTML file
folguedo-praca.html   Generated single-file build of the game
LEIA-ME.md            Full documentation in Portuguese
```
