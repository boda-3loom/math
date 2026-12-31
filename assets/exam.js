window.EXAM = [
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 1} \\dfrac{x^{3} - 1}{x - 1}$.",
  "o": [
   "$0$",
   "$1$",
   "$3$",
   "It does not exist"
  ],
  "a": 2,
  "e": "Substitution gives $\\frac{0}{0}$. Factor: $x^{3} - 1 = (x - 1)(x^{2} + x + 1)$, cancel, and the limit is $1 + 1 + 1 = 3$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{1+x}-1}{x}$.",
  "o": [
   "$\\frac{1}{2}$",
   "0",
   "1",
   "$\\infty$"
  ],
  "a": 0,
  "e": "Multiply by the conjugate $\\sqrt{1+x}+1$: the top becomes $x$, it cancels, and the limit is $\\dfrac{1}{\\sqrt{1+x}+1}=\\dfrac{1}{2}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 5x}{\\sin 3x}$.",
  "o": [
   "$1$",
   "$\\dfrac{5}{3}$",
   "$\\dfrac{3}{5}$",
   "$\\dfrac{5}{3}x$"
  ],
  "a": 1,
  "e": "Divide top and bottom by $x$: $\\dfrac{\\sin 5x}{x} \\div \\dfrac{\\sin 3x}{x} = 5 \\div 3$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to \\infty}\\dfrac{3x^{2}+2x}{5x^{2}-x+4}$.",
  "o": [
   "$\\frac{3}{5}$",
   "0",
   "$\\frac{5}{3}$",
   "$\\infty$"
  ],
  "a": 0,
  "e": "Both degrees are 2, so the limit is the ratio of the leading coefficients, $\\dfrac{3}{5}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{5x^{3} + 2x}{4x^{3} - x^{2} + 7}$.",
  "o": [
   "$\\dfrac{5}{4}$",
   "$0$",
   "$\\infty$",
   "$\\dfrac{4}{5}$"
  ],
  "a": 0,
  "e": "Same degree on both sides, so the limit is the ratio of the leading coefficients, $\\frac{5}{4}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 2}\\dfrac{x^{3}-8}{x^{2}-4}$.",
  "o": [
   "0",
   "2",
   "3",
   "12"
  ],
  "a": 2,
  "e": "$x^{3}-8=(x-2)(x^{2}+2x+4)$ and $x^{2}-4=(x-2)(x+2)$. After cancelling, the value at $x=2$ is $\\dfrac{12}{4}=3$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4}$.",
  "o": [
   "$\\dfrac{1}{4}$",
   "$\\dfrac{1}{2}$",
   "$0$",
   "$4$"
  ],
  "a": 0,
  "e": "Multiply by the conjugate $\\sqrt{x} + 2$: the top becomes $x - 4$, it cancels with the bottom, and the limit is $\\dfrac{1}{\\sqrt{x} + 2} = \\dfrac{1}{4}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sin 3x}{\\tan 5x}$.",
  "o": [
   "$\\frac{3}{5}$",
   "$\\frac{5}{3}$",
   "1",
   "0"
  ],
  "a": 0,
  "e": "$\\dfrac{\\sin 3x}{\\tan 5x}=\\dfrac{\\sin 3x}{3x}\\cdot\\dfrac{5x}{\\tan 5x}\\cdot\\dfrac{3}{5}$, and the first two factors tend to 1."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0} \\dfrac{e^{x} - 1}{x}$.",
  "o": [
   "$0$",
   "$1$",
   "$e$",
   "$\\infty$"
  ],
  "a": 1,
  "e": "A standard limit, and the derivative of $e^{x}$ at zero: both give 1."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sin x-x}{x^{3}}$.",
  "o": [
   "$- \\frac{1}{6}$",
   "$\\frac{1}{6}$",
   "$- \\frac{1}{3}$",
   "0"
  ],
  "a": 0,
  "e": "At $x=0$ this is $\\dfrac{0}{0}$, so use L'Hôpital three times: $\\dfrac{\\cos x-1}{3x^{2}}\\to\\dfrac{-\\sin x}{6x}\\to\\dfrac{-\\cos x}{6}\\to-\\dfrac{1}{6}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + x)}{x}$.",
  "o": [
   "$0$",
   "$1$",
   "$e$",
   "It does not exist"
  ],
  "a": 1,
  "e": "A standard limit equal to 1, and also the derivative of $\\ln(1 + x)$ at zero."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to \\pi/2}\\dfrac{\\ln\\left(\\csc x\\right)}{\\left(2x-\\pi\\right)^{2}}$.",
  "o": [
   "$\\frac{1}{8}$",
   "$\\frac{1}{4}$",
   "$\\frac{1}{2}$",
   "1"
  ],
  "a": 0,
  "e": "Both parts go to zero, so L'Hôpital applies twice. With $u=x-\\dfrac{\\pi}{2}$, $\\ln\\csc x=-\\ln\\cos u \\approx \\dfrac{u^{2}}{2}$ while $\\left(2x-\\pi\\right)^{2}=4u^{2}$, so the ratio tends to $\\dfrac{1}{8}$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to -2} \\dfrac{x^{2} + 5x + 6}{x + 2}$.",
  "o": [
   "$0$",
   "$1$",
   "$-1$",
   "It does not exist"
  ],
  "a": 1,
  "e": "$x^{2} + 5x + 6 = (x + 2)(x + 3)$, so after cancelling the limit is $x + 3$ at $x = -2$, which is 1."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{2x + 1}{x^{2} + 3}$.",
  "o": [
   "$0$",
   "$2$",
   "$\\infty$",
   "$\\dfrac{1}{3}$"
  ],
  "a": 0,
  "e": "The degree of the bottom is larger, so the bottom grows faster and the fraction goes to zero."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos 2x}{x^{2}}$.",
  "o": [
   "$0$",
   "$1$",
   "$2$",
   "$4$"
  ],
  "a": 2,
  "e": "Use $1 - \\cos 2x = 2\\sin^{2}x$: the expression becomes $2\\left(\\dfrac{\\sin x}{x}\\right)^{2} \\to 2$."
 },
 {
  "ch": "ch1",
  "q": "Find $\\lim\\limits_{x \\to 3^{-}} \\dfrac{1}{x - 3}$.",
  "o": [
   "$+\\infty$",
   "$-\\infty$",
   "$0$",
   "$1$"
  ],
  "a": 1,
  "e": "From the left $x < 3$, so $x - 3$ is a small negative number and the fraction is a large negative number. The limit is $-\\infty$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = x^{-3}$.",
  "o": [
   "$-3x^{-4}$",
   "$-3x^{-2}$",
   "$3x^{-4}$",
   "$-\\dfrac{1}{3}x^{-4}$"
  ],
  "a": 0,
  "e": "Power rule with $n = -3$: the derivative is $-3x^{-4}$."
 },
 {
  "ch": "ch2",
  "q": "If $y=\\ln\\left(\\cos x\\right)$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$- \\tan{\\left(x \\right)}$",
   "$\\tan{\\left(x \\right)}$",
   "$- \\cot{\\left(x \\right)}$",
   "$- \\sin{\\left(x \\right)} \\cos{\\left(x \\right)}$"
  ],
  "a": 0,
  "e": "Chain rule: the derivative of $\\ln u$ is $\\dfrac{u'}{u}$, so here it is $\\dfrac{-\\sin x}{\\cos x}=-\\tan x$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\cos 4x$.",
  "o": [
   "$4\\sin 4x$",
   "$-4\\sin 4x$",
   "$-\\sin 4x$",
   "$-4\\cos 4x$"
  ],
  "a": 1,
  "e": "The derivative of $\\cos u$ is $-\\sin u \\cdot u'$, with $u = 4x$, so the answer is $-4\\sin 4x$."
 },
 {
  "ch": "ch2",
  "q": "If $y=x^{2}\\tan x$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$x^{2} \\sec^{2}{\\left(x \\right)} + 2 x \\tan{\\left(x \\right)}$",
   "$2 x \\sec^{2}{\\left(x \\right)}$",
   "$x^{2} \\sec^{2}{\\left(x \\right)}$",
   "$- x^{2} \\sec^{2}{\\left(x \\right)} + 2 x \\tan{\\left(x \\right)}$"
  ],
  "a": 0,
  "e": "Product rule: $\\left(x^{2}\\right)'\\tan x+x^{2}\\left(\\tan x\\right)'=2x\\tan x+x^{2}\\sec^{2}x$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = x^{2}e^{x}$.",
  "o": [
   "$2xe^{x}$",
   "$e^{x}(x^{2} + 2x)$",
   "$x^{2}e^{x}$",
   "$e^{x}(x^{2} - 2x)$"
  ],
  "a": 1,
  "e": "Product rule: $2x \\cdot e^{x} + x^{2} \\cdot e^{x} = e^{x}(x^{2} + 2x)$."
 },
 {
  "ch": "ch2",
  "q": "If $y=e^{x+\\cot x}$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\left(1 - \\csc^{2}{\\left(x \\right)}\\right) e^{x + \\cot{\\left(x \\right)}}$",
   "$\\left(\\csc^{2}{\\left(x \\right)} + 1\\right) e^{x + \\cot{\\left(x \\right)}}$",
   "$e^{x + \\cot{\\left(x \\right)}} \\csc^{2}{\\left(x \\right)}$",
   "$- e^{x + \\cot{\\left(x \\right)}} \\csc^{2}{\\left(x \\right)}$"
  ],
  "a": 0,
  "e": "The derivative of the exponent is $1-\\csc^{2}x$, and the whole function comes down as a factor: $y'=e^{x+\\cot x}\\left(1-\\csc^{2}x\\right)$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\ln(3x)$.",
  "o": [
   "$\\dfrac{1}{3x}$",
   "$\\dfrac{1}{x}$",
   "$3\\ln x$",
   "$\\dfrac{3}{x}$"
  ],
  "a": 1,
  "e": "The derivative of $\\ln u$ is $\\dfrac{u'}{u} = \\dfrac{3}{3x} = \\dfrac{1}{x}$. The 3 cancels, which is why $\\ln(3x)$ and $\\ln x$ have the same derivative."
 },
 {
  "ch": "ch2",
  "q": "If $y=\\dfrac{x^{2}-5}{x^{2}+5}$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\frac{20 x}{\\left(x^{2} + 5\\right)^{2}}$",
   "$- \\frac{20 x}{\\left(x^{2} + 5\\right)^{2}}$",
   "$\\frac{10 x}{\\left(x^{2} + 5\\right)^{2}}$",
   "$- \\frac{10 x}{\\left(x^{2} + 5\\right)^{2}}$"
  ],
  "a": 0,
  "e": "Quotient rule: $\\dfrac{2x\\left(x^{2}+5\\right)-\\left(x^{2}-5\\right)2x}{\\left(x^{2}+5\\right)^{2}}=\\dfrac{2x\\cdot 10}{\\left(x^{2}+5\\right)^{2}}=\\dfrac{20x}{\\left(x^{2}+5\\right)^{2}}$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\tan^{-1}x$.",
  "o": [
   "$\\dfrac{1}{1 + x^{2}}$",
   "$\\dfrac{1}{\\sqrt{1 - x^{2}}}$",
   "$\\sec^{2}x$",
   "$\\dfrac{-1}{1 + x^{2}}$"
  ],
  "a": 0,
  "e": "The derivative of $\\tan^{-1}x$ is $\\dfrac{1}{1 + x^{2}}$. The form with the square root belongs to $\\sin^{-1}x$."
 },
 {
  "ch": "ch2",
  "q": "If $y=\\log_{10}\\left(x^{2}+2x\\right)$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\frac{2 x + 2}{\\left(x^{2} + 2 x\\right) \\log{\\left(10 \\right)}}$",
   "$\\frac{2 x + 2}{x^{2} + 2 x}$",
   "$\\frac{\\left(2 x + 2\\right) \\log{\\left(10 \\right)}}{x^{2} + 2 x}$",
   "$\\frac{1}{\\left(x^{2} + 2 x\\right) \\log{\\left(10 \\right)}}$"
  ],
  "a": 0,
  "e": "For a logarithm to base 10 there is an extra factor $\\dfrac{1}{\\ln 10}$: $y'=\\dfrac{1}{\\left(x^{2}+2x\\right)\\ln 10}\\cdot\\left(2x+2\\right)$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\dfrac{x + 1}{x^{2} + 1}$.",
  "o": [
   "$\\dfrac{1 - 2x - x^{2}}{(x^{2} + 1)^{2}}$",
   "$\\dfrac{1}{(x^{2} + 1)^{2}}$",
   "$\\dfrac{1 + 2x - x^{2}}{(x^{2} + 1)^{2}}$",
   "$\\dfrac{-2x(x + 1)}{(x^{2} + 1)^{2}}$"
  ],
  "a": 0,
  "e": "Quotient rule: $\\dfrac{(1)(x^{2} + 1) - (x + 1)(2x)}{(x^{2} + 1)^{2}} = \\dfrac{x^{2} + 1 - 2x^{2} - 2x}{(x^{2} + 1)^{2}} = \\dfrac{1 - 2x - x^{2}}{(x^{2} + 1)^{2}}$."
 },
 {
  "ch": "ch2",
  "q": "If $y=\\dfrac{\\sqrt{x+1}}{\\sqrt{x-1}}$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$- \\frac{1}{\\left(x - 1\\right)^{\\frac{3}{2}} \\sqrt{x + 1}}$",
   "$\\frac{1}{\\left(x - 1\\right)^{\\frac{3}{2}} \\sqrt{x + 1}}$",
   "$- \\frac{1}{\\sqrt{x - 1} \\sqrt{x + 1}}$",
   "$- \\frac{2}{\\left(x - 1\\right)^{2}}$"
  ],
  "a": 0,
  "e": "Write $y=\\left(\\dfrac{x+1}{x-1}\\right)^{1/2}$. Then $y'=\\dfrac{1}{2}\\left(\\dfrac{x+1}{x-1}\\right)^{-1/2}\\cdot\\dfrac{-2}{\\left(x-1\\right)^{2}}=-\\dfrac{1}{\\left(x-1\\right)^{3/2}\\sqrt{x+1}}$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\sin^{2}x$.",
  "o": [
   "$2\\sin x$",
   "$\\sin 2x$",
   "$2\\cos x$",
   "$\\cos^{2}x$"
  ],
  "a": 1,
  "e": "Chain rule: $2\\sin x\\cos x$, which is $\\sin 2x$. The other form is accepted in the exam, but this is the compact one."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\sec x$.",
  "o": [
   "$\\sec x\\tan x$",
   "$\\sec^{2}x$",
   "$\\tan^{2}x$",
   "$-\\sec x\\tan x$"
  ],
  "a": 0,
  "e": "The derivative of $\\sec x$ is $\\sec x\\tan x$; the minus sign belongs to $\\csc x$."
 },
 {
  "ch": "ch2",
  "q": "Differentiate $y = \\dfrac{2}{x} + 3x$.",
  "o": [
   "$-\\dfrac{2}{x^{2}} + 3$",
   "$\\dfrac{2}{x^{2}} + 3$",
   "$-\\dfrac{2}{x^{2}}$",
   "$-2\\ln x + 3$"
  ],
  "a": 0,
  "e": "Write $\\dfrac{2}{x}$ as $2x^{-1}$: its derivative is $-2x^{-2} = -\\dfrac{2}{x^{2}}$, and the derivative of $3x$ is 3."
 },
 {
  "ch": "ch2",
  "q": "If $x^{2} + xy = 6$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$-\\dfrac{2x + y}{x}$",
   "$\\dfrac{2x + y}{x}$",
   "$-\\dfrac{2x}{y}$",
   "$-\\dfrac{x}{2x + y}$"
  ],
  "a": 0,
  "e": "Differentiate implicitly: $2x + \\left(y + x\\dfrac{dy}{dx}\\right) = 0$, so $x\\dfrac{dy}{dx} = -(2x + y)$ and $\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x}$."
 },
 {
  "ch": "ch3",
  "q": "If $x=t^{2}$ and $y=t^{3}$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\frac{3 t}{2}$",
   "$\\frac{2 t}{3}$",
   "$3 t^{2}$",
   "$\\frac{3 t^{2}}{2}$"
  ],
  "a": 0,
  "e": "$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{3t^{2}}{2t}=\\dfrac{3t}{2}$."
 },
 {
  "ch": "ch3",
  "q": "If $x=a\\left(\\theta-\\sin\\theta\\right)$ and $y=a\\left(1-\\cos\\theta\\right)$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\cot{\\left(\\frac{\\theta}{2} \\right)}$",
   "$\\tan{\\left(\\frac{\\theta}{2} \\right)}$",
   "$\\sin{\\left(\\theta \\right)}$",
   "$1 - \\cos{\\left(\\theta \\right)}$"
  ],
  "a": 0,
  "e": "$\\dfrac{dy}{dx}=\\dfrac{a\\sin\\theta}{a\\left(1-\\cos\\theta\\right)}=\\dfrac{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}}{2\\sin^{2}\\frac{\\theta}{2}}=\\cot\\dfrac{\\theta}{2}$."
 },
 {
  "ch": "ch3",
  "q": "If $x=2\\cos t$ and $y=3\\sin t$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$- \\frac{3 \\cot{\\left(t \\right)}}{2}$",
   "$\\frac{3 \\cot{\\left(t \\right)}}{2}$",
   "$- \\frac{2 \\tan{\\left(t \\right)}}{3}$",
   "$- \\frac{3 \\tan{\\left(t \\right)}}{2}$"
  ],
  "a": 0,
  "e": "$\\dfrac{dy}{dx}=\\dfrac{3\\cos t}{-2\\sin t}=-\\dfrac{3}{2}\\cot t$."
 },
 {
  "ch": "ch3",
  "q": "If $x=t+\\dfrac{1}{t}$ and $y=t-\\dfrac{1}{t}$, then $\\dfrac{dy}{dx}$ equals:",
  "o": [
   "$\\frac{t^{2} + 1}{t^{2} - 1}$",
   "$\\frac{t^{2} - 1}{t^{2} + 1}$",
   "$-1$",
   "$1$"
  ],
  "a": 0,
  "e": "$\\dfrac{dy}{dx}=\\dfrac{1+\\frac{1}{t^{2}}}{1-\\frac{1}{t^{2}}}=\\dfrac{t^{2}+1}{t^{2}-1}$."
 },
 {
  "ch": "ch4",
  "q": "Using L'Hôpital's rule, $\\lim\\limits_{x \\to 0}\\dfrac{\\tan x-x}{x^{3}}$ equals:",
  "o": [
   "$\\frac{1}{3}$",
   "$\\frac{1}{2}$",
   "$\\frac{2}{3}$",
   "1"
  ],
  "a": 0,
  "e": "Three applications of the rule: $\\dfrac{\\tan x-x}{x^{3}}\\to\\dfrac{\\sec^{2}x-1}{3x^{2}}\\to\\dfrac{2\\sec^{2}x\\tan x}{6x}\\to\\dfrac{2}{6}=\\dfrac{1}{3}$."
 },
 {
  "ch": "ch4",
  "q": "Using L'Hôpital's rule, $\\lim\\limits_{x \\to \\infty}\\left(\\dfrac{3x+1}{3x+4}\\right)^{5x+2}$ equals:",
  "o": [
   "$e^{-5}$",
   "$e^{5}$",
   "1",
   "$e^{-3}$"
  ],
  "a": 0,
  "e": "Take logarithms: $\\left(5x+2\\right)\\ln\\left(1-\\dfrac{3}{3x+4}\\right)\\to\\left(5x+2\\right)\\cdot\\dfrac{-3}{3x+4}\\to -5$, so the limit is $e^{-5}$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int (3x^{2} - 4x + 5)\\,dx$.",
  "o": [
   "$x^{3} - 2x^{2} + 5x + C$",
   "$x^{3} - 4x^{2} + 5x + C$",
   "$6x - 4 + C$",
   "$3x^{3} - 2x^{2} + 5x + C$"
  ],
  "a": 0,
  "e": "Integrate term by term: $\\dfrac{3x^{3}}{3} - \\dfrac{4x^{2}}{2} + 5x + C = x^{3} - 2x^{2} + 5x + C$. The third option is the derivative, not the integral."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int x^{5}\\ln x\\,dx$.",
  "o": [
   "$\\dfrac{x^{6}}{6}\\ln x-\\dfrac{x^{6}}{36}+C$",
   "$\\dfrac{x^{6}}{6}\\ln x-\\dfrac{x^{6}}{6}+C$",
   "$\\dfrac{x^{6}}{36}\\ln x-\\dfrac{x^{6}}{6}+C$",
   "$\\dfrac{x^{6}}{6}\\ln x+\\dfrac{x^{6}}{36}+C$"
  ],
  "a": 0,
  "e": "By parts with $u=\\ln x$ and $dv=x^{5}dx$: $\\dfrac{x^{6}}{6}\\ln x-\\displaystyle\\int\\dfrac{x^{6}}{6}\\cdot\\dfrac{1}{x}dx=\\dfrac{x^{6}}{6}\\ln x-\\dfrac{x^{6}}{36}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int x e^{x^{2}}\\,dx$.",
  "o": [
   "$e^{x^{2}} + C$",
   "$\\dfrac{1}{2}x^{2}e^{x^{2}} + C$",
   "$\\dfrac{1}{2}e^{x^{2}} + C$",
   "$2xe^{x^{2}} + C$"
  ],
  "a": 2,
  "e": "Put $u = x^{2}$, so $du = 2x\\,dx$ and $x\\,dx = \\dfrac{du}{2}$: the integral is $\\dfrac{1}{2}\\displaystyle\\int e^{u}\\,du = \\dfrac{1}{2}e^{x^{2}} + C$. Differentiating the answer gives $x e^{x^{2}}$ back, which is the check."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int x\\sec^{2}x\\,dx$.",
  "o": [
   "$x\\tan x+\\ln\\left|\\cos x\\right|+C$",
   "$x\\tan x-\\ln\\left|\\cos x\\right|+C$",
   "$x\\tan x+\\ln\\left|\\sec x\\right|+C$",
   "$\\dfrac{x^{2}}{2}\\sec^{2}x+C$"
  ],
  "a": 0,
  "e": "By parts with $u=x$, $dv=\\sec^{2}x\\,dx$, so $v=\\tan x$: $x\\tan x-\\displaystyle\\int\\tan x\\,dx=x\\tan x+\\ln\\left|\\cos x\\right|+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int \\dfrac{dx}{x^{2} + 9}$.",
  "o": [
   "$\\tan^{-1}\\dfrac{x}{3} + C$",
   "$\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$",
   "$\\dfrac{1}{3}\\tan^{-1}3x + C$",
   "$\\dfrac{1}{2}\\ln(x^{2} + 9) + C$"
  ],
  "a": 1,
  "e": "The standard form is $\\displaystyle\\int\\dfrac{du}{u^{2} + a^{2}} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{u}{a} + C$, and here $a = 3$, so the answer carries the factor $\\dfrac{1}{3}$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx$.",
  "o": [
   "$2e^{\\sqrt{x}}+C$",
   "$e^{\\sqrt{x}}+C$",
   "$\\dfrac{e^{\\sqrt{x}}}{2}+C$",
   "$2\\sqrt{x}\\,e^{\\sqrt{x}}+C$"
  ],
  "a": 0,
  "e": "Put $u=\\sqrt{x}$, so $du=\\dfrac{dx}{2\\sqrt{x}}$ and the integral becomes $2\\displaystyle\\int e^{u}du=2e^{\\sqrt{x}}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int \\sin^{3}x\\,dx$.",
  "o": [
   "$\\cos x - \\dfrac{\\cos^{3}x}{3} + C$",
   "$\\dfrac{\\sin^{4}x}{4} + C$",
   "$-\\dfrac{\\cos^{3}x}{3} + C$",
   "$-\\cos x + \\dfrac{\\cos^{3}x}{3} + C$"
  ],
  "a": 3,
  "e": "The power is odd, so keep one $\\sin x\\,dx$ and put $u = \\cos x$: the integrand becomes $-\\left(1 - u^{2}\\right)du$, which integrates to $-u + \\dfrac{u^{3}}{3} + C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{\\cos\\left(\\ln x\\right)}{x}\\,dx$.",
  "o": [
   "$\\sin\\left(\\ln x\\right)+C$",
   "$-\\sin\\left(\\ln x\\right)+C$",
   "$\\cos\\left(\\ln x\\right)+C$",
   "$x\\cos\\left(\\ln x\\right)+C$"
  ],
  "a": 0,
  "e": "Put $u=\\ln x$, $du=\\dfrac{dx}{x}$: the integral is $\\displaystyle\\int\\cos u\\,du=\\sin u+C=\\sin\\left(\\ln x\\right)+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int x\\cos 2x\\,dx$.",
  "o": [
   "$\\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$",
   "$\\dfrac{x}{2}\\sin 2x - \\dfrac{1}{4}\\cos 2x + C$",
   "$x\\sin 2x + \\cos 2x + C$",
   "$-\\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$"
  ],
  "a": 0,
  "e": "By parts with $u = x$ and $dv = \\cos 2x\\,dx$: $uv - \\displaystyle\\int v\\,du = \\dfrac{x}{2}\\sin 2x - \\int \\dfrac{1}{2}\\sin 2x\\,dx = \\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{dx}{x^{2}-9}$.",
  "o": [
   "$\\dfrac{1}{6}\\ln\\left|\\dfrac{x-3}{x+3}\\right|+C$",
   "$\\dfrac{1}{6}\\ln\\left|\\dfrac{x+3}{x-3}\\right|+C$",
   "$\\dfrac{1}{3}\\ln\\left|x^{2}-9\\right|+C$",
   "$\\dfrac{1}{6}\\ln\\left|x^{2}-9\\right|+C$"
  ],
  "a": 0,
  "e": "Partial fractions: $\\dfrac{1}{x^{2}-9}=\\dfrac{1}{6}\\left(\\dfrac{1}{x-3}-\\dfrac{1}{x+3}\\right)$, and integrating gives $\\dfrac{1}{6}\\ln\\left|x-3\\right|-\\dfrac{1}{6}\\ln\\left|x+3\\right|$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int \\dfrac{2x + 1}{x^{2} + x + 3}\\,dx$.",
  "o": [
   "$2\\ln(x^{2} + x + 3) + C$",
   "$\\ln(x^{2} + x + 3) + C$",
   "$(2x + 1)\\ln(x^{2} + x + 3) + C$",
   "$\\tan^{-1}(x^{2} + x + 3) + C$"
  ],
  "a": 1,
  "e": "The numerator is exactly the derivative of the denominator, so the integral is the logarithm of the denominator: $\\ln(x^{2} + x + 3) + C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{dx}{x^{2}+2x+5}$.",
  "o": [
   "$\\dfrac{1}{2}\\tan^{-1}\\left(\\dfrac{x+1}{2}\\right)+C$",
   "$\\tan^{-1}\\left(\\dfrac{x+1}{2}\\right)+C$",
   "$\\dfrac{1}{2}\\tan^{-1}\\left(x+1\\right)+C$",
   "$\\dfrac{1}{4}\\tan^{-1}\\left(\\dfrac{x+1}{2}\\right)+C$"
  ],
  "a": 0,
  "e": "Complete the square: $x^{2}+2x+5=\\left(x+1\\right)^{2}+4$, so with $a=2$ the integral is $\\dfrac{1}{2}\\tan^{-1}\\dfrac{x+1}{2}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\sin^{4}x\\cos x\\,dx$.",
  "o": [
   "$\\dfrac{\\sin^{5}x}{5}+C$",
   "$\\dfrac{\\sin^{4}x}{4}+C$",
   "$\\dfrac{\\cos^{5}x}{5}+C$",
   "$\\dfrac{\\sin^{5}x}{5}-\\dfrac{\\cos^{3}x}{3}+C$"
  ],
  "a": 0,
  "e": "Put $u=\\sin x$, $du=\\cos x\\,dx$: the integral is $\\displaystyle\\int u^{4}du=\\dfrac{\\sin^{5}x}{5}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\tan^{2}x\\,dx$.",
  "o": [
   "$\\tan x-x+C$",
   "$\\tan x+x+C$",
   "$\\sec^{2}x+C$",
   "$\\dfrac{\\tan^{3}x}{3}+C$"
  ],
  "a": 0,
  "e": "Use $\\tan^{2}x=\\sec^{2}x-1$: the integral is $\\tan x-x+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\sec^{2}\\left(3x\\right)dx$.",
  "o": [
   "$\\dfrac{1}{3}\\tan\\left(3x\\right)+C$",
   "$3\\tan\\left(3x\\right)+C$",
   "$\\tan\\left(3x\\right)+C$",
   "$\\dfrac{1}{3}\\sec\\left(3x\\right)+C$"
  ],
  "a": 0,
  "e": "The derivative of $\\tan\\left(3x\\right)$ is $3\\sec^{2}\\left(3x\\right)$, so divide by 3."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{x^{2}}{1+x^{3}}\\,dx$.",
  "o": [
   "$\\dfrac{1}{3}\\ln\\left|1+x^{3}\\right|+C$",
   "$\\ln\\left|1+x^{3}\\right|+C$",
   "$\\dfrac{3x^{2}}{1+x^{3}}+C$",
   "$\\tan^{-1}\\left(x^{3}\\right)+C$"
  ],
  "a": 0,
  "e": "Put $u=1+x^{3}$, $du=3x^{2}dx$: the integral is $\\dfrac{1}{3}\\displaystyle\\int\\dfrac{du}{u}=\\dfrac{1}{3}\\ln\\left|1+x^{3}\\right|+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{2x-3}{\\sqrt{x^{2}-3x}}\\,dx$.",
  "o": [
   "$2\\sqrt{x^{2}-3x}+C$",
   "$\\sqrt{x^{2}-3x}+C$",
   "$\\dfrac{1}{2}\\sqrt{x^{2}-3x}+C$",
   "$2\\ln\\left|x^{2}-3x\\right|+C$"
  ],
  "a": 0,
  "e": "The top is exactly the derivative of the expression under the root, so with $u=x^{2}-3x$ the integral is $\\displaystyle\\int u^{-1/2}du=2\\sqrt{u}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{2x+1}{\\left(x^{2}+x+4\\right)^{2}}\\,dx$.",
  "o": [
   "$-\\dfrac{1}{x^{2}+x+4}+C$",
   "$\\dfrac{1}{x^{2}+x+4}+C$",
   "$-\\dfrac{2x+1}{x^{2}+x+4}+C$",
   "$-\\dfrac{1}{2\\left(x^{2}+x+4\\right)^{2}}+C$"
  ],
  "a": 0,
  "e": "The top is exactly the derivative of the base, so with $u=x^{2}+x+4$ the integral is $\\displaystyle\\int u^{-2}du=-\\dfrac{1}{u}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\left(x^{3}+2x\\right)^{2}dx$.",
  "o": [
   "$\\dfrac{x^{7}}{7}+\\dfrac{4x^{5}}{5}+\\dfrac{4x^{3}}{3}+C$",
   "$\\dfrac{x^{7}}{7}+\\dfrac{4x^{5}}{5}+2x^{3}+C$",
   "$\\dfrac{\\left(x^{3}+2x\\right)^{3}}{3}+C$",
   "$\\dfrac{x^{6}}{6}+2x^{4}+4x^{2}+C$"
  ],
  "a": 0,
  "e": "Expand first: $\\left(x^{3}+2x\\right)^{2}=x^{6}+4x^{4}+4x^{2}$, then integrate term by term."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int x\\sin\\left(x^{2}\\right)dx$.",
  "o": [
   "$-\\dfrac{1}{2}\\cos\\left(x^{2}\\right)+C$",
   "$\\dfrac{1}{2}\\cos\\left(x^{2}\\right)+C$",
   "$-2\\cos\\left(x^{2}\\right)+C$",
   "$-\\dfrac{1}{2}\\sin\\left(x^{2}\\right)+C$"
  ],
  "a": 0,
  "e": "Put $u=x^{2}$, $du=2x\\,dx$: the integral is $\\dfrac{1}{2}\\displaystyle\\int\\sin u\\,du=-\\dfrac{1}{2}\\cos\\left(x^{2}\\right)+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{\\ln x}{x}\\,dx$.",
  "o": [
   "$\\dfrac{1}{2}\\left(\\ln x\\right)^{2}+C$",
   "$\\dfrac{\\left(\\ln x\\right)^{2}}{2x}+C$",
   "$\\ln\\left(\\ln x\\right)+C$",
   "$\\dfrac{1}{2}\\ln\\left(x^{2}\\right)+C$"
  ],
  "a": 0,
  "e": "Put $u=\\ln x$, $du=\\dfrac{dx}{x}$: the integral is $\\displaystyle\\int u\\,du=\\dfrac{u^{2}}{2}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{dx}{x\\left(\\ln x\\right)^{2}}$.",
  "o": [
   "$-\\dfrac{1}{\\ln x}+C$",
   "$\\dfrac{1}{\\ln x}+C$",
   "$-\\dfrac{1}{x\\ln x}+C$",
   "$-\\dfrac{2}{\\left(\\ln x\\right)^{3}}+C$"
  ],
  "a": 0,
  "e": "Put $u=\\ln x$, $du=\\dfrac{dx}{x}$: the integral is $\\displaystyle\\int u^{-2}du=-\\dfrac{1}{u}+C=-\\dfrac{1}{\\ln x}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{dx}{\\sqrt{4x-x^{2}}}$.",
  "o": [
   "$\\sin^{-1}\\left(\\dfrac{x-2}{2}\\right)+C$",
   "$\\sin^{-1}\\left(\\dfrac{x}{2}\\right)+C$",
   "$2\\sin^{-1}\\left(x-2\\right)+C$",
   "$\\tan^{-1}\\left(\\dfrac{x-2}{2}\\right)+C$"
  ],
  "a": 0,
  "e": "Complete the square: $4x-x^{2}=4-\\left(x-2\\right)^{2}$, so the integral is $\\sin^{-1}\\dfrac{x-2}{2}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int xe^{-x}\\,dx$.",
  "o": [
   "$-\\left(x+1\\right)e^{-x}+C$",
   "$\\left(x+1\\right)e^{-x}+C$",
   "$-xe^{-x}+C$",
   "$-\\left(x-1\\right)e^{-x}+C$"
  ],
  "a": 0,
  "e": "By parts with $u=x$, $dv=e^{-x}dx$: $-xe^{-x}+\\displaystyle\\int e^{-x}dx=-xe^{-x}-e^{-x}+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\sin 3x\\cos 3x\\,dx$.",
  "o": [
   "$-\\dfrac{1}{12}\\cos 6x+C$",
   "$-\\dfrac{1}{6}\\cos 6x+C$",
   "$\\dfrac{1}{12}\\cos 6x+C$",
   "$\\dfrac{1}{2}\\sin^{2}3x+C$"
  ],
  "a": 0,
  "e": "$\\sin 3x\\cos 3x=\\dfrac{1}{2}\\sin 6x$, and integrating gives $-\\dfrac{1}{12}\\cos 6x+C$."
 },
 {
  "ch": "ch5",
  "q": "Find $\\displaystyle\\int\\dfrac{x+1}{x^{2}+2x+3}\\,dx$.",
  "o": [
   "$\\dfrac{1}{2}\\ln\\left(x^{2}+2x+3\\right)+C$",
   "$\\ln\\left(x^{2}+2x+3\\right)+C$",
   "$\\dfrac{1}{2}\\tan^{-1}\\left(x+1\\right)+C$",
   "$\\dfrac{1}{2}\\ln\\left|\\dfrac{x+1}{x+3}\\right|+C$"
  ],
  "a": 0,
  "e": "The top is half the derivative of the bottom: $x^{2}+2x+3$ has derivative $2x+2=2\\left(x+1\\right)$, so the answer is $\\dfrac{1}{2}\\ln\\left(x^{2}+2x+3\\right)+C$."
 },
 {
  "ch": "ch6",
  "q": "$\\displaystyle\\int_0^{\\pi/2} \\sin^{2}x\\,dx$ equals:",
  "o": [
   "$\\dfrac{\\pi}{2}$",
   "$1$",
   "$\\dfrac{\\pi}{4}$",
   "$\\dfrac{\\pi}{8}$"
  ],
  "a": 2,
  "e": "Lower the power first: $\\sin^{2}x = \\dfrac{1}{2}(1 - \\cos 2x)$, so the integral is $\\dfrac{1}{2}\\left[x - \\dfrac{\\sin 2x}{2}\\right]_0^{\\pi/2} = \\dfrac{\\pi}{4}$."
 },
 {
  "ch": "ch6",
  "q": "$\\displaystyle\\int_{0}^{\\pi/2}\\sin^{2}x\\,dx$ equals:",
  "o": [
   "$\\dfrac{\\pi}{4}$",
   "$\\dfrac{\\pi}{2}$",
   "1",
   "$\\dfrac{1}{2}$"
  ],
  "a": 0,
  "e": "$\\sin^{2}x=\\dfrac{1-\\cos 2x}{2}$, so the integral is $\\dfrac{1}{2}\\left[x-\\dfrac{\\sin 2x}{2}\\right]_{0}^{\\pi/2}=\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi}{4}$."
 },
 {
  "ch": "ch6",
  "q": "The area between $y = x$ and $y = x^{2}$ from $x = 0$ to $x = 1$ is:",
  "o": [
   "$\\dfrac{1}{2}$",
   "$\\dfrac{1}{3}$",
   "$\\dfrac{5}{6}$",
   "$\\dfrac{1}{6}$"
  ],
  "a": 3,
  "e": "The line is above the parabola on that interval, so the area is $\\displaystyle\\int_0^1\\left(x - x^{2}\\right)dx = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$."
 },
 {
  "ch": "ch6",
  "q": "$\\displaystyle\\int_{1}^{e}\\dfrac{dx}{x}$ equals:",
  "o": [
   "1",
   "$e-1$",
   "$e$",
   "0"
  ],
  "a": 0,
  "e": "$\\left[\\ln x\\right]_{1}^{e}=\\ln e-\\ln 1=1$."
 },
 {
  "ch": "ch6",
  "q": "$\\displaystyle\\int_{0}^{1}xe^{-x}\\,dx$ equals:",
  "o": [
   "$1-\\dfrac{2}{e}$",
   "$1-\\dfrac{1}{e}$",
   "$\\dfrac{2}{e}$",
   "$1-\\dfrac{1}{2e}$"
  ],
  "a": 0,
  "e": "From $\\displaystyle\\int xe^{-x}dx=-\\left(x+1\\right)e^{-x}$, the value is $-\\dfrac{2}{e}+1=1-\\dfrac{2}{e}$."
 },
 {
  "ch": "ch6",
  "q": "The area enclosed between the parabola $y=x^{2}$ and the line $y=4$ is:",
  "o": [
   "$\\dfrac{32}{3}$",
   "$\\dfrac{16}{3}$",
   "$\\dfrac{8}{3}$",
   "$8$"
  ],
  "a": 0,
  "e": "They meet at $x=\\pm 2$, and the line is above the parabola, so $A=\\displaystyle\\int_{-2}^{2}\\left(4-x^{2}\\right)dx=\\left[4x-\\dfrac{x^{3}}{3}\\right]_{-2}^{2}=\\dfrac{32}{3}$."
 },
 {
  "ch": "ch6",
  "q": "The area between the curve $y=\\sin x$ and the $x$-axis from $x=0$ to $x=\\pi$ is:",
  "o": [
   "2",
   "1",
   "$\\dfrac{\\pi}{2}$",
   "0"
  ],
  "a": 0,
  "e": "$\\displaystyle\\int_{0}^{\\pi}\\sin x\\,dx=\\left[-\\cos x\\right]_{0}^{\\pi}=1+1=2$."
 },
 {
  "ch": "ch7",
  "q": "The value of $\\begin{vmatrix} 2 & 3 \\\\ 1 & -1 \\end{vmatrix}$ is:",
  "o": [
   "$5$",
   "$-5$",
   "$-1$",
   "$1$"
  ],
  "a": 1,
  "e": "One diagonal product minus the other: $2 \\times (-1) - 3 \\times 1 = -2 - 3 = -5$."
 },
 {
  "ch": "ch7",
  "q": "By Cramer's rule, the solution of $2x+3y=7$, $x-y=1$ has:",
  "o": [
   "$x=2,\\ y=1$",
   "$x=1,\\ y=2$",
   "$x=3,\\ y=\\dfrac{1}{3}$",
   "$x=2,\\ y=-1$"
  ],
  "a": 0,
  "e": "$\\Delta=-2-3=-5$, $\\Delta_{x}=-7-3=-10$ and $\\Delta_{y}=2-7=-5$, so $x=\\dfrac{-10}{-5}=2$ and $y=\\dfrac{-5}{-5}=1$. Check: $2(2)+3(1)=7$."
 },
 {
  "ch": "ch7",
  "q": "For the system $3x + 2y = 7$ and $x - y = 1$, Cramer's rule gives $y = $",
  "o": [
   "$\\dfrac{9}{5}$",
   "$\\dfrac{1}{5}$",
   "$\\dfrac{4}{5}$",
   "$3$"
  ],
  "a": 2,
  "e": "$\\Delta = 3(-1) - 2(1) = -5$ and $\\Delta_y = 3(1) - 7(1) = -4$, so $y = \\dfrac{\\Delta_y}{\\Delta} = \\dfrac{-4}{-5} = \\dfrac{4}{5}$, and then $x = 1 + y = \\dfrac{9}{5}$."
 },
 {
  "ch": "ch7",
  "q": "The value of the determinant $\\begin{vmatrix}3 & 5\\\\ 2 & 4\\end{vmatrix}$ is:",
  "o": [
   "2",
   "-2",
   "22",
   "7"
  ],
  "a": 0,
  "e": "$3\\cdot 4-5\\cdot 2=12-10=2$."
 },
 {
  "ch": "ch7",
  "q": "For a $2 \\times 2$ system, if $\\Delta = 0$ and $\\Delta_x = \\Delta_y = 0$, then the system:",
  "o": [
   "has infinitely many solutions",
   "has no solution",
   "has exactly one solution",
   "has exactly two solutions"
  ],
  "a": 0,
  "e": "When the determinant vanishes and the two replaced determinants vanish with it, the two equations are dependent, so every point on the line satisfies both: infinitely many solutions."
 },
 {
  "ch": "ch7",
  "q": "For a system of two equations, if $\\Delta=0$ but $\\Delta_{x}\\ne 0$, then the system:",
  "o": [
   "has no solution (it is inconsistent)",
   "has exactly one solution",
   "has infinitely many solutions",
   "has exactly two solutions"
  ],
  "a": 0,
  "e": "With $\\Delta=0$ the equations are not independent, and a non-zero $\\Delta_{x}$ contradicts them, so there is no solution at all."
 },
 {
  "ch": "ch7",
  "q": "By Cramer's rule, the solution of $5x-2y=1$, $3x+4y=11$ has:",
  "o": [
   "$y=2$",
   "$y=1$",
   "$y=-2$",
   "$y=3$"
  ],
  "a": 0,
  "e": "$\\Delta=20+6=26$ and $\\Delta_{y}=5\\cdot 11-1\\cdot 3=52$, so $y=\\dfrac{52}{26}=2$, and then $x=1$. Check: $5-4=1$ and $3+8=11$."
 },
 {
  "ch": "ch8",
  "q": "The sum of the roots of $x^{3} - 6x^{2} + 11x - 6 = 0$ is:",
  "o": [
   "$-6$",
   "$11$",
   "$-11$",
   "$6$"
  ],
  "a": 3,
  "e": "For a cubic, the sum of the roots is $-\\dfrac{\\text{coefficient of } x^{2}}{\\text{coefficient of } x^{3}} = -\\dfrac{-6}{1} = 6$. The roots are 1, 2 and 3, which checks it."
 },
 {
  "ch": "ch8",
  "q": "If $2+3i$ is a root of $x^{4}-9x^{3}+39x^{2}-89x+78=0$, the remaining roots are:",
  "o": [
   "$2-3i,\\ 2,\\ 3$",
   "$2-3i,\\ -2,\\ -3$",
   "$2-3i,\\ 1,\\ 6$",
   "$2-3i,\\ 3,\\ 4$"
  ],
  "a": 0,
  "e": "The conjugate $2-3i$ is also a root, and $\\left(x-2-3i\\right)\\left(x-2+3i\\right)=x^{2}-4x+13$. Dividing leaves $x^{2}-5x+6=\\left(x-2\\right)\\left(x-3\\right)$."
 },
 {
  "ch": "ch8",
  "q": "One root of a polynomial with real coefficients is $2 + i$. Another root must be:",
  "o": [
   "$2 - i$",
   "$-2 + i$",
   "$-2 - i$",
   "$i - 2$"
  ],
  "a": 0,
  "e": "Complex roots of a polynomial with real coefficients come in conjugate pairs, so $2 - i$ is also a root, and $(x - 2 - i)(x - 2 + i) = x^{2} - 4x + 5$ divides the polynomial."
 },
 {
  "ch": "ch8",
  "q": "If $\\alpha,\\beta,\\gamma$ are the roots of $x^{3}-2x^{2}+3x-4=0$, then $\\alpha^{2}+\\beta^{2}+\\gamma^{2}$ equals:",
  "o": [
   "-2",
   "2",
   "10",
   "-10"
  ],
  "a": 0,
  "e": "Vieta gives $\\alpha+\\beta+\\gamma=2$ and $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=3$, so the sum of squares is $2^{2}-2(3)=-2$."
 },
 {
  "ch": "ch8",
  "q": "$(3 + 2i)(1 - i)$ equals:",
  "o": [
   "$5 + i$",
   "$1 - i$",
   "$5 - i$",
   "$3 - 2i$"
  ],
  "a": 2,
  "e": "Expand and use $i^{2} = -1$: $3 - 3i + 2i - 2i^{2} = 3 - i + 2 = 5 - i$."
 },
 {
  "ch": "ch8",
  "q": "The equation whose roots are $2$, $-1$ and $3$ is:",
  "o": [
   "$x^{3}-4x^{2}+x+6=0$",
   "$x^{3}+4x^{2}+x-6=0$",
   "$x^{3}-4x^{2}-x+6=0$",
   "$x^{3}-2x^{2}-5x+6=0$"
  ],
  "a": 0,
  "e": "$\\left(x-2\\right)\\left(x+1\\right)\\left(x-3\\right)=x^{3}-4x^{2}+x+6$; the sum of the roots is 4, their pairwise sum is $1$, and the product is $-6$."
 },
 {
  "ch": "ch8",
  "q": "If $\\alpha$ and $\\beta$ are the roots of $x^{2}-5x+6=0$, then $\\alpha^{3}+\\beta^{3}$ equals:",
  "o": [
   "35",
   "65",
   "125",
   "95"
  ],
  "a": 0,
  "e": "$\\alpha+\\beta=5$ and $\\alpha\\beta=6$, so $\\alpha^{3}+\\beta^{3}=\\left(\\alpha+\\beta\\right)^{3}-3\\alpha\\beta\\left(\\alpha+\\beta\\right)=125-90=35$."
 },
 {
  "ch": "ch8",
  "q": "The roots of $x^{2}+2x+5=0$ are:",
  "o": [
   "$-1\\pm 2i$",
   "$1\\pm 2i$",
   "$-1\\pm i$",
   "$-2\\pm i$"
  ],
  "a": 0,
  "e": "From the quadratic formula, $x=\\dfrac{-2\\pm\\sqrt{4-20}}{2}=\\dfrac{-2\\pm 4i}{2}=-1\\pm 2i$."
 },
 {
  "ch": "ch8",
  "q": "The value of $\\dfrac{\\left(1+i\\right)^{2}}{1-i}$ is:",
  "o": [
   "$-1+i$",
   "$1-i$",
   "$-1-i$",
   "$1+i$"
  ],
  "a": 0,
  "e": "$\\left(1+i\\right)^{2}=2i$, and $\\dfrac{2i}{1-i}\\cdot\\dfrac{1+i}{1+i}=\\dfrac{2i-2}{2}=-1+i$."
 },
 {
  "ch": "ch8",
  "q": "The modulus and the argument of $-1+i\\sqrt{3}$ are:",
  "o": [
   "$2$ and $\\dfrac{2\\pi}{3}$",
   "$2$ and $\\dfrac{\\pi}{3}$",
   "$4$ and $\\dfrac{2\\pi}{3}$",
   "$2$ and $-\\dfrac{\\pi}{3}$"
  ],
  "a": 0,
  "e": "$r=\\sqrt{1+3}=2$, and the point is in the second quadrant with $\\tan\\theta=-\\sqrt{3}$, so $\\theta=\\pi-\\dfrac{\\pi}{3}=\\dfrac{2\\pi}{3}$."
 },
 {
  "ch": "ch8",
  "q": "The equation whose roots are the reciprocals of the roots of $2x^{3}-5x^{2}+3x-1=0$ is:",
  "o": [
   "$x^{3}-3x^{2}+5x-2=0$",
   "$x^{3}+3x^{2}+5x+2=0$",
   "$2x^{3}+3x^{2}+5x-1=0$",
   "$x^{3}-5x^{2}+3x-2=0$"
  ],
  "a": 0,
  "e": "Put $x=\\dfrac{1}{y}$ in $2x^{3}-5x^{2}+3x-1=0$ and multiply by $y^{3}$: $2-5y+3y^{2}-y^{3}=0$, that is $y^{3}-3y^{2}+5y-2=0$. The coefficients are reversed, then multiplied by $-1$."
 },
 {
  "ch": "ch8",
  "q": "For the equation $2x^{3}-5x^{2}+3x-1=0$, the sum $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha$ of the products taken two at a time is:",
  "o": [
   "$\\dfrac{3}{2}$",
   "$\\dfrac{5}{2}$",
   "$3$",
   "$-\\dfrac{3}{2}$"
  ],
  "a": 0,
  "e": "For $ax^{3}+bx^{2}+cx+d=0$, the pairwise sum of the roots is $\\dfrac{c}{a}=\\dfrac{3}{2}$."
 },
 {
  "ch": "ch9",
  "q": "The perpendicular distance from the point $(1, 2)$ to the line $3x + 4y - 5 = 0$ is:",
  "o": [
   "$\\dfrac{5}{6}$",
   "$\\dfrac{6}{5}$",
   "$6$",
   "$2$"
  ],
  "a": 1,
  "e": "$d = \\dfrac{|3(1) + 4(2) - 5|}{\\sqrt{3^{2} + 4^{2}}} = \\dfrac{6}{5}$."
 },
 {
  "ch": "ch9",
  "q": "The angle between the pair of lines $x^{2}-5xy+4y^{2}=0$ satisfies:",
  "o": [
   "$\\tan\\theta=\\dfrac{3}{5}$",
   "$\\tan\\theta=\\dfrac{5}{3}$",
   "$\\tan\\theta=1$",
   "$\\tan\\theta=\\dfrac{3}{4}$"
  ],
  "a": 0,
  "e": "The lines are $x-y=0$ and $x-4y=0$, with slopes $1$ and $\\dfrac{1}{4}$, so $\\tan\\theta=\\left|\\dfrac{1-\\frac{1}{4}}{1+\\frac{1}{4}}\\right|=\\dfrac{3}{5}$."
 },
 {
  "ch": "ch9",
  "q": "The equation $2x^{2} + 3xy + y^{2} = 0$ represents the pair of lines:",
  "o": [
   "$2x - y = 0$ and $x - y = 0$",
   "$x + 2y = 0$ and $x + y = 0$",
   "$x = 0$ and $y = 0$",
   "$2x + y = 0$ and $x + y = 0$"
  ],
  "a": 3,
  "e": "Factorise the quadratic in $x$ and $y$: $2x^{2} + 3xy + y^{2} = (2x + y)(x + y)$, so the two lines are $2x + y = 0$ and $x + y = 0$."
 },
 {
  "ch": "ch9",
  "q": "The equation $6x^{2}-xy-2y^{2}=0$ represents the pair of lines:",
  "o": [
   "$2x+y=0$ and $3x-2y=0$",
   "$2x-y=0$ and $3x+2y=0$",
   "$6x+y=0$ and $x-2y=0$",
   "$3x+y=0$ and $2x-2y=0$"
  ],
  "a": 0,
  "e": "Factor: $\\left(2x+y\\right)\\left(3x-2y\\right)=6x^{2}-4xy+3xy-2y^{2}=6x^{2}-xy-2y^{2}$."
 },
 {
  "ch": "ch9",
  "q": "The second-degree equation $ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$ represents a pair of perpendicular lines when:",
  "o": [
   "$a + b = 0$",
   "$h^{2} = ab$",
   "$a = b$",
   "$\\Delta = 0$"
  ],
  "a": 0,
  "e": "The angle formula $\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{a + b}$ becomes infinite exactly when $a + b = 0$, which is the perpendicular case. $h^{2} = ab$ is the parallel case."
 },
 {
  "ch": "ch9",
  "q": "The perpendicular distance from the point $\\left(2,-3\\right)$ to the line $4x-3y+5=0$ is:",
  "o": [
   "$\\dfrac{22}{5}$",
   "$\\dfrac{18}{5}$",
   "$\\dfrac{22}{7}$",
   "$22$"
  ],
  "a": 0,
  "e": "$d=\\dfrac{\\left|4(2)-3(-3)+5\\right|}{\\sqrt{16+9}}=\\dfrac{8+9+5}{5}=\\dfrac{22}{5}$."
 },
 {
  "ch": "ch9",
  "q": "The slope of the line perpendicular to $3x+4y=7$ is:",
  "o": [
   "$\\dfrac{4}{3}$",
   "$-\\dfrac{3}{4}$",
   "$\\dfrac{3}{4}$",
   "$-\\dfrac{4}{3}$"
  ],
  "a": 0,
  "e": "The given line has slope $-\\dfrac{3}{4}$, and the perpendicular slope is its negative reciprocal, $\\dfrac{4}{3}$."
 },
 {
  "ch": "ch9",
  "q": "The equation $x^{2}+2hxy+y^{2}=0$ represents a pair of distinct real lines when:",
  "o": [
   "$h^{2}>1$",
   "$h^{2}=1$",
   "$h^{2}<1$",
   "$h=0$"
  ],
  "a": 0,
  "e": "For $ax^{2}+2hxy+by^{2}=0$ the lines are real and distinct when $h^{2}>ab$; here $a=b=1$, so $h^{2}>1$."
 },
 {
  "ch": "ch9",
  "q": "The distance between the parallel lines $3x+4y=5$ and $3x+4y=15$ is:",
  "o": [
   "2",
   "10",
   "$\\dfrac{10}{7}$",
   "$\\dfrac{10}{5}$"
  ],
  "a": 0,
  "e": "For parallel lines the distance is $\\dfrac{\\left|c_{1}-c_{2}\\right|}{\\sqrt{a^{2}+b^{2}}}=\\dfrac{10}{5}=2$."
 },
 {
  "ch": "ch10",
  "q": "The centre and the radius of the circle $x^{2} + y^{2} - 4x + 6y - 12 = 0$ are:",
  "o": [
   "$(-2, 3)$ and $5$",
   "$(2, -3)$ and $5$",
   "$(2, -3)$ and $25$",
   "$(4, -6)$ and $12$"
  ],
  "a": 1,
  "e": "The centre is $(-g, -f) = (2, -3)$, and $r = \\sqrt{g^{2} + f^{2} - c} = \\sqrt{4 + 9 + 12} = 5$. The radius is 5, not 25: $r^{2}$ is 25."
 },
 {
  "ch": "ch10",
  "q": "The centre and the radius of the circle $x^{2}+y^{2}+6x-8y+21=0$ are:",
  "o": [
   "$\\left(-3,4\\right)$ and $2$",
   "$\\left(3,-4\\right)$ and $2$",
   "$\\left(-3,4\\right)$ and $4$",
   "$\\left(-6,8\\right)$ and $2$"
  ],
  "a": 0,
  "e": "The centre is $\\left(-g,-f\\right)=\\left(-3,4\\right)$ and $r=\\sqrt{g^{2}+f^{2}-c}=\\sqrt{9+16-21}=2$."
 },
 {
  "ch": "ch10",
  "q": "The line $2x+y-4=0$ touches the circle $\\left(x+2\\right)^{2}+\\left(y-3\\right)^{2}=5$. The point of contact is:",
  "o": [
   "$\\left(0,4\\right)$",
   "$\\left(2,0\\right)$",
   "$\\left(-2,3\\right)$",
   "$\\left(1,2\\right)$"
  ],
  "a": 0,
  "e": "The distance from the centre $\\left(-2,3\\right)$ to the line is $\\dfrac{\\left|-4+3-4\\right|}{\\sqrt{5}}=\\sqrt{5}=r$, so the line is a tangent. The foot of the perpendicular from the centre is the point of contact, $\\left(0,4\\right)$: it lies on the line and on the circle."
 },
 {
  "ch": "ch10",
  "q": "The equation of the circle with centre $\\left(1,-2\\right)$ and radius $3$ is:",
  "o": [
   "$\\left(x-1\\right)^{2}+\\left(y+2\\right)^{2}=9$",
   "$\\left(x+1\\right)^{2}+\\left(y-2\\right)^{2}=9$",
   "$\\left(x-1\\right)^{2}+\\left(y+2\\right)^{2}=3$",
   "$\\left(x-1\\right)^{2}+\\left(y-2\\right)^{2}=9$"
  ],
  "a": 0,
  "e": "The standard form is $\\left(x-h\\right)^{2}+\\left(y-k\\right)^{2}=r^{2}$ with $h=1$, $k=-2$ and $r^{2}=9$."
 },
 {
  "ch": "ch10",
  "q": "The length of the tangent drawn from the point $\\left(5,4\\right)$ to the circle $x^{2}+y^{2}-4x+2y-11=0$ is:",
  "o": [
   "$3\\sqrt{2}$",
   "$\\sqrt{18}$",
   "$6$",
   "$2\\sqrt{3}$"
  ],
  "a": 0,
  "e": "The length is $\\sqrt{S}$ where $S=25+16-20+8-11=18$, so the tangent is $\\sqrt{18}=3\\sqrt{2}$."
 },
 {
  "ch": "ch10",
  "q": "Which of these points lies on the circle $\\left(x-2\\right)^{2}+\\left(y+1\\right)^{2}=25$?",
  "o": [
   "$\\left(5,3\\right)$",
   "$\\left(5,4\\right)$",
   "$\\left(2,5\\right)$",
   "$\\left(-3,3\\right)$"
  ],
  "a": 0,
  "e": "Substituting $\\left(5,3\\right)$: $\\left(3\\right)^{2}+\\left(4\\right)^{2}=9+16=25$. The other points give 34, 36 and 41."
 },
 {
  "ch": "ch10",
  "q": "The circle with the points $\\left(1,2\\right)$ and $\\left(3,6\\right)$ as ends of a diameter has the equation:",
  "o": [
   "$\\left(x-2\\right)^{2}+\\left(y-4\\right)^{2}=5$",
   "$\\left(x-2\\right)^{2}+\\left(y-4\\right)^{2}=20$",
   "$\\left(x-2\\right)^{2}+\\left(y-4\\right)^{2}=\\sqrt{5}$",
   "$\\left(x+2\\right)^{2}+\\left(y+4\\right)^{2}=5$"
  ],
  "a": 0,
  "e": "The centre is the midpoint $\\left(2,4\\right)$ and the radius is half the distance between the points: $\\dfrac{1}{2}\\sqrt{4+16}=\\sqrt{5}$."
 },
 {
  "ch": "ch11",
  "q": "The focus of the parabola $y^{2} = 12x$ is:",
  "o": [
   "$(0, 3)$",
   "$(12, 0)$",
   "$(3, 0)$",
   "$(6, 0)$"
  ],
  "a": 2,
  "e": "Compare with $y^{2} = 4ax$: $4a = 12$, so $a = 3$ and the focus is $(a, 0) = (3, 0)$."
 },
 {
  "ch": "ch11",
  "q": "The vertex of the parabola $y^{2}-8x-2y+17=0$ is:",
  "o": [
   "$\\left(2,1\\right)$",
   "$\\left(1,2\\right)$",
   "$\\left(2,-1\\right)$",
   "$\\left(-2,1\\right)$"
  ],
  "a": 0,
  "e": "Complete the square in $y$: $\\left(y-1\\right)^{2}=8x-16=8\\left(x-2\\right)$, so the vertex is $\\left(2,1\\right)$."
 },
 {
  "ch": "ch11",
  "q": "The directrix of the parabola $x^{2} = -8y$ is:",
  "o": [
   "$y = -2$",
   "$x = 2$",
   "$y = 4$",
   "$y = 2$"
  ],
  "a": 3,
  "e": "Compare with $x^{2} = 4ay$: $4a = -8$, so $a = -2$ and the directrix is $y = -a = 2$, above the vertex, because the parabola opens downwards."
 },
 {
  "ch": "ch11",
  "q": "For the parabola $y^{2}-8x-2y+17=0$, the focus is:",
  "o": [
   "$\\left(4,1\\right)$",
   "$\\left(2,1\\right)$",
   "$\\left(6,1\\right)$",
   "$\\left(0,1\\right)$"
  ],
  "a": 0,
  "e": "In the form $\\left(y-1\\right)^{2}=8\\left(x-2\\right)$ we have $4a=8$, so $a=2$ and the focus is $2$ to the right of the vertex: $\\left(4,1\\right)$."
 },
 {
  "ch": "ch11",
  "q": "The vertex of the parabola $y^{2}+8x-4y+28=0$ is:",
  "o": [
   "$\\left(-3,2\\right)$",
   "$\\left(3,2\\right)$",
   "$\\left(-3,-2\\right)$",
   "$\\left(-2,3\\right)$"
  ],
  "a": 0,
  "e": "$\\left(y-2\\right)^{2}=-8x-24=-8\\left(x+3\\right)$, so the vertex is $\\left(-3,2\\right)$ and the parabola opens to the left."
 },
 {
  "ch": "ch11",
  "q": "The focus of the parabola $x^{2}+4y-2x-7=0$ is:",
  "o": [
   "$\\left(1,1\\right)$",
   "$\\left(1,3\\right)$",
   "$\\left(1,2\\right)$",
   "$\\left(0,1\\right)$"
  ],
  "a": 0,
  "e": "$\\left(x-1\\right)^{2}=-4\\left(y-2\\right)$, so the vertex is $\\left(1,2\\right)$, $a=-1$ and the focus is $\\left(1,2-1\\right)=\\left(1,1\\right)$, below the vertex because the parabola opens downwards."
 },
 {
  "ch": "ch11",
  "q": "The directrix of the parabola $x^{2}-4x-8y=20$ is:",
  "o": [
   "$y=-5$",
   "$y=-3$",
   "$y=1$",
   "$x=2$"
  ],
  "a": 0,
  "e": "$\\left(x-2\\right)^{2}=8y+24=8\\left(y+3\\right)$, so the vertex is $\\left(2,-3\\right)$ and $a=2$; the directrix is $y=-3-2=-5$."
 },
 {
  "ch": "ch11",
  "q": "The eccentricity of the ellipse $9x^{2}+16y^{2}=144$ is:",
  "o": [
   "$\\dfrac{\\sqrt{7}}{4}$",
   "$\\dfrac{7}{16}$",
   "$\\dfrac{\\sqrt{7}}{3}$",
   "$\\dfrac{3}{4}$"
  ],
  "a": 0,
  "e": "$\\dfrac{x^{2}}{16}+\\dfrac{y^{2}}{9}=1$, so $a=4$, $b=3$ and $c=\\sqrt{16-9}=\\sqrt{7}$; the eccentricity is $\\dfrac{c}{a}=\\dfrac{\\sqrt{7}}{4}$."
 },
 {
  "ch": "ch11",
  "q": "The foci of the ellipse $9x^{2}+49y^{2}=441$ are:",
  "o": [
   "$\\left(\\pm 2\\sqrt{10},0\\right)$",
   "$\\left(\\pm 4,0\\right)$",
   "$\\left(0,\\pm 2\\sqrt{10}\\right)$",
   "$\\left(\\pm 7,0\\right)$"
  ],
  "a": 0,
  "e": "$\\dfrac{x^{2}}{49}+\\dfrac{y^{2}}{9}=1$, so $a=7$, $b=3$ and $c=\\sqrt{49-9}=\\sqrt{40}=2\\sqrt{10}$ along the $x$-axis, since $a$ is under $x$."
 },
 {
  "ch": "ch11",
  "q": "The asymptotes of the hyperbola $9x^{2}-16y^{2}=144$ are:",
  "o": [
   "$y=\\pm\\dfrac{3}{4}x$",
   "$y=\\pm\\dfrac{4}{3}x$",
   "$y=\\pm\\dfrac{9}{16}x$",
   "$y=\\pm\\dfrac{16}{9}x$"
  ],
  "a": 0,
  "e": "$\\dfrac{x^{2}}{16}-\\dfrac{y^{2}}{9}=1$, so $a=4$ and $b=3$, and the asymptotes are $y=\\pm\\dfrac{b}{a}x=\\pm\\dfrac{3}{4}x$."
 },
 {
  "ch": "ch11",
  "q": "The eccentricity of the hyperbola $25x^{2}-9y^{2}=225$ is:",
  "o": [
   "$\\dfrac{\\sqrt{34}}{3}$",
   "$\\dfrac{5}{3}$",
   "$\\dfrac{\\sqrt{34}}{5}$",
   "$\\dfrac{3}{5}$"
  ],
  "a": 0,
  "e": "$\\dfrac{x^{2}}{9}-\\dfrac{y^{2}}{25}=1$, so $a=3$, $b=5$ and $c=\\sqrt{9+25}=\\sqrt{34}$; the eccentricity is $\\dfrac{\\sqrt{34}}{3}$."
 },
 {
  "ch": "ch11",
  "q": "The length of the latus rectum of the parabola $x^{2}=-12y$ is:",
  "o": [
   "12",
   "3",
   "6",
   "24"
  ],
  "a": 0,
  "e": "Compare with $x^{2}=4ay$: $4a=-12$, so the latus rectum is $\\left|4a\\right|=12$."
 },
 {
  "ch": "ch12",
  "q": "The value of $\\sin 75^{\\circ}$ is:",
  "o": [
   "$\\frac{\\sqrt{2}}{4} + \\frac{\\sqrt{6}}{4}$",
   "$- \\frac{\\sqrt{2}}{4} + \\frac{\\sqrt{6}}{4}$",
   "$\\frac{1}{2} + \\frac{\\sqrt{3}}{2}$",
   "$- \\frac{1}{2} + \\frac{\\sqrt{3}}{2}$"
  ],
  "a": 0,
  "e": "$\\sin 75^{\\circ}=\\sin\\left(45^{\\circ}+30^{\\circ}\\right)=\\sin 45\\cos 30+\\cos 45\\sin 30=\\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2}+\\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2}=\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$."
 },
 {
  "ch": "ch12",
  "q": "If $\\sin\\theta=\\dfrac{3}{5}$ and $\\theta$ lies in the second quadrant, then $\\tan\\theta$ equals:",
  "o": [
   "$- \\frac{3}{4}$",
   "$\\frac{3}{4}$",
   "$- \\frac{4}{3}$",
   "$\\frac{4}{3}$"
  ],
  "a": 0,
  "e": "In the second quadrant the cosine is negative: $\\cos\\theta=-\\sqrt{1-\\frac{9}{25}}=-\\dfrac{4}{5}$, so $\\tan\\theta=\\dfrac{3/5}{-4/5}=-\\dfrac{3}{4}$."
 }
];
