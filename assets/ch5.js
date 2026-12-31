window.CONTENT.chapters.push({
  id: "ch5",
  num: "Chapter 5",
  title: "Methods of integration",
  en: "Methods of integration",
  summary: "Integration is not one rule but a set of methods, and the exam question is always which one to reach for. This chapter gives the standard integrals to memorise, then substitution, by parts, partial fractions and long division, trigonometric integrals of $\tan$, $\sec$, $\cot$ and $\csc$, powers of $\sin$ and $\cos$, trigonometric substitution and the same substitution after a change of variable, and completing the square, with the order to try them in.",
  blocks: [
    { t: "h", x: "1) The table to memorise" },
    {
      t: "p",
      x: "Every method in this chapter ends by landing on one of these. If a step does not look like it is heading for an entry in this table, the method being used is probably the wrong one."
    },
    {
      t: "table",
      head: ["Integral", "Result"],
      rows: [
        ["$\\displaystyle\\int x^{n}\\,dx$", "$\\dfrac{x^{n+1}}{n+1} + c, \\quad n \\neq -1$"],
        ["$\\displaystyle\\int \\dfrac{1}{x}\\,dx$", "$\\ln|x| + c$"],
        ["$\\displaystyle\\int e^{x}\\,dx$", "$e^{x} + c$"],
        ["$\\displaystyle\\int a^{x}\\,dx$", "$\\dfrac{a^{x}}{\\ln a} + c$"],
        ["$\\displaystyle\\int \\sin x\\,dx$", "$-\\cos x + c$"],
        ["$\\displaystyle\\int \\cos x\\,dx$", "$\\sin x + c$"],
        ["$\\displaystyle\\int \\sec^{2}x\\,dx$", "$\\tan x + c$"],
        ["$\\displaystyle\\int \\csc^{2}x\\,dx$", "$-\\cot x + c$"],
        ["$\\displaystyle\\int \\sec x\\tan x\\,dx$", "$\\sec x + c$"],
        ["$\\displaystyle\\int \\csc x\\cot x\\,dx$", "$-\\csc x + c$"],
        ["$\\displaystyle\\int \\dfrac{1}{1 + x^{2}}\\,dx$", "$\\tan^{-1}x + c$"],
        ["$\\displaystyle\\int \\dfrac{1}{\\sqrt{1 - x^{2}}}\\,dx$", "$\\sin^{-1}x + c$"],
        ["$\\displaystyle\\int \\tan x\\,dx$", "$\\ln|\\sec x| + c$"],
        ["$\\displaystyle\\int \\cot x\\,dx$", "$\\ln|\\sin x| + c$"]
      ]
    },
    {
      t: "ar",
      x: [
        "التكامل ليس قاعدة واحدة بل مجموعة طرق، والسؤال في الامتحان دائمًا هو: أي طريقة أستخدم؟",
        "الجدول فوق هو ما يجب حفظه: تكامل x^n، وتكامل 1 ÷ x، وتكامل e^x و a^x، وتكامل الجيب وجيب التمام، وتكامل sec² و csc²، وتكامل 1 ÷ (1 + x²) و 1 ÷ √(1 − x²)، وتكامل tan x و cot x.",
        "كل طريقة في هذا الفصل تنتهي بالوصول إلى أحد هذه المدخلات، ولو لم تكن الخطوات في طريقها إلى مدخل من الجدول فالطريقة غالبًا غير مناسبة."
      ]
    },
    { t: "h", x: "2) Substitution" },
    {
      t: "p",
      x: "Substitution is the first method to try. Choose a part of the integrand, call it $u$, and hope that its derivative is already sitting in the integrand, up to a constant. Then $du = u'\\,dx$, and the integral becomes an integral in $u$:"
    },
    { t: "f", x: "$\\displaystyle\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du, \\qquad u = g(x)$" },
    {
      t: "note",
      x: "The constant you may be missing can be supplied by hand. If $du = 2x\\,dx$ and the integrand only has $x\\,dx$, write $x\\,dx = \\dfrac{1}{2}du$ and carry the $\\dfrac{1}{2}$ outside the integral."
    },
    {
      t: "ex",
      title: "Example 5.1 (from his sheet)",
      lines: [
        "$\\displaystyle\\int (x^3 + 2x)^2\\,dx$",
        "Expand first: $\\displaystyle\\int (x^6 + 4x^4 + 4x^2)\\,dx$",
        "$= \\dfrac{x^7}{7} + \\dfrac{4x^5}{5} + \\dfrac{4x^3}{3} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.2 (from his sheet)",
      lines: [
        "$\\displaystyle\\int \\dfrac{x^2 + 1}{(x^3 + 3x)^4}\\,dx$",
        "Take $u = x^3 + 3x$, so $du = (3x^2 + 3)\\,dx = 3(x^2 + 1)\\,dx$, that is $(x^2 + 1)\\,dx = \\dfrac{1}{3}du$.",
        "$= \\dfrac{1}{3}\\displaystyle\\int u^{-4}\\,du = \\dfrac{1}{3}\\cdot\\dfrac{u^{-3}}{-3} + c = -\\dfrac{1}{9(x^3 + 3x)^3} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.3 (from his sheet)",
      lines: [
        "$\\displaystyle\\int \\dfrac{2x - 3}{\\sqrt[3]{x^2 - 3x}}\\,dx$",
        "Take $u = x^2 - 3x$, so $du = (2x - 3)\\,dx$, which is exactly the top.",
        "$= \\displaystyle\\int u^{-\\frac{1}{3}}\\,du = \\dfrac{u^{\\frac{2}{3}}}{\\frac{2}{3}} + c = \\dfrac{3}{2}(x^2 - 3x)^{\\frac{2}{3}} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.4 (from his sheet)",
      lines: [
        "$\\displaystyle\\int \\dfrac{x\\,\\sin^{-1}(x^2)}{\\sqrt{1 - x^4}}\\,dx$",
        "Take $u = \\sin^{-1}(x^2)$, so $du = \\dfrac{2x}{\\sqrt{1 - x^4}}\\,dx$, and the $x\\,dx$ in the integrand is exactly the piece needed.",
        "$= \\dfrac{1}{2}\\displaystyle\\int u\\,du = \\dfrac{u^2}{4} + c = \\dfrac{1}{4}\\left(\\sin^{-1}(x^2)\\right)^2 + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.5 (from his sheet)",
      lines: [
        "$\\displaystyle\\int \\dfrac{x\\ln(x^2 + 4)}{x^2 + 4}\\,dx$",
        "Take $u = \\ln(x^2 + 4)$, so $du = \\dfrac{2x}{x^2 + 4}\\,dx$.",
        "$= \\dfrac{1}{2}\\displaystyle\\int u\\,du = \\dfrac{u^2}{4} + c = \\dfrac{1}{4}\\ln^2(x^2 + 4) + c$."
      ]
    },
    { t: "h", x: "3) Integration by parts" },
    {
      t: "p",
      x: "By parts is for a product of two different kinds of function: a polynomial times an exponential, a polynomial times a sine or cosine, a logarithm on its own, or an inverse trigonometric function on its own. The formula comes from the product rule, rearranged:"
    },
    { t: "f", x: "$\\displaystyle\\int u\\,dv = uv - \\int v\\,du$" },
    {
      t: "p",
      x: "The choice of $u$ is what decides whether the problem gets easier. Take $u$ to be the part that gets simpler when differentiated (a power, a logarithm, an inverse trigonometric function) and $dv$ to be the part that can be integrated."
    },
    {
      t: "ex",
      title: "Example 5.6",
      lines: [
        "$\\displaystyle\\int x e^{x}\\,dx$",
        "Take $u = x$ and $dv = e^{x}dx$, so $du = dx$ and $v = e^{x}$.",
        "$= xe^{x} - \\displaystyle\\int e^{x}\\,dx = (x - 1)e^{x} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.7",
      lines: [
        "$\\displaystyle\\int x^{2}e^{x}\\,dx$",
        "Take $u = x^{2}$, $dv = e^{x}dx$: $= x^{2}e^{x} - 2\\displaystyle\\int xe^{x}\\,dx$.",
        "The remaining integral is Example 5.6, so $= x^{2}e^{x} - 2(x - 1)e^{x} + c = (x^{2} - 2x + 2)e^{x} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.8",
      lines: [
        "$\\displaystyle\\int \\ln x\\,dx$",
        "Take $u = \\ln x$ and $dv = dx$, so $du = \\dfrac{1}{x}dx$ and $v = x$.",
        "$= x\\ln x - \\displaystyle\\int x\\cdot\\dfrac{1}{x}\\,dx = x\\ln x - x + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.9",
      lines: [
        "$\\displaystyle\\int x\\sin x\\,dx$",
        "Take $u = x$ and $dv = \\sin x\\,dx$, so $du = dx$ and $v = -\\cos x$.",
        "$= -x\\cos x + \\displaystyle\\int \\cos x\\,dx = -x\\cos x + \\sin x + c$."
      ]
    },
    {
      t: "p",
      x: "When $u$ is a polynomial, every round of by parts lowers its degree by one, so a long question is really a table. One column is differentiated until it reaches zero, the other is integrated the same number of times, and the answer is read off the diagonals with alternating signs, $+ - + -$."
    },
    {
      t: "ex",
      title: "Example 5.9b (the table method, on a polynomial of degree two)",
      lines: [
        "$\\displaystyle\\int \\left(x^{2} + 7x - 5\\right)\\cos 2x\\,dx$.",
        "Differentiate $x^{2} + 7x - 5$ down to zero: $2x + 7$, then $2$, then $0$.",
        "Integrate $\\cos 2x$ the same number of times: $\\dfrac{\\sin 2x}{2}$, then $-\\dfrac{\\cos 2x}{4}$, then $-\\dfrac{\\sin 2x}{8}$.",
        "Multiply along the diagonals with alternating signs: $\\left(x^{2} + 7x - 5\\right)\\dfrac{\\sin 2x}{2} + \\left(2x + 7\\right)\\dfrac{\\cos 2x}{4} - 2\\cdot\\dfrac{\\sin 2x}{8} + C$.",
        "So the answer is $\\dfrac{\\left(x^{2} + 7x - 5\\right)\\sin 2x}{2} + \\dfrac{\\left(2x + 7\\right)\\cos 2x}{4} - \\dfrac{\\sin 2x}{4} + C$.",
        "Check by differentiating: the $x^{2}$ and $x$ terms from the two products cancel against the derivative of the second product, and what remains is $\\left(x^{2} + 7x - 5\\right)\\cos 2x$, the integrand."
      ]
    },
    {
      t: "ar",
      x: [
        "التكامل بالتجزئة يُستخدم عندما يكون المقدار حاصل ضرب دالتين مختلفتين في النوع: كثيرة حدود × دالة أسية، أو كثيرة حدود × جيب أو جيب تمام، أو لوغاريتم وحده، أو دالة مثلثية عكسية وحدها.",
        "القاعدة: تكامل u dv = uv − تكامل v du. واختيار u هو الذي يحدد إن كانت المسألة ستسهل: اختر u الجزء الذي يبسط عند الاشتقاق مثل القوة أو اللوغاريتم أو الدالة العكسية، و dv الجزء الذي يمكن تكامله.",
        "مثال: تكامل x e^x = (x − 1)e^x + c، وتكامل ln x = x ln x − x + c."
      ]
    },
    { t: "h", x: "4) Partial fractions and long division" },
    {
      t: "p",
      x: "A rational function with a factorable denominator is broken into simpler fractions that each integrate to a logarithm. If the degree of the top is not smaller than the degree of the bottom, divide first, then work on the remainder."
    },
    {
      t: "ex",
      title: "Example 5.10",
      lines: [
        "$\\displaystyle\\int \\dfrac{x + 1}{(x - 1)(x + 2)}\\,dx$",
        "Write $\\dfrac{x + 1}{(x - 1)(x + 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 2}$, so $x + 1 = A(x + 2) + B(x - 1)$.",
        "At $x = 1$: $2 = 3A$, so $A = \\dfrac{2}{3}$. At $x = -2$: $-1 = -3B$, so $B = \\dfrac{1}{3}$.",
        "$= \\dfrac{2}{3}\\ln|x - 1| + \\dfrac{1}{3}\\ln|x + 2| + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.11",
      lines: [
        "$\\displaystyle\\int \\dfrac{2x + 3}{x^{2} - 4}\\,dx$",
        "$\\dfrac{2x + 3}{(x - 2)(x + 2)} = \\dfrac{A}{x - 2} + \\dfrac{B}{x + 2}$, so $2x + 3 = A(x + 2) + B(x - 2)$.",
        "At $x = 2$: $7 = 4A$, so $A = \\dfrac{7}{4}$. At $x = -2$: $-1 = -4B$, so $B = \\dfrac{1}{4}$.",
        "$= \\dfrac{7}{4}\\ln|x - 2| + \\dfrac{1}{4}\\ln|x + 2| + c$."
      ]
    },
    {
      t: "ar",
      x: [
        "الكسر الجبري الذي يمكن تحليل مقامه يُفكك إلى كسور أبسط كل واحد منها يتكامل إلى لوغاريتم.",
        "ولو كانت درجة البسط أكبر من أو تساوي درجة المقام نقسم أولًا (قسمة مطولة) ثم نتعامل مع الباقي.",
        "مثال: (x + 1) ÷ ((x − 1)(x + 2)) = (2 ÷ 3) ÷ (x − 1) + (1 ÷ 3) ÷ (x + 2)، والتكامل (2 ÷ 3) ln|x − 1| + (1 ÷ 3) ln|x + 2| + c."
      ]
    },
    { t: "h", x: "5) Trigonometric substitution" },
    {
      t: "p",
      x: "When a square root of the form $\\sqrt{a^{2} - x^{2}}$, $\\sqrt{a^{2} + x^{2}}$ or $\\sqrt{x^{2} - a^{2}}$ appears, the substitution is chosen so that a Pythagorean identity collapses the root. There are only three cases, and the table is the whole method:"
    },
    {
      t: "table",
      head: ["Root in the integrand", "Substitute", "Then $dx$ is", "And the root becomes"],
      rows: [
        ["$\\sqrt{a^{2} - x^{2}}$", "$x = a\\sin\\theta$", "$dx = a\\cos\\theta\\,d\\theta$", "$\\sqrt{a^{2} - x^{2}} = a\\cos\\theta$"],
        ["$\\sqrt{a^{2} + x^{2}}$", "$x = a\\tan\\theta$", "$dx = a\\sec^{2}\\theta\\,d\\theta$", "$\\sqrt{a^{2} + x^{2}} = a\\sec\\theta$"],
        ["$\\sqrt{x^{2} - a^{2}}$", "$x = a\\sec\\theta$", "$dx = a\\sec\\theta\\tan\\theta\\,d\\theta$", "$\\sqrt{x^{2} - a^{2}} = a\\tan\\theta$"]
      ]
    },
    {
      t: "p",
      x: "Two consequences of the table are worth saying out loud. The root always disappears, which is the point, so what is left is a trigonometric integral done with the identities in chapter 12. And the answer has to be turned back into $x$ at the end, which is done from the triangle the substitution describes: $\\sin\\theta = \\dfrac{x}{a}$ fixes the opposite side and the hypotenuse, and Pythagoras gives the third side."
    },
    {
      t: "ex",
      title: "Example 5.12",
      lines: [
        "$\\displaystyle\\int \\dfrac{x^{2}}{\\sqrt{4 - x^{2}}}\\,dx$",
        "Put $x = 2\\sin\\theta$, so $dx = 2\\cos\\theta\\,d\\theta$ and $\\sqrt{4 - x^{2}} = 2\\cos\\theta$.",
        "The integral becomes $\\displaystyle\\int 4\\sin^{2}\\theta\\cdot 2\\cos\\theta \\div (2\\cos\\theta)\\,d\\theta = 4\\int \\sin^{2}\\theta\\,d\\theta$.",
        "Using $\\sin^{2}\\theta = \\dfrac{1 - \\cos 2\\theta}{2}$: $= 2\\theta - \\sin 2\\theta + c$.",
        "Back in $x$, with $\\theta = \\sin^{-1}\\dfrac{x}{2}$ and $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\dfrac{x\\sqrt{4 - x^{2}}}{2}$: $= 2\\sin^{-1}\\dfrac{x}{2} - \\dfrac{x\\sqrt{4 - x^{2}}}{2} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.12b (the same method with $a = 5$)",
      lines: [
        "$\\displaystyle\\int \\dfrac{x^{2}}{\\sqrt{25 - x^{2}}}\\,dx$.",
        "Put $x = 5\\sin\\theta$, so $dx = 5\\cos\\theta\\,d\\theta$ and $\\sqrt{25 - x^{2}} = 5\\cos\\theta$.",
        "The integral becomes $\\displaystyle\\int \\dfrac{25\\sin^{2}\\theta}{5\\cos\\theta}\\cdot 5\\cos\\theta\\,d\\theta = 25\\int\\sin^{2}\\theta\\,d\\theta$.",
        "With $\\sin^{2}\\theta = \\dfrac{1 - \\cos 2\\theta}{2}$: $25\\left[\\dfrac{\\theta}{2} - \\dfrac{\\sin 2\\theta}{4}\\right] + C = \\dfrac{25\\theta}{2} - \\dfrac{25\\sin\\theta\\cos\\theta}{2} + C$.",
        "With $\\sin\\theta = \\dfrac{x}{5}$ and $\\cos\\theta = \\dfrac{\\sqrt{25 - x^{2}}}{5}$: $\\dfrac{25}{2}\\sin^{-1}\\dfrac{x}{5} - \\dfrac{x\\sqrt{25 - x^{2}}}{2} + C$.",
        "Check by differentiating: the first term gives $\\dfrac{25}{2}\\cdot\\dfrac{1}{\\sqrt{25 - x^{2}}}$, and the second gives $-\\dfrac{\\sqrt{25 - x^{2}}}{2} + \\dfrac{x^{2}}{2\\sqrt{25 - x^{2}}}$, so the total is $\\dfrac{25 - (25 - x^{2}) + x^{2}}{2\\sqrt{25 - x^{2}}} = \\dfrac{x^{2}}{\\sqrt{25 - x^{2}}}$, which is the integrand."
      ]
    },
    { t: "h", x: "6) Trigonometric integrals" },
    {
      t: "p",
      x: "An integral of a power of $\\tan$ or $\\sec$ (and the mirror pair $\\cot$, $\\csc$) is done by keeping one factor for the differential and turning everything else into the other function. Which factor to keep is decided by which power is even:"
    },
    {
      t: "table",
      head: ["Integrand", "Keep for $du$", "Turn the rest into", "Substitute"],
      rows: [
        ["$\\tan^{n}x\\sec^{m}x$, $m$ even", "$\\sec^{2}x\\,dx$", "$\\tan$, using $\\sec^{2}x = 1 + \\tan^{2}x$", "$u = \\tan x$"],
        ["$\\tan^{n}x\\sec^{m}x$, $n$ odd", "$\\sec x\\tan x\\,dx$", "$\\sec$, using $\\tan^{2}x = \\sec^{2}x - 1$", "$u = \\sec x$"],
        ["$\\cot^{n}x\\csc^{m}x$, $m$ even", "$\\csc^{2}x\\,dx$", "$\\cot$, using $\\csc^{2}x = 1 + \\cot^{2}x$", "$u = \\cot x$"],
        ["$\\cot^{n}x\\csc^{m}x$, $n$ odd", "$\\csc x\\cot x\\,dx$", "$\\csc$, using $\\cot^{2}x = \\csc^{2}x - 1$", "$u = \\csc x$"]
      ]
    },
    {
      t: "ex",
      title: "Example 5.13 (the power of $\\sec$ is even)",
      lines: [
        "$\\displaystyle\\int \\tan^{2}x\\sec^{4}x\\,dx$.",
        "Keep $\\sec^{2}x\\,dx$ and write the remaining $\\sec^{2}x$ as $1 + \\tan^{2}x$: $\\displaystyle\\int \\tan^{2}x\\left(1 + \\tan^{2}x\\right)\\sec^{2}x\\,dx$.",
        "With $u = \\tan x$, $du = \\sec^{2}x\\,dx$, so the integral is $\\displaystyle\\int\\left(u^{2} + u^{4}\\right)du = \\dfrac{u^{3}}{3} + \\dfrac{u^{5}}{5} + C$.",
        "So the answer is $\\dfrac{\\tan^{3}x}{3} + \\dfrac{\\tan^{5}x}{5} + C$.",
        "Check: differentiating gives $\\tan^{2}x\\sec^{2}x + \\tan^{4}x\\sec^{2}x = \\tan^{2}x\\sec^{2}x\\left(1 + \\tan^{2}x\\right) = \\tan^{2}x\\sec^{4}x$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 5.14 (the derivative of the whole bracket is already there)",
      lines: [
        "$\\displaystyle\\int \\left(\\sec x + \\tan x\\right)^{10}\\sec x\\,dx$.",
        "The derivative of the bracket is $\\sec x\\tan x + \\sec^{2}x = \\sec x\\left(\\sec x + \\tan x\\right)$, so the $\\sec x$ in the integrand is exactly what the substitution needs.",
        "With $u = \\sec x + \\tan x$ we get $du = \\sec x\\left(\\sec x + \\tan x\\right)dx = u\\sec x\\,dx$, so $\\sec x\\,dx = \\dfrac{du}{u}$ and the integrand becomes $u^{10}\\cdot\\dfrac{du}{u} = u^{9}\\,du$.",
        "So the answer is $\\dfrac{\\left(\\sec x + \\tan x\\right)^{10}}{10} + C$.",
        "Check by differentiating: $\\dfrac{10\\left(\\sec x + \\tan x\\right)^{9}}{10}\\cdot\\sec x\\left(\\sec x + \\tan x\\right) = \\left(\\sec x + \\tan x\\right)^{10}\\sec x$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 5.15 (the mirror pair, $\\cot$ and $\\csc$)",
      lines: [
        "$\\displaystyle\\int \\cot^{4}x\\csc^{6}x\\,dx$.",
        "The power of $\\csc$ is even, so keep $\\csc^{2}x\\,dx$ and write $\\csc^{4}x = \\left(1 + \\cot^{2}x\\right)^{2}$.",
        "With $u = \\cot x$, $du = -\\csc^{2}x\\,dx$, the integral becomes $-\\displaystyle\\int u^{4}\\left(1 + u^{2}\\right)^{2}du = -\\int\\left(u^{4} + 2u^{6} + u^{8}\\right)du$.",
        "That is $-\\left[\\dfrac{u^{5}}{5} + \\dfrac{2u^{7}}{7} + \\dfrac{u^{9}}{9}\\right] + C$.",
        "So the answer is $-\\dfrac{\\cot^{5}x}{5} - \\dfrac{2\\cot^{7}x}{7} - \\dfrac{\\cot^{9}x}{9} + C$."
      ]
    },
    {
      t: "note",
      x: "Two cases this table does not cover. When the power of $\\sec$ is odd and the power of $\\tan$ is even, neither factor can be spared and the integral goes by parts instead: $\\displaystyle\\int\\sec^{3}x\\,dx = \\dfrac{1}{2}\\left(\\sec x\\tan x + \\ln\\left|\\sec x + \\tan x\\right|\\right) + C$. And when the two functions carry different angles, as in $\\displaystyle\\int\\sin 3x\\cos 5x\\,dx$, the product-to-sum rules in chapter 12 turn it into a sum before anything else is tried."
    },
    { t: "h", x: "7) Completing the square" },
    {
      t: "p",
      x: "A quadratic that does not factor still becomes one of the standard forms after completing the square: $x^{2} + bx + c = \\left(x + \\dfrac{b}{2}\\right)^{2} + \\left(c - \\dfrac{b^{2}}{4}\\right)$. Then it is either an arctangent or a logarithm."
    },
    {
      t: "ex",
      title: "Example 5.16",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{x^{2} + 4x + 13}$",
        "$x^{2} + 4x + 13 = (x + 2)^{2} + 9$.",
        "Put $u = x + 2$, $du = dx$: $\\displaystyle\\int \\dfrac{du}{u^{2} + 9} = \\dfrac{1}{3}\\tan^{-1}\\dfrac{u}{3} + c = \\dfrac{1}{3}\\tan^{-1}\\dfrac{x + 2}{3} + c$."
      ]
    },
    {
      t: "ex",
      title: "Example 5.17",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{\\sqrt{x^{2} + 2x + 5}}$",
        "$x^{2} + 2x + 5 = (x + 1)^{2} + 4$.",
        "$= \\ln\\left|x + 1 + \\sqrt{x^{2} + 2x + 5}\\right| + c$, using the standard form $\\displaystyle\\int \\dfrac{du}{\\sqrt{u^{2} + a^{2}}} = \\ln\\left|u + \\sqrt{u^{2} + a^{2}}\\right| + c$."
      ]
    },
    { t: "h", x: "8) Powers of $\\sin$ and $\\cos$ together" },
    {
      t: "p",
      x: "Chapter 12 does $\\displaystyle\\int \\sin^n x\\,dx$ and $\\displaystyle\\int \\cos^n x\\,dx$ on their own: keep one factor when the power is odd, lower the power when it is even. The mixed integral $\\displaystyle\\int \\sin^m x\\cos^n x\\,dx$ is settled by the same two ideas, and which one applies is decided by whichever power is odd."
    },
    {
      t: "table",
      head: ["Integrand", "Keep for $du$", "Turn the rest into", "Substitute"],
      rows: [
        ["$\\sin^m x\\cos^n x$, $m$ odd", "$\\sin x\\,dx$", "$\\cos$, using $\\sin^2 x = 1 - \\cos^2 x$", "$u = \\cos x$"],
        ["$\\sin^m x\\cos^n x$, $n$ odd", "$\\cos x\\,dx$", "$\\sin$, using $\\cos^2 x = 1 - \\sin^2 x$", "$u = \\sin x$"],
        ["both powers even", "nothing is left over", "lower both with $\\sin^2 x = \\dfrac{1}{2}(1 - \\cos 2x)$ and $\\cos^2 x = \\dfrac{1}{2}(1 + \\cos 2x)$", "no substitution: integrate the cosines that come out"]
      ]
    },
    {
      t: "ex",
      title: "Example 5.18 (the power of $\\sin$ is odd)",
      lines: [
        "$\\displaystyle\\int \\sin^3 x\\cos^2 x\\,dx$.",
        "The power of $\\sin$ is odd, so keep one $\\sin x\\,dx$ and turn the remaining $\\sin^2 x$ into $1 - \\cos^2 x$: $\\displaystyle\\int \\left(1 - \\cos^2 x\\right)\\cos^2 x\\,\\sin x\\,dx$.",
        "With $u = \\cos x$ and $du = -\\sin x\\,dx$ the integral becomes $-\\displaystyle\\int\\left(u^2 - u^4\\right)du = -\\dfrac{u^3}{3} + \\dfrac{u^5}{5} + C$.",
        "So the answer is $-\\dfrac{\\cos^3 x}{3} + \\dfrac{\\cos^5 x}{5} + C$.",
        "Check by differentiating: $\\cos^2 x\\sin x + \\cos^4 x(-\\sin x) = \\sin x\\cos^2 x\\left(1 - \\cos^2 x\\right) = \\sin^3 x\\cos^2 x$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 5.19 (both powers even, and one line does it)",
      lines: [
        "$\\displaystyle\\int \\sin^2 x\\cos^2 x\\,dx$.",
        "Both powers are even, so nothing can be kept for the differential. Write $\\sin^2 x\\cos^2 x = \\left(\\sin x\\cos x\\right)^2$ and use $\\sin 2x = 2\\sin x\\cos x$, so $\\sin x\\cos x = \\dfrac{1}{2}\\sin 2x$ and the integrand is $\\dfrac{1}{4}\\sin^2 2x$.",
        "Then $\\sin^2 2x = \\dfrac{1}{2}\\left(1 - \\cos 4x\\right)$, so the integral is $\\dfrac{1}{8}\\displaystyle\\int\\left(1 - \\cos 4x\\right)dx = \\dfrac{x}{8} - \\dfrac{\\sin 4x}{32} + C$.",
        "Check by differentiating: $\\dfrac{1}{8} - \\dfrac{4\\cos 4x}{32} = \\dfrac{1 - \\cos 4x}{8} = \\dfrac{1}{4}\\sin^2 2x$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 5.20 (one even power, lowered twice)",
      lines: [
        "$\\displaystyle\\int \\sin^4 x\\,dx$.",
        "Lower the power once: $\\sin^4 x = \\left(\\dfrac{1 - \\cos 2x}{2}\\right)^2 = \\dfrac{1}{4}\\left(1 - 2\\cos 2x + \\cos^2 2x\\right)$.",
        "The first two terms integrate at once; the third is lowered again with $\\cos^2 2x = \\dfrac{1}{2}\\left(1 + \\cos 4x\\right)$.",
        "$= \\dfrac{1}{4}\\left[x - \\sin 2x + \\dfrac{x}{2} + \\dfrac{\\sin 4x}{8}\\right] + C = \\dfrac{3x}{8} - \\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 4x}{32} + C$.",
        "Check by differentiating: $\\dfrac{3}{8} - \\dfrac{2\\cos 2x}{4} + \\dfrac{4\\cos 4x}{32} = \\dfrac{3 - 4\\cos 2x + \\cos 4x}{8}$, which is $\\sin^4 x$ once the double angles are written back in terms of $\\cos 2x$."
      ]
    },
    {
      t: "note",
      x: "Even powers give long answers, and that is expected, not a mistake. The two questions worth asking first are always the same: which power is odd, and if neither is, what the double-angle formula gives. A power of $\\tan$ or $\\sec$ sitting next to a power of $\\sin$ or $\\cos$ is a different problem, and it belongs to section 6."
    },
    {
      t: "ar",
      x: [
        "لو كان الأس فرديًا في إحدى الدالتين نحفظ عاملًا واحدًا للتفاضل ونحوّل الباقي إلى الدالة الأخرى: فإن كان أس الجيب فرديًا نضع المتغير الجديد مساويًا لجيب تمام الزاوية، وإن كان أس جيب التمام فرديًا نضعه مساويًا لجيب الزاوية.",
        "ولو كان الأسّان زوجيين فلا يتبقى عامل للتفاضل، فننزّل الأس بقانون الزاوية المزدوجة: نستبدل مربع الجيب بنصف واحد ناقص جيب تمام الزاوية المزدوجة، ومربع جيب التمام بنصف واحد زائد جيب تمام الزاوية المزدوجة، وقد نحتاج إلى تنزيل الأس مرتين في القوى الكبيرة."
]
    },
    { t: "h", x: "9) Trigonometric substitution by changing variables" },
    {
      t: "p",
      x: "The three substitutions in section 5 are written for $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ and $\\sqrt{x^2 - a^2}$, where the variable stands alone inside the root. Two things still have to be dealt with before that table applies, and both of them are done by changing the variable first."
    },
    {
      t: "p",
      x: "The first is a quadratic with a linear term. For $\\sqrt{ax^2 + bx + c}$, complete the square (section 7) and then put $u = x + \\dfrac{b}{2}$, or $u = ax + \\dfrac{b}{2}$ when the coefficient of $x^2$ is not 1. The root becomes $\\sqrt{u^2 \\pm k^2}$ and section 5 applies to $u$. The same first step works when there is no root at all: $\\displaystyle\\int \\dfrac{dx}{x^2 + bx + c}$ becomes $\\displaystyle\\int \\dfrac{du}{u^2 \\pm k^2}$, which is a standard form."
    },
    {
      t: "p",
      x: "The second is the limits of a definite integral. When the variable changes, the limits change with it: compute the new limits from the substitution itself, and the whole calculation stays in the new variable, so the answer never has to be turned back."
    },
    {
      t: "ex",
      title: "Example 5.21 (a linear term inside the root)",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{\\sqrt{x^2 + 2x + 5}}$.",
        "Complete the square: $x^2 + 2x + 5 = (x + 1)^2 + 4$. Put $u = x + 1$, $du = dx$, so the integral is $\\displaystyle\\int \\dfrac{du}{\\sqrt{u^2 + 4}}$.",
        "Now section 5 with $a = 2$: put $u = 2\\tan\\theta$, so $du = 2\\sec^2\\theta\\,d\\theta$ and $\\sqrt{u^2 + 4} = 2\\sec\\theta$.",
        "The integral becomes $\\displaystyle\\int \\dfrac{2\\sec^2\\theta}{2\\sec\\theta}\\,d\\theta = \\int \\sec\\theta\\,d\\theta = \\ln\\left|\\sec\\theta + \\tan\\theta\\right| + C$.",
        "Back in $u$: $\\tan\\theta = \\dfrac{u}{2}$ and $\\sec\\theta = \\dfrac{\\sqrt{u^2 + 4}}{2}$, so the answer is $\\ln\\left|\\dfrac{u + \\sqrt{u^2 + 4}}{2}\\right| + C = \\ln\\left|u + \\sqrt{u^2 + 4}\\right| + C$, since $\\ln 2$ is a constant and is absorbed into $C$.",
        "With $u = x + 1$: $\\ln\\left|x + 1 + \\sqrt{x^2 + 2x + 5}\\right| + C$, the same answer as Example 5.17, which reached it through the standard form instead."
      ]
    },
    {
      t: "ex",
      title: "Example 5.22 (a linear term and a linear numerator)",
      lines: [
        "$\\displaystyle\\int \\dfrac{x\\,dx}{\\sqrt{x^2 + 4x + 13}}$.",
        "Complete the square: $x^2 + 4x + 13 = (x + 2)^2 + 9$. Put $u = x + 2$, $du = dx$, so $x = u - 2$ and the integral is $\\displaystyle\\int \\dfrac{(u - 2)\\,du}{\\sqrt{u^2 + 9}}$.",
        "Split it: $\\displaystyle\\int \\dfrac{u\\,du}{\\sqrt{u^2 + 9}} - 2\\int \\dfrac{du}{\\sqrt{u^2 + 9}}$.",
        "The first is a substitution of its own, because the numerator is half the derivative of the inside: $\\displaystyle\\int \\dfrac{u\\,du}{\\sqrt{u^2 + 9}} = \\sqrt{u^2 + 9}$. The second is the standard form $\\ln\\left|u + \\sqrt{u^2 + 9}\\right|$.",
        "So the answer is $\\sqrt{u^2 + 9} - 2\\ln\\left|u + \\sqrt{u^2 + 9}\\right| + C = \\sqrt{x^2 + 4x + 13} - 2\\ln\\left|x + 2 + \\sqrt{x^2 + 4x + 13}\\right| + C$.",
        "Check by differentiating: $\\dfrac{x + 2}{\\sqrt{x^2 + 4x + 13}} - \\dfrac{2}{\\sqrt{x^2 + 4x + 13}} = \\dfrac{x}{\\sqrt{x^2 + 4x + 13}}$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 5.23 (a definite integral, with the limits changed)",
      lines: [
        "$\\displaystyle\\int_0^1 \\sqrt{1 - x^2}\\,dx$.",
        "Put $x = \\sin\\theta$, so $dx = \\cos\\theta\\,d\\theta$ and $\\sqrt{1 - x^2} = \\cos\\theta$. The limits change with the variable: $x = 0$ gives $\\theta = 0$, and $x = 1$ gives $\\theta = \\dfrac{\\pi}{2}$.",
        "The integral becomes $\\displaystyle\\int_0^{\\pi/2} \\cos^2\\theta\\,d\\theta = \\int_0^{\\pi/2} \\dfrac{1}{2}\\left(1 + \\cos 2\\theta\\right)d\\theta = \\dfrac{1}{2}\\left[\\theta + \\dfrac{1}{2}\\sin 2\\theta\\right]_0^{\\pi/2} = \\dfrac{\\pi}{4}$.",
        "Without changing the limits the answer has to be turned back to $x$ first: $\\dfrac{1}{2}\\left[\\sin^{-1}x + x\\sqrt{1 - x^2}\\right]_0^1 = \\dfrac{\\pi}{4}$. Both routes agree, and the first one is shorter.",
        "The number is the area of a quarter of the unit circle, which is what the graph of $y = \\sqrt{1 - x^2}$ is."
      ]
    },
    {
      t: "note",
      x: "With $u = a\\tan\\theta$ the new limits are read from $\\theta = \\tan^{-1}\\dfrac{u}{a}$, so the limits must lie in the interval where $\\tan$ is one-to-one, between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$. The same care is needed when $u = a\\sin\\theta$: the limits must lie between $-a$ and $a$, otherwise the root is not real."
    },
    {
      t: "ar",
      x: [
        "التعويض المثلثي في جدول القسم 5 مكتوب للحالة التي يكون فيها المتغير وحده داخل الجذر، فإذا كان تحت الجذر حد خطي نُكمل المربع أولًا ثم نغيّر المتغير، فيصبح الجذر على صورة مربع زائد مربع أو مربع ناقص مربع، ويُطبَّق عليه الجدول.",
        "وفي التكامل المحدود تتغير النهايات مع المتغير: نحسب النهايتين الجديدتين من التعويض نفسه، فلا نعود إلى المتغير الأول في النهاية. ومثال ذلك تكامل الجذر التربيعي لواحد ناقص مربع المتغير من صفر إلى واحد: نضع المتغير مساويًا لجيب الزاوية، فتصبح النهايتان صفرًا وباي على اثنين، والجواب ربع باي."
]
    },
    { t: "h", x: "10) Which method first" },
    {
      t: "p",
      x: "The order that saves the most time: look for a substitution whose derivative is already present; if the integrand is a power of $\tan$ and $\sec$ (or $\cot$ and $\csc$), use the pattern in section 6; if it is a power of $\sin$ and $\cos$, odd powers go by substitution and even powers by the double-angle formula (section 8); if the integrand is a product of two different kinds of function, use by parts; if it is a rational function, use partial fractions after dividing if needed; if a square root of a quadratic appears, complete the square (section 7) and then choose between a standard form and a trigonometric substitution (sections 5 and 9). Expanding or simplifying first is always allowed, and often turns a hard-looking integral into a table entry."
    },
    {
      t: "note",
      x: "Every worked example on this page has been integrated again independently to check the result, including the ones taken from his own sheets."
    }
  ]
});
