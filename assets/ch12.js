window.CONTENT.chapters.push({
  id: "ch12",
  num: "Chapter 12",
  title: "Trigonometry",
  en: "Trigonometry",
  summary: "The trigonometry the rest of the course stands on, in the order it is built: the six functions and their definitions, the odd and even symmetries, the Pythagorean identities and their rearrangements, the sum and difference formulas, the double-angle formulas with the three forms of $\\cos 2x$, the half-angle forms that lower a power, product to sum, the inverse trigonometric functions with their domains and ranges, the standard angles in degrees and radians, and the trig integrals: powers of $\\sin$ and $\\cos$, powers of $\\tan$ and $\\sec$, and products turned into sums.",
  blocks: [
    { t: "h", x: "1) The six functions and their definitions" },
    {
      t: "p",
      x: "Every trigonometric function in the course is one ratio in a right triangle with an angle $\\theta$: the side opposite the angle, the side next to it, and the hypotenuse. The first three are the ratios themselves, and the other three are their reciprocals, which is why they are called the reciprocal functions:"
    },
    {
      t: "table",
      head: ["Function", "Definition", "The reciprocal it belongs to"],
      rows: [
        ["$\\sin\\theta$", "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$", "$\\csc\\theta$"],
        ["$\\cos\\theta$", "$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$", "$\\sec\\theta$"],
        ["$\\tan\\theta$", "$\\dfrac{\\text{opposite}}{\\text{adjacent}} = \\dfrac{\\sin\\theta}{\\cos\\theta}$", "$\\cot\\theta$"],
        ["$\\csc\\theta$", "$\\dfrac{1}{\\sin\\theta} = \\dfrac{\\text{hypotenuse}}{\\text{opposite}}$", "$\\sin\\theta$"],
        ["$\\sec\\theta$", "$\\dfrac{1}{\\cos\\theta} = \\dfrac{\\text{hypotenuse}}{\\text{adjacent}}$", "$\\cos\\theta$"],
        ["$\\cot\\theta$", "$\\dfrac{1}{\\tan\\theta} = \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\text{adjacent}}{\\text{opposite}}$", "$\\tan\\theta$"]
      ]
    },
    {
      t: "p",
      x: "The two quotients, $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$ and $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$, are the pair used most often, because they turn an integrand in $\\tan$ and $\\sec$ into one in $\\sin$ and $\\cos$ when nothing else suggests itself."
    },
    { t: "h", x: "2) Odd and even" },
    {
      t: "p",
      x: "Changing the sign of the angle reflects the point on the circle across the horizontal axis, so the horizontal coordinate is unchanged and the vertical one changes sign. That gives the three symmetries the calculus uses constantly:"
    },
    { t: "f", x: "$\\sin(-x) = -\\sin x, \\qquad \\cos(-x) = \\cos x, \\qquad \\tan(-x) = -\\tan x$" },
    {
      t: "p",
      x: "$\\sin$ and $\\tan$ are odd, $\\cos$ is even, and each reciprocal follows its partner: $\\csc(-x) = -\\csc x$, $\\sec(-x) = \\sec x$, $\\cot(-x) = -\\cot x$."
    },
    {
      t: "note",
      x: "Two places this earns its keep: a definite integral of an odd function over a symmetric interval is zero while an even one is twice the integral over half the interval, and the minus sign in $\\dfrac{d}{dx}\\cos x = -\\sin x$ is exactly the oddness of $\\sin$."
    },
    { t: "h", x: "3) The identities everything rests on" },
    {
      t: "p",
      x: "Every trigonometric identity in this chapter comes out of one relation, read off the unit circle:"
    },
    { t: "f", x: "$\\sin^2 x + \\cos^2 x = 1$" },
    {
      t: "p",
      x: "Dividing it by $\\cos^2 x$ and by $\\sin^2 x$ gives the two companions, and those three are the ones to know without thinking:"
    },
    {
      t: "table",
      head: ["Divide by", "You get", "Rearranged"],
      rows: [
        ["$\\cos^2 x$", "$\\tan^2 x + 1 = \\sec^2 x$", "$\\sec^2 x - \\tan^2 x = 1$"],
        ["$\\sin^2 x$", "$1 + \\cot^2 x = \\csc^2 x$", "$\\csc^2 x - \\cot^2 x = 1$"]
      ]
    },
    {
      t: "p",
      x: "The rearrangements are the useful form, because each one turns a squared function into the derivative of another: $\\sec^2 x$ is the derivative of $\\tan x$, and $\\csc^2 x$ is minus the derivative of $\\cot x$. That is what makes a substitution work."
    },
    {
      t: "p",
      x: "His sheet also carries the derivative rules that go with these functions, and they are the other half of the same tool:"
    },
    {
      t: "table",
      head: ["Function", "Derivative"],
      rows: [
        ["$\\sin^{-1} x$", "$\\dfrac{1}{\\sqrt{1 - x^2}}$"],
        ["$\\tan^{-1} x$", "$\\dfrac{1}{1 + x^2}$"],
        ["$\\sin x$", "$\\cos x$"],
        ["$\\cos x$", "$-\\sin x$"],
        ["$\\csc x$", "$-\\csc x \\cot x$"],
        ["$\\sec x$", "$\\sec x \\tan x$"]
      ]
    },
    {
      t: "ex",
      title: "Example 12.1 (his sheet: the inverse-trigonometric derivatives with a constant inside)",
      lines: [
        "$\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}$, straight from the table.",
        "$\\dfrac{d}{dx}\\tan^{-1}3x$: the chain rule multiplies by the derivative of $3x$, so $\\dfrac{3}{1 + (3x)^2} = \\dfrac{3}{1 + 9x^2}$.",
        "$\\dfrac{d}{dx}\\csc 3x = -\\csc 3x \\cot 3x \\cdot 3 = -3\\csc 3x\\cot 3x$.",
        "Check the middle one at $x = 0$: the formula gives $3$, and near $0$ the function $\\tan^{-1}3x$ rises three times as fast as $x$, which is right because $\\tan^{-1}u \\approx u$ for small $u$."
      ]
    },
    { t: "h", x: "4) The sum and the difference formulas" },
    {
      t: "p",
      x: "These are the formulas the rest of the chapter is derived from, and they come in pairs, one for the sum and one for the difference:"
    },
    { t: "f", x: "$\\sin(x \\pm y) = \\sin x\\cos y \\pm \\cos x\\sin y$" },
    { t: "f", x: "$\\cos(x \\pm y) = \\cos x\\cos y \\mp \\sin x\\sin y$" },
    { t: "f", x: "$\\tan(x \\pm y) = \\dfrac{\\tan x \\pm \\tan y}{1 \\mp \\tan x\\tan y}$" },
    {
      t: "p",
      x: "The sign in the middle is the one thing to watch: in the $\\cos$ formula it is the opposite of the sign in the bracket, and in $\\tan$ it is the opposite in the denominator. Read in different directions, these three give everything else here: putting $x = y$ gives the double angle, adding the $\\sin$ formula to the $\\cos$ one gives product to sum, and solving them backwards gives sum to product."
    },
    {
      t: "ex",
      title: "Example 12.2 (the sum formula on angles whose values are known)",
      lines: [
        "$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ$.",
        "That is $\\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.",
        "With the difference instead: $\\sin 15^\\circ = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$ and $\\cos 75^\\circ = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$.",
        "Check: $75^\\circ$ and $15^\\circ$ are complementary, so $\\sin 75^\\circ$ must equal $\\cos 15^\\circ$. And it does, because $\\cos 15^\\circ = \\cos(45^\\circ - 30^\\circ) = \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2}$, the same sum."
      ]
    },
    { t: "h", x: "5) The double-angle formulas" },
    {
      t: "p",
      x: "Putting $x = y$ in the sum formulas gives the double-angle formulas, and $\\cos 2x$ is the one that matters most, because it has three forms and each form is useful in a different place:"
    },
    { t: "f", x: "$\\sin 2x = 2\\sin x\\cos x$" },
    { t: "f", x: "$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$" },
    { t: "f", x: "$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}$" },
    {
      t: "p",
      x: "The three forms of $\\cos 2x$ are the same identity written three ways: the first comes from $\\cos^2 x - \\sin^2 x$, the second replaces $\\sin^2 x$ by $1 - \\cos^2 x$, and the third replaces $\\cos^2 x$ by $1 - \\sin^2 x$. Which one to use depends on what you are trying to get rid of."
    },
    { t: "h", x: "6) The half-angle forms, which lower a power" },
    {
      t: "p",
      x: "Solving the last two forms of $\\cos 2x$ for the squared function gives the pair that this whole chapter is really about, because they turn a square into something of double the angle, and a square is what stops an integral:"
    },
    { t: "f", x: "$\\sin^2 x = \\dfrac{1}{2}\\left(1 - \\cos 2x\\right), \\qquad \\cos^2 x = \\dfrac{1}{2}\\left(1 + \\cos 2x\\right)$" },
    { t: "f", x: "$\\tan^2 x = \\dfrac{1 - \\cos 2x}{1 + \\cos 2x}$" },
    {
      t: "p",
      x: "Each identity lowers the power by one and doubles the angle. Applied twice, it lowers a fourth power to the first, which is why $\\cos^4 x$ can be integrated at all."
    },
    { t: "h", x: "7) Product to sum" },
    {
      t: "p",
      x: "Adding the sum and the difference versions of the $\\sin$ formula cancels one term, and subtracting them cancels the other. What is left writes a product of two trigonometric functions as a sum of two single ones, which is the only way an integral of a product can be done at all:"
    },
    {
      t: "table",
      head: ["Product", "Sum"],
      rows: [
        ["$\\sin x\\cos y$", "$\\dfrac{1}{2}\\left[\\sin(x+y) + \\sin(x-y)\\right]$"],
        ["$\\cos x\\sin y$", "$\\dfrac{1}{2}\\left[\\sin(x+y) - \\sin(x-y)\\right]$"],
        ["$\\sin x\\sin y$", "$\\dfrac{1}{2}\\left[\\cos(x-y) - \\cos(x+y)\\right]$"],
        ["$\\cos x\\cos y$", "$\\dfrac{1}{2}\\left[\\cos(x-y) + \\cos(x+y)\\right]$"]
      ]
    },
    {
      t: "p",
      x: "The two $\\cos$ results are even in $y$, so there the order of the two angles does not matter. In the two $\\sin$ results it does, and swapping the angles flips the sign of the second term."
    },
    {
      t: "ex",
      title: "Example 12.3 (a product, turned into a sum and integrated)",
      lines: [
        "$\\displaystyle\\int \\sin 3x\\cos 5x\\,dx$.",
        "Take $x$ as $3x$ and $y$ as $5x$ in the first rule: $\\sin 3x\\cos 5x = \\dfrac{1}{2}\\left[\\sin 8x + \\sin(-2x)\\right] = \\dfrac{1}{2}\\left[\\sin 8x - \\sin 2x\\right]$.",
        "So the integral is $\\dfrac{1}{2}\\left[-\\dfrac{\\cos 8x}{8} + \\dfrac{\\cos 2x}{2}\\right] + C = -\\dfrac{\\cos 8x}{16} + \\dfrac{\\cos 2x}{4} + C$.",
        "Check by differentiating: $\\dfrac{8\\sin 8x}{16} - \\dfrac{2\\sin 2x}{4} = \\dfrac{\\sin 8x - \\sin 2x}{2}$, which is the product we started from."
      ]
    },
    {
      t: "ex",
      title: "Example 12.4 (the other two product rules)",
      lines: [
        "$\\displaystyle\\int \\sin 4x\\sin 2x\\,dx$: the third rule gives $\\dfrac{1}{2}\\left[\\cos 2x - \\cos 6x\\right]$, so the integral is $\\dfrac{\\sin 2x}{4} - \\dfrac{\\sin 6x}{12} + C$.",
        "$\\displaystyle\\int \\cos 3x\\cos 5x\\,dx$: the fourth rule gives $\\dfrac{1}{2}\\left[\\cos 2x + \\cos 8x\\right]$, so the integral is $\\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 8x}{16} + C$.",
        "$\\displaystyle\\int \\sin^2 x\\cos^2 x\\,dx$: here the same idea goes through the double angle, $\\sin x\\cos x = \\dfrac{1}{2}\\sin 2x$, so the integrand is $\\dfrac{1}{4}\\sin^2 2x = \\dfrac{1}{8}\\left(1 - \\cos 4x\\right)$ and the integral is $\\dfrac{x}{8} - \\dfrac{\\sin 4x}{32} + C$.",
        "Each of the three was checked by differentiating the answer back to the integrand."
      ]
    },
    { t: "h", x: "8) The inverse trigonometric functions" },
    {
      t: "p",
      x: "An inverse trigonometric function asks the question backwards: $y = \\sin^{-1}x$ means the angle $y$ whose sine is $x$. No trigonometric function is one-to-one over its whole domain, so each inverse only exists after the range is cut down to one piece, and that piece is what decides which angle an answer means:"
    },
    {
      t: "table",
      head: ["Function", "Means", "Domain", "Range"],
      rows: [
        ["$\\sin^{-1}x$", "$\\sin y = x$", "$-1 \\le x \\le 1$", "$-\\dfrac{\\pi}{2} \\le y \\le \\dfrac{\\pi}{2}$"],
        ["$\\cos^{-1}x$", "$\\cos y = x$", "$-1 \\le x \\le 1$", "$0 \\le y \\le \\pi$"],
        ["$\\tan^{-1}x$", "$\\tan y = x$", "every real $x$", "$-\\dfrac{\\pi}{2} < y < \\dfrac{\\pi}{2}$"],
        ["$\\cot^{-1}x$", "$\\cot y = x$", "every real $x$", "$0 < y < \\pi$"],
        ["$\\sec^{-1}x$", "$\\sec y = x$", "$|x| \\ge 1$", "$0 \\le y \\le \\pi$, $y \\ne \\dfrac{\\pi}{2}$"],
        ["$\\csc^{-1}x$", "$\\csc y = x$", "$|x| \\ge 1$", "$-\\dfrac{\\pi}{2} \\le y \\le \\dfrac{\\pi}{2}$, $y \\ne 0$"]
      ]
    },
    {
      t: "note",
      x: "The notation is the trap. $\\sin^{-1}x$ is the inverse function and not a reciprocal: $\\sin^{-1}x \\ne \\dfrac{1}{\\sin x}$, and $\\sin x \\ne (\\sin x)^{-1}$. A $-1$ written on the name of a function means inverse; a $-1$ written on a value means reciprocal. Writing $\\arcsin x$ instead of $\\sin^{-1}x$ removes the ambiguity entirely."
    },
    {
      t: "ex",
      title: "Example 12.5 (reading an inverse off the circle)",
      lines: [
        "$\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}$, because $\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}$ and $\\dfrac{\\pi}{6}$ lies inside the range $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$.",
        "$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = \\dfrac{2\\pi}{3}$, not $-\\dfrac{\\pi}{3}$: both angles have cosine $-\\dfrac{1}{2}$, but the range of $\\cos^{-1}$ is $[0, \\pi]$ and only $\\dfrac{2\\pi}{3}$ is inside it.",
        "$\\tan^{-1} 1 = \\dfrac{\\pi}{4}$, and $\\tan^{-1}(-1) = -\\dfrac{\\pi}{4}$, since the range is open at both ends and the answer must stay between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$.",
        "The inverse of the derivative pair used later: $\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}$ and $\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}$, both of which are in the table at the start of the chapter."
      ]
    },
    { t: "h", x: "9) Turning a trigonometric integral into a standard form" },
    {
      t: "p",
      x: "For $\\displaystyle\\int \\sin^n x\\,dx$ and $\\displaystyle\\int \\cos^n x\\,dx$ the method depends on whether $n$ is odd or even, and his sheet sets the two cases side by side:"
    },
    {
      t: "table",
      head: ["Case", "What to do", "Why"],
      rows: [
        ["$n$ odd", "Keep one factor of $\\sin x$ (or $\\cos x$) for the differential, and turn the rest into the other function with $\\sin^2 x = 1 - \\cos^2 x$", "The kept factor becomes $du$ under the substitution $u = \\cos x$"],
        ["$n$ even", "Lower the power with $\\sin^2 x = \\dfrac{1}{2}(1 - \\cos 2x)$ or $\\cos^2 x = \\dfrac{1}{2}(1 + \\cos 2x)$, and repeat", "No factor is left over for a differential, so substitution cannot work"]
      ]
    },
    {
      t: "ex",
      title: "Example 12.6 (his sheet: $n$ odd)",
      lines: [
        "$\\displaystyle\\int \\sin^5 x\\,dx$.",
        "Keep one $\\sin x$ for the differential: $\\displaystyle\\int \\left(\\sin^2 x\\right)^2\\sin x\\,dx$.",
        "Replace $\\sin^2 x$ by $1 - \\cos^2 x$: $\\displaystyle\\int \\left(1 - \\cos^2 x\\right)^2\\sin x\\,dx = \\int\\left(1 - 2\\cos^2 x + \\cos^4 x\\right)\\sin x\\,dx$.",
        "With $u = \\cos x$, $du = -\\sin x\\,dx$, so the integral is $-\\displaystyle\\int\\left(1 - 2u^2 + u^4\\right)du = -u + \\dfrac{2u^3}{3} - \\dfrac{u^5}{5} + C$.",
        "Back in $x$: $-\\cos x + \\dfrac{2}{3}\\cos^3 x - \\dfrac{1}{5}\\cos^5 x + C$.",
        "Check by differentiating: $\\sin x - 2\\cos^2 x\\sin x + \\cos^4 x\\sin x = \\sin x\\left(1 - \\cos^2 x\\right)^2 = \\sin^5 x$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 12.7 (his sheet: $n$ even, the full working)",
      lines: [
        "$\\displaystyle\\int \\cos^4 x\\,dx$.",
        "Write $\\cos^4 x = \\left(\\cos^2 x\\right)^2$ and use $\\cos^2 x = \\dfrac{1}{2}\\left(1 + \\cos 2x\\right)$:",
        "$\\displaystyle\\int \\left(\\dfrac{1}{2}\\left(1 + \\cos 2x\\right)\\right)^2 dx = \\dfrac{1}{4}\\int\\left(1 + 2\\cos 2x + \\cos^2 2x\\right)dx$.",
        "The middle term integrates at once, and the last one needs the identity again, with $2x$ in place of $x$: $\\cos^2 2x = \\dfrac{1}{2}\\left(1 + \\cos 4x\\right)$.",
        "So $\\dfrac{1}{4}\\left[x + \\sin 2x + \\dfrac{1}{2}\\left(x + \\dfrac{\\sin 4x}{4}\\right)\\right] + C$.",
        "That is $\\dfrac{3x}{8} + \\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 4x}{32} + C$.",
        "Check the first term: differentiating $\\dfrac{3x}{8}$ gives $\\dfrac{3}{8}$, and the average value of $\\cos^4 x$ over a period is indeed $\\dfrac{3}{8}$."
      ]
    },
    {
      t: "ex",
      title: "Example 12.8 (his sheet: the odd case where the derivative is already there)",
      lines: [
        "$\\displaystyle\\int \\sin^5 x\\cos x\\,dx$.",
        "Here $\\cos x$ is the derivative of $\\sin x$, so with $u = \\sin x$, $du = \\cos x\\,dx$ and the integral is $\\displaystyle\\int u^5\\,du = \\dfrac{u^6}{6} + C$.",
        "So the answer is $\\dfrac{\\sin^6 x}{6} + C$.",
        "The same pattern gives $-\\displaystyle\\int \\cos^7 x\\sin x\\,dx = -\\dfrac{\\cos^8 x}{8} + C$, with the minus sign because the derivative of $\\cos x$ is $-\\sin x$."
      ]
    },
    { t: "h", x: "10) The standard integrals that finish the job" },
    {
      t: "p",
      x: "Once the identities have turned the integrand into a sum of single powers, these are the integrals that close the question:"
    },
    {
      t: "table",
      head: ["Integral", "Result"],
      rows: [
        ["$\\displaystyle\\int \\sin ax\\,dx$", "$-\\dfrac{\\cos ax}{a} + C$"],
        ["$\\displaystyle\\int \\cos ax\\,dx$", "$\\dfrac{\\sin ax}{a} + C$"],
        ["$\\displaystyle\\int \\sec^2 ax\\,dx$", "$\\dfrac{\\tan ax}{a} + C$"],
        ["$\\displaystyle\\int \\dfrac{dx}{a^2 + x^2}$", "$\\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C$"],
        ["$\\displaystyle\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}}$", "$\\sin^{-1}\\dfrac{x}{a} + C$"]
      ]
    },
    {
      t: "ex",
      title: "Example 12.9 (his sheet: an inverse-tangent integral)",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{9 + x^2}$.",
        "This is the standard form with $a^2 = 9$, so $a = 3$: the answer is $\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$.",
        "The check is the derivative: $\\dfrac{d}{dx}\\left(\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3}\\right) = \\dfrac{1}{3} \\cdot \\dfrac{1}{1 + \\dfrac{x^2}{9}} \\cdot \\dfrac{1}{3} = \\dfrac{1}{9 + x^2}$.",
        "His sheet does the neighbouring one the other way: $\\displaystyle\\int \\dfrac{x\\,dx}{9 + x^2} = \\dfrac{1}{2}\\ln\\left|9 + x^2\\right| + C$, because there the numerator is half the derivative of the denominator."
      ]
    },
    {
      t: "ex",
      title: "Example 12.10 (his final exam paper, question 3(b)(i))",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{\\sqrt{4x - x^2}}$.",
        "Complete the square under the root: $4x - x^2 = 4 - (x - 2)^2$.",
        "So the integral is $\\displaystyle\\int \\dfrac{dx}{\\sqrt{4 - (x - 2)^2}}$, which is the standard form with $a = 2$ and $x$ replaced by $x - 2$.",
        "The answer is $\\sin^{-1}\\dfrac{x - 2}{2} + C$.",
        "Check: differentiating gives $\\dfrac{1}{\\sqrt{1 - \\dfrac{(x-2)^2}{4}}} \\cdot \\dfrac{1}{2} = \\dfrac{1}{\\sqrt{4 - (x - 2)^2}}$, which is the integrand."
      ]
    },
    {
      t: "ex",
      title: "Example 12.11 (his final exam paper, question 3(b)(ii))",
      lines: [
        "$\\displaystyle\\int \\dfrac{\\tan\\theta\\,d\\theta}{\\cos\\theta + 4\\sec\\theta}$.",
        "Write everything in $\\sin\\theta$ and $\\cos\\theta$: $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$ and $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, so the integrand is $\\dfrac{\\sin\\theta/\\cos\\theta}{\\cos\\theta + 4/\\cos\\theta} = \\dfrac{\\sin\\theta}{\\cos^2\\theta + 4}$.",
        "With $u = \\cos\\theta$, $du = -\\sin\\theta\\,d\\theta$, so the integral is $-\\displaystyle\\int\\dfrac{du}{u^2 + 4}$.",
        "That is the inverse-tangent form with $a = 2$: $-\\dfrac{1}{2}\\tan^{-1}\\dfrac{u}{2} + C$.",
        "So the answer is $-\\dfrac{1}{2}\\tan^{-1}\\dfrac{\\cos\\theta}{2} + C$.",
        "Check by differentiating: $-\\dfrac{1}{2} \\cdot \\dfrac{1}{1 + \\dfrac{\\cos^2\\theta}{4}} \\cdot \\dfrac{-\\sin\\theta}{2} = \\dfrac{\\sin\\theta}{4 + \\cos^2\\theta}$, which is the integrand."
      ]
    },
    { t: "h", x: "11) The standard angles" },
    {
      t: "p",
      x: "The values below are the ones every question in the course uses, and they are worth knowing by sight in both measures:"
    },
    {
      t: "table",
      head: ["Degrees", "Radians", "$\\sin$", "$\\cos$", "$\\tan$"],
      rows: [
        ["$0^\\circ$", "$0$", "$0$", "$1$", "$0$"],
        ["$30^\\circ$", "$\\dfrac{\\pi}{6}$", "$\\dfrac{1}{2}$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{1}{\\sqrt{3}}$"],
        ["$45^\\circ$", "$\\dfrac{\\pi}{4}$", "$\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$1$"],
        ["$60^\\circ$", "$\\dfrac{\\pi}{3}$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{1}{2}$", "$\\sqrt{3}$"],
        ["$90^\\circ$", "$\\dfrac{\\pi}{2}$", "$1$", "$0$", "not defined"]
      ]
    },
    { t: "h", x: "12) The steps, and the traps" },
    {
      t: "p",
      x: "For an integral of a power of $\\sin$ or $\\cos$, look at the parity of the power first: odd means keep one factor and substitute, even means lower the power and repeat. For an integral with a square root or a denominator of the form $a^2 + x^2$, complete the square and match it to one of the two inverse-trigonometric standard forms. For an identity question, start from the side that is more complicated and turn everything into $\\sin$ and $\\cos$."
    },
    {
      t: "note",
      x: "The traps. Forgetting the $1/a$ that comes with a scaled angle: $\\displaystyle\\int\\cos 2x\\,dx = \\dfrac{\\sin 2x}{2}$, not $\\sin 2x$. Using the wrong sign in the half-angle pair: $\\cos^2 x$ has the plus, $\\sin^2 x$ has the minus. And in the inverse-trigonometric standard forms, forgetting to divide by $a$ in front, which the check by differentiation always catches. In the product-to-sum rules, swapping the two angles in the two $\\sin$ results flips the sign of the second term, so keep the larger angle first and the smaller second. And keep the notation straight: $\\sin^{-1}x$ is an angle, not a reciprocal."
    },
    {
      t: "ar",
      x: [
        "المتطابقة الأساسية هي sin²x + cos²x = 1، ومنها بالقسمة على cos²x نحصل على tan²x + 1 = sec²x، وبالقسمة على sin²x نحصل على 1 + cot²x = csc²x.",
        "وصيغ ضعف الزاوية: sin 2x = 2 sin x cos x، و cos 2x له ثلاث صور: cos²x − sin²x، و 2cos²x − 1، و 1 − 2sin²x. ومن الصورتين الأخيرتين نحصل على صيغ نصف الزاوية التي تخفض الأس: sin²x = ½(1 − cos 2x) و cos²x = ½(1 + cos 2x).",
        "وفي تكامل sinⁿx أو cosⁿx: إذا كان n فرديًا نحتفظ بعامل واحد للتفاضل ونحوّل الباقي بالمتطابقة sin²x = 1 − cos²x، وإذا كان n زوجيًا نخفض الأس بصيغة نصف الزاوية ونكرر.",
        "والتكاملات القياسية: تكامل sin ax يساوي سالب cos ax على a، وتكامل cos ax يساوي sin ax على a، وتكامل dx على (a² + x²) يساوي (1/a) ظل الزاوية العكسية لـ x/a، وتكامل dx على جذر (a² − x²) يساوي الجيب العكسي لـ x/a.",
        "وقبل التكامل نقسّم أو نكمل المربع حتى تصل إلى إحدى الصور القياسية، كما في تكامل dx على جذر (4x − x²) الذي يصبح جيبًا عكسيًا بعد إكمال المربع.",
        "والزوايا القياسية: 0 و 30 و 45 و 60 و 90 درجة، وقيم الجيب وجيب التمام والظل لها، ويجب حفظها بالدرجات وبالراديان معًا."
      ]
    }
  ]
});
