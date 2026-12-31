window.CONTENT.chapters.push({
  id: "ch1",
  num: "Chapter 1",
  title: "Limits",
  en: "Limits",
  summary: "What a limit is, when direct substitution works, the seven indeterminate forms, and the five methods that clear them: factoring, rationalising, common denominators, dividing by the highest power at infinity, and the standard trigonometric limits. Then one-sided limits, infinite limits, and the limits at infinity that give horizontal asymptotes.",
  blocks: [
    { t: "h", x: "1) What a limit means" },
    {
      t: "p",
      x: "The limit of $f(x)$ as $x$ approaches $a$ is the single number that $f(x)$ settles on as $x$ gets closer and closer to $a$ from both sides. We write it as $\\lim\\limits_{x \\to a} f(x) = L$. The important point, and the one that causes most of the confusion in the exam: the value of $f$ at $a$ itself plays no part. The limit describes the behaviour near $a$, not at $a$."
    },
    {
      t: "p",
      x: "That is why a function can have a limit at a point where it is not even defined. The classic example is $f(x) = \\dfrac{x^2 - 1}{x - 1}$ at $x = 1$: the function is undefined there, but for every other value $f(x) = x + 1$, so as $x$ approaches 1 the values approach 2, and the limit is 2."
    },
    { t: "f", x: "$\\lim\\limits_{x \\to a} f(x) = L$" },
    {
      t: "ar",
      x: [
        "النهاية (Limit) هي الرقم الذي تقترب منه الدالة عندما يقترب المتغير من قيمة معينة، ولا علاقة لها بقيمة الدالة عند هذه النقطة نفسها. ولذلك يمكن أن تكون للدالة نهاية عند نقطة وهي غير معرفة فيها، مثل الدالة (x² − 1) ÷ (x − 1) عند x = 1، فالدالة غير معرفة عند 1 لكن النهاية تساوي 2 لأن الدالة تتساوى مع x + 1 في كل نقطة أخرى."
      ]
    },
    { t: "h", x: "2) Direct substitution, and when it fails" },
    {
      t: "p",
      x: "The first thing to try is always direct substitution: put $x = a$ in the expression. If the result is a defined number, that number is the limit, and the question is finished. This works for every polynomial, every rational function at a point where the denominator is not zero, and every continuous function."
    },
    {
      t: "p",
      x: "Substitution fails when it produces one of seven undefined shapes, called the indeterminate forms. They are the only shapes you are expected to recognise, and each one has its own treatment:"
    },
    {
      t: "table",
      head: ["Form", "Shape", "What it looks like", "First move"],
      rows: [
        ["1", "$\\dfrac{0}{0}$", "Both the top and the bottom vanish", "Factor, or rationalise, then cancel"],
        ["2", "$\\dfrac{\\infty}{\\infty}$", "Both go to infinity", "Divide top and bottom by the highest power"],
        ["3", "$\\infty - \\infty$", "A difference of two infinities", "Combine into one fraction, or rationalise"],
        ["4", "$0 \\times \\infty$", "A product", "Rewrite as a fraction, then it becomes 0/0 or ∞/∞"],
        ["5", "$1^{\\infty}$", "A base going to 1 raised to a power going to infinity", "Take the logarithm, or use the e limit"],
        ["6", "$\\infty^{0}$", "An infinite base to the power zero", "Take the logarithm"],
        ["7", "$0^{0}$", "A vanishing base to the power zero", "Take the logarithm"]
      ]
    },
    { t: "note", x: "A number divided by zero is not an indeterminate form: it is undefined, and the limit is infinite (or does not exist). $\\frac{0}{0}$ is different, because it can settle on any number, which is exactly why it needs work." },
    {
      t: "ar",
      x: [
        "الخطوة الأولى دائمًا هي التعويض المباشر. لو طلع رقم معرّف فهو الناتج وانتهت المسألة، ولو طلع صورة غير معرّفة (Indeterminate form) نبدأ نعالجها. والصور غير المعرّفة سبعة: صفر على صفر، ومالانهاية على مالانهاية، ومالانهاية ناقص مالانهاية، وصفر في مالانهاية، وواحد أُس مالانهاية، ومالانهاية أُس صفر، وصفر أُس صفر.",
        "والفرق المهم: رقم على صفر ليس صورة غير معرّفة بل غير معرّف، والنهاية عنده لا نهائية. أما صفر على صفر فصورة غير معرّفة لأنها قد تنتهي إلى أي رقم، ولهذا تحتاج شغلًا."
      ]
    },
    { t: "h", x: "3) Method one: factoring (the 0/0 case)" },
    {
      t: "p",
      x: "When substitution gives $\\frac{0}{0}$ on a rational function, the factor that makes both the top and the bottom zero is common to both, so factor it out and cancel it. What remains is a function that agrees with the original everywhere except at $a$, and its value at $a$ is the limit."
    },
    {
      t: "ex",
      title: "Example 1.1",
      lines: [
        "Find $\\lim\\limits_{x \\to 2} \\dfrac{x^2 + 2x - 8}{3x^2 - 5x - 2}$.",
        "Substitution gives $\\frac{4 + 4 - 8}{12 - 10 - 2} = \\frac{0}{0}$, so the top and the bottom share the factor $(x - 2)$.",
        "= $x^2 + 2x - 8 = (x + 4)(x - 2)$, and $3x^2 - 5x - 2 = (3x + 1)(x - 2)$.",
        "= $\\lim\\limits_{x \\to 2} \\dfrac{(x + 4)(x - 2)}{(3x + 1)(x - 2)} = \\lim\\limits_{x \\to 2} \\dfrac{x + 4}{3x + 1} = \\dfrac{6}{7}$."
      ]
    },
    { t: "h", x: "4) Method two: rationalising (roots)" },
    {
      t: "p",
      x: "When a square root appears and substitution gives $\\frac{0}{0}$, multiply the top and the bottom by the conjugate of the part containing the root. The conjugate turns the difference of two roots into a difference of two squares, the root disappears, and the common factor becomes visible."
    },
    {
      t: "ex",
      title: "Example 1.2",
      lines: [
        "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}$.",
        "Substitution gives $\\frac{2 - 2}{0} = \\frac{0}{0}$. Multiply top and bottom by $\\sqrt{x + 4} + 2$:",
        "= $\\dfrac{(\\sqrt{x + 4} - 2)(\\sqrt{x + 4} + 2)}{x(\\sqrt{x + 4} + 2)} = \\dfrac{(x + 4) - 4}{x(\\sqrt{x + 4} + 2)} = \\dfrac{x}{x(\\sqrt{x + 4} + 2)}$.",
        "= $\\lim\\limits_{x \\to 0} \\dfrac{1}{\\sqrt{x + 4} + 2} = \\dfrac{1}{4}$."
      ]
    },
    { t: "h", x: "5) Limits at infinity: dividing by the highest power" },
    {
      t: "p",
      x: "For a rational function as $x \\to \\infty$, divide every term by the highest power of $x$ in the denominator. Every term of the form $\\dfrac{c}{x^n}$ with $n > 0$ then goes to zero, and what is left is the answer."
    },
    { t: "f", x: "$\\lim\\limits_{x \\to \\infty} \\dfrac{c}{x^n} = 0 \\quad (n > 0)$" },
    {
      t: "table",
      head: ["Compare the degrees", "The limit as $x \\to \\infty$", "Example"],
      rows: [
        ["Degree of the top = degree of the bottom", "The ratio of the two leading coefficients", "$\\dfrac{3x^3 - 2x + 1}{5x^3 + x^2 - 4} \\to \\dfrac{3}{5}$"],
        ["Degree of the top < degree of the bottom", "Zero", "$\\dfrac{2x + 7}{x^2 - 3} \\to 0$"],
        ["Degree of the top > degree of the bottom", "Infinite (the sign depends on the leading terms)", "$\\dfrac{x^4}{2x + 1} \\to \\infty$"]
      ]
    },
    {
      t: "ex",
      title: "Example 1.3",
      lines: [
        "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{3x^3 - 2x + 1}{5x^3 + x^2 - 4}$.",
        "Divide every term by $x^3$:",
        "= $\\lim\\limits_{x \\to \\infty} \\dfrac{3 - \\dfrac{2}{x^2} + \\dfrac{1}{x^3}}{5 + \\dfrac{1}{x} - \\dfrac{4}{x^3}} = \\dfrac{3 - 0 + 0}{5 + 0 - 0} = \\dfrac{3}{5}$."
      ]
    },
    {
      t: "ex",
      title: "Example 1.4",
      lines: [
        "Find $\\lim\\limits_{x \\to \\infty} \\left(\\sqrt{x^2 + 3x} - x\\right)$, which has the shape $\\infty - \\infty$.",
        "Multiply and divide by the conjugate $\\sqrt{x^2 + 3x} + x$:",
        "= $\\dfrac{(x^2 + 3x) - x^2}{\\sqrt{x^2 + 3x} + x} = \\dfrac{3x}{\\sqrt{x^2 + 3x} + x}$.",
        "Divide top and bottom by $x$ (and use $\\sqrt{x^2} = x$ for $x > 0$):",
        "= $\\dfrac{3}{\\sqrt{1 + \\dfrac{3}{x}} + 1} \\to \\dfrac{3}{1 + 1} = \\dfrac{3}{2}$."
      ]
    },
    { t: "h", x: "6) The standard trigonometric limits" },
    {
      t: "p",
      x: "Two limits come up again and again and are worth memorising in both directions. Everything else in the trigonometric family is one of these two after a substitution."
    },
    { t: "f", x: "$\\lim\\limits_{x \\to 0} \\dfrac{\\sin x}{x} = 1 \\qquad \\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x^2} = \\dfrac{1}{2} \\qquad \\lim\\limits_{x \\to 0} \\dfrac{\\tan x}{x} = 1$" },
    {
      t: "ex",
      title: "Example 1.5",
      lines: [
        "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 5x}{2x}$.",
        "Write it so that the standard limit appears: $\\dfrac{\\sin 5x}{2x} = \\dfrac{5}{2} \\cdot \\dfrac{\\sin 5x}{5x}$.",
        "As $x \\to 0$ the angle $5x \\to 0$ as well, so $\\dfrac{\\sin 5x}{5x} \\to 1$.",
        "= $\\dfrac{5}{2} \\cdot 1 = \\dfrac{5}{2}$."
      ]
    },
    {
      t: "ex",
      title: "Example 1.6",
      lines: [
        "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x^2}$.",
        "Multiply top and bottom by $1 + \\cos x$:",
        "= $\\dfrac{1 - \\cos^2 x}{x^2(1 + \\cos x)} = \\dfrac{\\sin^2 x}{x^2(1 + \\cos x)} = \\left(\\dfrac{\\sin x}{x}\\right)^2 \\cdot \\dfrac{1}{1 + \\cos x}$.",
        "= $1^2 \\cdot \\dfrac{1}{1 + 1} = \\dfrac{1}{2}$."
      ]
    },
    { t: "h", x: "7) The e limit, for the $1^{\\infty}$ form" },
    {
      t: "p",
      x: "A base that goes to 1 raised to a power that goes to infinity is the shape $1^{\\infty}$, and it is settled by the number $e$:"
    },
    { t: "f", x: "$\\lim\\limits_{x \\to \\infty} \\left(1 + \\dfrac{1}{x}\\right)^{x} = e \\qquad \\lim\\limits_{x \\to 0} (1 + x)^{\\frac{1}{x}} = e$" },
    {
      t: "p",
      x: "With a constant inside, the same limit gives a power of $e$: $\\lim\\limits_{x \\to \\infty} \\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a}$. And with $\\ln$ taken on both sides, this is the source of the logarithmic limits $\\lim\\limits_{x \\to 0} \\dfrac{e^{x} - 1}{x} = 1$ and $\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + x)}{x} = 1$."
    },
    {
      t: "ex",
      title: "Example 1.7",
      lines: [
        "Find $\\lim\\limits_{x \\to \\infty} \\left(1 + \\dfrac{2}{x}\\right)^{x}$.",
        "This is the $1^{\\infty}$ shape with $a = 2$:",
        "= $e^{2}$."
      ]
    },
    { t: "h", x: "8) One-sided limits, and when the limit does not exist" },
    {
      t: "p",
      x: "The limit exists only when the function approaches the same number from the left and from the right. We write $\\lim\\limits_{x \\to a^{-}}$ for the left and $\\lim\\limits_{x \\to a^{+}}$ for the right, and:"
    },
    { t: "f", x: "$\\lim\\limits_{x \\to a} f(x) = L \\iff \\lim\\limits_{x \\to a^{-}} f(x) = \\lim\\limits_{x \\to a^{+}} f(x) = L$" },
    {
      t: "p",
      x: "So if the two sides disagree, the limit does not exist. The standard example is the absolute value at zero: for $x > 0$, $\\dfrac{|x|}{x} = 1$, and for $x < 0$, $\\dfrac{|x|}{x} = -1$, so the two one-sided limits are 1 and −1 and the limit does not exist."
    },
    {
      t: "p",
      x: "One-sided limits are also how we handle a denominator that vanishes. In $\\dfrac{1}{x}$ at zero, the right-hand limit is $+\\infty$ and the left-hand limit is $-\\infty$, so the two-sided limit does not exist, but each side does, and the line $x = 0$ is a vertical asymptote."
    },
    {
      t: "ar",
      x: [
        "النهاية لا توجد إلا إذا اقتربت الدالة من نفس الرقم من اليمين ومن الشمال. فإذا اختلف الجانبان فالنهاية غير موجودة، ومثالها الشهير |x| ÷ x عند الصفر: من اليمين تساوي 1 ومن الشمال تساوي −1.",
        "والنهايات من جهة واحدة هي أيضًا طريقة تعاملنا مع المقام الذي يساوي صفرًا: في 1 ÷ x عند الصفر النهاية من اليمين زائد مالانهاية ومن الشمال ناقص مالانهاية، فالنهاية الثنائية غير موجودة، لكن كل جهة موجودة، والمستقيم x = 0 هو خط تقارب رأسي."
      ]
    },
    { t: "h", x: "9) Continuity in one line" },
    {
      t: "p",
      x: "A function is continuous at $a$ when three things hold together: $f(a)$ is defined, $\\lim\\limits_{x \\to a} f(x)$ exists, and the two are equal. That is why every limit computed above by cancelling a factor describes a hole in the graph rather than a jump: the function is continuous everywhere except at the single point."
    },
    {
      t: "note",
      x: "A useful exam habit: before any algebra, substitute. Say out loud which of the seven forms you got, because the form decides the method. Writing the form down also earns marks even when the algebra goes wrong."
    }
  ]
});
