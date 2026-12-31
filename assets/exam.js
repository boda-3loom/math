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
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int (3x^{2} - 4x + 5)\\,dx$.",
    o: ["$x^{3} - 2x^{2} + 5x + C$", "$x^{3} - 4x^{2} + 5x + C$", "$6x - 4 + C$", "$3x^{3} - 2x^{2} + 5x + C$"],
    a: 0,
    e: "Integrate term by term: $\\dfrac{3x^{3}}{3} - \\dfrac{4x^{2}}{2} + 5x + C = x^{3} - 2x^{2} + 5x + C$. The third option is the derivative, not the integral."
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int x e^{x^{2}}\\,dx$.",
    o: ["$e^{x^{2}} + C$", "$\\dfrac{1}{2}x^{2}e^{x^{2}} + C$", "$\\dfrac{1}{2}e^{x^{2}} + C$", "$2xe^{x^{2}} + C$"],
    a: 2,
    e: "Put $u = x^{2}$, so $du = 2x\\,dx$ and $x\\,dx = \\dfrac{du}{2}$: the integral is $\\dfrac{1}{2}\\displaystyle\\int e^{u}\\,du = \\dfrac{1}{2}e^{x^{2}} + C$. Differentiating the answer gives $x e^{x^{2}}$ back, which is the check."
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int \\dfrac{dx}{x^{2} + 9}$.",
    o: ["$\\tan^{-1}\\dfrac{x}{3} + C$", "$\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$", "$\\dfrac{1}{3}\\tan^{-1}3x + C$", "$\\dfrac{1}{2}\\ln(x^{2} + 9) + C$"],
    a: 1,
    e: "The standard form is $\\displaystyle\\int\\dfrac{du}{u^{2} + a^{2}} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{u}{a} + C$, and here $a = 3$, so the answer carries the factor $\\dfrac{1}{3}$."
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int \\sin^{3}x\\,dx$.",
    o: ["$\\cos x - \\dfrac{\\cos^{3}x}{3} + C$", "$\\dfrac{\\sin^{4}x}{4} + C$", "$-\\dfrac{\\cos^{3}x}{3} + C$", "$-\\cos x + \\dfrac{\\cos^{3}x}{3} + C$"],
    a: 3,
    e: "The power is odd, so keep one $\\sin x\\,dx$ and put $u = \\cos x$: the integrand becomes $-\\left(1 - u^{2}\\right)du$, which integrates to $-u + \\dfrac{u^{3}}{3} + C$."
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int x\\cos 2x\\,dx$.",
    o: ["$\\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$", "$\\dfrac{x}{2}\\sin 2x - \\dfrac{1}{4}\\cos 2x + C$", "$x\\sin 2x + \\cos 2x + C$", "$-\\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$"],
    a: 0,
    e: "By parts with $u = x$ and $dv = \\cos 2x\\,dx$: $uv - \\displaystyle\\int v\\,du = \\dfrac{x}{2}\\sin 2x - \\int \\dfrac{1}{2}\\sin 2x\\,dx = \\dfrac{x}{2}\\sin 2x + \\dfrac{1}{4}\\cos 2x + C$."
  },
  {
    ch: "ch5",
    q: "Find $\\displaystyle\\int \\dfrac{2x + 1}{x^{2} + x + 3}\\,dx$.",
    o: ["$2\\ln(x^{2} + x + 3) + C$", "$\\ln(x^{2} + x + 3) + C$", "$(2x + 1)\\ln(x^{2} + x + 3) + C$", "$\\tan^{-1}(x^{2} + x + 3) + C$"],
    a: 1,
    e: "The numerator is exactly the derivative of the denominator, so the integral is the logarithm of the denominator: $\\ln(x^{2} + x + 3) + C$."
  },
  {
    ch: "ch6",
    q: "$\\displaystyle\\int_0^{\\pi/2} \\sin^{2}x\\,dx$ equals:",
    o: ["$\\dfrac{\\pi}{2}$", "$1$", "$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{8}$"],
    a: 2,
    e: "Lower the power first: $\\sin^{2}x = \\dfrac{1}{2}(1 - \\cos 2x)$, so the integral is $\\dfrac{1}{2}\\left[x - \\dfrac{\\sin 2x}{2}\\right]_0^{\\pi/2} = \\dfrac{\\pi}{4}$."
  },
  {
    ch: "ch6",
    q: "The area between $y = x$ and $y = x^{2}$ from $x = 0$ to $x = 1$ is:",
    o: ["$\\dfrac{1}{2}$", "$\\dfrac{1}{3}$", "$\\dfrac{5}{6}$", "$\\dfrac{1}{6}$"],
    a: 3,
    e: "The line is above the parabola on that interval, so the area is $\\displaystyle\\int_0^1\\left(x - x^{2}\\right)dx = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$."
  },
  {
    ch: "ch7",
    q: "The value of $\\begin{vmatrix} 2 & 3 \\\\ 1 & -1 \\end{vmatrix}$ is:",
    o: ["$5$", "$-5$", "$-1$", "$1$"],
    a: 1,
    e: "One diagonal product minus the other: $2 \\times (-1) - 3 \\times 1 = -2 - 3 = -5$."
  },
  {
    ch: "ch7",
    q: "For the system $3x + 2y = 7$ and $x - y = 1$, Cramer's rule gives $y = $",
    o: ["$\\dfrac{9}{5}$", "$\\dfrac{1}{5}$", "$\\dfrac{4}{5}$", "$3$"],
    a: 2,
    e: "$\\Delta = 3(-1) - 2(1) = -5$ and $\\Delta_y = 3(1) - 7(1) = -4$, so $y = \\dfrac{\\Delta_y}{\\Delta} = \\dfrac{-4}{-5} = \\dfrac{4}{5}$, and then $x = 1 + y = \\dfrac{9}{5}$."
  },
  {
    ch: "ch7",
    q: "For a $2 \\times 2$ system, if $\\Delta = 0$ and $\\Delta_x = \\Delta_y = 0$, then the system:",
    o: ["has infinitely many solutions", "has no solution", "has exactly one solution", "has exactly two solutions"],
    a: 0,
    e: "When the determinant vanishes and the two replaced determinants vanish with it, the two equations are dependent, so every point on the line satisfies both: infinitely many solutions."
  },
  {
    ch: "ch8",
    q: "The sum of the roots of $x^{3} - 6x^{2} + 11x - 6 = 0$ is:",
    o: ["$-6$", "$11$", "$-11$", "$6$"],
    a: 3,
    e: "For a cubic, the sum of the roots is $-\\dfrac{\\text{coefficient of } x^{2}}{\\text{coefficient of } x^{3}} = -\\dfrac{-6}{1} = 6$. The roots are 1, 2 and 3, which checks it."
  },
  {
    ch: "ch8",
    q: "One root of a polynomial with real coefficients is $2 + i$. Another root must be:",
    o: ["$2 - i$", "$-2 + i$", "$-2 - i$", "$i - 2$"],
    a: 0,
    e: "Complex roots of a polynomial with real coefficients come in conjugate pairs, so $2 - i$ is also a root, and $(x - 2 - i)(x - 2 + i) = x^{2} - 4x + 5$ divides the polynomial."
  },
  {
    ch: "ch8",
    q: "$(3 + 2i)(1 - i)$ equals:",
    o: ["$5 + i$", "$1 - i$", "$5 - i$", "$3 - 2i$"],
    a: 2,
    e: "Expand and use $i^{2} = -1$: $3 - 3i + 2i - 2i^{2} = 3 - i + 2 = 5 - i$."
  },
  {
    ch: "ch9",
    q: "The perpendicular distance from the point $(1, 2)$ to the line $3x + 4y - 5 = 0$ is:",
    o: ["$\\dfrac{5}{6}$", "$\\dfrac{6}{5}$", "$6$", "$2$"],
    a: 1,
    e: "$d = \\dfrac{|3(1) + 4(2) - 5|}{\\sqrt{3^{2} + 4^{2}}} = \\dfrac{6}{5}$."
  },
  {
    ch: "ch9",
    q: "The equation $2x^{2} + 3xy + y^{2} = 0$ represents the pair of lines:",
    o: ["$2x - y = 0$ and $x - y = 0$", "$x + 2y = 0$ and $x + y = 0$", "$x = 0$ and $y = 0$", "$2x + y = 0$ and $x + y = 0$"],
    a: 3,
    e: "Factorise the quadratic in $x$ and $y$: $2x^{2} + 3xy + y^{2} = (2x + y)(x + y)$, so the two lines are $2x + y = 0$ and $x + y = 0$."
  },
  {
    ch: "ch9",
    q: "The second-degree equation $ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$ represents a pair of perpendicular lines when:",
    o: ["$a + b = 0$", "$h^{2} = ab$", "$a = b$", "$\\Delta = 0$"],
    a: 0,
    e: "The angle formula $\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{a + b}$ becomes infinite exactly when $a + b = 0$, which is the perpendicular case. $h^{2} = ab$ is the parallel case."
  },
  {
    ch: "ch10",
    q: "The centre and the radius of the circle $x^{2} + y^{2} - 4x + 6y - 12 = 0$ are:",
    o: ["$(-2, 3)$ and $5$", "$(2, -3)$ and $5$", "$(2, -3)$ and $25$", "$(4, -6)$ and $12$"],
    a: 1,
    e: "The centre is $(-g, -f) = (2, -3)$, and $r = \\sqrt{g^{2} + f^{2} - c} = \\sqrt{4 + 9 + 12} = 5$. The radius is 5, not 25: $r^{2}$ is 25."
  },
  {
    ch: "ch11",
    q: "The focus of the parabola $y^{2} = 12x$ is:",
    o: ["$(0, 3)$", "$(12, 0)$", "$(3, 0)$", "$(6, 0)$"],
    a: 2,
    e: "Compare with $y^{2} = 4ax$: $4a = 12$, so $a = 3$ and the focus is $(a, 0) = (3, 0)$."
  },
  {
    ch: "ch11",
    q: "The directrix of the parabola $x^{2} = -8y$ is:",
    o: ["$y = -2$", "$x = 2$", "$y = 4$", "$y = 2$"],
    a: 3,
    e: "Compare with $x^{2} = 4ay$: $4a = -8$, so $a = -2$ and the directrix is $y = -a = 2$, above the vertex, because the parabola opens downwards."
  }
];
