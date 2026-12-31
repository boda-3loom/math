window.CONTENT.chapters.push({
  id: "ch8",
  num: "Chapter 8",
  title: "Theory of equations and complex numbers",
  en: "Equations",
  summary: "A root of a polynomial is a number that makes it zero, and the coefficients of a polynomial are fixed by its roots. This chapter covers the general formula and the discriminant, complex numbers and their arithmetic, Vieta's relation for the second, third and fourth degree, and the standard root problems: a given sum of two roots, roots in arithmetic or geometric progression, a repeated root, and one complex root of a polynomial with real coefficients.",
  blocks: [
    { t: "h", x: "1) A polynomial equation and what a root is" },
    {
      t: "p",
      x: "A polynomial equation is written $a_nx^n + a_{n-1}x^{n-1} + \\dots + a_1x + a_0 = 0$ with $a_n \\neq 0$, and $n$ is its degree. A root (also called a zero) of the polynomial $f(x)$ is a number $r$ with $f(r) = 0$."
    },
    {
      t: "f",
      x: "$f(r) = 0 \\iff (x - r) \\text{ is a factor of } f(x)$"
    },
    {
      t: "p",
      x: "That equivalence is the whole of the theory of equations in one line: solving an equation and factorising its polynomial are the same job. A polynomial of degree $n$ has at most $n$ roots, counted with repetition, and over the complex numbers it has exactly $n$ of them."
    },
    {
      t: "ex",
      title: "Example 8.1 (his first-degree and second-degree pages)",
      lines: [
        "$4x - 3 = 0$ gives $x = \\dfrac{3}{4}$, and indeed $f\\left(\\dfrac{3}{4}\\right) = 0$.",
        "$x^2 - 4x + 3 = 0$ factors as $(x - 3)(x - 1) = 0$, so the roots are $x = 3$ and $x = 1$, and $f(3) = f(1) = 0$.",
        "Writing the roots back into factors is the check: $(x - 3)(x - 1)$ multiplies out to the original polynomial."
      ]
    },
    { t: "h", x: "2) The general formula and the discriminant" },
    {
      t: "p",
      x: "For $Ax^2 + Bx + C = 0$ with $A \\neq 0$, the roots come from the general formula:"
    },
    {
      t: "f",
      x: "$x = \\dfrac{-B \\pm \\sqrt{B^2 - 4AC}}{2A}$"
    },
    {
      t: "p",
      x: "The part under the square root decides how many roots there are and what kind, so it has its own name: the discriminant, $\\Delta = B^2 - 4AC$."
    },
    {
      t: "table",
      head: ["Discriminant", "What the roots are"],
      rows: [
        ["$\\Delta > 0$", "Two different real roots"],
        ["$\\Delta = 0$", "One repeated (double) real root, $x = -\\dfrac{B}{2A}$"],
        ["$\\Delta < 0$", "Two complex roots, conjugate to each other"]
      ]
    },
    {
      t: "ex",
      title: "Example 8.2 (his page of quadratic examples)",
      lines: [
        "$x^2 - 4x + 3 = 0$: $\\Delta = 16 - 12 = 4$, so $x = \\dfrac{4 \\pm 2}{2}$, that is $x = 3$ or $x = 1$.",
        "$x^2 - 4x + 4 = 0$: $\\Delta = 16 - 16 = 0$, a double root at $x = 2$; the polynomial is $(x - 2)^2$.",
        "$x^2 - 4x - 3 = 0$: $\\Delta = 16 + 12 = 28$, so $x = \\dfrac{4 \\pm \\sqrt{28}}{2} = 2 \\pm \\sqrt{7}$.",
        "$x^2 + 4 = 0$: $\\Delta = -16$, so $x = \\pm\\sqrt{-4} = \\pm 2i$, and this is where complex numbers enter."
      ]
    },
    {
      t: "note",
      x: "When $\\Delta = 0$ the two roots of the formula collapse into one, and the graph of the polynomial just touches the $x$-axis instead of crossing it. That single value is still counted twice when we say a quadratic has two roots."
    },
    { t: "h", x: "3) Complex numbers" },
    {
      t: "p",
      x: "There is no real number whose square is negative, so the equation $x^2 = -1$ has no real solution. We name one: $i$, with the single rule $i^2 = -1$. A complex number is then a pair of real numbers written"
    },
    { t: "f", x: "$z = x + yi, \\qquad x = \\operatorname{Re}(z), \\quad y = \\operatorname{Im}(z)$" },
    {
      t: "p",
      x: "The real part and the imaginary part are kept apart. Two complex numbers are equal only when both parts are equal, and adding or subtracting works part by part:"
    },
    { t: "f", x: "$z_1 \\pm z_2 = (x_1 \\pm x_2) + (y_1 \\pm y_2)i$" },
    {
      t: "p",
      x: "Multiplication is ordinary expansion followed by one substitution, $i^2 = -1$:"
    },
    { t: "f", x: "$z_1z_2 = (x_1x_2 - y_1y_2) + (x_1y_2 + x_2y_1)i$" },
    {
      t: "ex",
      title: "Example 8.3 (his worked multiplication)",
      lines: [
        "$z_1 = 2 + 3i$ and $z_2 = 4 + 5i$.",
        "$z_1 + z_2 = (2 + 4) + (3 + 5)i = 6 + 8i$.",
        "$z_1 - z_2 = (2 - 4) + (3 - 5)i = -2 - 2i$.",
        "$z_1z_2 = 8 + 10i + 12i + 15i^2 = 8 + 22i - 15 = -7 + 22i$."
      ]
    },
    {
      t: "p",
      x: "The conjugate of $z = x + yi$ is $\\bar{z} = x - yi$: same real part, imaginary part negated. Multiplying a number by its conjugate always gives a real, non-negative answer, which is why the conjugate is the tool for division."
    },
    { t: "f", x: "$z\\bar{z} = (x + yi)(x - yi) = x^2 - y^2i^2 = x^2 + y^2$" },
    {
      t: "ex",
      title: "Example 8.4 (his conjugate example)",
      lines: [
        "$(2 + 3i)(2 - 3i) = 4 - 6i + 6i - 9i^2 = 4 + 9 = 13$.",
        "So $\\dfrac{1}{2 + 3i} = \\dfrac{2 - 3i}{13}$, obtained by multiplying above and below by the conjugate of the denominator.",
        "The same number is the modulus: $|2 + 3i| = \\sqrt{2^2 + 3^2} = \\sqrt{13}$, and $|z|^2 = z\\bar{z}$."
      ]
    },
    {
      t: "p",
      x: "Powers of $i$ repeat with period four, so only the remainder on division by 4 matters:"
    },
    {
      t: "table",
      head: ["Power", "$i$", "$i^2$", "$i^3$", "$i^4$", "$i^5$"],
      rows: [["Value", "$i$", "$-1$", "$-i$", "$1$", "$i$"]]
    },
    { t: "h", x: "4) Vieta's relations (Euler-Vieta) for a quadratic" },
    {
      t: "p",
      x: "If $\\alpha$ and $\\beta$ are the roots of $Ax^2 + Bx + C = 0$, divide the whole equation by $A$ so that the coefficient of $x^2$ is 1, then compare with the factored form:"
    },
    {
      t: "f",
      x: "$x^2 + \\dfrac{B}{A}x + \\dfrac{C}{A} = (x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta)x + \\alpha\\beta$"
    },
    {
      t: "f",
      x: "$\\alpha + \\beta = -\\dfrac{B}{A}, \\qquad \\alpha\\beta = \\dfrac{C}{A}$"
    },
    {
      t: "p",
      x: "Read backwards, the same two lines build an equation from its roots: the equation whose roots are $\\alpha$ and $\\beta$ is $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$. Notice the minus sign on the sum and the plus sign on the product. These two equations are called Vieta's relations, or the Euler-Vieta relations; the name matters only because the course outline uses it, and the relations themselves are the same two lines."
    },
    {
      t: "ex",
      title: "Example 8.5",
      lines: [
        "For $x^2 - 4x + 3 = 0$: $\\alpha + \\beta = 4$ and $\\alpha\\beta = 3$, which matches the roots 3 and 1.",
        "The equation with roots $2 + 3i$ and $2 - 3i$: the sum is 4 and the product is $4 + 9 = 13$, so the equation is $x^2 - 4x + 13 = 0$."
      ]
    },
    {
      t: "ar",
      x: [
        "جذر كثيرة الحدود هو العدد الذي يجعل قيمتها صفرًا، وإيجاد الجذور هو نفسه تحليل كثيرة الحدود إلى عواملها.",
        "القانون العام لمعادلة الدرجة الثانية يعطي الجذرين، والمميز B تربيع ناقص 4AC يحدد نوعهما: موجب يعني جذرين حقيقيين مختلفين، وصفر يعني جذرًا مكررًا، وسالب يعني جذرين مركبين مترافقين.",
        "العدد المركب z يساوي x + yi حيث i تربيع تساوي سالب واحد، وله جزء حقيقي وجزء تخيلي، والمرافق z̄ يساوي x − yi، وحاصل ضرب العدد في مرافقه يساوي x تربيع زائد y تربيع، وهو عدد حقيقي موجب.",
        "علاقة فيتا: مجموع الجذرين يساوي سالب معامل x على معامل x تربيع، وحاصل ضربهما يساوي الحد الثابت على معامل x تربيع."
      ]
    },
    { t: "h", x: "5) Vieta's relations (Euler-Vieta) for a cubic and a quartic" },
    {
      t: "p",
      x: "For a cubic $a_3x^3 + a_2x^2 + a_1x + a_0 = 0$ with roots $\\alpha$, $\\beta$, $\\gamma$, there are three relations:"
    },
    {
      t: "f",
      x: "$\\alpha + \\beta + \\gamma = -\\dfrac{a_2}{a_3}, \\qquad \\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\dfrac{a_1}{a_3}, \\qquad \\alpha\\beta\\gamma = -\\dfrac{a_0}{a_3}$"
    },
    {
      t: "p",
      x: "For a quartic $a_4x^4 + a_3x^3 + a_2x^2 + a_1x + a_0 = 0$ with roots $\\alpha$, $\\beta$, $\\gamma$, $\\omega$, the same construction continues: one root at a time, then products of two, of three, of four."
    },
    {
      t: "f",
      x: "$\\alpha + \\beta + \\gamma + \\omega = -\\dfrac{a_3}{a_4}, \\qquad \\alpha\\beta + \\beta\\gamma + \\gamma\\omega + \\omega\\alpha = \\dfrac{a_2}{a_4}$"
    },
    {
      t: "f",
      x: "$\\alpha\\beta\\gamma + \\beta\\gamma\\omega + \\gamma\\omega\\alpha + \\omega\\alpha\\beta = -\\dfrac{a_1}{a_4}, \\qquad \\alpha\\beta\\gamma\\omega = \\dfrac{a_0}{a_4}$"
    },
    {
      t: "note",
      x: "The signs alternate, starting from minus on the sum of the roots: minus, plus, minus, plus. The denominators are always the leading coefficient, and the numerators walk down the coefficients one step at a time."
    },
    {
      t: "p",
      x: "Two identities follow from these relations and are used constantly in the problems. The first rewrites the sum of the squares, and the second is the standard symmetric identity of the third degree:"
    },
    {
      t: "f",
      x: "$\\alpha^2 + \\beta^2 + \\gamma^2 = (\\alpha + \\beta + \\gamma)^2 - 2(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha)$"
    },
    {
      t: "f",
      x: "$\\alpha^3 + \\beta^3 + \\gamma^3 - 3\\alpha\\beta\\gamma = (\\alpha + \\beta + \\gamma)\\left(\\alpha^2 + \\beta^2 + \\gamma^2 - \\alpha\\beta - \\beta\\gamma - \\gamma\\alpha\\right)$"
    },
    {
      t: "ex",
      title: "Example 8.6",
      lines: [
        "For $x^3 - 9x^2 + 11x + 21 = 0$: the sum of the roots is 9, the pairwise sum is 11 and the product is $-21$.",
        "$\\alpha^2 + \\beta^2 + \\gamma^2 = 9^2 - 2(11) = 81 - 22 = 59$.",
        "Then $\\alpha^3 + \\beta^3 + \\gamma^3 = 9(59 - 11) + 3(-21) = 432 - 63 = 369$.",
        "The roots are 3, $-1$ and 7, and $27 - 1 + 343 = 369$, which agrees."
      ]
    },
    { t: "h", x: "6) Solving a cubic when something is known about its roots" },
    {
      t: "p",
      x: "These problems always run the same way. Name the roots $\\alpha$, $\\beta$, $\\gamma$, write the three Vieta relations, and use the extra piece of information to pin down one root. Once one root is known, the other two come from a quadratic built from their sum and their product."
    },
    {
      t: "ul",
      x: [
        "Write the equation in the order of descending powers, and note the leading coefficient before anything else.",
        "Use the sum of the roots to get the root that the condition leaves over.",
        "Use the product to get the product of the two roots the condition links, then build $t^2 - (\\text{their sum})t + (\\text{their product}) = 0$.",
        "Check the answer in the pairwise-sum relation, which is the one relation the working has not used yet."
      ]
    },
    {
      t: "ex",
      title: "Example 8.7 (his worked example: the sum of two roots is 2)",
      lines: [
        "$x^3 - 9x^2 + 11x + 21 = 0$, given that the sum of two of its roots is 2.",
        "Let the roots be $\\alpha$, $\\beta$, $\\gamma$ with $\\alpha + \\beta = 2$. Since $\\alpha + \\beta + \\gamma = 9$, we get $\\gamma = 7$.",
        "Since $\\alpha\\beta\\gamma = -21$ and $\\gamma = 7$, we get $\\alpha\\beta = -3$.",
        "So $\\alpha$ and $\\beta$ are the roots of $t^2 - 2t - 3 = 0$, that is $(t - 3)(t + 1) = 0$, so $\\alpha = 3$ and $\\beta = -1$.",
        "The roots are 3, $-1$ and 7, and the check is the pairwise sum: $3(-1) + (-1)(7) + (7)(3) = -3 - 7 + 21 = 11$, which is the coefficient of $x$ divided by 1."
      ]
    },
    {
      t: "ex",
      title: "Example 8.8 (sheet, theory of equations 1)",
      lines: [
        "$3x^3 - 7x^2 - 36x - 20 = 0$, given that the sum of two of its roots is 3.",
        "The sum of the three roots is $\\dfrac{7}{3}$, so the third root is $\\dfrac{7}{3} - 3 = -\\dfrac{2}{3}$.",
        "The product of the three roots is $\\dfrac{20}{3}$, so the product of the other two is $\\dfrac{20}{3} \\div \\left(-\\dfrac{2}{3}\\right) = -10$.",
        "Those two roots satisfy $t^2 - 3t - 10 = 0$, that is $(t - 5)(t + 2) = 0$: they are 5 and $-2$.",
        "The roots are $5$, $-2$ and $-\\dfrac{2}{3}$."
      ]
    },
    {
      t: "ex",
      title: "Example 8.9 (roots in arithmetic progression)",
      lines: [
        "$x^3 - 6x^2 + 3x + 10 = 0$, given that its roots form an arithmetic progression.",
        "Write the roots as $\\alpha - d$, $\\alpha$, $\\alpha + d$, which is the choice that makes the sum simple.",
        "Sum: $3\\alpha = 6$, so $\\alpha = 2$.",
        "Pairwise sum: $(\\alpha - d)\\alpha + \\alpha(\\alpha + d) + (\\alpha - d)(\\alpha + d) = 3\\alpha^2 - d^2 = 3$.",
        "With $\\alpha = 2$: $12 - d^2 = 3$, so $d^2 = 9$ and $d = \\pm 3$. Either sign gives the same three numbers: $-1$, $2$, $5$."
      ]
    },
    {
      t: "ex",
      title: "Example 8.10 (roots in geometric progression)",
      lines: [
        "$2x^3 - 21x^2 + 42x - 16 = 0$, given that its roots form a geometric progression.",
        "Write the roots as $\\dfrac{a}{r}$, $a$, $ar$; the product is then free of $r$.",
        "Product: $a^3 = \\dfrac{16}{2} = 8$, so $a = 2$.",
        "Sum: $\\dfrac{2}{r} + 2 + 2r = \\dfrac{21}{2}$, which gives $r + \\dfrac{1}{r} = \\dfrac{17}{4}$, so $4r^2 - 17r + 4 = 0$ and $r = 4$ or $r = \\dfrac{1}{4}$.",
        "Either value gives the roots $\\dfrac{1}{2}$, $2$ and $8$."
      ]
    },
    {
      t: "ex",
      title: "Example 8.11 (a repeated root)",
      lines: [
        "$x^3 - x^2 - 21x + 45 = 0$, given that it has a repeated root.",
        "If $\\alpha$ is a repeated root then $f(x) = (x - \\alpha)^2(x - \\beta)$, and differentiating leaves a factor $(x - \\alpha)$, so $\\alpha$ is also a root of $f'(x) = 3x^2 - 2x - 21$.",
        "$3x^2 - 2x - 21 = (3x + 7)(x - 3)$, so the repeated root is $3$ or $-\\dfrac{7}{3}$.",
        "Only $x = 3$ satisfies the equation itself: $27 - 9 - 63 + 45 = 0$. So the repeated root is 3.",
        "The sum of the roots is 1, so the third root is $1 - 2(3) = -5$. The roots are 3, 3 and $-5$."
      ]
    },
    { t: "h", x: "7) One complex root, and the rest of the roots" },
    {
      t: "p",
      x: "When the coefficients of a polynomial are real, a complex root never comes alone: its conjugate is a root too. So one complex root gives two roots, and their product is a real quadratic factor that can be divided out of the polynomial. What is left is solved in the usual way."
    },
    {
      t: "ex",
      title: "Example 8.12 (sheet, theory of equations 7)",
      lines: [
        "$x^4 - 9x^3 + 39x^2 - 89x + 78 = 0$, given that one of its roots is $2 - 3i$.",
        "Then $2 + 3i$ is a root as well, and the two together give the factor $(x - 2 + 3i)(x - 2 - 3i) = (x - 2)^2 + 9 = x^2 - 4x + 13$.",
        "Dividing: $x^4 - 9x^3 + 39x^2 - 89x + 78 = (x^2 - 4x + 13)(x^2 - 5x + 6)$.",
        "$x^2 - 5x + 6 = (x - 2)(x - 3)$, so the other two roots are 2 and 3.",
        "The four roots are $2 - 3i$, $2 + 3i$, $2$ and $3$."
      ]
    },
    { t: "h", x: "8) The steps, and the traps" },
    {
      t: "p",
      x: "Every problem in this chapter starts with the same three lines: write the roots as letters, write the Vieta relations for the degree you have, then use the condition. The condition is almost always designed to give one root directly, so look for the relation it touches before doing any algebra."
    },
    {
      t: "note",
      x: "Two mistakes cost the most marks. Dividing by the leading coefficient only on one side, which breaks the Vieta relations for the third and fourth degree; and forgetting that the product of the roots carries a minus sign for odd degrees. Write the three or four relations on the page before starting, straight from the coefficients, and neither can happen."
    },
    {
      t: "ar",
      x: [
        "معادلة الدرجة الثالثة لها ثلاث علاقات: مجموع الجذور يساوي سالب معامل x تربيع على المعامل الرئيسي، ومجموع الجذور مثنى مثنى يساوي معامل x على المعامل الرئيسي، وحاصل ضرب الجذور الثلاثة يساوي سالب الحد الثابت على المعامل الرئيسي.",
        "ومعادلة الدرجة الرابعة لها أربع علاقات بنفس الترتيب: المجموع، ثم مثنى مثنى، ثم ثلاثيات، ثم الحاصل، والإشارات تتبادل سالب ثم موجب ثم سالب ثم موجب.",
        "مسائل الجذور في تتابع حسابي: نكتب الجذور α − d و α و α + d، فنجد α من المجموع ثم d من مجموع الجذور مثنى مثنى. وفي التتابع الهندسي نكتب الجذور a ÷ r و a و a r، فنجد a من الحاصل ثم r من المجموع.",
        "وللجذر المكرر: الجذر المكرر يكون جذرًا للمعادلة وجذرًا لمشتقتها أيضًا، فنحل المشتقة ونجرب الجذور في المعادلة الأصلية.",
        "وللجذر المركب: إذا كانت المعاملات حقيقية فإن مرافق الجذر مركزيًا جذر أيضًا، فنضرب القوسين معًا لنحصل على عامل تربيعي حقيقي، ثم نقسم عليه ونحل الباقي."
      ]
    }
  ]
});
