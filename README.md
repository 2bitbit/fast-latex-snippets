# Fast LaTeX Snippets

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg" />
  <img alt="Language" src="https://img.shields.io/badge/Language-LaTeX%20%2F%20Snippets-red.svg" />
  <img alt="Application" src="https://img.shields.io/badge/Application-Obsidian-purple.svg" />
</p>

[**English**](./README.md) | [中文 (Chinese)](./README_CN.md) 

---
## Demo
<video width="640" controls>
  <source src="demo.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>


## What is this?

This is a personal collection of LaTeX snippets, originally configured for the Obsidian plugin [`LatexSuite`](https://github.com/artisticat1/obsidian-latex-suite). It's designed for one purpose: **rapid, efficient, and ergonomic LaTeX input.**

## Why?

I've accumulated these snippets over a long period of use. They are highly optimized for my personal workflow, especially for mathematics and computer science.

I was faced with a dilemma: I don't have the extra time to polish this into a "perfect" open-source project, but it feels like a huge waste not to share it.

So, I decided to release it "as-is".

## ⚠️ Disclaimer

This is a **personal backup**, not a polished product.

* **Use at your own risk.** It may contain bugs or highly specific "hard-coded" habits.
* **No maintenance is guaranteed.** I am sharing this out of goodwill, but I don't have time to provide support or fix issues.

## ✨ Highlights

This configuration goes beyond simple triggers. It uses extensive RegEx (regular expressions) to make typing feel like magic.

#### 1. Smart Subscripts & Superscripts

Automatically create subscripts for single digits or common indices, and smart superscripts for transpose/conjugate/inverse.

| Trigger | Result |
| :--- | :--- |
| `x1` | `x_{1}` |
| `xi` | `x_{i}` |
| `AT` | `A^T` |
| `A*` | `A^*` |
| `A-1` | `A^{-1}` |

#### 2. Auto `\mathbf` & `\vec`

Quickly type vectors.

| Trigger | Result |
| :--- | :--- |
| `A,.` | `\mathbf{A}` |
| `vva` | `\vec{a}$` |

#### 3. Greek Letters

Double-tap the corresponding letter.

| Trigger | Result |
| :--- | :--- |
| `aa` | `\alpha` |
| `bb` | `\beta` |
| `GG` | `\Gamma` |

#### 4. Auto `\mathrm`

Functions like `ReLU` and `min` are automatically set in `\mathrm` font.

| Trigger | Result |
| :--- | :--- |
| `ReLU` | `\mathrm{ReLU}` |
| `min` | `\mathrm{min}` |

#### 5. `align` Environment Helper

In an `align` environment, an `=` on a new line is automatically replaced with `& =` to ensure perfect alignment.

```latex
\begin{align}
    f(x) & = x^2 - 1 \\
         & = (x+1)(x-1)  <-- This line was typed as just "= (x+1)..."
\end{align}
```

#### 6. Smart Fractions

Type `/` to get `\frac{}{}`. It even works after commands like `\tan `.

| Trigger | Result |
| :--- | :--- |
| `/x (then tab) y` | `\frac{x}{y}` |


#### 7. Common Math & Calculus

| Trigger | Result | Description |
| :--- | :--- | :--- |
| `dint` | `\int_{0}^{1}  \, dx` | Definite integral |
| `iiint` | `\underset{}{\iiint}` | Triple integral (with cursor placement) |
| `par` | `\frac{ \partial y }{ \partial x }` | Partial derivative |
| `sum` | `\overset{}{\underset{}{\sum}}` | Summation |
| `lim` | `\underset{n \to \infty}{\lim}` | Limit |
| `oo` | `\infty` | Infinity |
| `mk` | `$ $` | Inline math |
| `dm` | `$$ $$` | Display math |
| `cases` | `\begin{cases} ... \end{cases}` | Cases environment |

...and many more. Explore the `LatexSuiteSnippets.js` file for details.