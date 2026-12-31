window.CONTENT.chapters.push({
  id: "ch11",
  num: "Chapter 11",
  title: "Parabola, ellipse and conics",
  en: "Conics",
  summary: "The four conic sections and their standard equations, then the parabola in detail: the standard forms y^2 = 4ax and x^2 = 4ay with the sign of a deciding the direction it opens, the five properties of every parabola (vertex, focus, directrix, axis of symmetry and latus rectum), the same five when the vertex is at (alpha, beta), and the completing-the-square step that turns a general second-degree equation into one of those forms. The ellipse and the hyperbola are set out from their standard equations with their foci, vertices and latus rectum.",
  blocks: [
    { t: "h", x: "1) The four conic sections" },
    {
      t: "p",
      x: "A conic section is the curve you get by cutting a double cone with a plane, and which curve you get depends on how the plane cuts it. The course works with four of them, and each has a standard equation with the centre or vertex at the origin."
    },
    {
      t: "table",
      head: ["Curve", "Standard equation", "What it looks like"],
      rows: [
        ["Circle", "$x^2 + y^2 = r^2$, centre $(0, 0)$", "The plane cuts the cone parallel to its base"],
        ["Parabola", "$y^2 = 4ax$, focus $(a, 0)$", "The plane is parallel to one line of the cone, so the curve never closes"],
        ["Ellipse", "$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ with $b < a$", "A closed oval, wider than it is tall"],
        ["Hyperbola", "$\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$", "Two separate branches, and the plane cuts both halves of the cone"]
      ]
    },
    {
      t: "p",
      x: "The circle is the ellipse with $a = b$, which is why the circle was a chapter of its own and the other three are grouped here. Everything in this chapter is about reading a curve's shape out of its equation, and the parabola is the one the course works in full."
    },
    { t: "h", x: "2) The parabola $y^2 = 4ax$ and its five properties" },
    {
      t: "p",
      x: "A parabola is the set of points whose distance from a fixed point (the focus) equals their distance from a fixed line (the directrix). Writing that condition down and squaring gives the standard equation, and every property of the curve is then read from the single number $a$:"
    },
    { t: "f", x: "$y^2 = 4ax$" },
    {
      t: "table",
      head: ["Property", "For $y^2 = 4ax$"],
      rows: [
        ["Vertex", "$(0, 0)$"],
        ["Focus", "$(a, 0)$"],
        ["Directrix", "$x = -a$"],
        ["Axis of symmetry", "$y = 0$, the $x$-axis"],
        ["Length of the latus rectum", "$|4a|$"]
      ]
    },
    {
      t: "p",
      x: "The latus rectum is the chord through the focus perpendicular to the axis, and its length is $|4a|$. The absolute value matters: the length of a chord is a distance, so it never comes out negative, even when $a$ is negative."
    },
    {
      t: "p",
      x: "The sign of $a$ decides which way the curve opens, and nothing else changes:"
    },
    {
      t: "table",
      head: ["Equation", "Sign of $a$", "Opens"],
      rows: [
        ["$y^2 = 4ax$", "$a > 0$", "To the right"],
        ["$y^2 = 4ax$", "$a < 0$", "To the left"],
        ["$x^2 = 4ay$", "$a > 0$", "Upwards"],
        ["$x^2 = 4ay$", "$a < 0$", "Downwards"]
      ]
    },
    {
      t: "p",
      x: "For $x^2 = 4ay$ the five properties swap their roles: the vertex is still $(0, 0)$, the focus is $(0, a)$, the directrix is $y = -a$, the axis of symmetry is $x = 0$ (the $y$-axis), and the latus rectum is again $|4a|$."
    },
    {
      t: "ex",
      title: "Example 11.1 (his two standard examples)",
      lines: [
        "$x^2 = 32y$. Comparing with $x^2 = 4ay$: $4a = 32$, so $a = 8$, and $a > 0$ so the parabola opens upwards.",
        "Vertex $(0, 0)$; focus $(0, 8)$; directrix $y = -8$; axis of symmetry $x = 0$; latus rectum $|4a| = 32$.",
        "$y^2 = -16x$. Comparing with $y^2 = 4ax$: $4a = -16$, so $a = -4$, and $a < 0$ so the parabola opens to the left.",
        "Vertex $(0, 0)$; focus $(-4, 0)$; directrix $x = 4$; axis of symmetry $y = 0$; latus rectum $|4a| = 16$, the minus sign dropped because it is a length.",
        "Check the first one on a point: at $y = 8$, $x^2 = 256$, so $x = \\pm 16$, and $(16, 8)$ is on the curve, at the same height as the focus, which is exactly the latus rectum of length 32."
      ]
    },
    { t: "h", x: "3) The parabola with its vertex at $(\\alpha, \\beta)$" },
    {
      t: "p",
      x: "Shifting the vertex from the origin to $(\\alpha, \\beta)$ shifts $x$ to $x - \\alpha$ and $y$ to $y - \\beta$ everywhere, and the five properties shift with it:"
    },
    { t: "f", x: "$(y - \\beta)^2 = 4a(x - \\alpha)$" },
    {
      t: "table",
      head: ["Property", "For $(y - \\beta)^2 = 4a(x - \\alpha)$"],
      rows: [
        ["Vertex", "$(\\alpha, \\beta)$"],
        ["Focus", "$(\\alpha + a, \\beta)$"],
        ["Directrix", "$x = \\alpha - a$"],
        ["Axis of symmetry", "$y = \\beta$"],
        ["Length of the latus rectum", "$|4a|$"]
      ]
    },
    {
      t: "p",
      x: "And when the parabola opens up or down instead, the equation is $(x - \\alpha)^2 = 4a(y - \\beta)$, with the vertex $(\\alpha, \\beta)$, the focus $(\\alpha, \\beta + a)$, the directrix $y = \\beta - a$, the axis $x = \\alpha$ and the same latus rectum $|4a|$."
    },
    {
      t: "ex",
      title: "Example 11.2 (his completing-the-square example)",
      lines: [
        "$y^2 - 8x - 6y = 7$.",
        "Collect the $y$ terms on one side: $y^2 - 6y = 8x + 7$.",
        "Complete the square in $y$: $y^2 - 6y = (y - 3)^2 - 9$, so $(y - 3)^2 - 9 = 8x + 7$.",
        "Then $(y - 3)^2 = 8x + 16 = 8(x + 2)$.",
        "Comparing with $(y - \\beta)^2 = 4a(x - \\alpha)$: $\\alpha = -2$, $\\beta = 3$, and $4a = 8$ so $a = 2$.",
        "Vertex $(-2, 3)$; focus $(\\alpha + a, \\beta) = (0, 3)$; directrix $x = \\alpha - a = -4$; axis of symmetry $y = 3$; latus rectum $|4a| = 8$.",
        "Check the vertex in the original equation: $9 + 16 - 18 = 7$, which is the right-hand side."
      ]
    },
    { t: "h", x: "4) The ellipse" },
    {
      t: "p",
      x: "The ellipse is the closed curve with two foci, and its standard equation has the two squared terms added:"
    },
    { t: "f", x: "$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1, \\qquad a > b > 0$" },
    {
      t: "table",
      head: ["Property", "For $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ with $a > b$"],
      rows: [
        ["Centre", "$(0, 0)$"],
        ["Vertices on the major axis", "$(\\pm a, 0)$"],
        ["Other two vertices", "$(0, \\pm b)$"],
        ["Foci", "$(\\pm c, 0)$ where $c^2 = a^2 - b^2$"],
        ["Length of the latus rectum", "$\\dfrac{2b^2}{a}$"]
      ]
    },
    {
      t: "p",
      x: "The bigger number goes under $x$, and the major axis is then along the $x$-axis. The foci are always inside the ellipse, so $c < a$, which is why $c^2$ is $a^2$ minus $b^2$ here and not plus."
    },
    {
      t: "ex",
      title: "Example 11.3 (an ellipse read off its equation)",
      lines: [
        "$\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$.",
        "$a^2 = 25$ and $b^2 = 9$, so $a = 5$ and $b = 3$, and since $a > b$ the major axis is along the $x$-axis.",
        "$c^2 = a^2 - b^2 = 25 - 9 = 16$, so $c = 4$ and the foci are $(\\pm 4, 0)$.",
        "The vertices are $(\\pm 5, 0)$ and $(0, \\pm 3)$, and the latus rectum is $\\dfrac{2b^2}{a} = \\dfrac{18}{5}$.",
        "Check a vertex: at $x = 5$, $\\dfrac{25}{25} + \\dfrac{y^2}{9} = 1$ forces $y = 0$, so $(5, 0)$ really is on the curve."
      ]
    },
    { t: "h", x: "5) The hyperbola" },
    {
      t: "p",
      x: "The hyperbola has the same two squared terms with a minus between them, and that single sign changes everything about it: it is not closed, it has two branches, and it has asymptotes."
    },
    { t: "f", x: "$\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$" },
    {
      t: "table",
      head: ["Property", "For $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$"],
      rows: [
        ["Centre", "$(0, 0)$"],
        ["Vertices", "$(\\pm a, 0)$"],
        ["Foci", "$(\\pm c, 0)$ where $c^2 = a^2 + b^2$"],
        ["Asymptotes", "$y = \\pm \\dfrac{b}{a}x$"],
        ["Length of the latus rectum", "$\\dfrac{2b^2}{a}$"]
      ]
    },
    {
      t: "p",
      x: "Now $c^2 = a^2 + b^2$, because the foci of a hyperbola lie outside the curve, so $c > a$. Writing $c^2 = a^2 - b^2$ here is the mistake that turns a hyperbola into an ellipse."
    },
    {
      t: "ex",
      title: "Example 11.4 (a hyperbola read off its equation)",
      lines: [
        "$\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$.",
        "$a^2 = 9$ and $b^2 = 16$, so $a = 3$ and $b = 4$.",
        "$c^2 = a^2 + b^2 = 9 + 16 = 25$, so $c = 5$ and the foci are $(\\pm 5, 0)$.",
        "The vertices are $(\\pm 3, 0)$ and the asymptotes are $y = \\pm \\dfrac{4}{3}x$.",
        "The latus rectum is $\\dfrac{2b^2}{a} = \\dfrac{32}{3}$.",
        "Check a vertex: at $x = 3$, $\\dfrac{9}{9} - \\dfrac{y^2}{16} = 1$ forces $y = 0$, so $(3, 0)$ is on the curve."
      ]
    },
    { t: "h", x: "6) The steps, and the traps" },
    {
      t: "p",
      x: "For a parabola, always reduce the equation to one of the four standard shapes first, by collecting the squared variable's terms and completing the square. Then read $a$ from the coefficient: $4a$ is the number multiplying the other bracket. Every one of the five properties comes from $a$ and the vertex, so getting those two right settles the question."
    },
    {
      t: "note",
      x: "The traps. Reading $a$ as the coefficient instead of a quarter of it: in $x^2 = 32y$ the coefficient is 32 and $a = 8$. Reporting a negative latus rectum when $a$ is negative; the length is $|4a|$. Using $c^2 = a^2 - b^2$ for a hyperbola, where the foci lie outside the curve and $c^2 = a^2 + b^2$. And forgetting that the focus and the directrix sit at equal distances on opposite sides of the vertex, which is the quickest check on any answer."
    },
    {
      t: "ar",
      x: [
        "القطوع المخروطية أربعة: الدائرة، والقطع المكافئ، والقطع الناقص، والقطع الزائد. ولكل واحد منها معادلة قياسية مركزها أو رأسها في نقطة الأصل.",
        "والقطع المكافئ y² = 4ax له خمس خواص: الرأس نقطة الأصل، والبؤرة (a, 0)، والدليل x = −a، ومحور التماثل هو محور السينات y = 0، وطول الوتر البؤري يساوي القيمة المطلقة لـ 4a.",
        "وإشارة a هي التي تحدد اتجاه فتح القطع: إذا كانت موجبة فتح ناحية اليمين، وإذا كانت سالبة فتح ناحية اليسار. وفي الصورة x² = 4ay تكون البؤرة (0, a) والدليل y = −a ومحور التماثل هو محور الصادات.",
        "وإذا كان الرأس عند النقطة (α, β) صارت المعادلة (y − β)² = 4a(x − α)، والبؤرة (α + a, β)، والدليل x = α − a، ومحور التماثل y = β. وإذا فتح القطع لأعلى أو لأسفل كانت المعادلة (x − α)² = 4a(y − β).",
        "ولتحويل معادلة عامة إلى الصورة القياسية: نجمع حدود المتغير المربع في طرف، ونكمل المربع، ثم نقارن بالصورة القياسية لنستخرج α و β و a.",
        "وفي القطع الناقص x²/a² + y²/b² = 1 حيث a أكبر من b: البؤرتان (±c, 0) و c² = a² − b²، والوتر البؤري 2b²/a. وفي القطع الزائد c² = a² + b²، ومحوراه المائلان هما y = ± (b/a) x."
      ]
    }
  ]
});
