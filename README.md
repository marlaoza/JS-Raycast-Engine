
# JavaScript Raycast (Wolfenstein 3D) + Sector (DOOM) Engine

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas-2D-E34F26?logo=html5&logoColor=white)
![Status](<https://img.shields.io/badge/status-in%20progress-yellow>)

> Um engine 3D em JavaScript puro inspirado em jogos de aventura por terminal, com dois renderizadores: **Raycast** (Wolfenstein 3D) e **Sector** (DOOM).
>
> A pure-JavaScript 3D engine inspired by classic terminal adventure games, featuring two renderers: **Raycast** (Wolfenstein 3D) and **Sector** (DOOM).

---

<details open>
<summary><strong>Português (PT-BR)</strong></summary>

<br>

## Descrição

Engine para um jogo inspirado nos antigos jogos de aventura por terminal, porém com uma renderização 3D. A engine apresenta dois tipos de renderização:

- **Raycast** — como Wolfenstein 3D, em `raycast.js`, com oclusão, texturas e transparência por distância que cria um efeito de névoa.
- **Sector** — como DOOM, em `sectors.js`, com setores 3D de alturas diferentes e também com texturas.

A engine também conta com:

- **Sistema de comandos no terminal**
- **Sistema de diálogos**
- **Sistema de itens com inventário** (ainda em implementação)
- **"Leitor de documentos"** para inspecionar itens

A parte visual é montada por **frames** que depois recebem suas funções na lógica, permitindo moldar a tela da forma que ficar melhor para cada projeto.

## Como Rodar

1. Suba o projeto em um servidor (com Node ou da forma que preferir). Caso você use o VSCode, a extensão **Live Server** funciona muito bem para visualização rápida do projeto.
2. Para trocar entre engines, vá em `main.js` e substitua o renderer (atualmente configurado com o renderer de setores):

   Procure a linha:

   ```js
   const RENDERER_TYPE = "sector";
   ```

   E troque `"sector"` por `"raycast"`:

   ```js
   const RENDERER_TYPE = "raycast";
   ```
3. Cada renderer usa seu próprio formato de mapa — o `raycast.js` carrega sua própria grid 2D (`raycastMap`), enquanto `sectors.js` usa o formato flat (`sectorsMap`).

</details>

---

<details>
<summary><strong>English (EN-US)</strong></summary>

<br>

## Description

A 3D engine for a game inspired by classic terminal adventure games. The engine ships with two rendering modes:

- **Raycast** — Wolfenstein 3D-style, in `raycast.js`, featuring occlusion, textures, and distance-based transparency that produces a fog effect.
- **Sector** — DOOM-style, in `sectors.js`, with 3D sectors of varying heights and textured surfaces.

The engine also includes:

- **Terminal command system**
- **Dialogue system**
- **Item system with inventory** (still in progress)
- **"Document reader"** for inspecting items

The visual layer is built from **frames** that are later bound to logic functions, letting you shape the screen however fits each project best.

## How to Run

1. Serve the project from a server (with Node or however you prefer). If you use VSCode, the **Live Server** extension works great for quick preview.
2. To switch between engines, go to `main.js` and replace the renderer (currently set to the sector renderer):

   Find the line:

   ```js
   const RENDERER_TYPE = "sector";
   ```

   And change `"sector"` to `"raycast"`:

   ```js
   const RENDERER_TYPE = "raycast";
   ```
3. Each renderer uses its own map format — `raycast.js` loads its own 2D grid (`raycastMap`), while `sectors.js` uses the flat format (`sectorsMap`).

</details>
