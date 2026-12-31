window.CONTENT.chapters.push({
  id: "ch9",
  num: "Chapter 9",
  title: "Straight line and pair of straight lines",
  en: "Lines",
  summary: "The distance between two points, the slope, every form of the equation of a straight line, the perpendicular distance from a point to a line, the distance between two parallel lines, the angle between two lines, and the second-degree equation that represents a pair of lines: its determinant condition, the angle between the pair, the parallel and perpendicular cases, factorising the pair and finding the point where the two lines meet.",
  blocks: [
    { t: "h", x: "1) The distance between two points, and the slope" },
    {
      t: "p",
      x: "Take two points $A(x_1, y_1)$ and $B(x_2, y_2)$ in the plane. The segment $AB$ is the hypotenuse of a right triangle whose two sides are the differences of the coordinates, so Pythagoras gives the length of $AB$ directly:"
    },
    { t: "f", x: "$AB = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$" },
    {
      t: "p",
      x: "The slope of the same segment is the rise over the run, that is the change in $y$ divided by the change in $x$:"
    },
    { t: "f", x: "$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta$" },
    {
      t: "p",
      x: "where $\\theta$ is the angle the line makes with the positive direction of the $x$-axis. A horizontal line has $m = 0$, and a vertical line has no slope at all, because the run $x_2 - x_1$ is zero."
    },
    {
      t: "ex",
      title: "Example 9.1 (his first page)",
      lines: [
        "$A(2, 3)$ and $B(4, 1)$. Then $AB = \\sqrt{(2 - 4)^2 + (3 - 1)^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$.",
        "The slope of $AB$ is $m = \\dfrac{1 - 3}{4 - 2} = \\dfrac{-2}{2} = -1$, so the segment falls as $x$ grows, and the angle it makes with the $x$-axis is $135^\\circ$.",
        "Check on the length: $2\\sqrt{2} \\approx 2.83$, and the point $B$ really is $2$ to the right and $2$ down from $A$, so the two legs are equal and the hypotenuse is $\\sqrt{2^2 + 2^2} = 2\\sqrt{2}$."
      ]
    },
    { t: "h", x: "2) The forms of the equation of a straight line" },
    {
      t: "p",
      x: "A straight line is fixed by one point and one slope, or by two points, or by its two intercepts. Each of those gives a form of the equation."
    },
    {
      t: "table",
      head: ["Form", "Equation", "What you need"],
      rows: [
        ["Point-slope", "$\\dfrac{y - y_1}{x - x_1} = m$", "A point $(x_1, y_1)$ and the slope $m$"],
        ["Slope-intercept", "$y = mx + b$", "The slope $m$ and the $y$-intercept $b$"],
        ["Two points", "$\\dfrac{y - y_1}{x - x_1} = \\dfrac{y_2 - y_1}{x_2 - x_1}$", "Two points on the line"],
        ["General", "$ax + by + c = 0$", "Any line; the standard form in this course"]
      ]
    },
    {
      t: "p",
      x: "From the general form the slope and the two intercepts read off at once, by solving for $y$:"
    },
    { t: "f", x: "$m = -\\dfrac{a}{b}, \\qquad y\\text{-intercept} = -\\dfrac{c}{b}, \\qquad x\\text{-intercept} = -\\dfrac{c}{a}$" },
    {
      t: "ex",
      title: "Example 9.2 (a line through two points)",
      lines: [
        "The line through $A(2, 3)$ and $B(4, 1)$, using the slope $-1$ found in Example 9.1:",
        "$\\dfrac{y - 3}{x - 2} = -1$, so $y - 3 = -x + 2$, that is $x + y - 5 = 0$.",
        "Check both points in the equation: $2 + 3 - 5 = 0$ and $4 + 1 - 5 = 0$."
      ]
    },
    {
      t: "ex",
      title: "Example 9.3 (reading the general form)",
      lines: [
        "$3x + 4y - 7 = 0$, so $a = 3$, $b = 4$, $c = -7$.",
        "The slope is $m = -\\dfrac{a}{b} = -\\dfrac{3}{4}$.",
        "The $y$-intercept is $-\\dfrac{c}{b} = \\dfrac{7}{4}$, and the $x$-intercept is $-\\dfrac{c}{a} = \\dfrac{7}{3}$.",
        "Check: at $x = 0$, $4y = 7$ gives $y = \\dfrac{7}{4}$; at $y = 0$, $3x = 7$ gives $x = \\dfrac{7}{3}$."
      ]
    },
    { t: "h", x: "3) The perpendicular distance from a point to a line" },
    {
      t: "p",
      x: "The shortest distance from a point $P(x_0, y_0)$ to the line $L: ax + by + c = 0$ is measured along the perpendicular, so it has its own formula:"
    },
    { t: "f", x: "$d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$" },
    {
      t: "p",
      x: "The numerator is the left-hand side of the line with the point put into it, and the absolute value is what makes the answer a distance: substituting a point on the other side of the line gives a negative number, and the distance itself is never negative. The denominator is the square root of the sum of the squares of the two coefficients of $x$ and $y$, which is what turns the left-hand side into a true length."
    },
    {
      t: "ex",
      title: "Example 9.4 (his page)",
      lines: [
        "The distance from $P(2, -1)$ to the line $3x + y - 2 = 0$.",
        "$d = \\dfrac{|3(2) + (-1) - 2|}{\\sqrt{3^2 + 1^2}} = \\dfrac{|6 - 1 - 2|}{\\sqrt{10}} = \\dfrac{3}{\\sqrt{10}} = \\dfrac{3\\sqrt{10}}{10}$.",
        "Check the point really is not on the line: $3(2) + (-1) - 2 = 3 \\neq 0$."
      ]
    },
    { t: "h", x: "4) The distance between two parallel lines" },
    {
      t: "p",
      x: "Two parallel lines have proportional coefficients of $x$ and $y$, so before anything else make the two equations have exactly the same $a$ and $b$. Then take any point on one line and use the point-to-line formula on the other:"
    },
    { t: "f", x: "$d = \\dfrac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$" },
    {
      t: "ex",
      title: "Example 9.5 (his page)",
      lines: [
        "$l_1: 2x - 3y - 6 = 0$ and $l_2: 4x - 6y - 24 = 0$.",
        "Divide the second equation by 2 so the coefficients match: $2x - 3y - 12 = 0$.",
        "Then $d = \\dfrac{|-6 - (-12)|}{\\sqrt{2^2 + (-3)^2}} = \\dfrac{6}{\\sqrt{13}} = \\dfrac{6\\sqrt{13}}{13}$.",
        "The same answer by his method, taking a point on $l_1$: put $x = 0$, then $-3y - 6 = 0$ gives $y = -2$, so the point $(0, -2)$ is on $l_1$. Its distance to $l_2$ is $\\dfrac{|4(0) - 6(-2) - 24|}{\\sqrt{4^2 + (-6)^2}} = \\dfrac{|12 - 24|}{\\sqrt{52}} = \\dfrac{12}{2\\sqrt{13}} = \\dfrac{6}{\\sqrt{13}}$.",
        "The trap is skipping the first step: dividing by 2 changes the value of $c$ as well as $a$ and $b$."
      ]
    },
    { t: "h", x: "5) The angle between two straight lines" },
    {
      t: "p",
      x: "If two lines have slopes $m_1$ and $m_2$, the tangent of the angle $\\theta$ between them is the difference of the slopes over one plus their product:"
    },
    { t: "f", x: "$\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1m_2}\\right|$" },
    {
      t: "table",
      head: ["Condition", "What it means"],
      rows: [
        ["$m_1 = m_2$", "The two lines are parallel"],
        ["$m_1m_2 = -1$", "The two lines are perpendicular"],
        ["$1 + m_1m_2 = 0$", "Same thing: the denominator vanishes, so $\\theta = 90^\\circ$"]
      ]
    },
    {
      t: "ex",
      title: "Example 9.6 (an angle from two slopes)",
      lines: [
        "The lines $y = 2x + 1$ and $y = -3x + 2$, so $m_1 = 2$ and $m_2 = -3$.",
        "$\\tan\\theta = \\left|\\dfrac{2 - (-3)}{1 + (2)(-3)}\\right| = \\dfrac{5}{5} = 1$, so $\\theta = 45^\\circ$.",
        "Check the perpendicular test: $m_1m_2 = -6 \\neq -1$, so the lines are not perpendicular, which agrees with an angle of $45^\\circ$."
      ]
    },
    { t: "h", x: "6) The second-degree equation that represents a pair of lines" },
    {
      t: "p",
      x: "A single second-degree equation in $x$ and $y$ can stand for two straight lines at once. The general form is written with the coefficients halved on the mixed and linear terms, which is what makes the formulas below clean:"
    },
    { t: "f", x: "$ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$" },
    {
      t: "p",
      x: "So $a$ is the coefficient of $x^2$, $2h$ the coefficient of $xy$, $b$ the coefficient of $y^2$, $2g$ the coefficient of $x$, $2f$ the coefficient of $y$, and $c$ the constant. This equation represents a pair of lines exactly when the determinant of its coefficients vanishes:"
    },
    {
      t: "f",
      x: "$\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0$"
    },
    {
      t: "p",
      x: "Written out, that determinant is $a(bc - f^2) - h(hc - fg) + g(hf - bg)$. If $\\Delta = 0$ the equation splits into two real lines; if it is not zero the equation is not a pair of lines, whatever it looks like."
    },
    {
      t: "ex",
      title: "Example 9.7 (his proof that a given equation is a pair of parallel lines)",
      lines: [
        "Prove that $4x^2 + 4xy + y^2 + 8x + 4y + 3 = 0$ represents a pair of parallel lines, and find the distance between them.",
        "Reading the coefficients: $a = 4$, $2h = 4$ so $h = 2$, $b = 1$, $2g = 8$ so $g = 4$, $2f = 4$ so $f = 2$, and $c = 3$.",
        "$\\Delta = \\begin{vmatrix} 4 & 2 & 4 \\\\ 2 & 1 & 2 \\\\ 4 & 2 & 3 \\end{vmatrix} = 4(1 \\cdot 3 - 2 \\cdot 2) - 2(2 \\cdot 3 - 2 \\cdot 4) + 4(2 \\cdot 2 - 1 \\cdot 4) = 4(-1) - 2(-2) + 4(0) = 0$.",
        "So the equation does represent a pair of lines. For the angle, $h^2 = 4$ and $ab = 4 \\cdot 1 = 4$, so $h^2 = ab$ and the two lines are parallel.",
        "Factoring confirms it: $4x^2 + 4xy + y^2 + 8x + 4y + 3 = (2x + y + 1)(2x + y + 3)$, so the lines are $2x + y + 1 = 0$ and $2x + y + 3 = 0$."
      ]
    },
    { t: "h", x: "7) The angle between the pair, and the parallel and perpendicular cases" },
    {
      t: "p",
      x: "For the pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ the angle between the two lines comes straight from the first three coefficients, with no need to factorise anything:"
    },
    { t: "f", x: "$\\tan\\theta = \\dfrac{2\\sqrt{h^2 - ab}}{a + b}$" },
    {
      t: "table",
      head: ["Condition", "What the pair is"],
      rows: [
        ["$h^2 = ab$", "$\\theta = 0$: the two lines are parallel"],
        ["$a + b = 0$", "$\\theta = \\dfrac{\\pi}{2}$: the two lines are perpendicular"],
        ["$h^2 > ab$", "The two lines are real and different, meeting at an angle $\\theta$"],
        ["$h^2 < ab$", "No real pair of lines; the expression cannot be split into two real linear factors"]
      ]
    },
    {
      t: "p",
      x: "Notice that $a + b = 0$ makes the denominator vanish, so the formula itself blows up: that is the algebraic way of saying the angle is a right angle."
    },
    {
      t: "ex",
      title: "Example 9.8 (his worked example, the full treatment)",
      lines: [
        "$2x^2 - 3xy + y^2 - 3x + y - 2 = 0$.",
        "The coefficients: $a = 2$, $2h = -3$ so $h = -\\dfrac{3}{2}$, $b = 1$, $2g = -3$ so $g = -\\dfrac{3}{2}$, $2f = 1$ so $f = \\dfrac{1}{2}$, and $c = -2$.",
        "$\\Delta = 2\\left(1(-2) - \\dfrac{1}{4}\\right) - \\left(-\\dfrac{3}{2}\\right)\\left(-\\dfrac{3}{2}(-2) - \\dfrac{1}{2}\\left(-\\dfrac{3}{2}\\right)\\right) + \\left(-\\dfrac{3}{2}\\right)\\left(-\\dfrac{3}{2} \\cdot \\dfrac{1}{2} - 1\\left(-\\dfrac{3}{2}\\right)\\right)$.",
        "The three brackets are $-\\dfrac{9}{4}$, $3 + \\dfrac{3}{4} = \\dfrac{15}{4}$ and $-\\dfrac{3}{4} + \\dfrac{3}{2} = \\dfrac{3}{4}$, so $\\Delta = 2\\left(-\\dfrac{9}{4}\\right) - \\left(-\\dfrac{3}{2}\\right)\\left(\\dfrac{15}{4}\\right) + \\left(-\\dfrac{3}{2}\\right)\\left(\\dfrac{3}{4}\\right) = -\\dfrac{9}{2} + \\dfrac{45}{8} - \\dfrac{9}{8} = -\\dfrac{36}{8} + \\dfrac{45}{8} - \\dfrac{9}{8} = 0$.",
        "So it is a pair of lines. The angle: $h^2 - ab = \\dfrac{9}{4} - 2 = \\dfrac{1}{4}$, so $2\\sqrt{h^2 - ab} = 2 \\cdot \\dfrac{1}{2} = 1$, and $a + b = 3$, giving $\\tan\\theta = \\dfrac{1}{3}$, that is $\\theta = \\tan^{-1}\\dfrac{1}{3} \\approx 18.4^\\circ$."
      ]
    },
    {
      t: "ex",
      title: "Example 9.9 (a perpendicular pair)",
      lines: [
        "$6x^2 + 5xy - 6y^2 = 0$, so $a = 6$, $2h = 5$, $b = -6$ and $c = g = f = 0$.",
        "Here $a + b = 6 - 6 = 0$, so the two lines are perpendicular before any work: $\\theta = \\dfrac{\\pi}{2}$.",
        "Factorising shows them: $6x^2 + 5xy - 6y^2 = (3x - 2y)(2x + 3y)$, so the lines are $3x - 2y = 0$ and $2x + 3y = 0$, with slopes $\\dfrac{3}{2}$ and $-\\dfrac{2}{3}$, whose product is $-1$."
      ]
    },
    { t: "h", x: "8) Factorising the pair, and where the two lines meet" },
    {
      t: "p",
      x: "To split the equation into its two lines, factorise the second-degree part first, then put the unknown constants on the linear terms and match the remaining coefficients. Because the two lines are written with the same $x$ and $y$ coefficients in both brackets, only the two constants are unknown, and the three remaining coefficients give the equations that fix them."
    },
    {
      t: "p",
      x: "Once the two lines are written out, their point of intersection is the solution of the two equations taken together, so solve them as a pair of simultaneous equations."
    },
    {
      t: "ex",
      title: "Example 9.10 (his factorisation, and the point of intersection)",
      lines: [
        "Split $2x^2 - 3xy + y^2 - 3x + y - 2 = 0$ into two lines.",
        "The second-degree part is $2x^2 - 3xy + y^2 = (2x - y)(x - y)$, so write $(2x - y + m)(x - y + n) = 0$.",
        "Matching the coefficient of $x$: $2n + m = -3$. Matching the coefficient of $y$: $-n - m = 1$, that is $m + n = -1$. Matching the constant: $mn = -2$.",
        "From $m + n = -1$ and $2n + m = -3$, subtracting gives $n = -2$, and then $m = 1$; the product check is $mn = -2$, which holds.",
        "So the two lines are $L_1: 2x - y + 1 = 0$ and $L_2: x - y - 2 = 0$.",
        "Their intersection: subtracting the second from the first gives $x + 3 = 0$, so $x = -3$, and then $y = x - 2 = -5$. The point is $(-3, -5)$.",
        "Check in $L_1$: $2(-3) - (-5) + 1 = -6 + 5 + 1 = 0$."
      ]
    },
    {
      t: "ex",
      title: "Example 9.11 (the distance between the parallel pair of Example 9.7)",
      lines: [
        "The pair was $L_1: 2x + y + 1 = 0$ and $L_2: 2x + y + 3 = 0$, already with matching coefficients.",
        "Take a point on $L_1$: put $x = 0$, then $y + 1 = 0$ gives $y = -1$, so $(0, -1)$ is on $L_1$.",
        "Its distance to $L_2$ is $d = \\dfrac{|2(0) + (-1) + 3|}{\\sqrt{2^2 + 1^2}} = \\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$.",
        "The same answer from the difference of the constants: $d = \\dfrac{|1 - 3|}{\\sqrt{5}} = \\dfrac{2}{\\sqrt{5}}$."
      ]
    },
    { t: "h", x: "9) The steps, and the traps" },
    {
      t: "p",
      x: "For a point-to-line or line-to-line distance, write the line in the general form first, then read $a$, $b$ and $c$ straight off, and remember the modulus. For a pair of lines, write the six coefficients $a$, $h$, $b$, $g$, $f$, $c$ in a row before touching the determinant; every mistake in this chapter starts with reading $2h$ or $2g$ as $h$ or $g$."
    },
    {
      t: "note",
      x: "The three traps that cost the most marks. Dividing only some of the coefficients when making two parallel lines comparable, which changes the distance. Forgetting that $h$ is half the coefficient of $xy$, so $h^2 = ab$ comes out wrong by a factor of four. And answering the angle with $\\tan\\theta$ when the question asks for $\\theta$, which needs the inverse tangent and, for a pair of lines, the acute angle between them."
    },
    {
      t: "ar",
      x: [
        "المسافة بين نقطتين: الجذر التربيعي لمجموع مربعي فرق السينات ومربع فرق الصادات. والميل هو فرق الصادات على فرق السينات، وهو ظل الزاوية التي يصنعها المستقيم مع الاتجاه الموجب لمحور السينات.",
        "ومعادلة المستقيم لها عدة صور: صورة الميل والنقطة، وصورة الميل والجزء المقطوع، وصورة النقطتين، والصورة العامة ax + by + c = 0، ومنها الميل يساوي سالب a على b.",
        "والمسافة العمودية من نقطة إلى مستقيم تساوي القيمة المطلقة لتعويض النقطة في طرفي المعادلة، مقسومة على الجذر التربيعي لـ a تربيع زائد b تربيع.",
        "وللمسافة بين مستقيمين متوازيين: نوحّد معاملي السين والصاد أولًا، ثم نأخذ الفرق بين الحدين الثابتين على نفس المقام.",
        "والزاوية بين مستقيمين من ميلهما: ظل الزاوية يساوي الفرق بين الميلين على واحد زائد حاصل ضربهما، والقيمة المطلقة تجعلها الزاوية الحادة.",
        "وزوج المستقيمين معادلته ax² + 2hxy + by² + 2gx + 2fy + c = 0، ويمثل زوجًا من المستقيمين إذا كان المحدد Δ يساوي صفرًا. والزاوية بينهما ظلها يساوي 2 جذر h تربيع ناقص ab على a زائد b، فإذا كان h تربيع يساوي ab كان المستقيمان متوازيين، وإذا كان a زائد b يساوي صفرًا كانا متعامدين.",
        "وللتحليل: نحلل الجزء من الدرجة الثانية، ثم نضع ثابتين مجهولين ونطابق معامل السين ومعامل الصاد والحد الثابت، ثم نحل المعادلتين، ثم نقطة التقاطع هي حل المستقيمين معًا."
      ]
    }
  ]
});
