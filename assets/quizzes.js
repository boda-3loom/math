window.QUIZZES = {
  ch1: [
    {
      q: "Find $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}$.",
      o: ["$0$", "$6$", "$3$", "The limit does not exist"],
      a: 1,
      e: "Substitution gives $\\frac{0}{0}$. Factor the top: $x^2 - 9 = (x - 3)(x + 3)$, cancel the $(x - 3)$, and the limit is $x + 3$ at $x = 3$, which is 6."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 7x}{x}$.",
      o: ["$1$", "$0$", "$7$", "$\\dfrac{1}{7}$"],
      a: 2,
      e: "Write it as $7 \\cdot \\dfrac{\\sin 7x}{7x}$. The standard limit $\\dfrac{\\sin u}{u} \\to 1$ applies with $u = 7x$, so the answer is 7."
    },
    {
      q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{4x^2 + 3x - 1}{2x^2 - x + 5}$.",
      o: ["$2$", "$0$", "$\\infty$", "$4$"],
      a: 0,
      e: "The top and the bottom have the same degree, so the limit is the ratio of the leading coefficients: $\\frac{4}{2} = 2$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 9} - 3}{x}$.",
      o: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{6}$", "$6$", "The limit does not exist"],
      a: 1,
      e: "Multiply top and bottom by the conjugate $\\sqrt{x + 9} + 3$. The top becomes $(x + 9) - 9 = x$, the $x$ cancels, and the limit is $\\dfrac{1}{\\sqrt{x + 9} + 3} = \\dfrac{1}{6}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to \\infty} \\left(1 + \\dfrac{3}{x}\\right)^{x}$.",
      o: ["$1$", "$e$", "$e^{3}$", "$3e$"],
      a: 2,
      e: "This is the $1^{\\infty}$ form, and $\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a}$, so here the answer is $e^{3}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x^2}$.",
      o: ["$0$", "$1$", "$\\dfrac{1}{2}$", "$2$"],
      a: 2,
      e: "Multiply top and bottom by $1 + \\cos x$: the top becomes $\\sin^2 x$, so the expression is $\\left(\\dfrac{\\sin x}{x}\\right)^2 \\cdot \\dfrac{1}{1 + \\cos x} \\to 1 \\cdot \\dfrac{1}{2} = \\dfrac{1}{2}$."
    },
    {
      q: "For $f(x) = \\dfrac{1}{x - 2}$, what is $\\lim\\limits_{x \\to 2} f(x)$?",
      o: ["$0$", "$+\\infty$", "$-\\infty$", "It does not exist"],
      a: 3,
      e: "From the right the values go to $+\\infty$ and from the left they go to $-\\infty$. The two sides disagree, so the two-sided limit does not exist, even though each one-sided limit does."
    },
    {
      q: "Which of these is an indeterminate form?",
      o: ["$\\dfrac{2}{0}$", "$\\dfrac{0}{0}$", "$\\dfrac{5}{0}$", "$\\dfrac{1}{0}$"],
      a: 1,
      e: "Only $\\frac{0}{0}$ is indeterminate, because it can settle on any number. A non-zero number over zero is not indeterminate: the expression is undefined and the limit is infinite."
    },
    {
      q: "Find $\\lim\\limits_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.",
      o: ["$0$", "$2$", "$4$", "$\\infty$"],
      a: 1,
      e: "The shape is $\\infty - \\infty$, so multiply by the conjugate: $\\dfrac{4x}{\\sqrt{x^2 + 4x} + x}$, then divide top and bottom by $x$ to get $\\dfrac{4}{\\sqrt{1 + \\frac{4}{x}} + 1} \\to \\dfrac{4}{2} = 2$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\tan 3x}{2x}$.",
      o: ["$\\dfrac{3}{2}$", "$\\dfrac{2}{3}$", "$1$", "$6$"],
      a: 0,
      e: "Write $\\dfrac{\\tan 3x}{2x} = \\dfrac{3}{2} \\cdot \\dfrac{\\tan 3x}{3x}$, and $\\dfrac{\\tan u}{u} \\to 1$, so the limit is $\\dfrac{3}{2}$."
    }
  ],
  ch2: [
    {
      q: "Differentiate $y = x^{5}$.",
      o: ["$5x^{4}$", "$x^{4}$", "$5x^{6}$", "$4x^{5}$"],
      a: 0,
      e: "The power rule: bring the power down and reduce it by one, so $(x^{5})' = 5x^{4}$."
    },
    {
      q: "Differentiate $y = \\sin 3x$.",
      o: ["$\\cos 3x$", "$3\\cos 3x$", "$-3\\cos 3x$", "$3\\sin 3x$"],
      a: 1,
      e: "Chain rule: the outside is $\\sin$ whose derivative is $\\cos$, the inside is $3x$ whose derivative is 3, so the answer is $3\\cos 3x$."
    },
    {
      q: "Differentiate $y = e^{2x}$.",
      o: ["$e^{2x}$", "$2e^{2x}$", "$2xe^{2x}$", "$e^{2}$"],
      a: 1,
      e: "The derivative of $e^{u}$ is $e^{u}u'$, and here $u = 2x$ with $u' = 2$, so the answer is $2e^{2x}$."
    },
    {
      q: "Differentiate $y = \\ln(x^{2} + 1)$.",
      o: ["$\\dfrac{1}{x^{2} + 1}$", "$\\dfrac{2x}{x^{2} + 1}$", "$\\dfrac{1}{2x}$", "$2x\\ln(x^{2} + 1)$"],
      a: 1,
      e: "The derivative of $\\ln u$ is $\\dfrac{u'}{u}$, with $u = x^{2} + 1$ and $u' = 2x$, so the answer is $\\dfrac{2x}{x^{2} + 1}$."
    },
    {
      q: "Differentiate $y = \\dfrac{2x + 1}{x - 3}$.",
      o: ["$\\dfrac{-7}{(x - 3)^{2}}$", "$\\dfrac{7}{(x - 3)^{2}}$", "$\\dfrac{-5}{(x - 3)^{2}}$", "$\\dfrac{2}{(x - 3)^{2}}$"],
      a: 0,
      e: "Quotient rule: $\\dfrac{2(x - 3) - (2x + 1)(1)}{(x - 3)^{2}} = \\dfrac{2x - 6 - 2x - 1}{(x - 3)^{2}} = \\dfrac{-7}{(x - 3)^{2}}$."
    },
    {
      q: "Differentiate $y = x\\cos x$.",
      o: ["$\\cos x - x\\sin x$", "$\\cos x + x\\sin x$", "$-x\\sin x$", "$-\\sin x$"],
      a: 0,
      e: "Product rule with $u = x$ and $v = \\cos x$: $u'v + uv' = 1 \\cdot \\cos x + x \\cdot (-\\sin x) = \\cos x - x\\sin x$."
    },
    {
      q: "If $y = x^{x}$, then $\\dfrac{dy}{dx}$ equals:",
      o: ["$x\\,x^{x-1}$", "$x^{x}\\ln x$", "$x^{x}(1 + \\ln x)$", "$x^{x}$"],
      a: 2,
      e: "Take $\\ln$ of both sides: $\\ln y = x\\ln x$. Differentiating gives $\\dfrac{y'}{y} = \\ln x + 1$, so $y' = x^{x}(1 + \\ln x)$. The answer $x\\,x^{x-1}$ is the mistake of treating the exponent as a constant."
    },
    {
      q: "If $x^{2} + y^{2} = 25$, then $\\dfrac{dy}{dx}$ equals:",
      o: ["$-\\dfrac{x}{y}$", "$\\dfrac{x}{y}$", "$-\\dfrac{y}{x}$", "$2x + 2y$"],
      a: 0,
      e: "Differentiate implicitly: $2x + 2y\\dfrac{dy}{dx} = 0$, so $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$."
    },
    {
      q: "Differentiate $y = \\tan x$.",
      o: ["$\\sec x$", "$\\sec^{2} x$", "$\\csc^{2} x$", "$-\\csc^{2} x$"],
      a: 1,
      e: "The derivative of $\\tan x$ is $\\sec^{2}x$. The derivative of $\\cot x$ is $-\\csc^{2}x$, which is the pair that gets mixed up."
    },
    {
      q: "Differentiate $y = 3x^{4} - \\dfrac{2}{x}$.",
      o: ["$12x^{3} - \\dfrac{2}{x^{2}}$", "$12x^{3} + \\dfrac{2}{x^{2}}$", "$12x^{3} - \\dfrac{1}{x^{2}}$", "$12x^{3} + 2\\ln x$"],
      a: 1,
      e: "Write the second term as $-2x^{-1}$. Its derivative is $+2x^{-2} = \\dfrac{2}{x^{2}}$, so the answer is $12x^{3} + \\dfrac{2}{x^{2}}$. The sign flips because the exponent is negative."
    },
    {
      q: "If $y = x^{3} - 3x^{2}$, then $y''$ equals:",
      o: ["$6x - 6$", "$3x^{2} - 6x$", "$6x$", "$6$"],
      a: 0,
      e: "$y' = 3x^{2} - 6x$, and differentiating again gives $y'' = 6x - 6$."
    },
    {
      q: "Differentiate $y = \\sqrt{x^{2} + 1}$.",
      o: ["$\\dfrac{x}{\\sqrt{x^{2} + 1}}$", "$\\dfrac{1}{2\\sqrt{x^{2} + 1}}$", "$\\dfrac{2x}{\\sqrt{x^{2} + 1}}$", "$\\dfrac{1}{\\sqrt{x^{2} + 1}}$"],
      a: 0,
      e: "Write it as $(x^{2} + 1)^{1/2}$ and use the chain rule: $\\dfrac{1}{2}(x^{2} + 1)^{-1/2} \\cdot 2x = \\dfrac{x}{\\sqrt{x^{2} + 1}}$. Forgetting the $2x$ gives the second option, which is the usual slip."
    }
  ]
};
