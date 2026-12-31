window.CONTENT.chapters.push({
  id: "ch2",
  num: "Chapter 2",
  title: "Differentiation",
  en: "Differentiation",
  summary: "The derivative from the limit definition, then the rules: constant, power, constant multiple, sum, product, quotient and chain. The standard derivatives of the trigonometric, exponential and logarithmic functions, all six inverse trigonometric functions and their derivatives, implicit differentiation, logarithmic differentiation, and the second derivative.",
  blocks: [
    { t: "h", x: "1) The derivative as a limit" },
    {
      t: "p",
      x: "The derivative is the slope of the tangent to the curve at a point, and it is also the instantaneous rate of change. Both of those ideas turn into the same limit:"
    },
    { t: "f", x: "$f'(x) = \\lim\\limits_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$" },
    {
      t: "p",
      x: "The quotient inside the limit is the slope of the chord between two points a distance $h$ apart, and letting $h \\to 0$ shrinks the chord onto the tangent. Everything else in this chapter is a shortcut for this limit, so it is worth doing at least one derivative the long way."
    },
    {
      t: "ex",
      title: "Example 2.1 (from the definition)",
      lines: [
        "Find the derivative of $f(x) = 2x^2 - 16x + 35$ from the definition.",
        "= $f(x + h) = 2(x + h)^2 - 16(x + h) + 35 = 2x^2 + 4xh + 2h^2 - 16x - 16h + 35$.",
        "= $f(x + h) - f(x) = 4xh + 2h^2 - 16h = h(4x + 2h - 16)$.",
        "= $\\dfrac{f(x + h) - f(x)}{h} = 4x + 2h - 16$.",
        "= $f'(x) = \\lim\\limits_{h \\to 0} (4x + 2h - 16) = 4x - 16$."
      ]
    },
    {
      t: "ar",
      x: [
        "المشتقة هي ميل المماس للمنحنى عند نقطة، وهي أيضًا معدل التغير اللحظي، والفكرتان تتحولان إلى نفس النهاية: f′(x) = نهاية [f(x + h) − f(x)] ÷ h عندما h تقترب من الصفر. الكسر داخل النهاية هو ميل الوتر بين نقطتين المسافة بينهما h، وعندما h تقترب من الصفر ينطبق الوتر على المماس.",
        "وكل قواعد الاشتقاق في هذا الفصل اختصارات لهذه النهاية، ولذلك يُفضَّل أن تحل مشتقة واحدة بالطريقة الطويلة على الأقل حتى تفهم من أين جاءت القواعد."
      ]
    },
    { t: "h", x: "2) The rules of differentiation" },
    {
      t: "p",
      x: "Six rules carry almost the whole chapter. Written with $u$ and $v$ standing for functions of $x$:"
    },
    {
      t: "table",
      head: ["Rule", "Statement", "In words"],
      rows: [
        ["Constant", "$\\dfrac{d}{dx}(c) = 0$", "A constant does not change"],
        ["Power", "$\\dfrac{d}{dx}(x^n) = n\\,x^{n-1}$", "Bring the power down, then reduce it by one"],
        ["Constant multiple", "$\\dfrac{d}{dx}(cu) = c\\,\\dfrac{du}{dx}$", "A constant factor stays put"],
        ["Sum and difference", "$\\dfrac{d}{dx}(u \\pm v) = \\dfrac{du}{dx} \\pm \\dfrac{dv}{dx}$", "Differentiate term by term"],
        ["Product", "$\\dfrac{d}{dx}(uv) = u'v + uv'$", "First times the derivative of the second, plus the second times the derivative of the first"],
        ["Quotient", "$\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{u'v - uv'}{v^2}$", "Bottom times the derivative of the top, minus top times the derivative of the bottom, over the bottom squared"],
        ["Chain", "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)$", "Differentiate the outside, keep the inside, then multiply by the derivative of the inside"]
      ]
    },
    {
      t: "note",
      x: "The chain rule is the one that costs the most marks, because it is easy to forget the last factor. For $\\sin(3x)$ the answer is $3\\cos(3x)$, not $\\cos(3x)$: the inside is $3x$ and its derivative is 3."
    },
    { t: "h", x: "3) The standard derivatives to memorise" },
    {
      t: "table",
      head: ["Function", "Derivative", "Function", "Derivative"],
      rows: [
        ["$\\sin x$", "$\\cos x$", "$e^{x}$", "$e^{x}$"],
        ["$\\cos x$", "$-\\sin x$", "$a^{x}$", "$a^{x}\\ln a$"],
        ["$\\tan x$", "$\\sec^2 x$", "$\\ln x$", "$\\dfrac{1}{x}$"],
        ["$\\cot x$", "$-\\csc^2 x$", "$\\log_a x$", "$\\dfrac{1}{x \\ln a}$"],
        ["$\\sec x$", "$\\sec x \\tan x$", "$\\sin^{-1} x$", "$\\dfrac{1}{\\sqrt{1 - x^2}}$"],
        ["$\\csc x$", "$-\\csc x \\cot x$", "$\\tan^{-1} x$", "$\\dfrac{1}{1 + x^2}$"]
      ]
    },
    { t: "h", x: "4) Worked examples on the rules" },
    {
      t: "ex",
      title: "Example 2.2 (power and sum)",
      lines: [
        "Differentiate $y = x^3 - 5x^2 + 7x - 2$.",
        "= $y' = 3x^2 - 10x + 7$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.3 (product with a chain inside)",
      lines: [
        "Differentiate $y = (x^2 + 1)(3x - 4)^3$.",
        "Product rule with $u = x^2 + 1$ and $v = (3x - 4)^3$, and the chain rule on $v$ gives $v' = 3(3x - 4)^2 \\cdot 3 = 9(3x - 4)^2$.",
        "= $y' = 2x(3x - 4)^3 + (x^2 + 1)\\cdot 9(3x - 4)^2$.",
        "Take $(3x - 4)^2$ out as a common factor:",
        "= $y' = (3x - 4)^2\\left[2x(3x - 4) + 9(x^2 + 1)\\right] = (3x - 4)^2(15x^2 - 8x + 9)$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.4 (quotient)",
      lines: [
        "Differentiate $y = \\dfrac{2x + 3}{x^2 + 1}$.",
        "= $y' = \\dfrac{2(x^2 + 1) - (2x + 3)(2x)}{(x^2 + 1)^2}$",
        "= $y' = \\dfrac{2x^2 + 2 - 4x^2 - 6x}{(x^2 + 1)^2} = \\dfrac{-2x^2 - 6x + 2}{(x^2 + 1)^2}$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.5 (chain rule on the standard functions)",
      lines: [
        "= $y = \\sin(x^3) \\Rightarrow y' = \\cos(x^3)\\cdot 3x^2 = 3x^2\\cos(x^3)$",
        "= $y = e^{2x + 3} \\Rightarrow y' = e^{2x + 3}\\cdot 2 = 2e^{2x + 3}$",
        "= $y = \\ln(x^2 + 5) \\Rightarrow y' = \\dfrac{2x}{x^2 + 5}$",
        "= $y = \\tan(2x + \\pi) \\Rightarrow y' = 2\\sec^2(2x + \\pi)$"
      ]
    },
    {
      t: "ex",
      title: "Example 2.5b (the trigonometric functions on their own)",
      lines: [
        "= $y = x^2\\sin x \\Rightarrow y' = 2x\\sin x + x^2\\cos x$ (product rule)",
        "= $y = \\dfrac{\\sin x}{1 + \\cos x} \\Rightarrow y' = \\dfrac{\\cos x(1 + \\cos x) + \\sin^2 x}{(1 + \\cos x)^2} = \\dfrac{1 + \\cos x}{(1 + \\cos x)^2} = \\dfrac{1}{1 + \\cos x}$ (quotient rule, and $\\sin^2 x = 1 - \\cos^2 x$ tidies the top)",
        "= $y = \\sec^3 x = (\\sec x)^3 \\Rightarrow y' = 3\\sec^2 x \\cdot \\sec x\\tan x = 3\\sec^3 x\\tan x$ (chain rule)",
        "= $y = \\tan x - x \\Rightarrow y' = \\sec^2 x - 1 = \\tan^2 x$"
      ]
    },
    { t: "h", x: "5) The inverse trigonometric functions, differentiated" },
    {
      t: "p",
      x: "The two entries in the table above are the ones that come up most, but the exam has used all six, and the full list is short. Every one of them is a chain-rule form: with $u$ a function of $x$, the numerator is $u'$ and the denominator is written in $u$."
    },
    {
      t: "table",
      head: ["Function", "Derivative", "Function", "Derivative"],
      rows: [
        ["$\\sin^{-1}x$", "$\\dfrac{1}{\\sqrt{1 - x^2}}$", "$\\cos^{-1}x$", "$-\\dfrac{1}{\\sqrt{1 - x^2}}$"],
        ["$\\tan^{-1}x$", "$\\dfrac{1}{1 + x^2}$", "$\\cot^{-1}x$", "$-\\dfrac{1}{1 + x^2}$"],
        ["$\\sec^{-1}x$", "$\\dfrac{1}{|x|\\sqrt{x^2 - 1}}$", "$\\csc^{-1}x$", "$-\\dfrac{1}{|x|\\sqrt{x^2 - 1}}$"]
      ]
    },
    {
      t: "note",
      x: "The three pairs differ only by a sign, and the pattern is the same every time: the \"co-\" function takes the minus. The two inverse-secant forms carry $|x|$ because the function has two branches, one for $x > 1$ and one for $x < -1$, and the derivative has to be defined on both. A useful check: $\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}$ is a constant, so their derivatives must add to zero, which is exactly the minus sign."
    },
    {
      t: "ex",
      title: "Example 2.6 (the chain rule inside an inverse sine)",
      lines: [
        "Differentiate $y = \\sin^{-1}(2x)$.",
        "With $u = 2x$ and $u' = 2$: $y' = \\dfrac{2}{\\sqrt{1 - (2x)^2}} = \\dfrac{2}{\\sqrt{1 - 4x^2}}$.",
        "The answer is only defined for $|2x| < 1$, that is $|x| < \\dfrac{1}{2}$, which is the domain of the function itself."
      ]
    },
    {
      t: "ex",
      title: "Example 2.7 (an inverse tangent of a power)",
      lines: [
        "Differentiate $y = \\tan^{-1}(x^2)$.",
        "With $u = x^2$ and $u' = 2x$: $y' = \\dfrac{2x}{1 + (x^2)^2} = \\dfrac{2x}{1 + x^4}$.",
        "The common slip is writing $1 + x^2$ in the denominator: the denominator is $1 + u^2$, and $u^2$ here is $x^4$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.8 (mixed with the product rule)",
      lines: [
        "Differentiate $y = x^2\\tan^{-1}x$.",
        "Product rule, with the inverse tangent differentiated as above: $y' = 2x\\tan^{-1}x + x^2\\cdot\\dfrac{1}{1 + x^2} = 2x\\tan^{-1}x + \\dfrac{x^2}{1 + x^2}$.",
        "And with a function inside: $y = \\cos^{-1}(e^x)$ gives $y' = \\dfrac{-e^x}{\\sqrt{1 - e^{2x}}}$."
      ]
    },
    { t: "h", x: "6) Implicit differentiation" },
    {
      t: "p",
      x: "When $y$ is not given on its own as a function of $x$, but the two are mixed inside one equation, differentiate both sides with respect to $x$ and treat $y$ as a function of $x$, so that every derivative of $y$ picks up a factor $\\dfrac{dy}{dx}$ by the chain rule. Then solve for $\\dfrac{dy}{dx}$."
    },
    {
      t: "ex",
      title: "Example 2.9",
      lines: [
        "Find $\\dfrac{dy}{dx}$ for $x^2 + y^2 = 25$.",
        "Differentiate both sides: $2x + 2y\\dfrac{dy}{dx} = 0$.",
        "= $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.10",
      lines: [
        "Find $\\dfrac{dy}{dx}$ for $x^2 + xy - y^2 = 4$.",
        "Differentiate term by term, using the product rule on $xy$: $2x + \\left(y + x\\dfrac{dy}{dx}\\right) - 2y\\dfrac{dy}{dx} = 0$.",
        "Collect the terms that carry $\\dfrac{dy}{dx}$: $\\dfrac{dy}{dx}(x - 2y) = -(2x + y)$.",
        "= $\\dfrac{dy}{dx} = \\dfrac{2x + y}{2y - x}$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.10b (an implicit derivative with a trigonometric term)",
      lines: [
        "Find $\\dfrac{dy}{dx}$ for $x^2 + \\sin y = xy$.",
        "Differentiate both sides: $2x + \\cos y\\,\\dfrac{dy}{dx} = y + x\\dfrac{dy}{dx}$, with the chain rule on $\\sin y$ and the product rule on $xy$.",
        "Collect the terms that carry $\\dfrac{dy}{dx}$: $\\dfrac{dy}{dx}\\left(\\cos y - x\\right) = y - 2x$.",
        "= $\\dfrac{dy}{dx} = \\dfrac{y - 2x}{\\cos y - x}$."
      ]
    },
    { t: "h", x: "7) Logarithmic differentiation" },
    {
      t: "p",
      x: "When the variable sits in the exponent, or when a function is a long product and quotient of powers, take $\\ln$ of both sides first. The logarithm turns powers into multipliers and products into sums, which are far easier to differentiate. Then differentiate implicitly and multiply back by $y$."
    },
    {
      t: "ex",
      title: "Example 2.11 ($y = x^{x}$)",
      lines: [
        "Take the logarithm: $\\ln y = x \\ln x$.",
        "Differentiate both sides with respect to $x$: $\\dfrac{1}{y}\\dfrac{dy}{dx} = \\ln x + x \\cdot \\dfrac{1}{x} = \\ln x + 1$.",
        "= $\\dfrac{dy}{dx} = y(\\ln x + 1) = x^{x}(1 + \\ln x)$."
      ]
    },
    { t: "h", x: "8) The second derivative" },
    {
      t: "p",
      x: "Differentiating the derivative gives the second derivative $y''$, which measures how the slope itself is changing. Several final-exam questions ask you to prove an identity involving $y'$ and $y''$, and the method is always the same: differentiate twice, then substitute into the left-hand side and simplify until it collapses to zero."
    },
    {
      t: "ex",
      title: "Example 2.12 (a final-paper question, solved)",
      lines: [
        "If $y = \\tan^{-1}\\dfrac{1 + x}{1 - x}$, prove that $(1 + x^2)y'' + 2xy' = 0$.",
        "The trick is to recognise the argument as the tangent of a sum: $\\tan\\left(\\dfrac{\\pi}{4} + \\tan^{-1}x\\right) = \\dfrac{1 + \\tan(\\tan^{-1}x)}{1 - \\tan(\\tan^{-1}x)} = \\dfrac{1 + x}{1 - x}$.",
        "= $y = \\dfrac{\\pi}{4} + \\tan^{-1}x$, so $y' = \\dfrac{1}{1 + x^2}$ and $y'' = \\dfrac{-2x}{(1 + x^2)^2}$.",
        "= $(1 + x^2)y'' + 2xy' = (1 + x^2)\\cdot\\dfrac{-2x}{(1 + x^2)^2} + 2x\\cdot\\dfrac{1}{1 + x^2} = \\dfrac{-2x}{1 + x^2} + \\dfrac{2x}{1 + x^2} = 0$."
      ]
    },
    {
      t: "ar",
      x: [
        "قواعد الاشتقاق ست قواعد: الثابت مشتقته صفر، والقوة nx^(n−1)، والمعامل الثابت يبقى مكانه، والمجموع يُشتق حدًّا حدًّا، والضرب u′v + uv′، والقسمة (u′v − uv′) ÷ v²، وأخيرًا قاعدة السلسلة: اشتق الخارج واترك الداخل ثم اضرب في مشتقة الداخل.",
        "وقاعدة السلسلة هي الأكثر خسارة للدرجات لأن آخر عامل يُنسى: مشتقة sin 3x هي 3 cos 3x وليست cos 3x.",
        "والاشتقاق الضمني يُستخدم عندما تكون y و x مختلطتين في معادلة واحدة: نشتق الطرفين بالنسبة إلى x ونعامل y كدالة في x، فكل مشتقة لـ y تأخذ معامل dy/dx، ثم نفصل dy/dx. والاشتقاق اللوغاريتمي يُستخدم عندما يكون المتغير في الأس أو عندما تكون الدالة حاصل ضرب وقسمة كثير، فنأخذ ln للطرفين أولًا."
      ]
    }
  ]
});
