window.CONTENT.chapters.push({
  id: "ch6",
  num: "Chapter 6",
  title: "Definite integrals and areas",
  en: "Definite integrals and areas",
  summary: "A definite integral has two limits, and it returns a number rather than a family of functions. This chapter covers the fundamental theorem, the properties of the limits, changing the limits when you substitute, the difference between signed area and real area, and the two area questions the exam asks: between a curve and the axis, and between two curves.",
  blocks: [
    { t: "h", x: "1) From antiderivative to number" },
    {
      t: "p",
      x: "The indefinite integral gives a family of functions, all differing by a constant. The definite integral gives a number, and the constant cancels out, which is why it is never written:"
    },
    { t: "f", x: "$\\displaystyle\\int_{a}^{b} f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)$" },
    {
      t: "p",
      x: "In words: integrate as usual, then substitute the upper limit, substitute the lower limit, and subtract. The value at the lower limit is always subtracted, so writing $F(a) - F(b)$ is the single most common error in the chapter."
    },
    {
      t: "ex",
      title: "Example 6.1",
      lines: [
        "$\\displaystyle\\int_{0}^{2} (x^{2} + 1)\\,dx = \\left[\\dfrac{x^{3}}{3} + x\\right]_{0}^{2}$",
        "$= \\left(\\dfrac{8}{3} + 2\\right) - (0 + 0) = \\dfrac{14}{3}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.2",
      lines: [
        "$\\displaystyle\\int_{1}^{4} \\sqrt{x}\\,dx = \\left[\\dfrac{2}{3}x^{\\frac{3}{2}}\\right]_{1}^{4}$",
        "$= \\dfrac{2}{3}(8) - \\dfrac{2}{3}(1) = \\dfrac{16}{3} - \\dfrac{2}{3} = \\dfrac{14}{3}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.3",
      lines: [
        "$\\displaystyle\\int_{0}^{\\pi} \\sin x\\,dx = \\left[-\\cos x\\right]_{0}^{\\pi}$",
        "$= -\\cos\\pi + \\cos 0 = 1 + 1 = 2$."
      ]
    },
    {
      t: "ar",
      x: [
        "التكامل غير المحدد يعطي عائلة من الدوال تختلف بثابت، أما التكامل المحدد فيعطي عددًا، والثابت يُحذف تلقائيًا ولذلك لا يُكتب.",
        "القاعدة: تكامل f من a إلى b يساوي F(b) − F(a)، أي نكامل كالمعتاد ثم نعوض بالحد الأعلى ونعوض بالحد الأدنى ونطرح. القيمة عند الحد الأدنى تُطرح دائمًا، وكتابتها بالعكس هو أشهر خطأ في هذا الفصل.",
        "مثال: تكامل (x² + 1) من 0 إلى 2 يساوي 8 ÷ 3 + 2 = 14 ÷ 3."
      ]
    },
    { t: "h", x: "2) The properties of the limits" },
    {
      t: "table",
      head: ["Property", "Statement"],
      rows: [
        ["Reversing the limits", "$\\displaystyle\\int_{a}^{b} f = -\\int_{b}^{a} f$"],
        ["Zero width", "$\\displaystyle\\int_{a}^{a} f = 0$"],
        ["Splitting at a point", "$\\displaystyle\\int_{a}^{b} f = \\int_{a}^{c} f + \\int_{c}^{b} f$"],
        ["Constant multiple", "$\\displaystyle\\int_{a}^{b} kf = k\\int_{a}^{b} f$"],
        ["Sum and difference", "$\\displaystyle\\int_{a}^{b} (f \\pm g) = \\int_{a}^{b} f \\pm \\int_{a}^{b} g$"]
      ]
    },
    {
      t: "note",
      x: "Splitting at a point is the property that solves every area question where the curve crosses the axis: the pieces on either side of the crossing have opposite signs, so they have to be integrated separately and their absolute values added."
    },
    { t: "h", x: "3) Substitution in a definite integral" },
    {
      t: "p",
      x: "When you substitute, the limits have to be converted too. If $u = g(x)$, then the lower limit becomes $g(a)$ and the upper limit becomes $g(b)$. The other way is to find the antiderivative in $x$ first and only then put the original limits back; both are correct, but mixing them is not."
    },
    {
      t: "ex",
      title: "Example 6.4",
      lines: [
        "$\\displaystyle\\int_{0}^{1} x^{2}(1 + x^{3})^{5}\\,dx$",
        "Take $u = 1 + x^{3}$, so $du = 3x^{2}dx$ and $x^{2}dx = \\dfrac{1}{3}du$.",
        "The limits change: at $x = 0$, $u = 1$; at $x = 1$, $u = 2$.",
        "$= \\dfrac{1}{3}\\displaystyle\\int_{1}^{2} u^{5}\\,du = \\dfrac{1}{3}\\left[\\dfrac{u^{6}}{6}\\right]_{1}^{2} = \\dfrac{1}{18}(64 - 1) = \\dfrac{7}{2}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.5",
      lines: [
        "$\\displaystyle\\int_{0}^{1} \\dfrac{dx}{\\sqrt{4 - x^{2}}}$",
        "$= \\left[\\sin^{-1}\\dfrac{x}{2}\\right]_{0}^{1} = \\sin^{-1}\\dfrac{1}{2} - \\sin^{-1}0 = \\dfrac{\\pi}{6}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.6",
      lines: [
        "$\\displaystyle\\int_{0}^{1} xe^{x}\\,dx$",
        "By parts: $\\left[(x - 1)e^{x}\\right]_{0}^{1} = (0)\\cdot e - (-1)\\cdot 1 = 1$."
      ]
    },
    {
      t: "ar",
      x: [
        "عند التعويض في تكامل محدد يجب تحويل الحدين أيضًا: لو كان u = g(x) فإن الحد الأدنى يصبح g(a) والحد الأعلى يصبح g(b).",
        "والطريقة الأخرى أن نحسب التكامل غير المحدد بدلالة x أولًا ثم نعوض بالحدين الأصليين، والطريقتان صحيحتان بشرط ألا نخلط بينهما.",
        "مثال: تكامل x²(1 + x³)^5 من 0 إلى 1، مع u = 1 + x³ تصبح الحدود من 1 إلى 2 والناتج 7 ÷ 2."
      ]
    },
    { t: "h", x: "4) Signed area and real area" },
    {
      t: "p",
      x: "The definite integral counts area above the axis as positive and area below the axis as negative. That is what makes it useful in physics, and it is also what makes it dangerous in an area question. If the curve crosses the axis inside the interval, the integral gives the difference of the two areas, not their sum."
    },
    {
      t: "ex",
      title: "Example 6.7",
      lines: [
        "$\\displaystyle\\int_{0}^{2} (x^{2} - 2x)\\,dx = \\left[\\dfrac{x^{3}}{3} - x^{2}\\right]_{0}^{2} = \\dfrac{8}{3} - 4 = -\\dfrac{4}{3}$.",
        "The integral is negative because $x^{2} - 2x$ is below the axis on the whole interval $(0, 2)$.",
        "The area between the curve and the axis is the absolute value: $\\dfrac{4}{3}$."
      ]
    },
    {
      t: "p",
      x: "When the curve crosses the axis inside the interval, find the crossing first, integrate each piece separately, and add the absolute values of the results."
    },
    { t: "h", x: "5) Area between a curve and the axis" },
    {
      t: "p",
      x: "The recipe: sketch the curve, find where it crosses the axis inside the interval, integrate on each piece, and take the size of each answer. A sketch is not decoration here, it is the only way to know whether a piece is above or below."
    },
    {
      t: "ex",
      title: "Example 6.8",
      lines: [
        "Find the area between $y = 4 - x^{2}$ and the $x$-axis.",
        "The curve crosses the axis at $x = -2$ and $x = 2$, and it is above the axis between them.",
        "Area $= \\displaystyle\\int_{-2}^{2} (4 - x^{2})\\,dx = \\left[4x - \\dfrac{x^{3}}{3}\\right]_{-2}^{2}$",
        "$= \\left(8 - \\dfrac{8}{3}\\right) - \\left(-8 + \\dfrac{8}{3}\\right) = \\dfrac{16}{3} + \\dfrac{16}{3} = \\dfrac{32}{3}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.9",
      lines: [
        "Find the area under $y = \\dfrac{1}{x}$ from $x = 1$ to $x = e$.",
        "$= \\displaystyle\\int_{1}^{e} \\dfrac{1}{x}\\,dx = \\left[\\ln x\\right]_{1}^{e} = \\ln e - \\ln 1 = 1$."
      ]
    },
    { t: "h", x: "6) Area between two curves" },
    {
      t: "p",
      x: "Between two curves, the integrand is the upper curve minus the lower one, and the limits are the points where they meet. Find the intersections first, then integrate the difference between consecutive intersections."
    },
    {
      t: "ex",
      title: "Example 6.10",
      lines: [
        "Find the area between $y = x$ and $y = x^{2}$.",
        "They meet where $x = x^{2}$, that is $x = 0$ and $x = 1$. Between them $x \\geq x^{2}$, so the line is on top.",
        "Area $= \\displaystyle\\int_{0}^{1} (x - x^{2})\\,dx = \\left[\\dfrac{x^{2}}{2} - \\dfrac{x^{3}}{3}\\right]_{0}^{1} = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$."
      ]
    },
    {
      t: "ex",
      title: "Example 6.11",
      lines: [
        "Find the area between $y = x$ and $y = x^{3}$ on the interval $0 \\leq x \\leq 1$.",
        "On this interval $x \\geq x^{3}$, so the line is on top.",
        "Area $= \\displaystyle\\int_{0}^{1} (x - x^{3})\\,dx = \\dfrac{1}{2} - \\dfrac{1}{4} = \\dfrac{1}{4}$."
      ]
    },
    {
      t: "ar",
      x: [
        "التكامل المحدد يحسب المساحة فوق المحور موجبة وتحت المحور سالبة، وهذا مفيد في الفيزياء لكنه خطر في سؤال المساحة: لو قطع المنحنى المحور داخل الفترة فإن التكامل يعطي الفرق بين المساحتين لا مجموعهما.",
        "لذلك نوجد نقاط تقاطع المنحنى مع المحور أولًا، ثم نكامل كل جزء على حدة، ثم نجمع القيم المطلقة للنواتج.",
        "وبين منحنيين يكون المقدار المكامَل هو المنحنى الأعلى ناقص الأدنى، والحدود هي نقاط التقاطع. مثال: المساحة بين y = x و y = x² تساوي 1 ÷ 6."
      ]
    },
    { t: "h", x: "7) The mistakes that cost marks" },
    {
      t: "p",
      x: "Subtracting the limits the wrong way round, which flips the sign of the whole answer. Forgetting to change the limits when substituting, so the answer is evaluated at the wrong points. Dropping the constant of integration in an indefinite integral and then carrying a wrong number into the definite one. And answering an area question with a negative number: a real area is never negative, so a negative result means a piece was integrated on the wrong side."
    },
    {
      t: "note",
      x: "Every value on this page was computed independently to check it, including each definite integral and each area."
    }
  ]
});
