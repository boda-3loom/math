window.CONTENT.chapters.push({
  id: "ch12",
  num: "Chapter 12",
  title: "Trigonometry",
  en: "Trigonometry",
  summary: "The trigonometry the rest of the course stands on: the Pythagorean identities and their rearrangements, the double-angle formulas with the three forms of cos 2x, the half-angle forms that lower a power, the standard angles in degrees and radians, and the identities that turn a trigonometric integral into one of the standard forms, with the standard integrals and the inverse-trigonometric derivatives the sheet works with.",
  blocks: [
    { t: "h", x: "1) The two identities everything rests on" },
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
    { t: "h", x: "2) The double-angle formulas" },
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
    { t: "h", x: "3) The half-angle forms, which lower a power" },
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
    { t: "h", x: "4) Turning a trigonometric integral into a standard form" },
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
      title: "Example 12.2 (his sheet: $n$ odd)",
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
      title: "Example 12.3 (his sheet: $n$ even, the full working)",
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
      title: "Example 12.4 (his sheet: the odd case where the derivative is already there)",
      lines: [
        "$\\displaystyle\\int \\sin^5 x\\cos x\\,dx$.",
        "Here $\\cos x$ is the derivative of $\\sin x$, so with $u = \\sin x$, $du = \\cos x\\,dx$ and the integral is $\\displaystyle\\int u^5\\,du = \\dfrac{u^6}{6} + C$.",
        "So the answer is $\\dfrac{\\sin^6 x}{6} + C$.",
        "The same pattern gives $-\\displaystyle\\int \\cos^7 x\\sin x\\,dx = -\\dfrac{\\cos^8 x}{8} + C$, with the minus sign because the derivative of $\\cos x$ is $-\\sin x$."
      ]
    },
    { t: "h", x: "5) The standard integrals that finish the job" },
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
      title: "Example 12.5 (his sheet: an inverse-tangent integral)",
      lines: [
        "$\\displaystyle\\int \\dfrac{dx}{9 + x^2}$.",
        "This is the standard form with $a^2 = 9$, so $a = 3$: the answer is $\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C$.",
        "The check is the derivative: $\\dfrac{d}{dx}\\left(\\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3}\\right) = \\dfrac{1}{3} \\cdot \\dfrac{1}{1 + \\dfrac{x^2}{9}} \\cdot \\dfrac{1}{3} = \\dfrac{1}{9 + x^2}$.",
        "His sheet does the neighbouring one the other way: $\\displaystyle\\int \\dfrac{x\\,dx}{9 + x^2} = \\dfrac{1}{2}\\ln\\left|9 + x^2\\right| + C$, because there the numerator is half the derivative of the denominator."
      ]
    },
    {
      t: "ex",
      title: "Example 12.6 (his final exam paper, question 3(b)(i))",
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
      title: "Example 12.7 (his final exam paper, question 3(b)(ii))",
      lines: [
        "$\\displaystyle\\int \\dfrac{\\tan\\theta\\,d\\theta}{\\cos\\theta + 4\\sec\\theta}$.",
        "Write everything in $\\sin\\theta$ and $\\cos\\theta$: $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$ and $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, so the integrand is $\\dfrac{\\sin\\theta/\\cos\\theta}{\\cos\\theta + 4/\\cos\\theta} = \\dfrac{\\sin\\theta}{\\cos^2\\theta + 4}$.",
        "With $u = \\cos\\theta$, $du = -\\sin\\theta\\,d\\theta$, so the integral is $-\\displaystyle\\int\\dfrac{du}{u^2 + 4}$.",
        "That is the inverse-tangent form with $a = 2$: $-\\dfrac{1}{2}\\tan^{-1}\\dfrac{u}{2} + C$.",
        "So the answer is $-\\dfrac{1}{2}\\tan^{-1}\\dfrac{\\cos\\theta}{2} + C$.",
        "Check by differentiating: $-\\dfrac{1}{2} \\cdot \\dfrac{1}{1 + \\dfrac{\\cos^2\\theta}{4}} \\cdot \\dfrac{-\\sin\\theta}{2} = \\dfrac{\\sin\\theta}{4 + \\cos^2\\theta}$, which is the integrand."
      ]
    },
    { t: "h", x: "6) The standard angles" },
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
    { t: "h", x: "7) The steps, and the traps" },
    {
      t: "p",
      x: "For an integral of a power of $\\sin$ or $\\cos$, look at the parity of the power first: odd means keep one factor and substitute, even means lower the power and repeat. For an integral with a square root or a denominator of the form $a^2 + x^2$, complete the square and match it to one of the two inverse-trigonometric standard forms. For an identity question, start from the side that is more complicated and turn everything into $\\sin$ and $\\cos$."
    },
    {
      t: "note",
      x: "The traps. Forgetting the $1/a$ that comes with a scaled angle: $\\displaystyle\\int\\cos 2x\\,dx = \\dfrac{\\sin 2x}{2}$, not $\\sin 2x$. Using the wrong sign in the half-angle pair: $\\cos^2 x$ has the plus, $\\sin^2 x$ has the minus. And in the inverse-trigonometric standard forms, forgetting to divide by $a$ in front, which the check by differentiation always catches."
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
