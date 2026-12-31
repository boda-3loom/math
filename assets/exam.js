window.EXAM = [
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 1} \\dfrac{x^{3} - 1}{x - 1}$.",
    o: ["$0$", "$1$", "$3$", "It does not exist"],
    a: 2,
    e: "Substitution gives $\\frac{0}{0}$. Factor: $x^{3} - 1 = (x - 1)(x^{2} + x + 1)$, cancel, and the limit is $1 + 1 + 1 = 3$."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 5x}{\\sin 3x}$.",
    o: ["$1$", "$\\dfrac{5}{3}$", "$\\dfrac{3}{5}$", "$\\dfrac{5}{3}x$"],
    a: 1,
    e: "Divide top and bottom by $x$: $\\dfrac{\\sin 5x}{x} \\div \\dfrac{\\sin 3x}{x} = 5 \\div 3$."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{5x^{3} + 2x}{4x^{3} - x^{2} + 7}$.",
    o: ["$\\dfrac{5}{4}$", "$0$", "$\\infty$", "$\\dfrac{4}{5}$"],
    a: 0,
    e: "Same degree on both sides, so the limit is the ratio of the leading coefficients, $\\frac{5}{4}$."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4}$.",
    o: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{2}$", "$0$", "$4$"],
    a: 0,
    e: "Multiply by the conjugate $\\sqrt{x} + 2$: the top becomes $x - 4$, it cancels with the bottom, and the limit is $\\dfrac{1}{\\sqrt{x} + 2} = \\dfrac{1}{4}$."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{e^{x} - 1}{x}$.",
    o: ["$0$", "$1$", "$e$", "$\\infty$"],
    a: 1,
    e: "A standard limit, and the derivative of $e^{x}$ at zero: both give 1."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + x)}{x}$.",
    o: ["$0$", "$1$", "$e$", "It does not exist"],
    a: 1,
    e: "A standard limit equal to 1, and also the derivative of $\\ln(1 + x)$ at zero."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to -2} \\dfrac{x^{2} + 5x + 6}{x + 2}$.",
    o: ["$0$", "$1$", "$-1$", "It does not exist"],
    a: 1,
    e: "$x^{2} + 5x + 6 = (x + 2)(x + 3)$, so after cancelling the limit is $x + 3$ at $x = -2$, which is 1."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{2x + 1}{x^{2} + 3}$.",
    o: ["$0$", "$2$", "$\\infty$", "$\\dfrac{1}{3}$"],
    a: 0,
    e: "The degree of the bottom is larger, so the bottom grows faster and the fraction goes to zero."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos 2x}{x^{2}}$.",
    o: ["$0$", "$1$", "$2$", "$4$"],
    a: 2,
    e: "Use $1 - \\cos 2x = 2\\sin^{2}x$: the expression becomes $2\\left(\\dfrac{\\sin x}{x}\\right)^{2} \\to 2$."
  },
  {
    ch: "ch1",
    q: "Find $\\lim\\limits_{x \\to 3^{-}} \\dfrac{1}{x - 3}$.",
    o: ["$+\\infty$", "$-\\infty$", "$0$", "$1$"],
    a: 1,
    e: "From the left $x < 3$, so $x - 3$ is a small negative number and the fraction is a large negative number. The limit is $-\\infty$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = x^{-3}$.",
    o: ["$-3x^{-4}$", "$-3x^{-2}$", "$3x^{-4}$", "$-\\dfrac{1}{3}x^{-4}$"],
    a: 0,
    e: "Power rule with $n = -3$: the derivative is $-3x^{-4}$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\cos 4x$.",
    o: ["$4\\sin 4x$", "$-4\\sin 4x$", "$-\\sin 4x$", "$-4\\cos 4x$"],
    a: 1,
    e: "The derivative of $\\cos u$ is $-\\sin u \\cdot u'$, with $u = 4x$, so the answer is $-4\\sin 4x$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = x^{2}e^{x}$.",
    o: ["$2xe^{x}$", "$e^{x}(x^{2} + 2x)$", "$x^{2}e^{x}$", "$e^{x}(x^{2} - 2x)$"],
    a: 1,
    e: "Product rule: $2x \\cdot e^{x} + x^{2} \\cdot e^{x} = e^{x}(x^{2} + 2x)$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\ln(3x)$.",
    o: ["$\\dfrac{1}{3x}$", "$\\dfrac{1}{x}$", "$3\\ln x$", "$\\dfrac{3}{x}$"],
    a: 1,
    e: "The derivative of $\\ln u$ is $\\dfrac{u'}{u} = \\dfrac{3}{3x} = \\dfrac{1}{x}$. The 3 cancels, which is why $\\ln(3x)$ and $\\ln x$ have the same derivative."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\tan^{-1}x$.",
    o: ["$\\dfrac{1}{1 + x^{2}}$", "$\\dfrac{1}{\\sqrt{1 - x^{2}}}$", "$\\sec^{2}x$", "$\\dfrac{-1}{1 + x^{2}}$"],
    a: 0,
    e: "The derivative of $\\tan^{-1}x$ is $\\dfrac{1}{1 + x^{2}}$. The form with the square root belongs to $\\sin^{-1}x$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\dfrac{x + 1}{x^{2} + 1}$.",
    o: ["$\\dfrac{1 - 2x - x^{2}}{(x^{2} + 1)^{2}}$", "$\\dfrac{1}{(x^{2} + 1)^{2}}$", "$\\dfrac{1 + 2x - x^{2}}{(x^{2} + 1)^{2}}$", "$\\dfrac{-2x(x + 1)}{(x^{2} + 1)^{2}}$"],
    a: 0,
    e: "Quotient rule: $\\dfrac{(1)(x^{2} + 1) - (x + 1)(2x)}{(x^{2} + 1)^{2}} = \\dfrac{x^{2} + 1 - 2x^{2} - 2x}{(x^{2} + 1)^{2}} = \\dfrac{1 - 2x - x^{2}}{(x^{2} + 1)^{2}}$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\sin^{2}x$.",
    o: ["$2\\sin x$", "$\\sin 2x$", "$2\\cos x$", "$\\cos^{2}x$"],
    a: 1,
    e: "Chain rule: $2\\sin x\\cos x$, which is $\\sin 2x$. The other form is accepted in the exam, but this is the compact one."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\sec x$.",
    o: ["$\\sec x\\tan x$", "$\\sec^{2}x$", "$\\tan^{2}x$", "$-\\sec x\\tan x$"],
    a: 0,
    e: "The derivative of $\\sec x$ is $\\sec x\\tan x$; the minus sign belongs to $\\csc x$."
  },
  {
    ch: "ch2",
    q: "Differentiate $y = \\dfrac{2}{x} + 3x$.",
    o: ["$-\\dfrac{2}{x^{2}} + 3$", "$\\dfrac{2}{x^{2}} + 3$", "$-\\dfrac{2}{x^{2}}$", "$-2\\ln x + 3$"],
    a: 0,
    e: "Write $\\dfrac{2}{x}$ as $2x^{-1}$: its derivative is $-2x^{-2} = -\\dfrac{2}{x^{2}}$, and the derivative of $3x$ is 3."
  },
  {
    ch: "ch2",
    q: "If $x^{2} + xy = 6$, then $\\dfrac{dy}{dx}$ equals:",
    o: ["$-\\dfrac{2x + y}{x}$", "$\\dfrac{2x + y}{x}$", "$-\\dfrac{2x}{y}$", "$-\\dfrac{x}{2x + y}$"],
    a: 0,
    e: "Differentiate implicitly: $2x + \\left(y + x\\dfrac{dy}{dx}\\right) = 0$, so $x\\dfrac{dy}{dx} = -(2x + y)$ and $\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x}$."
  }
];
