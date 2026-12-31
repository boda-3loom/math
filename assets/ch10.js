window.CONTENT.chapters.push({
  id: "ch10",
  num: "Chapter 10",
  title: "The circle",
  en: "Circle",
  summary: "The two equations of a circle, in standard and in general form, reading the centre and the radius out of either one, writing the equation of a circle from its centre and a point on it, and the condition for a straight line to be a tangent: the distance from the centre to the line compared with the radius, used both to prove that a given line touches a circle and to find the unknown constant that makes it do so.",
  blocks: [
    { t: "h", x: "1) The standard equation of a circle" },
    {
      t: "p",
      x: "A circle is the set of points at the same distance $r$ from a fixed point $(h, k)$, the centre. Squaring that distance is exactly the distance formula, which gives the standard equation:"
    },
    { t: "f", x: "$(x - h)^2 + (y - k)^2 = r^2$" },
    {
      t: "p",
      x: "The two numbers inside the brackets are the coordinates of the centre, each with the opposite sign to the one it carries, and the number on the right is the square of the radius, not the radius."
    },
    {
      t: "ex",
      title: "Example 10.1 (his first page)",
      lines: [
        "$(x - 3)^2 + (y + 4)^2 = 25$.",
        "The centre is $(3, -4)$: the $x$ bracket is $x - 3$, so $h = 3$, and the $y$ bracket is $y + 4 = y - (-4)$, so $k = -4$.",
        "$r^2 = 25$, so $r = 5$.",
        "Check one point: $(8, -4)$ is on the circle, since $(8 - 3)^2 + (-4 + 4)^2 = 25$."
      ]
    },
    { t: "h", x: "2) The general equation of a circle" },
    {
      t: "p",
      x: "Expanding the standard equation gives the general form, which is the shape the course uses:"
    },
    { t: "f", x: "$x^2 + y^2 + 2gx + 2fy + c = 0$" },
    {
      t: "p",
      x: "Comparing it with the expansion of the standard form, the centre and the radius read off directly:"
    },
    { t: "f", x: "$\\text{centre} = (-g, -f), \\qquad r = \\sqrt{g^2 + f^2 - c}$" },
    {
      t: "p",
      x: "Two conditions have to hold before any of that: the coefficients of $x^2$ and $y^2$ must be equal, and there must be no $xy$ term. If the coefficient is not 1, divide the whole equation by it first, and only then read $g$, $f$ and $c$. The radius is real only when $g^2 + f^2 - c > 0$; if that quantity is zero the circle has shrunk to its centre, and if it is negative there is no circle at all."
    },
    {
      t: "ex",
      title: "Example 10.2 (his second page)",
      lines: [
        "$2x^2 + 2y^2 + 8x - 10y - 12 = 0$.",
        "Divide by 2 first: $x^2 + y^2 + 4x - 5y - 6 = 0$.",
        "Then $2g = 4$ gives $g = 2$, $2f = -5$ gives $f = -\\dfrac{5}{2}$, and $c = -6$.",
        "Centre $= (-g, -f) = \\left(-2, \\dfrac{5}{2}\\right)$.",
        "$r = \\sqrt{g^2 + f^2 - c} = \\sqrt{4 + \\dfrac{25}{4} + 6} = \\sqrt{\\dfrac{65}{4}} = \\dfrac{\\sqrt{65}}{2}$.",
        "Check by squaring the standard form back: $\\left(x + 2\\right)^2 + \\left(y - \\dfrac{5}{2}\\right)^2 = \\dfrac{65}{4}$ expands to $x^2 + 4x + 4 + y^2 - 5y + \\dfrac{25}{4} = \\dfrac{65}{4}$, that is $x^2 + y^2 + 4x - 5y - 6 = 0$, which is the divided equation."
      ]
    },
    { t: "h", x: "3) Writing the equation from a centre and a point" },
    {
      t: "p",
      x: "When the centre is known, the only thing left is the radius, and the radius is the distance from the centre to any point on the circle. So write the standard form with the centre filled in, compute the distance from the centre to the given point, and square it."
    },
    {
      t: "ex",
      title: "Example 10.3 (his page: a circle through the centre of another circle)",
      lines: [
        "Find the equation of the circle whose centre is $(2, -2)$ and which passes through the centre of the circle $x^2 + y^2 - 6x - 8y - 5 = 0$.",
        "The centre of the given circle: $2g = -6$ gives $g = -3$ and $2f = -8$ gives $f = -4$, so the centre is $(3, 4)$.",
        "The radius we need is the distance from $(2, -2)$ to $(3, 4)$: $r = \\sqrt{(3 - 2)^2 + (4 + 2)^2} = \\sqrt{1 + 36} = \\sqrt{37}$.",
        "So the equation is $(x - 2)^2 + (y + 2)^2 = 37$.",
        "Check the point: $(3 - 2)^2 + (4 + 2)^2 = 1 + 36 = 37$, so $(3, 4)$ is on the circle."
      ]
    },
    { t: "h", x: "4) When a line is a tangent to a circle" },
    {
      t: "p",
      x: "The distance from the centre of a circle to a straight line decides how the two meet. Compute the radius from the circle's equation, compute the perpendicular distance from the centre to the line, and compare the two:"
    },
    {
      t: "table",
      head: ["Comparison", "What it means"],
      rows: [
        ["$d > r$", "The line misses the circle: no common point"],
        ["$d < r$", "The line cuts the circle in two points"],
        ["$d = r$", "The line touches the circle: it is a tangent, and the point of contact is the foot of the perpendicular from the centre"]
      ]
    },
    {
      t: "p",
      x: "With the circle in general form and the line written $a_1x + b_1y + c_1 = 0$, the two quantities are:"
    },
    { t: "f", x: "$r = \\sqrt{g^2 + f^2 - c}, \\qquad d = \\dfrac{|a_1(-g) + b_1(-f) + c_1|}{\\sqrt{a_1^2 + b_1^2}}$" },
    {
      t: "ex",
      title: "Example 10.4 (his first tangent proof)",
      lines: [
        "Prove that the line $2x + y = 4$ is a tangent to the circle $x^2 + y^2 + 6x - 10y + 29 = 0$.",
        "We have to prove $r = d$.",
        "The centre: $2g = 6$ gives $g = 3$ and $2f = -10$ gives $f = -5$, so the centre is $(-3, 5)$.",
        "The radius: $r = \\sqrt{9 + 25 - 29} = \\sqrt{5}$.",
        "The line in general form is $2x + y - 4 = 0$, so $d = \\dfrac{|2(-3) + 5 - 4|}{\\sqrt{2^2 + 1^2}} = \\dfrac{|-5|}{\\sqrt{5}} = \\sqrt{5}$.",
        "Since $r = d = \\sqrt{5}$, the line touches the circle."
      ]
    },
    {
      t: "ex",
      title: "Example 10.5 (his second tangent problem, the unknown constant)",
      lines: [
        "Find the value of $k$ such that the line $4x + 3y + k = 0$ touches the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.",
        "The centre: $2g = -6$ gives $g = -3$ and $2f = 4$ gives $f = 2$, so the centre is $(3, -2)$.",
        "The radius: $r = \\sqrt{9 + 4 + 12} = \\sqrt{25} = 5$.",
        "Tangency means $d = r$: $\\dfrac{|4(3) + 3(-2) + k|}{\\sqrt{16 + 9}} = 5$, that is $\\dfrac{|6 + k|}{5} = 5$.",
        "So $|6 + k| = 25$, which gives $6 + k = 25$ or $6 + k = -25$: $k = 19$ or $k = -31$.",
        "Both values are answers. They are the two lines with that direction, one on each side of the circle."
      ]
    },
    { t: "h", x: "5) The steps, and the traps" },
    {
      t: "p",
      x: "Every problem in this chapter starts the same way: put the circle in the form $x^2 + y^2 + 2gx + 2fy + c = 0$ with coefficient 1, write $g$, $f$ and $c$ under it, then get the centre $(-g, -f)$ and the radius $\\sqrt{g^2 + f^2 - c}$. For a tangency question, compute $r$ and $d$ separately and compare them; do not set them equal before both are worked out, or a wrong radius hides itself."
    },
    {
      t: "note",
      x: "The three traps. Forgetting to divide by the coefficient of $x^2$ when it is not 1, which throws off the centre as well as the radius. Writing the centre as $(g, f)$ instead of $(-g, -f)$. And dropping the modulus in $d$: the distance is never negative, and a line on the other side of the circle gives a negative number without it. Also remember that a tangency question with an unknown constant usually has two answers, because there is one tangent on each side."
    },
    {
      t: "ar",
      x: [
        "معادلة الدائرة بصورتها القياسية: (x − h)² + (y − k)² = r²، ومركزها النقطة (h, k) ونصف قطرها r. والعدد الموجود في الطرف الأيمن هو مربع نصف القطر لا نصف القطر نفسه.",
        "وبصورتها العامة: x² + y² + 2gx + 2fy + c = 0، ومركزها (−g, −f) ونصف قطرها الجذر التربيعي لـ g² + f² − c. وشرط أن تكون دائرة حقيقية أن يكون g² + f² − c أكبر من صفر.",
        "وقبل قراءة g و f لازم يكون معامل x² ومعامل y² متساويين ويساويان الواحد، فإذا كان المعامل غير واحد نقسم المعادلة كلها عليه أولًا.",
        "ولإيجاد معادلة دائرة معلوم مركزها ونقطة عليها: نصف القطر هو المسافة بين المركز والنقطة، ثم نعوض في الصورة القياسية.",
        "وشرط التماس بين مستقيم ودائرة أن تكون المسافة العمودية من المركز إلى المستقيم مساوية لنصف القطر. فإذا كانت المسافة أكبر من نصف القطر فلا يقطع المستقيم الدائرة، وإذا كانت أصغر قطعها في نقطتين، وإذا تساوتا كان مماسًا.",
        "وفي مسائل التماس المجهول فيها ثابت: نساوي المسافة بنصف القطر، فنحصل على معادلة بالقيمة المطلقة، وحلها يعطي قيمتين، لأن هناك مماسًا على كل جانب من جانبي الدائرة."
      ]
    }
  ]
});
