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
    },
    {
      q: "Differentiate $y = \\sin^{-1}(2x)$.",
      o: ["$\\dfrac{2}{\\sqrt{1 - 4x^{2}}}$", "$\\dfrac{1}{\\sqrt{1 - 4x^{2}}}$", "$\\dfrac{2}{\\sqrt{1 - 2x^{2}}}$", "$\\dfrac{-2}{\\sqrt{1 - 4x^{2}}}$"],
      a: 0,
      e: "The chain rule inside an inverse sine: the numerator is the derivative of the inside, so $u = 2x$ gives $\\dfrac{2}{\\sqrt{1 - (2x)^{2}}} = \\dfrac{2}{\\sqrt{1 - 4x^{2}}}$. Leaving the numerator as 1 is the usual slip."
    },
    {
      q: "Differentiate $y = \\tan^{-1}(x^{2})$.",
      o: ["$\\dfrac{2x}{1 + x^{2}}$", "$\\dfrac{2x}{1 + x^{4}}$", "$\\dfrac{1}{1 + x^{4}}$", "$\\dfrac{2x}{1 - x^{4}}$"],
      a: 1,
      e: "With $u = x^{2}$ the denominator is $1 + u^{2} = 1 + x^{4}$ and the numerator is $u' = 2x$, so the answer is $\\dfrac{2x}{1 + x^{4}}$. Writing $1 + x^{2}$ in the denominator forgets to square the inside."
    },
    {
      q: "Differentiate $y = \\dfrac{\\sin x}{1 + \\cos x}$.",
      o: ["$\\dfrac{\\cos x}{1 + \\cos x}$", "$\\dfrac{1}{1 - \\cos x}$", "$\\dfrac{1}{1 + \\cos x}$", "$\\dfrac{-1}{1 + \\cos x}$"],
      a: 2,
      e: "Quotient rule: the top is $\\cos x(1 + \\cos x) + \\sin^{2}x = \\cos x + \\cos^{2}x + \\sin^{2}x = 1 + \\cos x$, and the denominator is $(1 + \\cos x)^{2}$, so the answer is $\\dfrac{1}{1 + \\cos x}$."
    }
  ],
  ch3: [
    {
      q: "If $x = t^{3}$ and $y = t^{2}$, find $\\dfrac{dy}{dx}$.",
      o: ["$\\dfrac{2}{3t}$", "$\\dfrac{3t}{2}$", "$\\dfrac{2t}{3}$", "$\\dfrac{1}{3t^{2}}$"],
      a: 0,
      e: "$\\dfrac{dy}{dt} = 2t$ and $\\dfrac{dx}{dt} = 3t^{2}$, so $\\dfrac{dy}{dx} = \\dfrac{2t}{3t^{2}} = \\dfrac{2}{3t}$. The second option is the same fraction upside down, which is the usual slip."
    },
    {
      q: "If $x = 1 - t$ and $y = t^{2}$, find $\\dfrac{dy}{dx}$.",
      o: ["$2t$", "$-2t$", "$-t^{2}$", "$2$"],
      a: 1,
      e: "$\\dfrac{dy}{dt} = 2t$ and $\\dfrac{dx}{dt} = -1$, so $\\dfrac{dy}{dx} = \\dfrac{2t}{-1} = -2t$. The minus sign comes from $x$ decreasing as $t$ increases."
    },
    {
      q: "If $x = a\\cos\\theta$ and $y = b\\sin\\theta$, find $\\dfrac{dy}{dx}$.",
      o: ["$-\\dfrac{a}{b}\\tan\\theta$", "$-\\dfrac{b}{a}\\cot\\theta$", "$\\dfrac{b}{a}\\cot\\theta$", "$-\\dfrac{b}{a}\\tan\\theta$"],
      a: 1,
      e: "$\\dfrac{dy}{d\\theta} = b\\cos\\theta$ and $\\dfrac{dx}{d\\theta} = -a\\sin\\theta$, so $\\dfrac{dy}{dx} = -\\dfrac{b\\cos\\theta}{a\\sin\\theta} = -\\dfrac{b}{a}\\cot\\theta$."
    },
    {
      q: "If $x = t + \\dfrac{1}{t}$ and $y = t - \\dfrac{1}{t}$, find $\\dfrac{dy}{dx}$.",
      o: ["$\\dfrac{t^{2} - 1}{t^{2} + 1}$", "$\\dfrac{t^{2} + 1}{t^{2} - 1}$", "$-\\dfrac{t^{2} + 1}{t^{2} - 1}$", "$1$"],
      a: 1,
      e: "$\\dfrac{dy}{dt} = 1 + \\dfrac{1}{t^{2}}$ and $\\dfrac{dx}{dt} = 1 - \\dfrac{1}{t^{2}}$. Dividing and multiplying top and bottom by $t^{2}$ gives $\\dfrac{t^{2} + 1}{t^{2} - 1}$."
    },
    {
      q: "If $x = \\sin t$ and $y = \\cos t$, find $\\dfrac{dy}{dx}$.",
      o: ["$\\tan t$", "$-\\tan t$", "$-\\cot t$", "$\\cot t$"],
      a: 1,
      e: "$\\dfrac{dy}{dt} = -\\sin t$ and $\\dfrac{dx}{dt} = \\cos t$, so $\\dfrac{dy}{dx} = -\\dfrac{\\sin t}{\\cos t} = -\\tan t$."
    },
    {
      q: "If $x = e^{t}$ and $y = e^{2t}$, find $\\dfrac{dy}{dx}$.",
      o: ["$e^{t}$", "$2e^{t}$", "$2e^{2t}$", "$e^{2t}$"],
      a: 1,
      e: "$\\dfrac{dy}{dt} = 2e^{2t}$ and $\\dfrac{dx}{dt} = e^{t}$, so $\\dfrac{dy}{dx} = 2e^{t}$. Since $x = e^{t}$ this is also $2x$."
    },
    {
      q: "If $x = \\ln t$ and $y = t^{2}$, find $\\dfrac{dy}{dx}$.",
      o: ["$2t$", "$2t^{2}$", "$\\dfrac{2}{t}$", "$\\dfrac{t^{2}}{2}$"],
      a: 1,
      e: "$\\dfrac{dy}{dt} = 2t$ and $\\dfrac{dx}{dt} = \\dfrac{1}{t}$, so $\\dfrac{dy}{dx} = 2t \\div \\dfrac{1}{t} = 2t^{2}$."
    },
    {
      q: "If $x = t^{2}$ and $y = t^{3}$, find $\\dfrac{d^{2}y}{dx^{2}}$.",
      o: ["$\\dfrac{3t}{2}$", "$\\dfrac{3}{4t}$", "$\\dfrac{3}{2t}$", "$6t$"],
      a: 1,
      e: "$\\dfrac{dy}{dx} = \\dfrac{3t^{2}}{2t} = \\dfrac{3t}{2}$. Then $\\dfrac{d^{2}y}{dx^{2}} = \\dfrac{\\frac{3}{2}}{2t} = \\dfrac{3}{4t}$: differentiate with respect to $t$ and divide by $\\dfrac{dx}{dt}$ once more."
    },
    {
      q: "If $x = \\cos 2t$ and $y = \\sin 2t$, find $\\dfrac{dy}{dx}$.",
      o: ["$-\\cot 2t$", "$\\cot 2t$", "$-\\tan 2t$", "$-2\\cot 2t$"],
      a: 0,
      e: "$\\dfrac{dy}{dt} = 2\\cos 2t$ and $\\dfrac{dx}{dt} = -2\\sin 2t$. The 2 cancels, leaving $-\\dfrac{\\cos 2t}{\\sin 2t} = -\\cot 2t$."
    },
    {
      q: "If $x = t^{2} + 1$ and $y = t^{3} - t$, find $\\dfrac{dy}{dx}$.",
      o: ["$\\dfrac{3t^{2} - 1}{2t}$", "$\\dfrac{3t^{2} + 1}{2t}$", "$\\dfrac{3t^{2} - 1}{2}$", "$\\dfrac{t^{3} - t}{2t}$"],
      a: 0,
      e: "$\\dfrac{dy}{dt} = 3t^{2} - 1$ and $\\dfrac{dx}{dt} = 2t$, so $\\dfrac{dy}{dx} = \\dfrac{3t^{2} - 1}{2t}$."
    },
    {
      q: "If $y = (\\sin^{-1}x)^{2}$, which equation does it satisfy?",
      o: ["$(1 - x^{2})y'' - xy' = 0$", "$(1 - x^{2})y'' - xy' = 1$", "$(1 - x^{2})y'' - xy' = 2$", "$(1 - x^{2})y'' - xy' = 2x$"],
      a: 2,
      e: "Multiply $y' = \\dfrac{2\\sin^{-1}x}{\\sqrt{1 - x^{2}}}$ by $\\sqrt{1 - x^{2}}$, then differentiate again and multiply through by $\\sqrt{1 - x^{2}}$: $(1 - x^{2})y'' - xy' = 2$."
    },
    {
      q: "If $x = \\sec\\sqrt{t}$ and $y = \\tan^{2}\\sqrt{t}$, find $\\dfrac{d^{2}y}{dx^{2}}$.",
      o: ["$1$", "$2$", "$2x$", "$\\sec^{2}\\sqrt{t}$"],
      a: 1,
      e: "Since $\\sec^{2}\\sqrt{t} = 1 + \\tan^{2}\\sqrt{t}$, we have $y = x^{2} - 1$. Then $y' = 2x$ and $y'' = 2$, a constant."
    }
  ],
  ch4: [
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sin 3x}{x}$.",
      o: ["$0$", "$1$", "$3$", "$\\dfrac{1}{3}$"],
      a: 2,
      e: "Substitution gives $\\dfrac{0}{0}$. Differentiate top and bottom: $\\dfrac{3\\cos 3x}{1} \\to 3$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{e^{2x} - 1}{x}$.",
      o: ["$0$", "$1$", "$2$", "$e^{2}$"],
      a: 2,
      e: "$\\dfrac{0}{0}$ at $x = 0$. The rule gives $\\dfrac{2e^{2x}}{1} \\to 2$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x^{2}}$.",
      o: ["$0$", "$\\dfrac{1}{2}$", "$1$", "$2$"],
      a: 1,
      e: "First application gives $\\dfrac{\\sin x}{2x}$, still $\\dfrac{0}{0}$. Second gives $\\dfrac{\\cos x}{2} \\to \\dfrac{1}{2}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{x + 9} - 3}{x}$.",
      o: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{6}$", "$6$", "$0$"],
      a: 1,
      e: "$\\dfrac{0}{0}$. The derivative of the top is $\\dfrac{1}{2\\sqrt{x + 9}}$, so the limit is $\\dfrac{1}{2(3)} = \\dfrac{1}{6}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\tan x - x}{x^{3}}$.",
      o: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{2}$", "$1$", "$0$"],
      a: 0,
      e: "Three applications: $\\dfrac{\\sec^2 x - 1}{3x^{2}}$, then $\\dfrac{2\\sec^2 x\\tan x}{6x}$, then $\\dfrac{1}{3}$ once $\\sec^2 x \\to 1$ and $\\dfrac{\\tan x}{x} \\to 1$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 1}\\dfrac{\\ln x}{x - 1}$.",
      o: ["$0$", "$1$", "$e$", "The limit does not exist"],
      a: 1,
      e: "$\\dfrac{0}{0}$. The rule gives $\\dfrac{1/x}{1} \\to 1$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0^{+}} x^{x}$.",
      o: ["$0$", "$1$", "$e$", "The limit does not exist"],
      a: 1,
      e: "A $0^{0}$ form. Take logarithms: $\\ln y = x\\ln x \\to 0$, so $y \\to e^{0} = 1$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0^{+}}(\\sin x)^{x}$.",
      o: ["$0$", "$1$", "$e$", "$\\dfrac{1}{e}$"],
      a: 1,
      e: "A $0^{0}$ form. $\\ln y = x\\ln(\\sin x) = \\dfrac{\\ln(\\sin x)}{1/x}$, and the rule sends this to $0$, so $y \\to 1$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{2}{x}\\right)^{x}$.",
      o: ["$1$", "$e$", "$e^{2}$", "$2e$"],
      a: 2,
      e: "A $1^{\\infty}$ form. $\\ln y = x\\ln\\left(1 + \\dfrac{2}{x}\\right) \\to 2$, so the limit is $e^{2}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to \\infty}x^{2}e^{-x}$.",
      o: ["$0$", "$1$", "$\\infty$", "$2$"],
      a: 0,
      e: "Write it as $\\dfrac{x^{2}}{e^{x}}$, an $\\dfrac{\\infty}{\\infty}$ form. Two applications give $\\dfrac{2}{e^{x}} \\to 0$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{x - \\sin x}{x^{3}}$.",
      o: ["$\\dfrac{1}{6}$", "$\\dfrac{1}{3}$", "$\\dfrac{1}{2}$", "$1$"],
      a: 0,
      e: "Three applications: $\\dfrac{1 - \\cos x}{3x^{2}}$, then $\\dfrac{\\sin x}{6x}$, then $\\dfrac{\\cos x}{6} \\to \\dfrac{1}{6}$."
    },
    {
      q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{e^{x} - 1 - x}{x^{2}}$.",
      o: ["$0$", "$\\dfrac{1}{2}$", "$1$", "$2$"],
      a: 1,
      e: "$\\dfrac{0}{0}$. First: $\\dfrac{e^{x} - 1}{2x}$, still $\\dfrac{0}{0}$. Second: $\\dfrac{e^{x}}{2} \\to \\dfrac{1}{2}$."
    }
  ],
  ch5: [
    {
      q: "$\\displaystyle\\int \\tan^{2}x\\sec^{4}x\\,dx$ equals:",
      o: ["$\\dfrac{\\tan^{5}x}{5} + C$", "$\\dfrac{\\tan^{3}x}{3} + \\dfrac{\\tan^{5}x}{5} + C$", "$\\dfrac{\\sec^{3}x}{3} + \\dfrac{\\sec^{5}x}{5} + C$", "$\\dfrac{\\tan^{3}x}{3} - \\dfrac{\\tan^{5}x}{5} + C$"],
      a: 1,
      e: "The power of $\\sec$ is even, so keep $\\sec^{2}x\\,dx$ and write the rest as $1 + \\tan^{2}x$; with $u = \\tan x$ the integral is $\\displaystyle\\int(u^{2} + u^{4})du = \\dfrac{\\tan^{3}x}{3} + \\dfrac{\\tan^{5}x}{5} + C$."
    },
    {
      q: "For $\\displaystyle\\int \\tan^{n}x\\sec^{m}x\\,dx$ with $m$ even, the right step is to:",
      o: ["Keep $\\sec x\\tan x\\,dx$ and substitute $u = \\sec x$", "Keep $\\tan x\\,dx$ and substitute $u = \\sec x$", "Keep $\\sec^{2}x\\,dx$ and substitute $u = \\tan x$", "Use integration by parts"],
      a: 2,
      e: "An even power of $\\sec$ lets one $\\sec^{2}x$ be kept for the differential, and the remaining $\\sec^{2}$ factors become $1 + \\tan^{2}x$; the substitution is $u = \\tan x$."
    },
    {
      q: "$\\displaystyle\\int \\left(\\sec x + \\tan x\\right)^{10}\\sec x\\,dx$ equals:",
      o: ["$\\dfrac{\\left(\\sec x + \\tan x\\right)^{10}}{10} + C$", "$\\dfrac{\\left(\\sec x + \\tan x\\right)^{11}}{11} + C$", "$\\dfrac{\\left(\\sec x + \\tan x\\right)^{9}}{9} + C$", "$\\dfrac{1}{2}\\left(\\sec x + \\tan x\\right)^{10} + C$"],
      a: 0,
      e: "With $u = \\sec x + \\tan x$, $du = \\sec x\\left(\\sec x + \\tan x\\right)dx = u\\sec x\\,dx$, so $\\sec x\\,dx = \\dfrac{du}{u}$ and the integrand becomes $u^{9}du$."
    },

    {
      q: "Find $\\displaystyle\\int x e^{x}\\,dx$.",
      o: ["$(x - 1)e^{x} + c$", "$(x + 1)e^{x} + c$", "$xe^{x} + c$", "$x e^{x} + x + c$"],
      a: 0,
      e: "By parts with $u = x$ and $dv = e^{x}dx$: $xe^{x} - \\displaystyle\\int e^{x}dx = (x - 1)e^{x} + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\ln x\\,dx$.",
      o: ["$x\\ln x + x + c$", "$x\\ln x - x + c$", "$\\dfrac{\\ln x}{x} + c$", "$\\dfrac{x}{\\ln x} + c$"],
      a: 1,
      e: "By parts with $u = \\ln x$ and $dv = dx$: $x\\ln x - \\displaystyle\\int x\\cdot\\dfrac{1}{x}dx = x\\ln x - x + c$."
    },
    {
      q: "Find $\\displaystyle\\int x\\cos x\\,dx$.",
      o: ["$x\\sin x + \\cos x + c$", "$x\\sin x - \\cos x + c$", "$-x\\sin x + \\cos x + c$", "$x\\cos x + \\sin x + c$"],
      a: 0,
      e: "By parts with $u = x$, $dv = \\cos x\\,dx$: $x\\sin x - \\displaystyle\\int \\sin x\\,dx = x\\sin x + \\cos x + c$."
    },
    {
      q: "Find $\\displaystyle\\int x^{2}e^{x}\\,dx$.",
      o: ["$(x^{2} + 2x + 2)e^{x} + c$", "$(x^{2} - 2x + 2)e^{x} + c$", "$(x^{2} - 2x)e^{x} + c$", "$x^{2}e^{x} + c$"],
      a: 1,
      e: "By parts twice: $x^{2}e^{x} - 2\\displaystyle\\int xe^{x}dx = x^{2}e^{x} - 2(x - 1)e^{x} + c = (x^{2} - 2x + 2)e^{x} + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\sin^{2}x\\,dx$.",
      o: ["$\\dfrac{x}{2} + \\dfrac{\\sin 2x}{4} + c$", "$\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + c$", "$\\dfrac{\\sin^{3}x}{3} + c$", "$x - \\dfrac{\\sin 2x}{2} + c$"],
      a: 1,
      e: "Use $\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2}$: $\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{dx}{x^{2} + 4x + 13}$.",
      o: ["$\\dfrac{1}{3}\\tan^{-1}\\dfrac{x + 2}{3} + c$", "$\\tan^{-1}\\dfrac{x + 2}{3} + c$", "$\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 2}{2} + c$", "$\\ln|x^{2} + 4x + 13| + c$"],
      a: 0,
      e: "Complete the square: $x^{2} + 4x + 13 = (x + 2)^{2} + 9$, then $\\displaystyle\\int\\dfrac{du}{u^{2} + 9} = \\dfrac{1}{3}\\tan^{-1}\\dfrac{u}{3} + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{2x + 3}{x^{2} - 4}\\,dx$.",
      o: ["$\\dfrac{7}{4}\\ln|x - 2| + \\dfrac{1}{4}\\ln|x + 2| + c$", "$\\dfrac{1}{4}\\ln|x - 2| + \\dfrac{7}{4}\\ln|x + 2| + c$", "$(2x + 3)\\ln|x^{2} - 4| + c$", "$\\dfrac{7}{4}\\ln|x + 2| + \\dfrac{1}{4}\\ln|x - 2| + c$"],
      a: 0,
      e: "Partial fractions give $A = \\dfrac{7}{4}$ at $x = 2$ and $B = \\dfrac{1}{4}$ at $x = -2$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{dx}{x\\ln x}$.",
      o: ["$\\ln|x\\ln x| + c$", "$\\ln|\\ln x| + c$", "$\\dfrac{(\\ln x)^{2}}{2} + c$", "$\\dfrac{1}{\\ln x} + c$"],
      a: 1,
      e: "Substitute $u = \\ln x$, so $du = \\dfrac{dx}{x}$, and the integral is $\\displaystyle\\int\\dfrac{du}{u} = \\ln|u| + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{x}{1 + x^{2}}\\,dx$.",
      o: ["$\\dfrac{1}{2}\\ln(1 + x^{2}) + c$", "$\\ln(1 + x^{2}) + c$", "$\\dfrac{1}{2}\\tan^{-1}x + c$", "$\\dfrac{1}{1 + x^{2}} + c$"],
      a: 0,
      e: "Substitute $u = 1 + x^{2}$, so $du = 2x\\,dx$ and $x\\,dx = \\dfrac{1}{2}du$: the integral is $\\dfrac{1}{2}\\ln u + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{dx}{1 + e^{x}}$.",
      o: ["$\\ln(1 + e^{x}) + c$", "$x - \\ln(1 + e^{x}) + c$", "$x + \\ln(1 + e^{x}) + c$", "$-\\ln(1 + e^{x}) + c$"],
      a: 1,
      e: "Multiply top and bottom by $e^{-x}$: the integrand becomes $\\dfrac{e^{-x}}{e^{-x} + 1}$, and substituting $u = 1 + e^{-x}$ gives $-\\ln(1 + e^{-x}) + c$, which is the same as $x - \\ln(1 + e^{x}) + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\dfrac{x^{2} + 1}{(x^{3} + 3x)^{4}}\\,dx$.",
      o: ["$-\\dfrac{1}{9(x^{3} + 3x)^{3}} + c$", "$\\dfrac{1}{3(x^{3} + 3x)^{3}} + c$", "$-\\dfrac{1}{3(x^{3} + 3x)^{3}} + c$", "$-\\dfrac{3}{(x^{3} + 3x)^{3}} + c$"],
      a: 0,
      e: "Substitute $u = x^{3} + 3x$, so $(x^{2} + 1)dx = \\dfrac{1}{3}du$, and $\\dfrac{1}{3}\\displaystyle\\int u^{-4}du = -\\dfrac{1}{9u^{3}} + c$."
    },
    {
      q: "Find $\\displaystyle\\int \\cos^{3}x\\,dx$.",
      o: ["$\\sin x - \\dfrac{\\sin^{3}x}{3} + c$", "$\\sin x + \\dfrac{\\sin^{3}x}{3} + c$", "$\\dfrac{\\cos^{4}x}{4} + c$", "$-\\dfrac{\\cos^{3}x}{3} + c$"],
      a: 0,
      e: "Write $\\cos^{3}x = \\cos x(1 - \\sin^{2}x)$ and substitute $u = \\sin x$: $\\displaystyle\\int (1 - u^{2})du = u - \\dfrac{u^{3}}{3} + c$."
    },
    {
      q: "$\\displaystyle\\int \\sin^{3}x\\cos^{2}x\\,dx$ equals:",
      o: ["$\\dfrac{\\sin^{4}x}{4} - \\dfrac{\\sin^{6}x}{6} + C$", "$-\\dfrac{\\cos^{3}x}{3} + \\dfrac{\\cos^{5}x}{5} + C$", "$\\dfrac{\\cos^{3}x}{3} - \\dfrac{\\cos^{5}x}{5} + C$", "$-\\dfrac{\\cos^{2}x}{2} + \\dfrac{\\cos^{4}x}{4} + C$"],
      a: 1,
      e: "The power of $\\sin$ is odd, so keep one $\\sin x\\,dx$ and put $u = \\cos x$: the integrand becomes $-\\left(u^{2} - u^{4}\\right)du$, which integrates to $-\\dfrac{u^{3}}{3} + \\dfrac{u^{5}}{5} + C$."
    },
    {
      q: "$\\displaystyle\\int \\sin^{2}x\\cos^{2}x\\,dx$ equals:",
      o: ["$\\dfrac{x}{2} - \\dfrac{\\sin 4x}{8} + C$", "$\\dfrac{x}{8} + \\dfrac{\\sin 4x}{32} + C$", "$\\dfrac{x}{8} - \\dfrac{\\sin 4x}{32} + C$", "$\\dfrac{x}{4} - \\dfrac{\\sin 2x}{4} + C$"],
      a: 2,
      e: "Both powers are even, so nothing is left for a substitution. Write $\\sin^{2}x\\cos^{2}x = \\dfrac{1}{4}\\sin^{2}2x$ and then lower it again: $\\dfrac{1}{8}\\left(1 - \\cos 4x\\right)$, which gives $\\dfrac{x}{8} - \\dfrac{\\sin 4x}{32} + C$."
    },
    {
      q: "$\\displaystyle\\int_{0}^{1}\\sqrt{1 - x^{2}}\\,dx$ equals:",
      o: ["$\\dfrac{\\pi}{2}$", "$\\dfrac{\\pi}{8}$", "$1$", "$\\dfrac{\\pi}{4}$"],
      a: 3,
      e: "Put $x = \\sin\\theta$ and change the limits with it: $x = 0$ gives $\\theta = 0$ and $x = 1$ gives $\\theta = \\dfrac{\\pi}{2}$, so the integral is $\\displaystyle\\int_{0}^{\\pi/2}\\cos^{2}\\theta\\,d\\theta = \\dfrac{\\pi}{4}$. It is the area of a quarter of the unit circle."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{x^{2} + 3x + 5}{x + 1}\\,dx$ equals:",
      o: ["$\\dfrac{x^{2}}{2} + 2x + 3\\ln|x + 1| + C$", "$\\dfrac{x^{2}}{2} + 3x + 5\\ln|x + 1| + C$", "$x + 2 + \\dfrac{3}{x + 1} + C$", "$3\\ln|x + 1| + C$"],
      a: 0,
      e: "The top has degree 2 and the bottom degree 1, so divide first: $x^{2} + 3x + 5 = (x + 1)(x + 2) + 3$, which gives $x + 2 + \\dfrac{3}{x + 1}$. Integrating that gives $\\dfrac{x^{2}}{2} + 2x + 3\\ln|x + 1| + C$. The third option is the fraction after dividing, not its integral."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{x^{3} + x^{2} + 1}{x^{2} + 1}\\,dx$ equals:",
      o: ["$\\dfrac{x^{2}}{2} + x + \\dfrac{1}{2}\\ln(x^{2} + 1) + C$", "$\\dfrac{x^{2}}{2} + x - \\ln(x^{2} + 1) + C$", "$\\dfrac{x^{2}}{2} + x - \\dfrac{1}{2}\\ln(x^{2} + 1) + C$", "$\\dfrac{x^{3}}{3} + \\dfrac{x^{2}}{2} + \\ln(x^{2} + 1) + C$"],
      a: 2,
      e: "Divide first: $x^{3} + x^{2} + 1 = (x^{2} + 1)(x + 1) - x$, so the integrand is $x + 1 - \\dfrac{x}{x^{2} + 1}$. The last term integrates to $-\\dfrac{1}{2}\\ln(x^{2} + 1)$, because $u = x^{2} + 1$ gives $du = 2x\\,dx$."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{x^{2}}{\\sqrt{9 - x^{2}}}\\,dx$ equals:",
      o: ["$\\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} + \\dfrac{x}{2}\\sqrt{9 - x^{2}} + C$", "$\\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} - \\dfrac{x}{2}\\sqrt{9 - x^{2}} + C$", "$\\sin^{-1}\\dfrac{x}{3} - x\\sqrt{9 - x^{2}} + C$", "$\\dfrac{x}{2}\\sqrt{9 - x^{2}} + C$"],
      a: 1,
      e: "Put $x = 3\\sin\\theta$: the integral becomes $9\\int\\sin^{2}\\theta\\,d\\theta = \\dfrac{9}{2}(\\theta - \\sin\\theta\\cos\\theta) + C$, and with $\\sin\\theta = \\dfrac{x}{3}$ and $\\cos\\theta = \\dfrac{\\sqrt{9 - x^{2}}}{3}$ that is $\\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} - \\dfrac{x}{2}\\sqrt{9 - x^{2}} + C$."
    },
    {
      q: "$\\displaystyle\\int \\sqrt{4 - x^{2}}\\,dx$ equals:",
      o: ["$2\\sin^{-1}\\dfrac{x}{2} + C$", "$\\dfrac{x}{2}\\sqrt{4 - x^{2}} - 2\\sin^{-1}\\dfrac{x}{2} + C$", "$x\\sqrt{4 - x^{2}} + 2\\sin^{-1}\\dfrac{x}{2} + C$", "$\\dfrac{x}{2}\\sqrt{4 - x^{2}} + 2\\sin^{-1}\\dfrac{x}{2} + C$"],
      a: 3,
      e: "With $x = 2\\sin\\theta$ the integral becomes $4\\int\\cos^{2}\\theta\\,d\\theta = 2\\theta + \\sin 2\\theta + C = 2\\sin^{-1}\\dfrac{x}{2} + \\dfrac{x}{2}\\sqrt{4 - x^{2}} + C$, since $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{dx}{\\sqrt{x^{2} + 2x + 5}}$ equals:",
      o: ["$\\ln\\left|x + 1 + \\sqrt{x^{2} + 2x + 5}\\right| + C$", "$\\ln\\left|x + \\sqrt{x^{2} + 2x + 5}\\right| + C$", "$\\dfrac{1}{2}\\ln\\left|x + 1 + \\sqrt{x^{2} + 2x + 5}\\right| + C$", "$\\tan^{-1}\\dfrac{x + 1}{2} + C$"],
      a: 0,
      e: "Complete the square first: $x^{2} + 2x + 5 = (x + 1)^{2} + 4$, so put $u = x + 1$ and the integral is the standard form $\\ln\\left|u + \\sqrt{u^{2} + 4}\\right|$. The arctangent appears only when there is no root."
    }
  ],
  ch6: [
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{2} (x^{2} + 1)\\,dx$.",
      o: ["$\\dfrac{14}{3}$", "$\\dfrac{8}{3}$", "$\\dfrac{10}{3}$", "$6$"],
      a: 0,
      e: "$\\left[\\dfrac{x^{3}}{3} + x\\right]_{0}^{2} = \\dfrac{8}{3} + 2 = \\dfrac{14}{3}$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{\\pi} \\sin x\\,dx$.",
      o: ["$0$", "$1$", "$2$", "$\\pi$"],
      a: 2,
      e: "$\\left[-\\cos x\\right]_{0}^{\\pi} = -\\cos\\pi + \\cos 0 = 1 + 1 = 2$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{1}^{e} \\dfrac{1}{x}\\,dx$.",
      o: ["$0$", "$1$", "$e - 1$", "$\\ln e$"],
      a: 1,
      e: "$\\left[\\ln x\\right]_{1}^{e} = \\ln e - \\ln 1 = 1$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{1} \\dfrac{dx}{1 + x^{2}}$.",
      o: ["$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{2}$", "$1$", "$\\dfrac{1}{2}$"],
      a: 0,
      e: "$\\left[\\tan^{-1}x\\right]_{0}^{1} = \\dfrac{\\pi}{4} - 0 = \\dfrac{\\pi}{4}$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{1} x^{2}(1 + x^{3})^{5}\\,dx$.",
      o: ["$\\dfrac{7}{2}$", "$\\dfrac{63}{2}$", "$\\dfrac{1}{18}$", "$\\dfrac{7}{6}$"],
      a: 0,
      e: "With $u = 1 + x^{3}$ the limits become 1 and 2: $\\dfrac{1}{3}\\left[\\dfrac{u^{6}}{6}\\right]_{1}^{2} = \\dfrac{63}{18} = \\dfrac{7}{2}$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{1} xe^{x}\\,dx$.",
      o: ["$1$", "$e - 1$", "$e$", "$\\dfrac{1}{2}$"],
      a: 0,
      e: "By parts the antiderivative is $(x - 1)e^{x}$, so the value is $(0)e - (-1)(1) = 1$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{\\pi} x\\sin x\\,dx$.",
      o: ["$0$", "$1$", "$\\pi$", "$2\\pi$"],
      a: 2,
      e: "By parts the antiderivative is $-x\\cos x + \\sin x$, which at $\\pi$ is $\\pi$ and at $0$ is $0$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{1}^{4} \\sqrt{x}\\,dx$.",
      o: ["$\\dfrac{7}{3}$", "$\\dfrac{14}{3}$", "$\\dfrac{16}{3}$", "$2$"],
      a: 1,
      e: "$\\left[\\dfrac{2}{3}x^{\\frac{3}{2}}\\right]_{1}^{4} = \\dfrac{16}{3} - \\dfrac{2}{3} = \\dfrac{14}{3}$."
    },
    {
      q: "Find the area between $y = x$ and $y = x^{2}$.",
      o: ["$\\dfrac{1}{6}$", "$\\dfrac{1}{3}$", "$\\dfrac{1}{2}$", "$1$"],
      a: 0,
      e: "They meet at $x = 0$ and $x = 1$, with the line on top: $\\displaystyle\\int_{0}^{1}(x - x^{2})dx = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$."
    },
    {
      q: "Find the area between $y = 4 - x^{2}$ and the $x$-axis.",
      o: ["$\\dfrac{16}{3}$", "$\\dfrac{32}{3}$", "$8$", "$\\dfrac{8}{3}$"],
      a: 1,
      e: "The curve crosses at $x = \\pm 2$: $\\displaystyle\\int_{-2}^{2}(4 - x^{2})dx = \\dfrac{32}{3}$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{2} (x^{2} - 2x)\\,dx$.",
      o: ["$\\dfrac{4}{3}$", "$-\\dfrac{4}{3}$", "$0$", "$\\dfrac{8}{3}$"],
      a: 1,
      e: "$\\left[\\dfrac{x^{3}}{3} - x^{2}\\right]_{0}^{2} = \\dfrac{8}{3} - 4 = -\\dfrac{4}{3}$. The area between the curve and the axis is the size of this, $\\dfrac{4}{3}$."
    },
    {
      q: "Evaluate $\\displaystyle\\int_{0}^{1} \\dfrac{dx}{\\sqrt{4 - x^{2}}}$.",
      o: ["$\\dfrac{\\pi}{6}$", "$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{3}$", "$\\dfrac{1}{2}$"],
      a: 0,
      e: "$\\left[\\sin^{-1}\\dfrac{x}{2}\\right]_{0}^{1} = \\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}$."
    }
  ],
  ch7: [
    {
      q: "Find $\\begin{vmatrix} -3 & 5 \\\\ 2 & -3 \\end{vmatrix}$.",
      o: ["$-1$", "$1$", "$-19$", "$19$"],
      a: 0,
      e: "$(-3)(-3) - (2)(5) = 9 - 10 = -1$."
    },
    {
      q: "Find $\\begin{vmatrix} 2 & 1 & -1 \\\\ 3 & -2 & 0 \\\\ 4 & 3 & 1 \\end{vmatrix}$.",
      o: ["$-24$", "$24$", "$-4$", "$12$"],
      a: 0,
      e: "Expanding along the first row: $2(-2) - 1(3) + (-1)(17) = -4 - 3 - 17 = -24$."
    },
    {
      q: "Using Cramer's rule for $-3x + 5y = 7$ and $2x - 3y = 5$, find $x$.",
      o: ["$46$", "$29$", "$-46$", "$-29$"],
      a: 0,
      e: "$\\Delta = -1$ and $\\Delta_x = -21 - 25 = -46$, so $x = \\dfrac{-46}{-1} = 46$."
    },
    {
      q: "Using Cramer's rule for $2x + 3y = 7$ and $x - y = 1$, find $y$.",
      o: ["$1$", "$2$", "$-1$", "$3$"],
      a: 0,
      e: "$\\Delta = -2 - 3 = -5$ and $\\Delta_y = 2 - 7 = -5$, so $y = \\dfrac{-5}{-5} = 1$."
    },
    {
      q: "Using Cramer's rule for $x + 2y = 5$ and $3x + 4y = 11$, find $x$.",
      o: ["$1$", "$2$", "$3$", "$-1$"],
      a: 0,
      e: "$\\Delta = 4 - 6 = -2$ and $\\Delta_x = 20 - 22 = -2$, so $x = \\dfrac{-2}{-2} = 1$."
    },
    {
      q: "For $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$, find $z$.",
      o: ["$1$", "$2$", "$3$", "$7$"],
      a: 2,
      e: "$\\Delta = 7$ and $\\Delta_z = 21$, so $z = \\dfrac{21}{7} = 3$."
    },
    {
      q: "For $-3x + 5y = 7$ and $2x - 3y = 5$, what is $\\Delta_x$?",
      o: ["$-46$", "$-29$", "$-1$", "$46$"],
      a: 0,
      e: "Replace the $x$-column with the constants: $\\begin{vmatrix} 7 & 5 \\\\ 5 & -3 \\end{vmatrix} = -21 - 25 = -46$."
    },
    {
      q: "If $\\Delta = 0$ and $\\Delta_x \\neq 0$, the system has:",
      o: ["Exactly one solution", "No solution", "Infinitely many solutions", "Exactly two solutions"],
      a: 1,
      e: "A zero coefficient determinant with a non-zero numerator contradicts itself: the equations describe parallel lines, so there is no solution."
    },
    {
      q: "If $\\Delta = 0$ and $\\Delta_x = \\Delta_y = 0$, the system has:",
      o: ["Exactly one solution", "No solution", "Infinitely many solutions", "Exactly two solutions"],
      a: 2,
      e: "All the determinants vanish, so one equation is a multiple of the other and every point on the line satisfies both."
    },
    {
      q: "Find $\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}$.",
      o: ["$-2$", "$2$", "$10$", "$-10$"],
      a: 0,
      e: "$(1)(4) - (3)(2) = 4 - 6 = -2$."
    },
    {
      q: "Find $\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & -1 \\end{vmatrix}$.",
      o: ["$7$", "$-7$", "$1$", "$0$"],
      a: 0,
      e: "$1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7$."
    },
    {
      q: "For $x + y = 2$ and $2x + 2y = 5$, the system has:",
      o: ["Exactly one solution", "No solution", "Infinitely many solutions", "Two solutions"],
      a: 1,
      e: "$\\Delta = 2 - 2 = 0$ and $\\Delta_x = 4 - 5 = -1 \\neq 0$, so the lines are parallel and there is no solution."
    }
  ],
  ch8: [
    {
      q: "Solve $x^2 - 4x + 3 = 0$.",
      o: ["$x = 1$ or $x = 3$", "$x = -1$ or $x = -3$", "$x = 3$ only", "$x = 4$ or $x = 3$"],
      a: 0,
      e: "$\\Delta = 16 - 12 = 4$, so $x = \\dfrac{4 \\pm 2}{2} = 3$ or $1$."
    },
    {
      q: "Solve $x^2 + 4 = 0$.",
      o: ["$x = \\pm 2i$", "$x = \\pm 2$", "$x = 2i$ only", "No solution at all"],
      a: 0,
      e: "$x^2 = -4$, so $x = \\pm\\sqrt{-4} = \\pm 2i$."
    },
    {
      q: "Find $(2 + 3i)(4 + 5i)$.",
      o: ["$-7 + 22i$", "$8 + 15i$", "$23 + 22i$", "$-7 + 2i$"],
      a: 0,
      e: "$8 + 10i + 12i + 15i^2 = 8 + 22i - 15 = -7 + 22i$."
    },
    {
      q: "Find $(2 + 3i)(2 - 3i)$.",
      o: ["$13$", "$4 - 9i$", "$5$", "$-5$"],
      a: 0,
      e: "The product of a number and its conjugate is $x^2 + y^2 = 4 + 9 = 13$."
    },
    {
      q: "The equation whose roots are $2 + 3i$ and $2 - 3i$ is:",
      o: ["$x^2 - 4x + 13 = 0$", "$x^2 + 4x + 13 = 0$", "$x^2 - 4x - 13 = 0$", "$x^2 + 13x - 4 = 0$"],
      a: 0,
      e: "Sum $= 4$ and product $= 4 + 9 = 13$, so $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = x^2 - 4x + 13$."
    },
    {
      q: "Solve $x^2 - 4x - 3 = 0$.",
      o: ["$x = 2 \\pm \\sqrt{7}$", "$x = -2 \\pm \\sqrt{7}$", "$x = 4 \\pm \\sqrt{7}$", "$x = 2 \\pm \\sqrt{3}$"],
      a: 0,
      e: "$\\Delta = 16 + 12 = 28$, so $x = \\dfrac{4 \\pm \\sqrt{28}}{2} = 2 \\pm \\sqrt{7}$."
    },
    {
      q: "For $x^3 - 9x^2 + 11x + 21 = 0$, the sum of two roots is 2. The roots are:",
      o: ["$3, -1, 7$", "$1, 2, 6$", "$-3, 1, 7$", "$3, 1, 5$"],
      a: 0,
      e: "The third root is $9 - 2 = 7$, and $\\alpha\\beta\\gamma = -21$ gives $\\alpha\\beta = -3$ with $\\alpha + \\beta = 2$: $t^2 - 2t - 3 = 0$."
    },
    {
      q: "For $3x^3 - 7x^2 - 36x - 20 = 0$, the sum of two roots is 3. The roots are:",
      o: ["$5, -2, -\\dfrac{2}{3}$", "$5, 2, \\dfrac{2}{3}$", "$-5, 2, -\\dfrac{2}{3}$", "$5, -2, \\dfrac{2}{3}$"],
      a: 0,
      e: "The sum of the roots is $\\dfrac{7}{3}$, so the third root is $-\\dfrac{2}{3}$; the product gives $\\alpha\\beta = -10$, so the pair solves $t^2 - 3t - 10 = 0$."
    },
    {
      q: "$x^3 - x^2 - 21x + 45 = 0$ has a repeated root. The roots are:",
      o: ["$3, 3, -5$", "$-3, -3, 5$", "$5, 5, -9$", "$3, -3, 5$"],
      a: 0,
      e: "$f'(x) = 3x^2 - 2x - 21 = (3x + 7)(x - 3)$, and only $x = 3$ satisfies the equation itself; the third root is $1 - 6 = -5$."
    },
    {
      q: "The roots of $x^3 - 6x^2 + 3x + 10 = 0$ form an arithmetic progression. They are:",
      o: ["$-1, 2, 5$", "$0, 2, 4$", "$-2, 1, 4$", "$-1, 1, 6$"],
      a: 0,
      e: "With roots $\\alpha - d$, $\\alpha$, $\\alpha + d$: $3\\alpha = 6$ gives $\\alpha = 2$, and $3\\alpha^2 - d^2 = 3$ gives $d^2 = 9$."
    },
    {
      q: "The roots of $2x^3 - 21x^2 + 42x - 16 = 0$ form a geometric progression. They are:",
      o: ["$\\dfrac{1}{2}, 2, 8$", "$2, 4, 8$", "$\\dfrac{1}{4}, 2, 8$", "$1, 2, 8$"],
      a: 0,
      e: "With roots $\\dfrac{a}{r}$, $a$, $ar$: $a^3 = 8$ gives $a = 2$, then $r + \\dfrac{1}{r} = \\dfrac{17}{4}$ gives $r = 4$ or $r = \\dfrac{1}{4}$."
    },
    {
      q: "One root of $x^4 - 9x^3 + 39x^2 - 89x + 78 = 0$ is $2 - 3i$. The other three roots are:",
      o: ["$2 + 3i,\\ 2,\\ 3$", "$2 + 3i,\\ -2,\\ -3$", "$-2 + 3i,\\ 2,\\ 3$", "$2 + 3i,\\ 3,\\ 3$"],
      a: 0,
      e: "The conjugate $2 + 3i$ is also a root, giving the factor $x^2 - 4x + 13$; dividing leaves $x^2 - 5x + 6 = (x - 2)(x - 3)$."
    }
  ],
  ch9: [
    {
      q: "The distance between the points $A(2, 3)$ and $B(4, 1)$ is:",
      o: ["$2\\sqrt{2}$", "$4$", "$\\sqrt{10}$", "$2$"],
      a: 0,
      e: "$AB = \\sqrt{(2 - 4)^2 + (3 - 1)^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$."
    },
    {
      q: "The slope of the line joining $(2, 3)$ and $(4, 1)$ is:",
      o: ["$1$", "$-1$", "$-2$", "$\\dfrac{1}{2}$"],
      a: 1,
      e: "$m = \\dfrac{1 - 3}{4 - 2} = -1$, so the line falls as $x$ grows."
    },
    {
      q: "The slope of the line $3x + 4y - 7 = 0$ is:",
      o: ["$\\dfrac{3}{4}$", "$-\\dfrac{4}{3}$", "$-\\dfrac{3}{4}$", "$\\dfrac{4}{3}$"],
      a: 2,
      e: "From the general form $m = -\\dfrac{a}{b} = -\\dfrac{3}{4}$. The $y$-intercept is $-\\dfrac{c}{b} = \\dfrac{7}{4}$."
    },
    {
      q: "The perpendicular distance from the point $(2, -1)$ to the line $3x + y - 2 = 0$ is:",
      o: ["$\\dfrac{3}{\\sqrt{10}}$", "$\\dfrac{3}{2}$", "$\\dfrac{1}{\\sqrt{10}}$", "$3$"],
      a: 0,
      e: "$d = \\dfrac{|3(2) + (-1) - 2|}{\\sqrt{3^2 + 1^2}} = \\dfrac{3}{\\sqrt{10}} = \\dfrac{3\\sqrt{10}}{10}$."
    },
    {
      q: "The distance between the parallel lines $2x - 3y - 6 = 0$ and $4x - 6y - 24 = 0$ is:",
      o: ["$\\dfrac{18}{\\sqrt{13}}$", "$\\dfrac{6}{\\sqrt{13}}$", "$\\dfrac{12}{\\sqrt{13}}$", "$\\dfrac{3}{\\sqrt{13}}$"],
      a: 1,
      e: "Divide the second equation by 2 first: $2x - 3y - 12 = 0$, then $d = \\dfrac{|-6 + 12|}{\\sqrt{13}} = \\dfrac{6}{\\sqrt{13}}$. Dividing only $a$ and $b$ and leaving $c$ alone is the mistake that gives $\\dfrac{18}{\\sqrt{13}}$."
    },
    {
      q: "The angle between the lines $y = 2x + 1$ and $y = -3x + 2$ is:",
      o: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$45^\\circ$"],
      a: 3,
      e: "$\\tan\\theta = \\left|\\dfrac{2 - (-3)}{1 + (2)(-3)}\\right| = \\dfrac{5}{5} = 1$, so $\\theta = 45^\\circ$."
    },
    {
      q: "The equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a pair of straight lines exactly when:",
      o: ["$h^2 = ab$", "$a + b = 0$", "$\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0$", "$h^2 > ab$"],
      a: 2,
      e: "The determinant of the coefficients vanishing is the condition for the expression to split into two real linear factors. The other conditions are about the angle between the pair once it is one."
    },
    {
      q: "For the pair of lines $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, the two lines are parallel when:",
      o: ["$h^2 = ab$", "$a + b = 0$", "$h^2 = -ab$", "$ab = 0$"],
      a: 0,
      e: "The angle formula is $\\tan\\theta = \\dfrac{2\\sqrt{h^2 - ab}}{a + b}$, so $h^2 = ab$ makes $\\tan\\theta = 0$ and $\\theta = 0$."
    },
    {
      q: "For the same pair of lines, the two lines are perpendicular when:",
      o: ["$h^2 = ab$", "$a = b$", "$h = 0$", "$a + b = 0$"],
      a: 3,
      e: "$a + b = 0$ makes the denominator of the angle formula vanish, which is the algebraic signal that $\\theta = \\dfrac{\\pi}{2}$."
    },
    {
      q: "The distance between the two lines of the pair $4x^2 + 4xy + y^2 + 8x + 4y + 3 = 0$ is:",
      o: ["$\\dfrac{2}{\\sqrt{5}}$", "$\\dfrac{4}{\\sqrt{5}}$", "$\\dfrac{2}{5}$", "$\\dfrac{1}{\\sqrt{5}}$"],
      a: 0,
      e: "The expression factors as $(2x + y + 1)(2x + y + 3)$, so the lines are $2x + y + 1 = 0$ and $2x + y + 3 = 0$ and $d = \\dfrac{|1 - 3|}{\\sqrt{5}} = \\dfrac{2}{\\sqrt{5}}$."
    },
    {
      q: "The equation $2x^2 - 3xy + y^2 - 3x + y - 2 = 0$ represents the two lines:",
      o: ["$2x - y + 1 = 0$ and $x - y - 2 = 0$", "$2x + y - 1 = 0$ and $x + y + 2 = 0$", "$2x - y - 1 = 0$ and $x - y + 2 = 0$", "$x - 2y + 1 = 0$ and $x - y - 2 = 0$"],
      a: 0,
      e: "Write $(2x - y + m)(x - y + n)$: the coefficient of $x$ gives $2n + m = -3$, the coefficient of $y$ gives $-n - m = 1$, and the constant gives $mn = -2$. Solving gives $m = 1$ and $n = -2$."
    },
    {
      q: "The two lines $2x - y + 1 = 0$ and $x - y - 2 = 0$ meet at the point:",
      o: ["$(-3, -5)$", "$(3, 5)$", "$(-3, 5)$", "$(3, -5)$"],
      a: 0,
      e: "Subtracting the second equation from the first gives $x + 3 = 0$, so $x = -3$, and then $y = x - 2 = -5$. Check: $2(-3) - (-5) + 1 = 0$."
    }
  ],
  ch10: [
    {
      q: "The centre and radius of the circle $(x - 3)^2 + (y + 4)^2 = 25$ are:",
      o: ["$(3, -4)$ and $r = 5$", "$(-3, 4)$ and $r = 5$", "$(3, -4)$ and $r = 25$", "$(-3, 4)$ and $r = 25$"],
      a: 0,
      e: "The brackets give the centre with the opposite signs, $(3, -4)$, and the right-hand side is $r^2 = 25$, so $r = 5$."
    },
    {
      q: "The centre of the circle $x^2 + y^2 + 4x - 5y - 6 = 0$ is:",
      o: ["$(2, -\\dfrac{5}{2})$", "$(-2, \\dfrac{5}{2})$", "$(-4, 5)$", "$(4, -5)$"],
      a: 1,
      e: "$2g = 4$ gives $g = 2$ and $2f = -5$ gives $f = -\\dfrac{5}{2}$, so the centre is $(-g, -f) = \\left(-2, \\dfrac{5}{2}\\right)$."
    },
    {
      q: "The radius of that same circle $x^2 + y^2 + 4x - 5y - 6 = 0$ is:",
      o: ["$\\dfrac{\\sqrt{65}}{2}$", "$\\dfrac{5}{2}$", "$\\sqrt{6}$", "$\\dfrac{\\sqrt{41}}{2}$"],
      a: 0,
      e: "$r = \\sqrt{g^2 + f^2 - c} = \\sqrt{4 + \\dfrac{25}{4} + 6} = \\sqrt{\\dfrac{65}{4}} = \\dfrac{\\sqrt{65}}{2}$."
    },
    {
      q: "The first step in dealing with $2x^2 + 2y^2 + 8x - 10y - 12 = 0$ is to:",
      o: ["Divide the whole equation by 2", "Divide only the $x$ terms by 2", "Take the constant term to the other side", "Complete the square in $x$ only"],
      a: 0,
      e: "The general form needs the coefficients of $x^2$ and $y^2$ equal to 1, so divide every term by 2: $x^2 + y^2 + 4x - 5y - 6 = 0$."
    },
    {
      q: "The centre of the circle $x^2 + y^2 - 6x - 8y - 5 = 0$ is:",
      o: ["$(-3, -4)$", "$(3, 4)$", "$(6, 8)$", "$(-6, -8)$"],
      a: 1,
      e: "$2g = -6$ gives $g = -3$ and $2f = -8$ gives $f = -4$, so the centre is $(-g, -f) = (3, 4)$."
    },
    {
      q: "The circle with centre $(2, -2)$ passing through the centre of $x^2 + y^2 - 6x - 8y - 5 = 0$ has radius:",
      o: ["$\\sqrt{37}$", "$\\sqrt{13}$", "$5$", "$\\sqrt{29}$"],
      a: 0,
      e: "That centre is $(3, 4)$, so $r = \\sqrt{(3 - 2)^2 + (4 + 2)^2} = \\sqrt{1 + 36} = \\sqrt{37}$."
    },
    {
      q: "The radius of the circle $x^2 + y^2 + 6x - 10y + 29 = 0$ is:",
      o: ["$\\sqrt{5}$", "$5$", "$\\sqrt{65}$", "$\\sqrt{29}$"],
      a: 0,
      e: "$g = 3$, $f = -5$, $c = 29$, so $r = \\sqrt{9 + 25 - 29} = \\sqrt{5}$."
    },
    {
      q: "The line $2x + y = 4$ and the circle $x^2 + y^2 + 6x - 10y + 29 = 0$:",
      o: ["The line is a tangent to the circle", "The line cuts the circle in two points", "The line misses the circle", "The line passes through the centre"],
      a: 0,
      e: "Centre $(-3, 5)$ and $r = \\sqrt{5}$; $d = \\dfrac{|2(-3) + 5 - 4|}{\\sqrt{5}} = \\dfrac{5}{\\sqrt{5}} = \\sqrt{5} = r$, so the line touches the circle."
    },
    {
      q: "For which values of $k$ does the line $4x + 3y + k = 0$ touch the circle $x^2 + y^2 - 6x + 4y - 12 = 0$?",
      o: ["$k = 19$ or $k = -31$", "$k = 19$ only", "$k = 31$ or $k = -19$", "$k = 6$ or $k = -6$"],
      a: 0,
      e: "Centre $(3, -2)$ and $r = 5$; tangency gives $\\dfrac{|6 + k|}{5} = 5$, so $|6 + k| = 25$ and $k = 19$ or $k = -31$."
    },
    {
      q: "A straight line is a tangent to a circle exactly when:",
      o: ["$d = r$", "$d > r$", "$d < r$", "$d = 0$"],
      a: 0,
      e: "$d$ is the perpendicular distance from the centre to the line. Equal to the radius means one common point, which is the definition of a tangent; $d < r$ gives two points and $d > r$ gives none."
    },
    {
      q: "The radius of the circle $x^2 + y^2 - 2x + 4y - 4 = 0$ is:",
      o: ["$3$", "$2$", "$\\sqrt{5}$", "$4$"],
      a: 0,
      e: "$g = -1$, $f = 2$, $c = -4$, so $r = \\sqrt{1 + 4 + 4} = 3$, with centre $(1, -2)$."
    },
    {
      q: "The equation of the circle with centre at the origin and radius 4 is:",
      o: ["$x^2 + y^2 = 16$", "$x^2 + y^2 = 4$", "$x^2 + y^2 = 8$", "$x^2 - y^2 = 16$"],
      a: 0,
      e: "With $h = k = 0$ the standard form is $x^2 + y^2 = r^2$, and $r^2 = 16$."
    }
  ],
  ch11: [
    {
      q: "For the parabola $x^2 = 32y$, the value of $a$ is:",
      o: ["$8$", "$32$", "$4$", "$16$"],
      a: 0,
      e: "Comparing with $x^2 = 4ay$: $4a = 32$, so $a = 8$, and the parabola opens upwards."
    },
    {
      q: "The focus of the parabola $x^2 = 32y$ is:",
      o: ["$(0, 8)$", "$(8, 0)$", "$(0, 32)$", "$(0, 4)$"],
      a: 0,
      e: "For $x^2 = 4ay$ the focus is $(0, a)$, and $a = 8$."
    },
    {
      q: "The directrix of the parabola $y^2 = -16x$ is:",
      o: ["$x = 4$", "$x = -4$", "$x = -16$", "$y = 4$"],
      a: 0,
      e: "$4a = -16$ gives $a = -4$; for $y^2 = 4ax$ the directrix is $x = -a = 4$, and the curve opens to the left."
    },
    {
      q: "The length of the latus rectum of $y^2 = -16x$ is:",
      o: ["$16$", "$-16$", "$4$", "$64$"],
      a: 0,
      e: "The latus rectum is $|4a| = |-16| = 16$. A length is never negative, so the minus sign drops."
    },
    {
      q: "The parabola $x^2 = 32y$ opens:",
      o: ["Upwards", "Downwards", "To the right", "To the left"],
      a: 0,
      e: "It has the form $x^2 = 4ay$ with $a = 8 > 0$, and a positive $a$ in that form opens upwards."
    },
    {
      q: "The equation $y^2 - 8x - 6y = 7$, written in standard form, is:",
      o: ["$(y - 3)^2 = 8(x + 2)$", "$(y - 3)^2 = 8(x - 2)$", "$(y + 3)^2 = 8(x + 2)$", "$(y - 6)^2 = 8(x + 2)$"],
      a: 0,
      e: "$y^2 - 6y = 8x + 7$, and $y^2 - 6y = (y - 3)^2 - 9$, so $(y - 3)^2 = 8x + 16 = 8(x + 2)$."
    },
    {
      q: "The vertex of that parabola $(y - 3)^2 = 8(x + 2)$ is:",
      o: ["$(-2, 3)$", "$(2, -3)$", "$(-2, -3)$", "$(3, -2)$"],
      a: 0,
      e: "In $(y - \\beta)^2 = 4a(x - \\alpha)$ the vertex is $(\\alpha, \\beta)$, so here $\\alpha = -2$ and $\\beta = 3$."
    },
    {
      q: "The focus of the parabola $(y - 3)^2 = 8(x + 2)$ is:",
      o: ["$(0, 3)$", "$(-4, 3)$", "$(2, 3)$", "$(-2, 5)$"],
      a: 0,
      e: "$4a = 8$ gives $a = 2$, and the focus is $(\\alpha + a, \\beta) = (-2 + 2, 3) = (0, 3)$."
    },
    {
      q: "The directrix of the parabola $(y - 3)^2 = 8(x + 2)$ is:",
      o: ["$x = -4$", "$x = 0$", "$y = 3$", "$x = -2$"],
      a: 0,
      e: "The directrix is $x = \\alpha - a = -2 - 2 = -4$, the same distance from the vertex as the focus but on the other side."
    },
    {
      q: "For the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$, the foci are:",
      o: ["$(\\pm 4, 0)$", "$(\\pm 5, 0)$", "$(0, \\pm 3)$", "$(\\pm 16, 0)$"],
      a: 0,
      e: "$a^2 = 25$, $b^2 = 9$, and for an ellipse $c^2 = a^2 - b^2 = 16$, so $c = 4$ and the foci are $(\\pm 4, 0)$."
    },
    {
      q: "For the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$, the foci are:",
      o: ["$(\\pm 5, 0)$", "$(\\pm \\sqrt{7}, 0)$", "$(\\pm 3, 0)$", "$(\\pm 25, 0)$"],
      a: 0,
      e: "For a hyperbola $c^2 = a^2 + b^2 = 9 + 16 = 25$, so $c = 5$ and the foci are $(\\pm 5, 0)$, outside the vertices."
    },
    {
      q: "The asymptotes of the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$ are:",
      o: ["$y = \\pm \\dfrac{4}{3}x$", "$y = \\pm \\dfrac{3}{4}x$", "$y = \\pm \\dfrac{16}{9}x$", "$y = \\pm 4x$"],
      a: 0,
      e: "The asymptotes are $y = \\pm \\dfrac{b}{a}x$ with $a = 3$ and $b = 4$, so $y = \\pm \\dfrac{4}{3}x$."
    }
  ],
  ch12: [
    {
      q: "$\\sin x\\cos y$, written as a sum, is:",
      o: ["$\\dfrac{1}{2}\\left[\\sin(x+y) + \\sin(x-y)\\right]$", "$\\dfrac{1}{2}\\left[\\sin(x+y) - \\sin(x-y)\\right]$", "$\\dfrac{1}{2}\\left[\\cos(x-y) - \\cos(x+y)\\right]$", "$\\dfrac{1}{2}\\left[\\cos(x-y) + \\cos(x+y)\\right]$"],
      a: 0,
      e: "Adding $\\sin(x+y) = \\sin x\\cos y + \\cos x\\sin y$ to $\\sin(x-y) = \\sin x\\cos y - \\cos x\\sin y$ gives $2\\sin x\\cos y$, so $\\sin x\\cos y = \\dfrac{1}{2}\\left[\\sin(x+y) + \\sin(x-y)\\right]$."
    },
    {
      q: "$\\sin 75^\\circ$ equals:",
      o: ["$\\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$", "$\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$", "$\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{\\sqrt{3}}{2}$"],
      a: 1,
      e: "$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$."
    },
    {
      q: "$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)$ equals:",
      o: ["$-\\dfrac{\\pi}{3}$", "$\\dfrac{\\pi}{3}$", "$\\dfrac{2\\pi}{3}$", "$\\dfrac{5\\pi}{3}$"],
      a: 2,
      e: "Both $\\dfrac{2\\pi}{3}$ and $-\\dfrac{2\\pi}{3}$ have cosine $-\\dfrac{1}{2}$, but the range of $\\cos^{-1}$ is $[0, \\pi]$, so the answer is $\\dfrac{2\\pi}{3}$."
    },
    {
      q: "Which statement is correct?",
      o: ["$\\sin^{-1}x = \\dfrac{1}{\\sin x}$", "$\\sin x = \\left(\\sin x\\right)^{-1}$", "$\\sin^{-1}x$ means the angle whose sine is $x$", "$\\sin^{-1}x = \\csc x$"],
      a: 2,
      e: "A $-1$ on the name of a function means the inverse function; a $-1$ on a value means the reciprocal. So $\\sin^{-1}x \\ne \\dfrac{1}{\\sin x}$ and $\\sin^{-1}x \\ne \\csc x$."
    },

    {
      q: "$\\cos^2 x$, written in terms of $\\cos 2x$, is:",
      o: ["$\\dfrac{1}{2}\\left(1 + \\cos 2x\\right)$", "$\\dfrac{1}{2}\\left(1 - \\cos 2x\\right)$", "$1 - \\cos 2x$", "$2\\cos 2x$"],
      a: 0,
      e: "From $\\cos 2x = 2\\cos^2 x - 1$, solving for $\\cos^2 x$ gives $\\cos^2 x = \\dfrac{1}{2}\\left(1 + \\cos 2x\\right)$."
    },
    {
      q: "$\\sin^2 x$, written in terms of $\\cos 2x$, is:",
      o: ["$\\dfrac{1}{2}\\left(1 - \\cos 2x\\right)$", "$\\dfrac{1}{2}\\left(1 + \\cos 2x\\right)$", "$1 + \\cos 2x$", "$2\\sin 2x$"],
      a: 0,
      e: "From $\\cos 2x = 1 - 2\\sin^2 x$, solving for $\\sin^2 x$ gives $\\sin^2 x = \\dfrac{1}{2}\\left(1 - \\cos 2x\\right)$."
    },
    {
      q: "$\\displaystyle\\int \\sin^5 x\\cos x\\,dx$ equals:",
      o: ["$\\dfrac{\\sin^6 x}{6} + C$", "$\\dfrac{\\cos^6 x}{6} + C$", "$-\\dfrac{\\sin^6 x}{6} + C$", "$5\\sin^4 x\\cos^2 x + C$"],
      a: 0,
      e: "With $u = \\sin x$, $du = \\cos x\\,dx$, so the integral is $\\displaystyle\\int u^5 du = \\dfrac{u^6}{6} + C$."
    },
    {
      q: "$\\displaystyle\\int \\cos^4 x\\,dx$ equals:",
      o: ["$\\dfrac{3x}{8} + \\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 4x}{32} + C$", "$\\dfrac{x}{4} + \\dfrac{\\sin 2x}{4} + C$", "$\\dfrac{3x}{8} + \\dfrac{\\sin 4x}{32} + C$", "$\\dfrac{\\sin^5 x}{5} + C$"],
      a: 0,
      e: "Lower the power twice: $\\cos^4 x = \\dfrac{1}{4}\\left(1 + 2\\cos 2x + \\dfrac{1 + \\cos 4x}{2}\\right)$, and integrating term by term gives $\\dfrac{3x}{8} + \\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 4x}{32} + C$."
    },
    {
      q: "$\\displaystyle\\int \\sin^5 x\\,dx$ equals:",
      o: ["$-\\cos x + \\dfrac{2}{3}\\cos^3 x - \\dfrac{1}{5}\\cos^5 x + C$", "$\\cos x - \\dfrac{2}{3}\\cos^3 x + \\dfrac{1}{5}\\cos^5 x + C$", "$\\dfrac{\\sin^6 x}{6} + C$", "$-\\cos x + \\cos^3 x - \\cos^5 x + C$"],
      a: 0,
      e: "Keep one $\\sin x$, write the rest as $(1 - \\cos^2 x)^2$, and substitute $u = \\cos x$ with $du = -\\sin x\\,dx$."
    },
    {
      q: "For $\\displaystyle\\int \\sin^n x\\,dx$ with $n$ even, the method is to:",
      o: ["Lower the power with $\\sin^2 x = \\dfrac{1}{2}(1 - \\cos 2x)$ and repeat", "Keep one factor of $\\sin x$ and substitute $u = \\cos x$", "Substitute $u = \\tan x$", "Use integration by parts"],
      a: 0,
      e: "When $n$ is even no factor is left over for a differential, so substitution cannot work; the half-angle form lowers the power and the process repeats."
    },
    {
      q: "$\\dfrac{d}{dx}\\tan^{-1} 3x$ equals:",
      o: ["$\\dfrac{3}{1 + 9x^2}$", "$\\dfrac{1}{1 + 9x^2}$", "$\\dfrac{3}{1 + 3x^2}$", "$\\dfrac{9}{1 + 9x^2}$"],
      a: 0,
      e: "The chain rule multiplies by the derivative of $3x$: $\\dfrac{3}{1 + (3x)^2} = \\dfrac{3}{1 + 9x^2}$."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{dx}{9 + x^2}$ equals:",
      o: ["$\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$", "$\\tan^{-1}\\dfrac{x}{3} + C$", "$\\dfrac{1}{3}\\ln\\left|9 + x^2\\right| + C$", "$\\dfrac{1}{9}\\tan^{-1}\\dfrac{x}{9} + C$"],
      a: 0,
      e: "The standard form with $a^2 = 9$, so $a = 3$: $\\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C = \\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{dx}{\\sqrt{4x - x^2}}$ equals:",
      o: ["$\\sin^{-1}\\dfrac{x - 2}{2} + C$", "$\\sin^{-1}\\dfrac{x}{2} + C$", "$\\dfrac{1}{2}\\sin^{-1}\\dfrac{x - 2}{2} + C$", "$\\tan^{-1}\\dfrac{x - 2}{2} + C$"],
      a: 0,
      e: "Complete the square: $4x - x^2 = 4 - (x - 2)^2$, so the integral is the standard form with $a = 2$ and $x$ replaced by $x - 2$."
    },
    {
      q: "$\\displaystyle\\int \\dfrac{\\tan\\theta\\,d\\theta}{\\cos\\theta + 4\\sec\\theta}$ equals:",
      o: ["$-\\dfrac{1}{2}\\tan^{-1}\\dfrac{\\cos\\theta}{2} + C$", "$\\dfrac{1}{2}\\tan^{-1}\\dfrac{\\cos\\theta}{2} + C$", "$-\\tan^{-1}\\dfrac{\\cos\\theta}{2} + C$", "$\\dfrac{1}{4}\\tan^{-1}\\cos\\theta + C$"],
      a: 0,
      e: "Multiplying through by $\\cos\\theta$ gives $\\displaystyle\\int\\dfrac{\\sin\\theta\\,d\\theta}{\\cos^2\\theta + 4}$; with $u = \\cos\\theta$ that is $-\\displaystyle\\int\\dfrac{du}{u^2 + 4} = -\\dfrac{1}{2}\\tan^{-1}\\dfrac{u}{2} + C$."
    },
    {
      q: "$\\tan^2 x + 1$ equals:",
      o: ["$\\sec^2 x$", "$\\csc^2 x$", "$\\cot^2 x$", "$1$"],
      a: 0,
      e: "Divide $\\sin^2 x + \\cos^2 x = 1$ by $\\cos^2 x$: $\\tan^2 x + 1 = \\sec^2 x$."
    },
    {
      q: "$\\sin\\dfrac{\\pi}{6}$ equals:",
      o: ["$\\dfrac{1}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{\\sqrt{3}}{2}$", "$1$"],
      a: 0,
      e: "$\\dfrac{\\pi}{6}$ is $30^\\circ$, and $\\sin 30^\\circ = \\dfrac{1}{2}$; the value $\\dfrac{\\sqrt{3}}{2}$ is $\\cos 30^\\circ$."
    }
  ]
};
