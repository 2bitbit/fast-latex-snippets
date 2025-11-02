# 高效 LaTeX 片段集 (Fast LaTeX Snippets)

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg" />
  <img alt="Language" src="https://img.shields.io/badge/Language-LaTeX%20%2F%20Snippets-red.svg" />
  <img alt="Language" src="https://img.shields.io/badge/Application-Obsidian-purple.svg" />
</p>

[**English (英文)**](./README.md) | [中文](./README_CN.md) 

---
## Demo
<video width="640" controls>
  <source src="demo.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>


## 这是什么？

这是一个个人使用的 LaTeX 代码片段配置，最初为 Obsidian 的插件 [`LatexSuite`](https://github.com/artisticat1/obsidian-latex-suite) 工具而编写。它的设计目的只有一个：**实现急速、高效、舒适的 LaTeX 输入。**

## 为什么分享？

我长期积累了这些代码片段，它们针对我个人的工作流（特别是数学和计算机科学）进行了高度优化。

我曾面临一个困境：我没有足够的时间将其打磨成一个“完美”的开源项目，但“不开源可惜了”。

因此，我决定将其“原样”发布。

## ⚠️ 重要声明

这是一个**个人备份**，而非一个精美的产品。

* **请自行承担风险使用。** 它可能包含错误或高度个人化的“硬编码”习惯。
* **不保证维护。** 我出于善意分享，但我没有时间提供支持或修复问题。

## ✨ 亮点功能

这份配置超越了简单的“触发词 -> 替换”，它大量使用正则表达式 (RegEx)，让输入充满“魔力”。

#### 1. 智能角标

为单个数字或常见索引自动添加下标，为转置/逆矩阵智能添加上标。

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `x1` | `x_{1}` |
| `xi` | `x_{i}` |
| `AT` | `A^T` |
| `A*` | `A^*` |
| `A-1` | `A^{-1}` |

#### 2. 自动粗体 `\mathbf`

快速输入向量。

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `A,.` | `\mathbf{A}` |
| `vva` | `\vec{a}$` |

#### 3. 希腊字母

双击字母键。

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `aa` | `\alpha` |
| `bb` | `\beta` |
| `GG` | `\Gamma` |

#### 4. 自动正体 `\mathrm`

自动为 `ReLU`、`min` 等函数应用 `\mathrm` 字体。

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `ReLU` | `\mathrm{ReLU}` |
| `min` | `\mathrm{min}` |

#### 5. `align` 环境助手

在 `align` 环境中，新一行的 `=` 会被自动替换为 `& =`，确保完美对齐。

```latex
\begin{align}
    f(x) & = x^2 - 1 \\
         & = (x+1)(x-1)  <-- 此行输入时仅输入了 "= (x+1)..."
\end{align}
```

#### 6. 智能分式

输入 `/` 得到 `\frac{}{}`。它甚至能在 `\tan ` 这样的命令后正常工作。

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `/x（承接tab）y` | `\frac{x}{y}` |


#### 7. 常用数学与微积分

| 触发 (Trigger) | 结果 (Result) |
| :--- | :--- |
| `dint` | `\int_{0}^{1}  \, dx` |
| `iiint` | `\underset{光标在这里}{\iiint}按tab后光标跳到这里` |
| `par` | `\frac{ \partial y }{ \partial x }` |
| `sum` | `\overset{}{\underset{}{\sum}}` |
| `lim` | `\underset{n \to \infty}{\lim}` |
| `oo` | `\infty` |
| `mk` | `$ $` |
| `dm` | `$$ $$` |
| `cases` | `\begin{cases} ... \end{cases}` |

...以及更多。请直接浏览 `LatexSuiteSnippets.js` 文件以获取全部内容。