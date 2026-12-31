window.CONTENT.meta = { title: "General Mathematics", subtitle: "Interactive final review" };
window.CONTENT.capsule = {
  constants: [
    { n: "π", v: "$\\pi = 3.14159$", note: "and $\\dfrac{22}{7}$ when the problem asks for a fraction" },
    { n: "e", v: "$e = 2.71828$", note: "the base of the natural logarithm" },
    { n: "Natural logarithms", v: "$\\ln 2 = 0.6931$ , $\\ln 10 = 2.3026$ , $\\ln e = 1$" },
    { n: "Square roots", v: "$\\sqrt{2} = 1.41421$ , $\\sqrt{3} = 1.73205$ , $\\sqrt{5} = 2.23607$" },
    { n: "Degrees and radians", v: "$180^{\\circ} = \\pi$ rad , $1^{\\circ} = \\dfrac{\\pi}{180}$ rad , $1$ rad $= 57.2958^{\\circ}$" },
    { n: "Standard angles", v: "$\\sin 30^{\\circ} = \\dfrac{1}{2}$ , $\\cos 30^{\\circ} = \\dfrac{\\sqrt{3}}{2}$ , $\\tan 30^{\\circ} = \\dfrac{1}{\\sqrt{3}}$" },
    { n: "The same in radians", v: "$\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}$ , $\\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2}$ , $\\sin\\dfrac{\\pi}{4} = \\cos\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2}$" },
    { n: "The 45 and 60 triangles", v: "$\\tan 45^{\\circ} = 1$ , $\\tan 60^{\\circ} = \\sqrt{3}$ , $\\sin 60^{\\circ} = \\dfrac{\\sqrt{3}}{2}$" }
  ],
  formulas: [
    { n: "Derivative from the definition", v: "$f'(x) = \\lim\\limits_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$" },
    { n: "Power rule", v: "$(x^{n})' = n\\,x^{n-1}$" },
    { n: "Product and quotient", v: "$(uv)' = u'v + uv' \\qquad \\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^{2}}$" },
    { n: "Chain rule", v: "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$" },
    { n: "The power formula of integration", v: "$\\displaystyle\\int u^{n}\\,du = \\dfrac{u^{n+1}}{n+1} + C \\quad (n \\neq -1)$" },
    { n: "The logarithmic case", v: "$\\displaystyle\\int \\dfrac{du}{u} = \\ln|u| + C$" },
    { n: "The exponential case", v: "$\\displaystyle\\int e^{u}\\,du = e^{u} + C$" },
    { n: "Quadratic formula", v: "$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$" },
    { n: "Distance from a point to a line", v: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$" },
    { n: "The circle", v: "$(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$" },
    { n: "The parabola", v: "$y^{2} = 4ax$ , focus $(a, 0)$ , directrix $x = -a$" },
    { n: "The ellipse", v: "$\\dfrac{x^{2}}{a^{2}} + \\dfrac{y^{2}}{b^{2}} = 1$ , $b^{2} = a^{2}(1 - e^{2})$" },
    { n: "Pythagoras in trigonometry", v: "$\\sin^{2}x + \\cos^{2}x = 1$ , $1 + \\tan^{2}x = \\sec^{2}x$ , $1 + \\cot^{2}x = \\csc^{2}x$" },
    { n: "Double angle", v: "$\\sin 2x = 2\\sin x\\cos x$ , $\\cos 2x = \\cos^{2}x - \\sin^{2}x = 1 - 2\\sin^{2}x = 2\\cos^{2}x - 1$" },
    { n: "The e limits", v: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{1}{x}\\right)^{x} = e \\qquad \\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1$" }
  ],
  extra: [
    { t: "h3", x: "Numbers worth keeping in your head" },
    {
      t: "ul",
      x: [
        "The seven indeterminate forms: $\\dfrac{0}{0}$, $\\dfrac{\\infty}{\\infty}$, $\\infty - \\infty$, $0 \\times \\infty$, $1^{\\infty}$, $\\infty^{0}$, $0^{0}$.",
        "The degree rule at infinity: equal degrees give the ratio of the leading coefficients, top smaller gives zero, top larger gives infinity.",
        "For a $3 \\times 3$ determinant, the sign pattern of the expansion is $+$, $-$, $+$ across the first row.",
        "For a cubic $ax^{3} + bx^{2} + cx + d = 0$: the sum of the roots is $-\\dfrac{b}{a}$, the pairwise sum is $\\dfrac{c}{a}$, and the product is $-\\dfrac{d}{a}$.",
        "For a quartic, the product of all four roots is $\\dfrac{e}{a}$, where $e$ is the constant term.",
        "In Cramer's rule the unknown is the determinant with its own column replaced, divided by the determinant of the system: $x = \\dfrac{\\Delta_{x}}{\\Delta}$, never the other way round.",
        "The latus rectum of the parabola $y^{2} = 4ax$ has length $4a$, and it passes through the focus.",
        "For the ellipse, $a$ is always the larger of the two denominators, and the foci lie on the axis that belongs to $a$."
      ]
    }
  ]
};

window.CONTENT.mistakes = [
  {
    wrong: "$(\\sin 3x)' = \\cos 3x$",
    right: "$(\\sin 3x)' = 3\\cos 3x$",
    why: "The inside function is $3x$ and its derivative is 3. Every function with something other than a bare $x$ inside needs the chain rule, and the factor of the inside derivative is the most commonly lost mark in the paper."
  },
  {
    wrong: "$(x^{x})' = x\\,x^{x-1}$",
    right: "$(x^{x})' = x^{x}(1 + \\ln x)$",
    why: "The power rule is only for a constant exponent. When the exponent also contains $x$, take $\\ln$ of both sides first and differentiate implicitly."
  },
  {
    wrong: "Substitution gives $\\dfrac{0}{0}$, so the limit is $0$",
    right: "Substitution gives $\\dfrac{0}{0}$, so factor or rationalise and try again",
    why: "$\\dfrac{0}{0}$ is indeterminate: it says nothing at all about the answer. It only tells you that a common factor is hiding and has to be cancelled."
  },
  {
    wrong: "$\\displaystyle\\int x^{2}\\,dx = x^{3}$",
    right: "$\\displaystyle\\int x^{2}\\,dx = \\dfrac{x^{3}}{3} + C$",
    why: "Two mistakes in one: the division by the new power, and the constant $C$. In an indefinite integral the constant is part of the answer."
  },
  {
    wrong: "$\\displaystyle\\int \\sec^{2}x\\,dx = \\sec^{2}x + C$",
    right: "$\\displaystyle\\int \\sec^{2}x\\,dx = \\tan x + C$",
    why: "Integration runs the derivative table backwards: $\\tan x$ differentiates to $\\sec^{2}x$, so $\\sec^{2}x$ integrates to $\\tan x$."
  },
  {
    wrong: "$\\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{1}{a + b}$",
    right: "$\\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{a + b}{ab}$",
    why: "Fractions do not add across the tops. This slip appears in limits, in partial fractions, and in Cramer's rule when the determinants are written as fractions."
  },
  {
    wrong: "$(a + b)^{2} = a^{2} + b^{2}$",
    right: "$(a + b)^{2} = a^{2} + 2ab + b^{2}$",
    why: "The middle term is not optional, and it is exactly what completes the square when you are finding the centre of a circle or the vertex of a parabola."
  },
  {
    wrong: "For $x^{2} + y^{2} + 2gx + 2fy + c = 0$, the radius is $\\sqrt{g^{2} + f^{2} + c}$",
    right: "The radius is $\\sqrt{g^{2} + f^{2} - c}$",
    why: "Completing the square moves $c$ to the other side, so it enters the radius with a minus sign. A plus sign here gives a radius that is wrong every time."
  },
  {
    wrong: "The distance from a point to a line can be negative",
    right: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$, always positive",
    why: "Distance is a length, so the absolute value is part of the formula. Dropping it is the standard mistake in the tangency questions, where the distance is set equal to the radius."
  },
  {
    wrong: "In Cramer's rule, $x = \\dfrac{\\Delta}{\\Delta_{x}}$",
    right: "$x = \\dfrac{\\Delta_{x}}{\\Delta}$",
    why: "The determinant of the system stays underneath, and the column that was replaced goes on top. Swapping them is invisible when both come out equal and fatal when they do not."
  },
  {
    wrong: "If $2 + 3i$ is a root, that is the only complex root",
    right: "Its conjugate $2 - 3i$ is also a root",
    why: "A polynomial with real coefficients always has complex roots in conjugate pairs. That second root is what lets you divide it out and reach the real roots."
  },
  {
    wrong: "$\\lim\\limits_{x \\to 2} \\dfrac{1}{(x - 2)^{2}} = -\\infty$ from one side",
    right: "It is $+\\infty$ from both sides, because the square is never negative",
    why: "The sign of an infinite limit comes from the sign of the denominator near the point. An even power keeps it positive on both sides."
  }
];
