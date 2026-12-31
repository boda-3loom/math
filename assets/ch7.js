window.CONTENT.chapters.push({
  id: "ch7",
  num: "Chapter 7",
  title: "Determinants and Cramer's rule",
  en: "Determinants and Cramer's rule",
  summary: "A determinant is a single number computed from a square array, and Cramer's rule turns those numbers into the solution of a linear system: $x = \\dfrac{\\Delta_x}{\\Delta}$, $y = \\dfrac{\\Delta_y}{\\Delta}$, $z = \\dfrac{\\Delta_z}{\\Delta}$. This chapter covers the $2\\times2$ and $3\\times3$ determinant, both ways of expanding a $3\\times3$, Cramer's rule for two and three unknowns, and what $\\Delta = 0$ means.",
  blocks: [
    { t: "h", x: "1) A linear system and what solving it means" },
    {
      t: "p",
      x: "A linear system is several equations of the first degree, each with the same unknowns. Solving it means finding the values of the unknowns that make every equation true at the same time. Two equations in two unknowns is the standard case:"
    },
    { t: "f", x: "$\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}$" },
    {
      t: "p",
      x: "There are two ways to solve it: elimination, where one unknown is removed by multiplying the equations and adding or subtracting them, and Cramer's rule, which uses determinants. Elimination is faster for small systems with friendly numbers; Cramer's rule is mechanical, which is exactly what an exam wants."
    },
    { t: "h", x: "2) The $2 \\times 2$ determinant" },
    {
      t: "f",
      x: "$\\Delta = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix} = a_1b_2 - a_2b_1$"
    },
    {
      t: "note",
      x: "One diagonal product minus the other: top-left times bottom-right, minus bottom-left times top-right. Reversing that order changes the sign of the whole answer, so it is worth writing the arrow diagram on the corner of the page before starting."
    },
    {
      t: "ex",
      title: "Example 7.1 (from his sheet, by elimination)",
      lines: [
        "$-3x + 5y = 7$ and $2x - 3y = 5$.",
        "Multiply the first by 2 and the second by 3, then add: $-6x + 10y = 14$ and $6x - 9y = 15$.",
        "Adding: $y = 29$.",
        "Substitute back in $2x - 3y = 5$: $2x = 5 + 3(29) = 92$, so $x = 46$.",
        "The solution is $x = 46$, $y = 29$."
      ]
    },
    { t: "h", x: "3) Cramer's rule for two unknowns" },
    {
      t: "p",
      x: "Build three determinants. $\\Delta$ is the determinant of the coefficients. $\\Delta_x$ is the same determinant with the $x$-column replaced by the constants, and $\\Delta_y$ the same with the $y$-column replaced by the constants. Then:"
    },
    { t: "f", x: "$x = \\dfrac{\\Delta_x}{\\Delta}, \\qquad y = \\dfrac{\\Delta_y}{\\Delta}, \\qquad \\Delta \\neq 0$" },
    {
      t: "ex",
      title: "Example 7.2 (from his sheet)",
      lines: [
        "$-3x + 5y = 7$ and $2x - 3y = 5$.",
        "$\\Delta = \\begin{vmatrix} -3 & 5 \\\\ 2 & -3 \\end{vmatrix} = 9 - 10 = -1$.",
        "$\\Delta_x = \\begin{vmatrix} 7 & 5 \\\\ 5 & -3 \\end{vmatrix} = -21 - 25 = -46$, so $x = \\dfrac{-46}{-1} = 46$.",
        "$\\Delta_y = \\begin{vmatrix} -3 & 7 \\\\ 2 & 5 \\end{vmatrix} = -15 - 14 = -29$, so $y = \\dfrac{-29}{-1} = 29$.",
        "The same answer as elimination, which is the point: Cramer's rule is a machine for doing the same work in a fixed order."
      ]
    },
    {
      t: "ar",
      x: [
        "النظام الخطي هو عدة معادلات من الدرجة الأولى في نفس المجاهيل، وحله يعني إيجاد القيم التي تحقق كل المعادلات في نفس الوقت.",
        "المحدد من الرتبة الثانية يساوي حاصل ضرب القطر الأول ناقص حاصل ضرب القطر الثاني: Δ = a1 b2 − a2 b1.",
        "وقاعدة كرامر: نبني ثلاثة محددات، Δ محدد المعاملات، و Δx نفس المحدد بعد استبدال عمود x بعمود الثوابت، و Δy بعد استبدال عمود y بعمود الثوابت، ثم x = Δx ÷ Δ و y = Δy ÷ Δ بشرط أن Δ لا تساوي صفرًا.",
        "مثال: النظام −3x + 5y = 7 و 2x − 3y = 5 يعطي Δ = −1 و Δx = −46 و Δy = −29، إذن x = 46 و y = 29، وهي نفس نتيجة الحذف."
      ]
    },
    { t: "h", x: "4) The $3 \\times 3$ determinant" },
    {
      t: "p",
      x: "For a $3 \\times 3$ determinant there are two methods, and both must give the same number. Method one is expansion along the first row: each entry of the first row multiplies the $2 \\times 2$ determinant left when its row and column are deleted, with the signs $+$, $-$, $+$ in that order."
    },
    { t: "f", x: "$\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = a_1\\begin{vmatrix} b_2 & c_2 \\\\ b_3 & c_3 \\end{vmatrix} - b_1\\begin{vmatrix} a_2 & c_2 \\\\ a_3 & c_3 \\end{vmatrix} + c_1\\begin{vmatrix} a_2 & b_2 \\\\ a_3 & b_3 \\end{vmatrix}$" },
    {
      t: "p",
      x: "Method two is Sarrus: repeat the first two columns on the right, add the three products down the diagonals, subtract the three products up the other diagonals."
    },
    {
      t: "ex",
      title: "Example 7.3 (from his sheet, method one)",
      lines: [
        "$\\Delta = \\begin{vmatrix} 2 & 1 & -1 \\\\ 3 & -2 & 0 \\\\ 4 & 3 & 1 \\end{vmatrix}$",
        "$= 2\\begin{vmatrix} -2 & 0 \\\\ 3 & 1 \\end{vmatrix} - 1\\begin{vmatrix} 3 & 0 \\\\ 4 & 1 \\end{vmatrix} + (-1)\\begin{vmatrix} 3 & -2 \\\\ 4 & 3 \\end{vmatrix}$",
        "$= 2(-2 - 0) - 1(3 - 0) - 1(9 + 8)$",
        "$= -4 - 3 - 17 = -24$."
      ]
    },
    {
      t: "ex",
      title: "Example 7.4 (the same determinant by Sarrus)",
      lines: [
        "$(2)(-2)(1) + (1)(0)(4) + (-1)(3)(3) = -4 + 0 - 9 = -13$",
        "$(1)(3)(1) + (2)(0)(3) + (-1)(-2)(4) = 3 + 0 + 8 = 11$",
        "$\\Delta = -13 - 11 = -24$.",
        "The same number as method one, as it must be."
      ]
    },
    { t: "h", x: "5) Cramer's rule for three unknowns" },
    {
      t: "p",
      x: "The rule is the same as for two unknowns. There are four determinants: $\\Delta$ for the coefficients, and one determinant for each unknown, each built by replacing that unknown's column with the constants."
    },
    { t: "f", x: "$x = \\dfrac{\\Delta_x}{\\Delta}, \\qquad y = \\dfrac{\\Delta_y}{\\Delta}, \\qquad z = \\dfrac{\\Delta_z}{\\Delta}$" },
    {
      t: "ex",
      title: "Example 7.5",
      lines: [
        "$x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.",
        "$\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & -1 \\end{vmatrix} = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7$.",
        "$\\Delta_x = \\begin{vmatrix} 6 & 1 & 1 \\\\ 3 & -1 & 1 \\\\ 2 & 2 & -1 \\end{vmatrix} = 7$, so $x = 1$.",
        "$\\Delta_y = \\begin{vmatrix} 1 & 6 & 1 \\\\ 2 & 3 & 1 \\\\ 1 & 2 & -1 \\end{vmatrix} = 14$, so $y = 2$.",
        "$\\Delta_z = \\begin{vmatrix} 1 & 1 & 6 \\\\ 2 & -1 & 3 \\\\ 1 & 2 & 2 \\end{vmatrix} = 21$, so $z = 3$.",
        "Check in the first equation: $1 + 2 + 3 = 6$."
      ]
    },
    {
      t: "ar",
      x: [
        "المحدد من الرتبة الثالثة له طريقتان: النشر على الصف الأول، حيث كل عنصر يضرب المحدد 2 × 2 المتبقي بعد حذف صفه وعموده، والإشارات + ثم − ثم +. والطريقة الثانية هي ساروس: نكرر العمودين الأولين على اليمين، ونجمع حواصل ضرب الأقطار النازلة ونطرح حواصل ضرب الأقطار الصاعدة.",
        "وفي قاعدة كرامر لثلاثة مجاهيل نبني أربعة محددات: Δ للمعاملات، و Δx و Δy و Δz باستبدال عمود كل مجهول بعمود الثوابت، ثم نقسم كل واحد على Δ.",
        "مثال: النظام x + y + z = 6 و 2x − y + z = 3 و x + 2y − z = 2 يعطي Δ = 7 و Δx = 7 و Δy = 14 و Δz = 21، إذن x = 1 و y = 2 و z = 3."
      ]
    },
    { t: "h", x: "6) When Δ = 0" },
    {
      t: "p",
      x: "Cramer's rule divides by $\\Delta$, so $\\Delta = 0$ means the rule cannot be used, and the system is either inconsistent (no solution) or dependent (infinitely many solutions). Comparing the equations tells you which:"
    },
    {
      t: "table",
      head: ["Case", "What it looks like", "What it means"],
      rows: [
        ["$\\Delta \\neq 0$", "The determinants exist", "Exactly one solution, given by the rule"],
        ["$\\Delta = 0$ and one of $\\Delta_x, \\Delta_y \\neq 0$", "The equations contradict each other", "No solution: the lines are parallel"],
        ["$\\Delta = 0$ and all of $\\Delta_x, \\Delta_y = 0$", "One equation is a multiple of the other", "Infinitely many solutions: the lines coincide"]
      ]
    },
    {
      t: "ex",
      title: "Example 7.6",
      lines: [
        "$x + y = 2$ and $2x + 2y = 5$: here $\\Delta = 2 - 2 = 0$ and $\\Delta_x = 4 - 5 = -1 \\neq 0$.",
        "The second equation says $x + y = 2.5$ while the first says $x + y = 2$, so there is no solution.",
        "$x + y = 2$ and $2x + 2y = 4$: now $\\Delta = 0$ and $\\Delta_x = 0$, and the second equation is the first multiplied by 2, so every point on the line is a solution."
      ]
    },
    { t: "h", x: "7) The steps, and the traps" },
    {
      t: "p",
      x: "Write the system in the standard order, with the unknowns in the same columns in every equation. Compute $\\Delta$ first; if it is zero, stop and say which case it is. Then build each $\\Delta$ by replacing the right column only. Substitute one solution back into an original equation as a check, which catches almost every arithmetic slip in under ten seconds."
    },
    {
      t: "note",
      x: "His own handwritten 3 x 3 Cramer page ends with z = 1 where its own determinants give z = -1 (the last determinant over the main one is -20 over 20). The rule on this page is the check: if the numbers on the page and the answer disagree, recompute the determinants, and trust the arithmetic."
    }
  ]
});
