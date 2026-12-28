# FOLGUEDO

A browser game set in the Brazilian backlands, with its own WebGL2 engine, real-time combat, weapons and magic — all in vanilla JavaScript, in a single HTML file. No install, no build step: just open it and play.

> Portuguese documentation: [LEIA-ME.md](LEIA-ME.md)

## Features

- Custom WebGL2 engine written from scratch (shaders, instancing, fog, sky dome, day/night cycle)
- Combat with weapons and magic, and character animations
- Open world with terrain, vegetation and buildings from the Brazilian sertao
- Physics and collision handled in the engine itself
- Everything in one file: `folguedo.html` (HTML + CSS + JavaScript, no dependencies)

## Tech stack

- Vanilla JavaScript (single file)
- WebGL2 for rendering
- HTML5 / CSS3 for the interface

## Getting started

No prerequisites and nothing to install. Clone the repository and open the game file in a modern browser:

```bash
git clone https://github.com/joaosmendess/FOLGUEDO.git
```

Then open `folguedo.html` in your browser (double-click it, or serve the folder with any static file server).

## Project structure

```text
folguedo.html   The whole game: engine, world, combat and UI
LEIA-ME.md      Full documentation in Portuguese
```
