# Data Structure Visualizer

An Indonesian-first interactive learning application for **MCS101 — Topics in Programming, Modul 9: Enam Tipe Struktur Data Utama** at Universitas Esa Unggul. It presents array, linked list, stack, queue, tree, and graph concepts through operations, visual state, short explanations, simulations, a quiz, and a complexity comparison.

## Academic background

The project supports students in the Magister Ilmu Komputer program as they study how data structures organize data and how algorithms operate on those structures. The examples and explanations are original; this project does not redistribute university course PDFs or slides.

## Features

- Responsive academic dashboard with six data-structure modules and local learning progress.
- Interactive fixed-capacity array, actual node-based linked list (singly or doubly linked), LIFO stack, FIFO linked queue, BST/AVL tree, and graph implementations independent of React.
- Insert, remove, search, traversal, and other structure-specific operations with visible results and animated elements.
- BST and AVL insertion/deletion, including AVL single and double rotations.
- BFS and DFS over an adjacency list with deterministic neighbor order and a visited set.
- Basic concept lessons, complexity chart and comparison table, simulation entry points, and a 30-question randomized multiple-choice quiz with local score history and wrong-answer review.
- Light/dark preference and module progress stored in localStorage.
- TypeScript strict mode, Vitest, ESLint, Prettier, and GitHub Pages workflow.

Some requested course features remain incomplete; see [TASKS.md](TASKS.md) for the specific remaining work. In particular, this first implementation does not yet provide complete reversible operation playback, all six finished real-world scenarios, or all requested graph editing and traversal internals.

## Technology

React 18, TypeScript, Vite, CSS, Framer Motion, Lucide React, Vitest, ESLint, Prettier, and GitHub Actions. The application has no backend or API dependency. Runtime structure state and learning preferences are held in the browser.

## Architecture

```text
src/
  data-structures/   Framework-independent structures and unit tests
  App.tsx            Dashboard, navigation, module controls
  style.css          Responsive dashboard and visualizer styles
  main.tsx           Application entry
.github/workflows/   Validation and Pages deployment
```

## Install and run

Requires Node.js 22 or a compatible recent LTS release.

```bash
npm install
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`).

## Checks

```bash
npm run lint
npm run test
npm run build
```

## GitHub Pages

The Vite base path is configured for `/mcs101-data-structure-visualizer/`. To deploy under another repository name, update `base` in `vite.config.ts` to `/<repository-name>/`. Enable GitHub Pages with **GitHub Actions** as the source; the workflow validates pull requests and deploys successful pushes to `main`.

This project is prepared for `baskara89/structureddata`; the current Vite base path should be changed to `/structureddata/` before deploying there.

## Complexity notes

| Structure / operation | Time | Storage |
| --- | --- | --- |
| Array index access | O(1) | O(n) total |
| Array linear search | O(n) | O(1) auxiliary |
| Linked list search | O(n) | O(n) total |
| Stack push / pop | O(1) linked implementation | O(n) total |
| Linked queue enqueue / dequeue | O(1) | O(n) total |
| Unbalanced BST search / update | O(h), O(n) worst case | O(n) total |
| AVL search / update | O(log n) | O(n) total |
| Graph BFS / DFS (adjacency list) | O(V + E) | O(V + E) total |
| Graph adjacency matrix | O(1) edge lookup | O(V²) total |

Complexity describes growth with input size; it is not a measured runtime. Total storage includes the structure; auxiliary space counts extra working memory.

## References

1. MCS101 Topics in Programming — Modul 9, Enam Tipe Struktur Data Utama, Universitas Esa Unggul, 2026.
2. Cormen et al. *Introduction to Algorithms*, 4th ed., 2022.
3. Goodrich et al. *Data Structures and Algorithms in Python*, 2014.
4. Sedgewick and Wayne. *Algorithms*, 4th ed., 2011.

## Author

Academic project for MCS101, Magister Ilmu Komputer, Universitas Esa Unggul.
