window.CONTENT.chapters.push({
  id: "ch4",
  num: "Chapter 4",
  title: "L'Hôpital's rule",
  en: "L'Hôpital's rule",
  summary: "The rule that turns a limit of the form $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$ into a derivative on the top and a derivative on the bottom. The chapter covers the rule itself, the seven indeterminate forms, how many times you are allowed to apply it, and the rewriting that turns each of the other forms into one the rule can handle.",
  blocks: [
    { t: "h", x: "1) What the rule is for" },
    {
      t: "p",
      x: "Substitution is always the first move. If putting $x = a$ into the fraction gives a defined number, that number is the limit and the question is finished. L'Hôpital's rule is only for the case where substitution gives something undefined."
    },
    {
      t: "p",
      x: "The idea is simple: near $x = a$ the two functions are almost linear, and the ratio of two small quantities is governed by the ratio of their rates of change. So instead of the ratio of the functions, we take the ratio of their derivatives."
    },
    { t: "h", x: "2) The rule" },
    {
      t: "f",
      x: "$\\text{If } \\lim\\limits_{x \\to a}\\dfrac{f(x)}{g(x)} = \\dfrac{0}{0} \\text{ or } \\dfrac{\\infty}{\\infty}, \\text{ then } \\lim\\limits_{x \\to a}\\dfrac{f(x)}{g(x)} = \\lim\\limits_{x \\to a}\\dfrac{f'(x)}{g'(x)}$"
    },
    {
      t: "note",
      x: "Two conditions have to hold before you write the symbol. The fraction must really be indeterminate at $a$, and the derivatives must exist near $a$ with $g'(x) \\neq 0$. If the new limit is again indeterminate, the rule may be applied again, as many times as needed."
    },
    {
      t: "p",
      x: "The rule applies to a fraction only. It is not a rule about products, differences or powers: those have to be turned into a fraction first."
    },
    { t: "h", x: "3) The seven indeterminate forms" },
    {
      t: "table",
      head: ["Form", "What it looks like", "What to do"],
      rows: [
        ["$\\dfrac{0}{0}$", "Both parts vanish", "Apply the rule directly"],
        ["$\\dfrac{\\infty}{\\infty}$", "Both parts blow up", "Apply the rule directly"],
        ["$0\\cdot\\infty$", "One factor vanishes, the other blows up", "Rewrite as $\\dfrac{f}{1/g}$ to get $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$"],
        ["$\\infty - \\infty$", "Two things blowing up in opposite directions", "Combine into one fraction, or take a common denominator"],
        ["$1^{\\infty}$", "Base tends to 1, exponent blows up", "Take $\\ln$ first, find the limit of the log, then exponentiate"],
        ["$0^{0}$", "Base and exponent both vanish", "Take $\\ln$ first"],
        ["$\\infty^{0}$", "Base blows up, exponent vanishes", "Take $\\ln$ first"]
      ]
    },
    {
      t: "p",
      x: "The first two are the rule. The other five are the rule after one rearrangement: they are never solved directly, they are converted."
    },
    {
      t: "ar",
      x: [
        "قاعدة لوبيتال هدفها استخدام التفاضل في حل النهايات. التعويض المباشر هو أول خطوة دائمًا: لو أعطى قيمة معينة فهي الناتج وانتهت المسألة. القاعدة تُستخدم فقط عندما يعطي التعويض قيمة غير معينة.",
        "الصيغة: إذا كانت النهاية صورة 0 ÷ 0 أو ∞ ÷ ∞ فإن نهاية الكسر تساوي نهاية مشتقة البسط مقسومة على مشتقة المقام. ولو ظهرت الصورة غير المعينة مرة أخرى نطبق القاعدة مرة ثانية، وهكذا.",
        "الصور غير المعينة سبعة: 0 ÷ 0، ∞ ÷ ∞، 0 × ∞، ∞ − ∞، 1^∞، 0^0، ∞^0. أول صورتين تُحلان مباشرة، والباقي يُحوَّل إلى كسر أولًا: 0 × ∞ نقلب أحد العاملين، و∞ − ∞ نوحّد المقامات، والصورة الأسية نأخذ لوغاريتم الطرفين أولًا.",
        "والقاعدة لا تُطبق إلا على كسر، ولا تُطبق إذا كان التعويض يعطي قيمة معينة."
      ]
    },
    { t: "h", x: "4) Straight applications" },
    {
      t: "ex",
      title: "Example 4.1 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 2}\\dfrac{x^2 + 2x - 8}{3x^2 - 5x - 2}$",
        "Substitution gives $\\dfrac{0}{0}$, so apply the rule:",
        "$= \\lim\\limits_{x \\to 2}\\dfrac{2x + 2}{6x - 5} = \\dfrac{2(2) + 2}{6(2) - 5} = \\dfrac{6}{7}$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.2 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 3}\\dfrac{x^3 - 27}{\\sqrt{x + 1} - 2}$",
        "Substitution gives $\\dfrac{0}{0}$.",
        "$= \\lim\\limits_{x \\to 3}\\dfrac{3x^2}{\\dfrac{1}{2\\sqrt{x + 1}}} = \\dfrac{3(3)^2}{\\dfrac{1}{2(2)}} = \\dfrac{27}{\\dfrac{1}{4}} = 108$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.3 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\dfrac{\\tan 5x}{\\sin 8x}$",
        "Substitution gives $\\dfrac{0}{0}$.",
        "$= \\lim\\limits_{x \\to 0}\\dfrac{5\\sec^2 5x}{8\\cos 8x} = \\dfrac{5 \\cdot 1}{8 \\cdot 1} = \\dfrac{5}{8}$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.4 (from his sheet, with one correction)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{1 + \\sin x} - \\sqrt{1 - \\sin x}}{x}$",
        "Substitution gives $\\dfrac{0}{0}$. Differentiate top and bottom:",
        "The top: $\\dfrac{\\cos x}{2\\sqrt{1 + \\sin x}} - \\dfrac{-\\cos x}{2\\sqrt{1 - \\sin x}}$, which at $x = 0$ is $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$.",
        "The bottom: $1$.",
        "So the limit is $\\dfrac{1}{1} = 1$.",
        "The same answer comes from rationalising: multiply top and bottom by $\\sqrt{1 + \\sin x} + \\sqrt{1 - \\sin x}$, and the top becomes $2\\sin x$, so the fraction is $\\dfrac{2\\sin x}{x\\left(\\sqrt{1 + \\sin x} + \\sqrt{1 - \\sin x}\\right)} \\to \\dfrac{2 \\cdot 1}{1 \\cdot 2} = 1$.",
        "His printed sheet gives $2$ for this one. The working above is the check: the answer is $1$."
      ]
    },
    { t: "h", x: "5) Applying the rule twice" },
    {
      t: "p",
      x: "If the derivative ratio is still $\\dfrac{0}{0}$ at $a$, the rule has not failed; it simply has to be applied again. Two applications are common, three happen in the longer problems."
    },
    {
      t: "ex",
      title: "Example 4.5 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos 4x}{1 - \\cos 8x}$",
        "First application: $\\lim\\limits_{x \\to 0}\\dfrac{4\\sin 4x}{8\\sin 8x}$, still $\\dfrac{0}{0}$.",
        "Second application: $\\lim\\limits_{x \\to 0}\\dfrac{16\\cos 4x}{64\\cos 8x} = \\dfrac{16}{64} = \\dfrac{1}{4}$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.6 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\dfrac{x - \\tan x}{x - \\sin x}$",
        "First application: $\\lim\\limits_{x \\to 0}\\dfrac{1 - \\sec^2 x}{1 - \\cos x}$, still $\\dfrac{0}{0}$.",
        "Second application: $\\lim\\limits_{x \\to 0}\\dfrac{-2\\sec^2 x\\tan x}{\\sin x}$.",
        "Write $\\tan x = \\dfrac{\\sin x}{\\cos x}$ and cancel the $\\sin x$: $\\lim\\limits_{x \\to 0}\\dfrac{-2}{\\cos^3 x} = -2$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.7 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\dfrac{e^x - e^{-x} - 2x}{x - \\sin x}$",
        "First: $\\dfrac{e^x + e^{-x} - 2}{1 - \\cos x}$, still $\\dfrac{0}{0}$.",
        "Second: $\\dfrac{e^x - e^{-x}}{\\sin x}$, still $\\dfrac{0}{0}$.",
        "Third: $\\dfrac{e^x + e^{-x}}{\\cos x} \\to \\dfrac{1 + 1}{1} = 2$."
      ]
    },
    {
      t: "ar",
      x: [
        "لو ظهرت الصورة غير المعينة مرة أخرى بعد الاشتقاق، فالقاعدة لم تفشل، بل تُطبق مرة ثانية، ومرتين أو ثلاثًا في المسائل الطويلة.",
        "مثال: نهاية (1 − cos 4x) ÷ (1 − cos 8x) عند x تساوي صفر تحتاج تطبيقين، والناتج 16 ÷ 64 = 1 ÷ 4.",
        "ومثال آخر: (e^x − e^−x − 2x) ÷ (x − sin x) تحتاج ثلاث تطبيقات، والناتج 2."
      ]
    },
    { t: "h", x: "6) The form ∞ − ∞" },
    {
      t: "p",
      x: "A difference of two things that both blow up has to become one fraction before anything can be differentiated. Usually that means a common denominator."
    },
    {
      t: "ex",
      title: "Example 4.8 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\left(\\dfrac{1}{\\sin x} - \\dfrac{1}{x}\\right)$ is of the form $\\infty - \\infty$.",
        "One fraction: $\\dfrac{x - \\sin x}{x\\sin x}$, which is $\\dfrac{0}{0}$.",
        "First application: $\\dfrac{1 - \\cos x}{x\\cos x + \\sin x}$, still $\\dfrac{0}{0}$.",
        "Second application: $\\dfrac{\\sin x}{-x\\sin x + 2\\cos x} \\to \\dfrac{0}{2} = 0$."
      ]
    },
    { t: "h", x: "7) The form 0 × ∞" },
    {
      t: "p",
      x: "A product where one factor vanishes and the other blows up is turned into a fraction by moving one factor downstairs: $f\\cdot g = \\dfrac{f}{1/g}$ or $\\dfrac{g}{1/f}$. Choose whichever gives something differentiable."
    },
    {
      t: "ex",
      title: "Example 4.9 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0^{+}} x\\ln x$ is $0\\cdot\\infty$.",
        "Move $x$ downstairs: $\\lim\\limits_{x \\to 0^{+}}\\dfrac{\\ln x}{1/x}$, which is $\\dfrac{-\\infty}{\\infty}$.",
        "Apply the rule: $\\lim\\limits_{x \\to 0^{+}}\\dfrac{1/x}{-1/x^2} = \\lim\\limits_{x \\to 0^{+}}(-x) = 0$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.10 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to \\frac{\\pi}{2}}\\left(x - \\dfrac{\\pi}{2}\\right)\\tan x$ is $0\\cdot\\infty$.",
        "Write $\\tan x = \\dfrac{1}{\\cot x}$: $\\lim\\limits_{x \\to \\frac{\\pi}{2}}\\dfrac{x - \\dfrac{\\pi}{2}}{\\cot x}$, which is $\\dfrac{0}{0}$.",
        "Apply the rule: $\\lim\\limits_{x \\to \\frac{\\pi}{2}}\\dfrac{1}{-\\csc^2 x} = -\\sin^2\\dfrac{\\pi}{2} = -1$."
      ]
    },
    {
      t: "ar",
      x: [
        "صورة ∞ − ∞ تُحوَّل إلى كسر واحد بتوحيد المقامات قبل أي اشتقاق. مثال: (1 ÷ sin x) − (1 ÷ x) تصبح (x − sin x) ÷ (x sin x)، ثم نطبق القاعدة مرتين والناتج صفر.",
        "وصورة 0 × ∞ تُحوَّل بنقل أحد العاملين إلى المقام: f × g = f ÷ (1 ÷ g). مثال: x ln x عند صفر من اليمين تصبح ln x ÷ (1 ÷ x)، وبعد الاشتقاق الناتج صفر.",
        "وللصورة (x − π ÷ 2) tan x نكتب tan x = 1 ÷ cot x، فيصبح الكسر (x − π ÷ 2) ÷ cot x، والناتج −1."
      ]
    },
    { t: "h", x: "8) The forms 1^∞, 0^0 and ∞^0" },
    {
      t: "p",
      x: "When the variable sits in an exponent, the limit is never found directly. Take the natural logarithm of the expression first, find the limit of that logarithm, then exponentiate the answer. The logarithm turns the power into a product, and a product can be handled by the previous section."
    },
    {
      t: "ex",
      title: "Example 4.11 (from his sheet)",
      lines: [
        "$\\lim\\limits_{x \\to 0}\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)^{\\frac{1}{x}}$ is of the form $1^{\\infty}$.",
        "Bring the exponent down: $\\lim\\limits_{x \\to 0}\\dfrac{1}{x}\\ln\\left(\\dfrac{1 + x}{1 - x}\\right) = \\lim\\limits_{x \\to 0}\\dfrac{\\ln(1 + x) - \\ln(1 - x)}{x}$, which is $\\dfrac{0}{0}$.",
        "Apply the rule: $\\lim\\limits_{x \\to 0}\\dfrac{\\dfrac{1}{1 + x} + \\dfrac{1}{1 - x}}{1} = 1 + 1 = 2$.",
        "So the logarithm of the expression tends to 2, and the expression itself tends to $e^2$."
      ]
    },
    {
      t: "ex",
      title: "Example 4.12 (a 0^0 form)",
      lines: [
        "$\\lim\\limits_{x \\to 0^{+}} x^x$ is $0^{0}$.",
        "Let $y = x^x$, then $\\ln y = x\\ln x \\to 0$ by Example 4.9.",
        "So $y \\to e^{0} = 1$."
      ]
    },
    {
      t: "ar",
      x: [
        "عندما يكون المتغير في الأس لا يمكن حساب النهاية مباشرة. نأخذ لوغاريتم الطرفين أولًا، فنحسب نهاية اللوغاريتم، ثم نرفع e إلى هذه النهاية.",
        "مثال: ln((1 + x) ÷ (1 − x))^(1 ÷ x) عند صفر من صورة 1^∞، وبعد إنزال الأس يصبح الكسر (ln(1 + x) − ln(1 − x)) ÷ x، وبعد القاعدة الناتج 2، إذن النهاية الأصلية e².",
        "ومثال آخر: x^x عند صفر من اليمين، لوغاريتمها x ln x ونهايته صفر، إذن النهاية e^0 = 1."
      ]
    },
    { t: "h", x: "9) The traps" },
    {
      t: "p",
      x: "Three mistakes account for most of the lost marks on this chapter. Applying the rule before checking that the form is indeterminate: if substitution gives a number, the answer is that number, and differentiating gives something else entirely. Applying it to a product or a difference instead of a single fraction. And forgetting that the derivative of the top goes over the derivative of the bottom as a whole, not as a quotient rule on the original fraction."
    },
    {
      t: "note",
      x: "One more: $\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x}$ is not a L'Hôpital question. Its value is what makes the derivative of $\\sin x$ equal to $\\cos x$ in the first place, so using the rule there is circular. It is a standard limit that has to be known, not derived."
    },
    {
      t: "p",
      x: "In order: substitute; identify the form; if it is $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$, differentiate top and bottom and substitute again, repeating as needed; if it is any other indeterminate form, rewrite it into a fraction first; if the exponent contains the variable, take the logarithm first."
    }
  ]
});
