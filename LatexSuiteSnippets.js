[	//改动过的内容
	// 有空了整理一下。
	// LatexSuite：中文输入法下的A自动不起效。（但按tab起效）
	// 还有一个缺点：匹配只能匹配到光标以前。
	/*下标专题*/
	{ trigger: "un", replacement: "u_n", options: "mA" },

	/*Latex块显示*/
	{ trigger: "mk", replacement: "$${0:}$ ${1:}", options: "tA" },
	{ trigger: "dm", replacement: "$$\n${0:}$$", options: "tA", priority: -1 },
	{ trigger: /(?<=.+)dm/, replacement: "$$\n${0:}$$", options: "rtA", priority: 1 },

	/*mathbf*/
	{ trigger: /(ReLU|max|min|sigmoid)/, replacement: "\\mathrm{[[0]]}", options: "rAm", priority: 1 },
	{ trigger: "([a-zA-Z]),\\.", replacement: "\\mathbf{[[0]]}", options: "rmA" },
	{ trigger: "bf", replacement: "\\mathbf{$0}", options: "mA" },
	{ trigger: "div", replacement: "\\mathbf{div}$0", options: "mA" },
	{ trigger: "rot", replacement: "\\mathbf{rot}$0", options: "mA", priority: 1 },


	/*快速给选中内容裱成html注释*/
	{ trigger: "/", replacement: "<!-- ${VISUAL} -->", options: "Act" },

	/*快速打出小Latex块*/
	{ trigger: /([ （）：，。\n])(\w+)\$/, replacement: "[[0]]$[[1]]$ ", options: "tA", priority: -1 },

	/*md选中来加粗，加代码块*/
	{ trigger: "*", replacement: "**${VISUAL}**", options: "tA" },
	{ trigger: "`", replacement: "`${VISUAL}`", options: "tA" },

	/*把选中的作为下标、上标*/
	{ trigger: "_", replacement: "_{${VISUAL}}", options: "tmA" },
	{ trigger: "^", replacement: "^{${VISUAL}}", options: "tmA" },

	/*末尾空格退出公式块问题的解决方案*/
	{ trigger: /(\\rfloor|\\rvert|\\rVert|arrow)(.)/, replacement: "[[0]] [[1]]${0:}", options: "rmA", priority: 0 },
	{ trigger: /mod(.)/, replacement: "\\mathrm{\\ mod\\ }[[0]]${0:}", options: "rmA", priority: 0 },
	{ trigger: /\(mod(.)/, replacement: "\\ (\\mathrm{mod\\ }[[0]]${0:}", options: "rmA", priority: 1 },
	{ trigger: /((?:arc)?(?:sin|cos|tan|csc|sec|cot))/, replacement: "\\[[0]] {${0:}}${1:}", options: "rmA", priority: 1 },

	/*命题逻辑符号*/
	{ trigger: "->", replacement: " ➙ ", options: "tmA" },
	{ trigger: "<->", replacement: "↔", options: "tmA", priority: 1 },
	{ trigger: "xor", replacement: "⊕", options: "tmA", priority: 1 },
	{ trigger: /(?<!(\\cup|\\cap|[ABC]).*)(?<=[pqst¬∨∧∃∀].*)(and|a_{n}d)/, replacement: "∧", options: "rmA" },
	{ trigger: /(?<!(\\cup|\\cap|[ABC]).*)(?<=[pqst¬∨∧∃∀].*)or/, replacement: "∨", options: "rmA" },
	{ trigger: "not", replacement: "¬", options: "rmA" },
	{ trigger: /(?<![\w\+\-\*])ex/, replacement: "∃", options: "rmA", priority: 1 },
	{ trigger: "fa", replacement: "∀", options: "mA", priority: 1 },

	/*概率论与数理统计*/
	{ trigger: /(?<=E.*|\\sigma)</, replacement: "\\left< $0 \\right>$1", options: "rmA" },


	/*分式*/
	{ trigger: "/", replacement: "\\frac{$0}{$1}$2", options: "mA" },//遇见分式先打除号。


	/*高数下册*/
	{ trigger: "dlim", replacement: "\\underset{${1:y\\to0}}{\\underset{ ${0:x\\to0} }{ \\lim }}${2:}", options: "mA", priority: 1 },
	{ trigger: "dint", replacement: "\\int_{${0:0}}^{${1:1}} $2 \\, d${3:x}$4", options: "mA" },
	{ trigger: "oint", replacement: "\\underset{$0}{∮}$1", options: "mA" },
	{ trigger: "oiint", replacement: "\\underset{$0}{∯}$1", options: "mA" },
	{ trigger: "oiiint", replacement: "\\underset{$0}{∰}$1", options: "mA" },
	{ trigger: "int", replacement: "\\int", options: "mA" },
	{ trigger: "iint", replacement: "\\underset{$0}{\\iint}$1", options: "mA" },
	{ trigger: "iiint", replacement: "\\underset{$0}{\\iiint}$1", options: "mA" },

	/*集合*/
	{ trigger: "sub=", replacement: "\\subseteq", options: "mA" },
	{ trigger: "sup=", replacement: "\\supseteq", options: "mA" },
	{ trigger: "eset", replacement: "\\varnothing", options: "mA" },
	{ trigger: "set", replacement: "\\{ $0 \\}$1", options: "mA" },
	{ trigger: "or", replacement: "\\cup", options: "mA" },
	{ trigger: "a_{n}d", replacement: "\\cap", options: "mA" },

	/*群论，得要按tab*/
	{ trigger: "c", replacement: "°", options: "m" },		//circle c is for circle

	/*数学符号 */
	{ trigger: "%", replacement: "\\%", options: "mA" },
	{ trigger: "\sim=", replacement: "\approx", options: "mA" },
	{ trigger: "\\", replacement: "\\cancel{${0:}}", options: "mA" },
	{ trigger: "sq", replacement: "^{2}", options: "mA" },
	{ trigger: "sr", replacement: "\\sqrt{${0:}}", options: "mA" },
	{ trigger: "oo", replacement: "\\infty", options: "mA" },
	{ trigger: "arcc", replacement: "arcc", options: "Am" },
	{ trigger: "x*", replacement: "\\times", options: "mA" },
	{ trigger: ".*", replacement: "\\cdot", options: "mA" },
	{ trigger: "inn", replacement: "\\in", options: "mA" },
	{ trigger: "nin", replacement: "\\not\\in", options: "mA" },//not in
	{ trigger: "...", replacement: "\\dots", options: "mA" },
	{ trigger: "v...", replacement: "\\vdots", options: "mA" },
	{ trigger: "|->", replacement: "\\mapsto", options: "mA" },
	{ trigger: "==>", replacement: "\\implies", options: "mA" },
	{ trigger: "\leq=", replacement: "impliedby", options: "mA" },
	{ trigger: "impliedby>", replacement: "Longleftrightarrow", options: "mA" },
	{ trigger: "~", replacement: "\\sim${0:}", options: "mA" },
	{ trigger: "{", replacement: "\\{${VISUAL}\\}", options: "mA" },
	{ trigger: "lim", replacement: "\\underset{${0:n \\to \\infty}}{\\lim}${1:}", options: "mA" },
	{ trigger: "op", replacement: "\\oplus", options: "mA" },
	{ trigger: "ot", replacement: "\\otimes", options: "mA" },
	{ trigger: "rt", replacement: "\\sqrt[${0:}]{${1:}}${2:}", options: "mA" },//开根
	{ trigger: "sum", replacement: "\\overset{${1:}}{\\underset{${0:}}{\\sum}}${2:}", options: "Am" },
	{ trigger: "||", replacement: "\\lVert ${0:} \\rVert", options: "mA", priority: 1 }, // 模长
	{ trigger: "to", replacement: "\\to", options: "mA" },
	{ trigger: /(sh|ch|th)/, replacement: "[[0]]\\ ${0:}", options: "rmA", priority: 1 },
	{ trigger: "ce", replacement: "\\lceil $0 \\rceil$1", options: "mA" },//向上取整
	{ trigger: "fl", replacement: "\\lfloor $0 \\rfloor$1", options: "mA" },//向下取整
	{ trigger: "nab", replacement: "\\nabla_{${0:}}${1:}", options: "mA" },
	{ trigger: "par", replacement: "\\frac{ \\partial ${0:y} }{ \\partial ${1:x} }${2:}", options: "mA" },
	{ trigger: /(?<=\\frac\{ \\partial.+\}\{ \\partial[^}]+)par/, replacement: "\\partial", options: "rmA",priority:1}, // 一般用于多阶偏导的分母的普通偏导符号par
	{ trigger: "der", replacement: "\\frac{d${0:y} }{d${1:x} }${2:}", options: "mA" },
	{ trigger: "vv", replacement: "\\vec{${0:}}", options: "rmA" }, // 向量
	{ trigger: "^", replacement: "^{$0}$1", options: "mA" },
	// 大多数文本编辑器或 Snippet（代码片段）工具在评估触发器时，它们（通常）只“看”光标之前的文本。
	// 所以一般
	// - 你想匹配/ab/，你先输入b后输入a，是不会匹配上的
	// - lookahead`(?=)`都是不起作用的，要使用把后面整体替换的思路。


	/*由于转义字符后面必须带个空格（比如$\tan x$），在行间公式里这个时候（$\tan $）就退出公式块了，没法用除法。解决这个问题。*/
	{ trigger: /(\$.*\\\w+ )\//, replacement: "[[0]]\\frac{$0}{$1}$2", options: "rtA" },

	/*markdown快捷*/
	{ trigger: />i|> i/, replacement: ">[!important]\n>", options: "rtA" },
	{ trigger: />n|> n/, replacement: ">[!note]\n>", options: "rtA" },
	{ trigger: />w|> w/, replacement: ">[!warning]\n>", options: "rtA" },
	{ trigger: />q|> q/, replacement: ">[!question]\n>", options: "rtA" },

	/*字母相关*/
	{ trigger: /((?<![eoauitl])[qwertyipasdfghjklzxcvbmQERTYIASDFGHJKLZXCVM])(\d)/, replacement: "[[0]]_{[[1]]}", options: "rmA", priority: -1 },//单数字脚标
	{ trigger: /([AaMD])_\{([ijn0-9])\}([0-9nji])/, replacement: "[[0]]_{[[1]][[2]]}", options: "rAm" },//双脚标
	{ trigger: /(?<![pq])([xypqkMAbaD])([ijn])/, replacement: "[[0]]_\{[[1]]\}", options: "rAm", priority: -1 },//单个ijn脚标
	{ trigger: /([a-zA-Z])_{i}nn/, replacement: "[[0]]\\in", options: "rmA" },//打出某个字母属于...
	{ trigger: /(a)_{in}n/, replacement: "[[0]]\\in", options: "rmA" },//打出a属于...


	/*排版：在上下方输入*/
	{ trigger: "O", replacement: "\\overset{ $0 }{ ${VISUAL} }", options: "mA" },
	{ trigger: "U", replacement: "\\underset{ $0 }{ ${VISUAL} }", options: "mA" },

	/*线性代数*/
	{ trigger: /([rc])([ijn0-9])/, replacement: "[[0]]_\{[[1]]\}", options: "rAm" },//打出第几行或第几列。
	{ trigger: "tr", replacement: "tr($0)", options: "Am" },
	{ trigger: /(([VUABMPQX]|\\alpha|\\beta) ?(?:_\{[ij0-9ns]\})?)\*/, replacement: "[[0]]^*", options: "rmA", priority: 1 },
	{ trigger: /(([xabVUABMPQX]|\\alpha|\\beta) ?(?:_\{[ij0-9ns]\})?)T/, replacement: "[[0]]^T", options: "rmA", priority: 1 },
	{ trigger: /(([xabVUABMPQX]|\\alpha|\\beta) ?(?:_\{[ij0-9ns]\})?)-1/, replacement: "[[0]]^{-1}", options: "rmA", priority: 1 },
	{ trigger: "har", replacement: "⊙", options: "Am" },


	/*希腊字母*/
	{ trigger: "aa", replacement: "\\alpha", options: "mA" },
	{ trigger: "bb", replacement: "\\beta", options: "mA" },
	{ trigger: "cc", replacement: "\\chi", options: "mA" },
	{ trigger: "dd", replacement: "\\delta", options: "mA" },
	{ trigger: "DD", replacement: "\\Delta", options: "mA" },
	{ trigger: "ee", replacement: "\\varepsilon", options: "mA" },
	{ trigger: "ff", replacement: "\\phi", options: "mA" },
	{ trigger: "FF", replacement: "\\Phi", options: "mA" },
	{ trigger: "gg", replacement: "\\gamma", options: "mA" },
	{ trigger: "GG", replacement: "\\Gamma", options: "mA" },
	{ trigger: "hh", replacement: "\\eta", options: "mA" },
	{ trigger: "jj", replacement: "\\varphi", options: "mA" },
	{ trigger: "kk", replacement: "\\kappa", options: "mA" },
	{ trigger: "ll", replacement: "\\lambda", options: "mA" },
	{ trigger: "LL", replacement: "\\Lambda", options: "mA" },
	{ trigger: "mm", replacement: "\\mu", options: "mA" },
	{ trigger: "nn", replacement: "\\nu", options: "mA" },
	{ trigger: "pp", replacement: "\\pi", options: "mA" },
	{ trigger: "PP", replacement: "\\Pi", options: "mA" },
	{ trigger: "qq", replacement: "\\theta", options: "mA" },
	{ trigger: "QQ", replacement: "\\Theta", options: "mA" },
	{ trigger: "rr", replacement: "\\rho", options: "mA" },
	{ trigger: "ss", replacement: "\\sigma", options: "mA" },
	{ trigger: "SS", replacement: "\\Sigma", options: "mA" },
	{ trigger: "tt", replacement: "\\tau", options: "mA" },
	{ trigger: "uu", replacement: "\\upsilon", options: "mA" },
	{ trigger: "UU", replacement: "\\Upsilon", options: "mA" },
	{ trigger: "ww", replacement: "\\omega", options: "mA" },
	{ trigger: "WW", replacement: "\\Omega", options: "mA" },
	{ trigger: "xx", replacement: "\\xi", options: "mA" },
	{ trigger: "XX", replacement: "\\Xi", options: "mA" },
	{ trigger: "yy", replacement: "\\psi", options: "mA" },
	{ trigger: "YY", replacement: "\\Psi", options: "mA" },
	{ trigger: "zz", replacement: "\\zeta", options: "mA" },

	/*align下连等的排版。*/
	{ trigger: /(?<=\{(align\})\n.*)=/, replacement: "\ &\ =$0", options: "rmA" },
	{ trigger: /(?<=& =.* \\\\\n.*)=/, replacement: "\ &\ =$0", options: "rmA" },

	/*分段函数大括号*/
	{ trigger: "cases", replacement: "\\begin{cases}\n$0\n\\end{cases}", options: "mA" },



	/*----------------------------以下是未改动过的---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
	// Dashes
	// {trigger: "--", replacement: "–", options: "tA"},
	// {trigger: "–-", replacement: "—", options: "tA"},
	// {trigger: "—-", replacement: "---", options: "tA"},


	// Text environment
	{ trigger: "text", replacement: "\\text{$0}$1", options: "mA" },
	{ trigger: "\"", replacement: "\\text{$0}$1", options: "mA" },

	// Basic operations
	{ trigger: "cb", replacement: "^{3}", options: "mA" },
	{ trigger: "_", replacement: "_{$0}$1", options: "mA" },
	{ trigger: "sts", replacement: "_\\text{$0}", options: "mA" },
	{ trigger: "ee", replacement: "e^{ $0 }$1", options: "mA" },
	{ trigger: "invs", replacement: "^{-1}", options: "mA" },


	{ trigger: /([^\\])(exp|log|ln)/, replacement: "[[0]]\\[[1]]", options: "rmA" },
	{ trigger: "conj", replacement: "^{*}", options: "mA" },
	{ trigger: "Im", replacement: "\\mathrm{Im}", options: "mA" },
	{ trigger: "rm", replacement: "\\mathrm{$0}$1", options: "mA" },

	// Linear algebra
	{ trigger: /([^\\])(det)/, replacement: "[[0]]\\[[1]]", options: "rmA" },
	{ trigger: "trace", replacement: "\\mathrm{Tr}", options: "mA" },

	// More operations
	{ trigger: "([a-zA-Z])hat", replacement: "\\hat{[[0]]}", options: "rmA" },
	{ trigger: "([a-zA-Z])bar", replacement: "\\bar{[[0]]}", options: "rmA" },
	{ trigger: "([a-zA-Z])dot", replacement: "\\dot{[[0]]}", options: "rmA", priority: -1 },
	{ trigger: "([a-zA-Z])ddot", replacement: "\\ddot{[[0]]}", options: "rmA", priority: 1 },
	{ trigger: "([a-zA-Z])tilde", replacement: "\\tilde{[[0]]}", options: "rmA" },
	{ trigger: "([a-zA-Z])und", replacement: "\\underline{[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}),\\.", replacement: "\\boldsymbol{\\[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK})\\.,", replacement: "\\boldsymbol{\\[[0]]}", options: "rmA" },

	{ trigger: "hat", replacement: "\\hat{$0}$1", options: "mA" },
	{ trigger: "bar", replacement: "\\bar{$0}$1", options: "mA" },
	{ trigger: "dot", replacement: "\\dot{$0}$1", options: "mA", priority: -1 },
	{ trigger: "ddot", replacement: "\\ddot{$0}$1", options: "mA" },
	{ trigger: "cdot", replacement: "\\cdot", options: "mA" },
	{ trigger: "tilde", replacement: "\\tilde{$0}$1", options: "mA" },
	{ trigger: "und", replacement: "\\underline{$0}$1", options: "mA" },

	// More auto letter subscript
	{ trigger: /([A-Za-z])_(\d\d)/, replacement: "[[0]]_{[[1]]}", options: "rmA" },
	{ trigger: /\\hat{([A-Za-z])}(\d)/, replacement: "\\hat{[[0]]}_{[[1]]}", options: "rmA" },
	{ trigger: /\\mathbf{([A-Za-z])}(\d)/, replacement: "\\mathbf{[[0]]}_{[[1]]}", options: "rmA" },

	// Symbols
	{ trigger: "prod", replacement: "\\prod", options: "mA" },
	{ trigger: "\\prod", replacement: "\\prod_{${0:i}=${1:1}}^{${2:N}} $3", options: "m" },
	{ trigger: "+-", replacement: "\\pm", options: "mA" },
	{ trigger: "-+", replacement: "\\mp", options: "mA" },

	{ trigger: "===", replacement: "\\equiv", options: "mA" },
	{ trigger: "!=", replacement: "\\neq", options: "mA" },
	{ trigger: ">=", replacement: "\\geq", options: "mA" },
	{ trigger: "<=", replacement: "\\leq", options: "mA" },
	{ trigger: ">>", replacement: "\\gg", options: "mA" },
	{ trigger: "<<", replacement: "\\ll", options: "mA" },
	{ trigger: "prop", replacement: "\\propto", options: "mA" },




	{ trigger: "LL", replacement: "\\mathcal{L}", options: "mA" },
	{ trigger: "HH", replacement: "\\mathcal{H}", options: "mA" },
	{ trigger: "CC", replacement: "\\mathbb{C}", options: "mA" },
	{ trigger: "RR", replacement: "\\mathbb{R}", options: "mA" },
	{ trigger: "ZZ", replacement: "\\mathbb{Z}", options: "mA" },
	{ trigger: "NN", replacement: "\\mathbb{N}", options: "mA" },

	// Handle spaces and backslashes

	// Snippet variables can be used as shortcuts when writing snippets.
	// For example, ${GREEK} below is shorthand for "alpha|beta|gamma|Gamma|delta|..."
	// You can edit snippet variables under the Advanced snippet settings section.

	{ trigger: "([^\\\\])(${GREEK})", replacement: "[[0]]\\[[1]]", options: "rmA", description: "Add backslash before Greek letters" },
	{ trigger: "([^\\\\])(${SYMBOL})", replacement: "[[0]]\\[[1]]", options: "rmA", description: "Add backslash before symbols" },

	// Insert space after Greek letters and symbols
	{ trigger: "\\\\(${GREEK}|${SYMBOL}|${MORE_SYMBOLS})([A-Za-z])", replacement: "\\[[0]] [[1]]", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) sr", replacement: "\\[[0]]^{2}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) cb", replacement: "\\[[0]]^{3}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) hat", replacement: "\\hat{\\[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) dot", replacement: "\\dot{\\[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) bar", replacement: "\\bar{\\[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) tilde", replacement: "\\tilde{\\[[0]]}", options: "rmA" },
	{ trigger: "\\\\(${GREEK}|${SYMBOL}) und", replacement: "\\underline{\\[[0]]}", options: "rmA" },


	// Visual operations
	{ trigger: "H", replacement: "\\underbrace{ ${VISUAL} }_{ $0 }", options: "mA" },
	{ trigger: "B", replacement: "\\overbrace{ ${VISUAL} }^{ $0 }", options: "mA" },
	{ trigger: "C", replacement: "\\cancel{ ${VISUAL} }", options: "mA" },
	{ trigger: "K", replacement: "\\cancelto{ $0 }{ ${VISUAL} }", options: "mA" },
	{ trigger: "S", replacement: "\\sqrt{ ${VISUAL} }", options: "mA" },


	// Physics
	{ trigger: "kbt", replacement: "k_{B}T", options: "mA" },
	{ trigger: "msun", replacement: "M_{\\odot}", options: "mA" },

	// Quantum mechanics
	{ trigger: "dag", replacement: "^{\\dagger}", options: "mA" },
	{ trigger: "bra", replacement: "\\bra{$0} $1", options: "mA" },
	{ trigger: "ket", replacement: "\\ket{$0} $1", options: "mA" },
	{ trigger: "brk", replacement: "\\braket{ $0 | $1 } $2", options: "mA" },
	{ trigger: "outer", replacement: "\\ket{${0:\\psi}} \\bra{${0:\\psi}} $1", options: "mA" },

	// Chemistry
	{ trigger: "pu", replacement: "\\pu{ $0 }", options: "mA" },
	{ trigger: "cee", replacement: "\\ce{ $0 }", options: "mA" },
	{ trigger: "he4", replacement: "{}^{4}_{2}He ", options: "mA" },
	{ trigger: "he3", replacement: "{}^{3}_{2}He ", options: "mA" },
	{ trigger: "iso", replacement: "{}^{${0:4}}_{${1:2}}${2:He}", options: "mA" },


	// Environments
	{ trigger: "pmat", replacement: "\\begin{pmatrix}\n$0\n\\end{pmatrix}", options: "MA" },
	{ trigger: "bmat", replacement: "\\begin{bmatrix}\n$0\n\\end{bmatrix}", options: "MA" },
	{ trigger: "Bmat", replacement: "\\begin{Bmatrix}\n$0\n\\end{Bmatrix}", options: "MA" },
	{ trigger: "vmat", replacement: "\\begin{vmatrix}\n$0\n\\end{vmatrix}", options: "MA" },
	{ trigger: "Vmat", replacement: "\\begin{Vmatrix}\n$0\n\\end{Vmatrix}", options: "MA" },
	{ trigger: "matrix", replacement: "\\begin{matrix}\n$0\n\\end{matrix}", options: "MA" },

	{ trigger: "pmat", replacement: "\\begin{pmatrix}$0\\end{pmatrix}", options: "nA" },
	{ trigger: "bmat", replacement: "\\begin{bmatrix}$0\\end{bmatrix}", options: "nA" },
	{ trigger: "Bmat", replacement: "\\begin{Bmatrix}$0\\end{Bmatrix}", options: "nA" },
	{ trigger: "vmat", replacement: "\\begin{vmatrix}$0\\end{vmatrix}", options: "nA" },
	{ trigger: "Vmat", replacement: "\\begin{Vmatrix}$0\\end{Vmatrix}", options: "nA" },
	{ trigger: "matrix", replacement: "\\begin{matrix}$0\\end{matrix}", options: "nA" },
	{ trigger: "beg", replacement: "\\begin{$0}\n$1\n\\end{$0}", options: "mA" },
	{ trigger: "align", replacement: "\\begin{align}\n$0\n\\end{align}", options: "mA" },
	{ trigger: "array", replacement: "\\begin{array}\n$0\n\\end{array}", options: "mA" },


	// Brackets
	{ trigger: "avg", replacement: "\\langle $0 \\rangle$1", options: "mA" },
	{ trigger: "(", replacement: "(${VISUAL})", options: "mA" },
	{ trigger: "[", replacement: "[${VISUAL}]", options: "mA" },
	{ trigger: "(", replacement: "($0)$1", options: "mA" },
	{ trigger: "[", replacement: "[$0]$1", options: "mA" },
	{ trigger: "lr(", replacement: "\\left( $0 \\right) $1", options: "mA" },
	{ trigger: "lr{", replacement: "\\left\\{ $0 \\right\\} $1", options: "mA" },
	{ trigger: "lr[", replacement: "\\left[ $0 \\right] $1", options: "mA" },
	{ trigger: "lr|", replacement: "\\left| $0 \\right| $1", options: "mA" },
	{ trigger: "lra", replacement: "\\left< $0 \\right> $1", options: "mA" },


	// Misc

	// Automatically convert standalone letters in text to math (except a, A, I).
	// (Un-comment to enable)
	// {trigger: /([^'])\b([B-HJ-Zb-z])\b([\n\s.,?!:'])/, replacement: "[[0]]$[[1]]$[[2]]", options: "tA"},

	// Automatically convert Greek letters in text to math.
	// {trigger: "(${GREEK})([\\n\\s.,?!:'])", replacement: "$\\[[0]]$[[1]]", options: "rtAw"},

	// Automatically convert text of the form "x=2" and "x=n+1" to math.
	// {trigger: /([A-Za-z]=\d+)([\n\s.,?!:'])/, replacement: "$[[0]]$[[1]]", options: "rtAw"},
	// {trigger: /([A-Za-z]=[A-Za-z][+-]\d+)([\n\s.,?!:'])/, replacement: "$[[0]]$[[1]]", options: "tAw"},


	// Snippet replacements can have placeholders.
	{ trigger: "tayl", replacement: "${0:f}(${1:x} + ${2:h}) = ${0:f}(${1:x}) + ${0:f}'(${1:x})${2:h} + ${0:f}''(${1:x}) \\frac{${2:h}^{2}}{2!} + \\dots$3", options: "mA", description: "Taylor expansion" },

	// Snippet replacements can also be JavaScript functions.
	// See the documentation for more information.
	{
		trigger: /iden(\d)/, replacement: (match) => {
			const n = match[1];

			let arr = [];
			for (let j = 0; j < n; j++) {
				arr[j] = [];
				for (let i = 0; i < n; i++) {
					arr[j][i] = (i === j) ? 1 : 0;
				}
			}

			let output = arr.map(el => el.join(" & ")).join(" \\\\\n");
			output = `\\begin{pmatrix}\n${output}\n\\end{pmatrix}`;
			return output;
		}, options: "mA", description: "N x N identity matrix"
	},
]
