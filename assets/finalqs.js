window.FINALQS = {
  meta: {
    title: "Exam papers",
    ar: "أسئلة امتحانات الكورس نفسها: موديل B1 كامل، كل سؤال بيتصحح أول ما تجاوبه ويوريك الإجابة الصح والتفسير لو غلط. موديل A وورقة الفاينل لسه بيتضافوا.",
    lede: "The multiple choice papers of the course, question for question, with every answer worked out and explained. Answer any question and it marks itself at once: green if you are right, red if you are wrong, and the reasoning appears underneath either way."
  },
  parts: [
    {
      id: "b1",
      kicker: "Model B1",
      title: "Model B1 — midterm",
      sub: "Alexandria University, Faculty of Sciences, Department of Mathematics and Computer Sciences. General Mathematics (040101111). Date 6/11/2026, 45 minutes, 30 marks, 15 multiple choice questions.",
      note: "The paper as he has it, with the answers solved and checked here. The numbers are the paper's own.",
      qs: [
        {
          n: "1",
          k: "C",
          q: "$\\dfrac{d}{dx}\\tan\\left(e^{x^{2}}\\right) = $",
          o: [
            "$2x\\sec^{2}\\left(e^{x^{2}}\\right)$",
            "$-2xe^{x^{2}}\\sec^{2}\\left(e^{x^{2}}\\right)$",
            "$2xe^{x^{2}}\\sec^{2}\\left(e^{x^{2}}\\right)$",
            "$2xe^{x^{2}}\\sec\\left(e^{x^{2}}\\right)\\tan\\left(e^{x^{2}}\\right)$"
          ],
          e: "Two chain rules stacked: the derivative of $\\tan u$ is $\\sec^{2}u \\cdot u'$ with $u = e^{x^{2}}$, and the derivative of $e^{x^{2}}$ is $e^{x^{2}} \\cdot 2x$. Multiplying gives $2xe^{x^{2}}\\sec^{2}\\left(e^{x^{2}}\\right)$."
        },
        {
          n: "2",
          k: "B",
          q: "If $x = t\\ln t$ and $y = -\\ln t$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\dfrac{1}{t + t\\ln t}$",
            "$\\dfrac{-1}{t + t\\ln t}$",
            "$\\dfrac{-1}{t - t\\ln t}$",
            "$\\dfrac{1}{t - t\\ln t}$"
          ],
          e: "Parametric: $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$. Here $\\dfrac{dx}{dt} = \\ln t + 1$ and $\\dfrac{dy}{dt} = -\\dfrac{1}{t}$, so $\\dfrac{dy}{dx} = \\dfrac{-1/t}{1 + \\ln t} = \\dfrac{-1}{t + t\\ln t}$."
        },
        {
          n: "3",
          k: "D",
          q: "If $y = e^{x}$, then $\\dfrac{d^{2}y}{dx^{2}} - 4\\dfrac{dy}{dx} + 4y = $",
          o: ["$0$", "$1$", "$2$", "$e^{x}$"],
          e: "For $y = e^{x}$ every derivative is $e^{x}$, so the expression is $e^{x} - 4e^{x} + 4e^{x} = e^{x}$."
        },
        {
          n: "4",
          k: "D",
          q: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{1}{x}\\right)^{x} = $",
          o: ["$0$", "$1$", "$-1$", "$e$"],
          e: "The definition of the number $e$: the $1^{\\infty}$ form whose limit is $e$, about 2.71828."
        },
        {
          n: "5",
          k: "C",
          q: "If $y^{x} = x^{y}$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\dfrac{x^{2} + xy\\ln x}{y^{2} + xy\\ln y}$",
            "$\\dfrac{y^{2} - xy\\ln y}{x^{2} + xy\\ln x}$",
            "$\\dfrac{y^{2} - xy\\ln y}{x^{2} - xy\\ln x}$",
            "$\\dfrac{x^{2} - xy\\ln x}{y^{2} - xy\\ln y}$"
          ],
          e: "Take $\\ln$: $x\\ln y = y\\ln x$. Differentiate implicitly: $\\ln y + \\dfrac{x}{y}y' = y'\\ln x + \\dfrac{y}{x}$. Collect $y'$: $y'\\left(\\dfrac{x}{y} - \\ln x\\right) = \\dfrac{y}{x} - \\ln y$. Multiplying top and bottom by $xy$ gives $\\dfrac{y^{2} - xy\\ln y}{x^{2} - xy\\ln x}$."
        },
        {
          n: "6",
          k: "A",
          q: "If $y = (\\sec x + \\tan x)^{n}$, then $\\dfrac{dy}{dx} = $",
          o: ["$ny\\sec x$", "$n\\sec x$", "$y\\sec x$", "$ny\\tan x$"],
          e: "Chain rule: $y' = n(\\sec x + \\tan x)^{n-1}(\\sec x\\tan x + \\sec^{2}x)$. The bracket factors as $\\sec x(\\tan x + \\sec x)$, which restores the full power, so $y' = n(\\sec x + \\tan x)^{n}\\sec x = ny\\sec x$."
        },
        {
          n: "7",
          k: "D",
          q: "$\\dfrac{d}{dx}\\left[\\cot^{-1}(\\sin 2x)\\right] = $",
          o: [
            "$\\dfrac{2\\sin^{2}x}{1 + \\cos^{2}2x}$",
            "$\\dfrac{2\\sin 2x}{1 + \\cos^{2}2x}$",
            "$\\dfrac{2\\cos 2x}{1 + \\sin^{2}2x}$",
            "$\\dfrac{-2\\cos 2x}{1 + \\sin^{2}2x}$"
          ],
          e: "The derivative of $\\cot^{-1}u$ is $\\dfrac{-u'}{1 + u^{2}}$, with $u = \\sin 2x$ and $u' = 2\\cos 2x$. The minus sign is part of the rule, and it is what separates the last two options."
        },
        {
          n: "8",
          k: "A",
          q: "If $y = \\dfrac{\\tan x - 1}{\\tan x + 1}$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\dfrac{2\\sec^{2}x}{(1 + \\tan x)^{2}}$",
            "$\\dfrac{2\\sec^{2}x\\tan x}{(1 + \\tan x)^{2}}$",
            "$\\dfrac{2\\sec x}{(1 + \\tan x)^{2}}$",
            "$\\dfrac{2\\sec x\\tan x}{(1 + \\tan x)^{2}}$"
          ],
          e: "Quotient rule: $\\dfrac{\\sec^{2}x(\\tan x + 1) - (\\tan x - 1)\\sec^{2}x}{(\\tan x + 1)^{2}} = \\dfrac{\\sec^{2}x\\left[(\\tan x + 1) - (\\tan x - 1)\\right]}{(\\tan x + 1)^{2}} = \\dfrac{2\\sec^{2}x}{(1 + \\tan x)^{2}}$."
        },
        {
          n: "9",
          k: "A",
          q: "If $y = \\sin(\\ln x)$, then $x^{2}\\dfrac{d^{2}y}{dx^{2}} + x\\dfrac{dy}{dx} = $",
          o: ["$-y$", "$y^{2}$", "$-4y$", "$-y^{2}$"],
          e: "$y' = \\dfrac{\\cos(\\ln x)}{x}$ and $y'' = \\dfrac{-\\sin(\\ln x) - \\cos(\\ln x)}{x^{2}}$. Then $x^{2}y'' + xy' = -\\sin(\\ln x) - \\cos(\\ln x) + \\cos(\\ln x) = -\\sin(\\ln x) = -y$."
        },
        {
          n: "10",
          k: "C",
          q: "$\\lim\\limits_{x \\to 0}\\dfrac{x + 1}{2x + 3} = $",
          o: ["$0$", "$\\dfrac{1}{2}$", "$\\dfrac{1}{3}$", "$1$"],
          e: "Direct substitution works here: the denominator is 3, not zero, so the limit is $\\dfrac{1}{3}$."
        },
        {
          n: "11",
          k: "A",
          q: "If $y = \\sin^{-1}x$, then:",
          o: [
            "$(1 - x^{2})\\dfrac{d^{2}y}{dx^{2}} = x\\dfrac{dy}{dx}$",
            "$(1 + x^{2})\\dfrac{d^{2}y}{dx^{2}} = \\dfrac{dy}{dx}$",
            "$(1 + x^{2})\\dfrac{d^{2}y}{dx^{2}} = -x\\dfrac{dy}{dx}$",
            "$(1 - x^{2})\\dfrac{d^{2}y}{dx^{2}} = -x\\dfrac{dy}{dx}$"
          ],
          e: "$y' = (1 - x^{2})^{-1/2}$ and $y'' = x(1 - x^{2})^{-3/2}$. Multiplying $y''$ by $(1 - x^{2})$ gives $x(1 - x^{2})^{-1/2}$, which is exactly $xy'$."
        },
        {
          n: "12",
          k: "D",
          q: "If $y = \\dfrac{d}{dx}\\ln\\sqrt{\\dfrac{1 - \\cos x}{1 + \\cos x}} = $",
          o: ["$\\cot x$", "$\\sec x$", "$\\tan x$", "$\\csc x$"],
          e: "The square root inside the logarithm halves it: $y = \\dfrac{1}{2}\\ln(1 - \\cos x) - \\dfrac{1}{2}\\ln(1 + \\cos x)$. Differentiating gives $\\dfrac{\\sin x}{2(1 - \\cos x)} + \\dfrac{\\sin x}{2(1 + \\cos x)} = \\dfrac{\\sin x}{1 - \\cos^{2}x} = \\dfrac{1}{\\sin x} = \\csc x$."
        },
        {
          n: "13",
          k: "B",
          q: "If $y = \\tan^{-1}3x$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\dfrac{3}{1 - x^{2}}$",
            "$\\dfrac{3}{1 + 9x^{2}}$",
            "$\\dfrac{3}{1 + x^{2}}$",
            "$\\dfrac{3}{1 - 9x^{2}}$"
          ],
          e: "$\\dfrac{d}{dx}\\tan^{-1}u = \\dfrac{u'}{1 + u^{2}}$ with $u = 3x$, so the answer is $\\dfrac{3}{1 + 9x^{2}}$. The $9x^{2}$ comes from squaring $3x$, and it is the usual slip to leave it as $x^{2}$."
        },
        {
          n: "14",
          k: "A",
          q: "$\\dfrac{d^{2}}{dx^{2}}\\ln(\\sec x + \\tan x) = $",
          o: [
            "$\\sec x\\tan x$",
            "$\\sec x\\tan 2x$",
            "$\\sec 2x\\tan 2x$",
            "$\\sec 2x\\tan x$"
          ],
          e: "The first derivative of $\\ln(\\sec x + \\tan x)$ is $\\sec x$, a standard result. Differentiating once more gives $\\sec x\\tan x$."
        },
        {
          n: "15",
          k: "A",
          q: "If $y = \\sin x$, then $\\dfrac{dy}{dx} + y\\tan x = $",
          o: ["$\\sec x$", "$1$", "$0$", "$\\tan x$"],
          e: "$\\cos x + \\sin x\\tan x = \\cos x + \\dfrac{\\sin^{2}x}{\\cos x} = \\dfrac{\\cos^{2}x + \\sin^{2}x}{\\cos x} = \\dfrac{1}{\\cos x} = \\sec x$."
        }
      ]
    }
  ]
};
