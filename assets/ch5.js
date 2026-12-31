window.CONTENT.chapters.push({
  id: "ch5",
  num: "Chapter 5",
  title: "Methods of integration",
  en: "Methods of integration",
  summary: "Integration is not one rule but a set of methods, and the exam question is always which one to reach for. This chapter gives the standard integrals to memorise, then substitution, by parts, partial fractions and long division, trigonometric integrals of $\\tan$, $\\sec$, $\\cot$ and $\\csc$, trigonometric substitution, and completing the square, with the order to try them in.",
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
    { t: "h", x: "8) Which method first" },
    {
      t: "p",
      x: "The order that saves the most time: look for a substitution whose derivative is already present; if the integrand is a power of $\\tan$ and $\\sec$ (or $\\cot$ and $\\csc$), use the pattern in section 6; if the integrand is a product of two different kinds of function, use by parts; if it is a rational function, use partial fractions after dividing if needed; if a square root of a quadratic appears, try completing the square or a trigonometric substitution. Expanding or simplifying first is always allowed, and often turns a hard-looking integral into a table entry."
    },
    {
      t: "note",
      x: "Every worked example on this page has been integrated again independently to check the result, including the ones taken from his own sheets."
    }
  ]
});
