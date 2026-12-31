(function () {
  "use strict";

  var GROUPS = [
    {
      h: "Limits",
      items: [
        { n: "The indeterminate forms", v: "$\\dfrac{0}{0},\\; \\dfrac{\\infty}{\\infty},\\; \\infty - \\infty,\\; 0 \\times \\infty,\\; 1^{\\infty},\\; \\infty^{0},\\; 0^{0}$", note: "Only these seven need work. A non-zero number over zero is not one of them: it is undefined and the limit is infinite." },
        { n: "Trigonometric limits", v: "$\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{\\tan x}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x^{2}} = \\dfrac{1}{2}$" },
        { n: "Logarithmic and exponential limits", v: "$\\lim\\limits_{x \\to 0}\\dfrac{e^{x} - 1}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{\\ln(1 + x)}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{a^{x} - 1}{x} = \\ln a$" },
        { n: "The e limit", v: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a} \\quad \\lim\\limits_{x \\to 0}(1 + ax)^{\\frac{1}{x}} = e^{a}$" },
        { n: "At infinity", v: "$\\lim\\limits_{x \\to \\infty}\\dfrac{c}{x^{n}} = 0 \\;(n > 0)$", note: "For a rational function compare the degrees: equal gives the ratio of leading coefficients, top smaller gives 0, top larger gives infinity." },
        { n: "One-sided limits", v: "$\\lim\\limits_{x \\to a}f(x) = L \\iff \\lim\\limits_{x \\to a^{-}}f(x) = \\lim\\limits_{x \\to a^{+}}f(x) = L$" },
        { n: "L'Hôpital's rule", v: "$\\lim\\limits_{x \\to a}\\dfrac{f(x)}{g(x)} = \\lim\\limits_{x \\to a}\\dfrac{f'(x)}{g'(x)}$", note: "Only for the forms $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$. For $1^{\\infty}$, $0^{0}$ and $\\infty^{0}$ take $\\ln$ of the expression first." }
      ]
    },
    {
      h: "Differentiation — the rules",
      items: [
        { n: "From the definition", v: "$f'(x) = \\lim\\limits_{h \\to 0}\\dfrac{f(x + h) - f(x)}{h}$" },
        { n: "Constant and power", v: "$(c)' = 0 \\qquad (x^{n})' = n\\,x^{n-1}$" },
        { n: "Constant multiple and sum", v: "$(cu)' = c\\,u' \\qquad (u \\pm v)' = u' \\pm v'$" },
        { n: "Product rule", v: "$(uv)' = u'v + uv'$" },
        { n: "Quotient rule", v: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^{2}}$" },
        { n: "Chain rule", v: "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$", note: "Differentiate the outside, leave the inside alone, then multiply by the derivative of the inside." },
        { n: "Higher derivatives", v: "$y'' = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)$", note: "Used in the prove-that questions, where you differentiate twice and substitute into the identity." },
        { n: "Parametric form", v: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} \\qquad \\dfrac{d^{2}y}{dx^{2}} = \\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right) \\div \\dfrac{dx}{dt}$" },
        { n: "Implicit form", v: "differentiate both sides, keep a factor $\\dfrac{dy}{dx}$ on every derivative of $y$, then solve for it" }
      ]
    },
    {
      h: "Derivatives of the standard functions",
      items: [
        { n: "Trigonometric", v: "$(\\sin x)' = \\cos x \\quad (\\cos x)' = -\\sin x \\quad (\\tan x)' = \\sec^{2}x$" },
        { n: "The reciprocal three", v: "$(\\cot x)' = -\\csc^{2}x \\quad (\\sec x)' = \\sec x\\tan x \\quad (\\csc x)' = -\\csc x\\cot x$" },
        { n: "Exponential", v: "$(e^{x})' = e^{x} \\qquad (a^{x})' = a^{x}\\ln a$" },
        { n: "Logarithmic", v: "$(\\ln x)' = \\dfrac{1}{x} \\qquad (\\log_{a}x)' = \\dfrac{1}{x\\ln a}$" },
        { n: "Inverse trigonometric", v: "$(\\sin^{-1}x)' = \\dfrac{1}{\\sqrt{1 - x^{2}}} \\quad (\\cos^{-1}x)' = \\dfrac{-1}{\\sqrt{1 - x^{2}}} \\quad (\\tan^{-1}x)' = \\dfrac{1}{1 + x^{2}}$" },
        { n: "The other three inverse", v: "$(\\cot^{-1}x)' = \\dfrac{-1}{1 + x^{2}} \\quad (\\sec^{-1}x)' = \\dfrac{1}{|x|\\sqrt{x^{2} - 1}} \\quad (\\csc^{-1}x)' = \\dfrac{-1}{|x|\\sqrt{x^{2} - 1}}$" },
        { n: "With an inside function", v: "$(\\sin u)' = u'\\cos u \\quad (e^{u})' = u'e^{u} \\quad (\\ln u)' = \\dfrac{u'}{u}$" }
      ]
    },
    {
      h: "Integration — the standard integrals",
      items: [
        { n: "The power formula", v: "$\\displaystyle\\int u^{n}\\,du = \\dfrac{u^{n+1}}{n+1} + C \\quad (n \\neq -1)$" },
        { n: "The logarithmic case", v: "$\\displaystyle\\int \\dfrac{du}{u} = \\ln|u| + C$" },
        { n: "Exponential", v: "$\\displaystyle\\int e^{u}\\,du = e^{u} + C \\qquad \\int a^{u}\\,du = \\dfrac{a^{u}}{\\ln a} + C$" },
        { n: "Trigonometric", v: "$\\displaystyle\\int \\sin u\\,du = -\\cos u + C \\qquad \\int \\cos u\\,du = \\sin u + C$" },
        { n: "The squares", v: "$\\displaystyle\\int \\sec^{2}u\\,du = \\tan u + C \\qquad \\int \\csc^{2}u\\,du = -\\cot u + C$" },
        { n: "The products", v: "$\\displaystyle\\int \\sec u\\tan u\\,du = \\sec u + C \\qquad \\int \\csc u\\cot u\\,du = -\\csc u + C$" },
        { n: "Inverse trigonometric", v: "$\\displaystyle\\int \\dfrac{du}{\\sqrt{1 - u^{2}}} = \\sin^{-1}u + C \\qquad \\int \\dfrac{du}{1 + u^{2}} = \\tan^{-1}u + C$" }
      ]
    },
    {
      h: "Integration — the methods",
      items: [
        { n: "Changing the variable", v: "$\\displaystyle\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du$", note: "Choose $u$ as the inside function, and change $dx$ to $du$ before you integrate. Never mix $x$ and $u$ in one integral." },
        { n: "By parts", v: "$\\displaystyle\\int u\\,dv = uv - \\int v\\,du$", note: "Choose $u$ to be the part that gets simpler when differentiated: the logarithm before the algebraic, the algebraic before the exponential." },
        { n: "Trigonometric substitution", v: "$\\sqrt{a^{2} - x^{2}} \\to x = a\\sin\\theta \\quad \\sqrt{a^{2} + x^{2}} \\to x = a\\tan\\theta \\quad \\sqrt{x^{2} - a^{2}} \\to x = a\\sec\\theta$" },
        { n: "Changing the variable first", v: "$ax^{2} + bx + c = a\\left(x + \\dfrac{b}{2a}\\right)^{2} + k$, then put $u = x + \\dfrac{b}{2a}$", note: "Needed whenever the quadratic inside a root has a linear term, and in a definite integral the limits change with the variable." },
        { n: "Lowering a power", v: "$\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2} \\qquad \\cos^{2}x = \\dfrac{1 + \\cos 2x}{2}$", note: "This is the standard first move on $\\int \\sin^{2}x\\,dx$ and $\\int \\cos^{2}x\\,dx$." },
        { n: "Powers of $\\sin$ and $\\cos$", v: "$\\sin^{m}x\\cos^{n}x$: odd power $\\to$ keep one factor and substitute; both even $\\to$ lower with the double angle", note: "Odd power of $\\sin$: $u = \\cos x$. Odd power of $\\cos$: $u = \\sin x$. Both even: nothing is left for the differential, so lower the powers." },
        { n: "Partial fractions", v: "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$", note: "For a repeated factor use $\\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^{2}}$, and for an irreducible quadratic keep a linear numerator over it." },
        { n: "The definite integral", v: "$\\displaystyle\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$", note: "Any antiderivative $F$ works, because the constant cancels in the subtraction." },
        { n: "Area under a curve", v: "$A = \\displaystyle\\int_{a}^{b} f(x)\\,dx$", note: "When the curve dips below the axis the integral goes negative, so take the absolute value or split the interval." },
        { n: "Area between two curves", v: "$A = \\displaystyle\\int_{a}^{b}\\left[f(x) - g(x)\\right]dx$", note: "The upper curve minus the lower one, and split at any crossing point inside the interval." }
      ]
    },
    {
      h: "Trigonometry",
      items: [
        { n: "Pythagorean identities", v: "$\\sin^{2}x + \\cos^{2}x = 1 \\quad 1 + \\tan^{2}x = \\sec^{2}x \\quad 1 + \\cot^{2}x = \\csc^{2}x$" },
        { n: "The six functions", v: "$\\tan x = \\dfrac{\\sin x}{\\cos x} \\quad \\cot x = \\dfrac{\\cos x}{\\sin x} \\quad \\csc x = \\dfrac{1}{\\sin x} \\quad \\sec x = \\dfrac{1}{\\cos x}$" },
        { n: "Odd and even", v: "$\\sin(-x) = -\\sin x \\quad \\tan(-x) = -\\tan x \\quad \\cos(-x) = \\cos x$" },
        { n: "Double angle", v: "$\\sin 2x = 2\\sin x\\cos x$", note: "and $\\cos 2x = \\cos^{2}x - \\sin^{2}x = 1 - 2\\sin^{2}x = 2\\cos^{2}x - 1$" },
        { n: "Double angle for the tangent", v: "$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^{2}x}$", note: "and $\\tan^{2}x = \\dfrac{1 - \\cos 2x}{1 + \\cos 2x}$" },
        { n: "Half angle", v: "$\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2} \\qquad \\cos^{2}x = \\dfrac{1 + \\cos 2x}{2}$" },
        { n: "Sum and difference", v: "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B \\qquad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$" },
        { n: "Tangent of a sum", v: "$\\tan(A \\pm B) = \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$" },
        { n: "Products to sums", v: "$\\sin A\\cos B = \\dfrac{1}{2}\\left[\\sin(A + B) + \\sin(A - B)\\right]$", note: "and $\\cos A\\cos B = \\dfrac{1}{2}\\left[\\cos(A + B) + \\cos(A - B)\\right]$, $\\sin A\\sin B = \\dfrac{1}{2}\\left[\\cos(A - B) - \\cos(A + B)\\right]$" },
        { n: "The tangent half-angle substitution", v: "$t = \\tan\\dfrac{x}{2} \\Rightarrow \\sin x = \\dfrac{2t}{1 + t^{2}}, \\; \\cos x = \\dfrac{1 - t^{2}}{1 + t^{2}}$" },
        { n: "The standard angles", v: "at $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$: $\\sin$ gives $0, \\dfrac{1}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{3}}{2}, 1$, and $\\cos$ gives the same list backwards", note: "$\\tan$ gives $0, \\dfrac{1}{\\sqrt{3}}, 1, \\sqrt{3}$, and is undefined at $90^\\circ$." },
        { n: "Inverse trigonometric functions", v: "$\\sin^{-1}: [-1,1] \\to \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] \\quad \\cos^{-1}: [-1,1] \\to [0, \\pi] \\quad \\tan^{-1}: \\mathbb{R} \\to \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$", note: "$\\sin^{-1}x$ is an angle, not $\\dfrac{1}{\\sin x}$" }
      ]
    },
    {
      h: "Algebra — determinants and Cramer's rule",
      items: [
        { n: "Order two", v: "$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc$" },
        { n: "Order three", v: "$\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$", note: "The signs of the first row are $+$, $-$, $+$." },
        { n: "Cramer for two unknowns", v: "$ax + by = c_{1}, \\; dx + ey = c_{2} \\Rightarrow x = \\dfrac{\\Delta_{x}}{\\Delta}, \\; y = \\dfrac{\\Delta_{y}}{\\Delta}$", note: "$\\Delta$ is the coefficient determinant, and $\\Delta_{x}$ is $\\Delta$ with the $x$ column replaced by the constants." },
        { n: "Cramer for three unknowns", v: "$x = \\dfrac{\\Delta_{x}}{\\Delta} \\quad y = \\dfrac{\\Delta_{y}}{\\Delta} \\quad z = \\dfrac{\\Delta_{z}}{\\Delta}$" },
        { n: "When it fails", v: "$\\Delta = 0$", note: "Then the system has either no solution or infinitely many, and Cramer's rule cannot be used." }
      ]
    },
    {
      h: "Theory of equations",
      items: [
        { n: "The cubic", v: "$ax^{3} + bx^{2} + cx + d = 0$", note: "$\\alpha + \\beta + \\gamma = -\\dfrac{b}{a}$, $\\;\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\dfrac{c}{a}$, $\\;\\alpha\\beta\\gamma = -\\dfrac{d}{a}$" },
        { n: "The quartic", v: "$ax^{4} + bx^{3} + cx^{2} + dx + e = 0$", note: "sum $= -\\dfrac{b}{a}$, pairwise sum $= \\dfrac{c}{a}$, triple sum $= -\\dfrac{d}{a}$, product $= \\dfrac{e}{a}$" },
        { n: "Roots in arithmetic progression", v: "$\\alpha - d,\\; \\alpha,\\; \\alpha + d$", note: "Their sum is $3\\alpha$, which finds $\\alpha$ at once." },
        { n: "Roots in geometric progression", v: "$\\dfrac{\\alpha}{r},\\; \\alpha,\\; \\alpha r$", note: "Their product is $\\alpha^{3}$, which finds $\\alpha$ at once." },
        { n: "A repeated root", v: "if two roots are equal, write them $\\alpha, \\alpha, \\gamma$", note: "and use the sum to relate $\\alpha$ and $\\gamma$ before using the product." },
        { n: "Complex roots", v: "if $a + bi$ is a root of a polynomial with real coefficients, then $a - bi$ is a root too" },
        { n: "The identity worth knowing", v: "$\\alpha^{3} + \\beta^{3} + \\gamma^{3} - 3\\alpha\\beta\\gamma = (\\alpha + \\beta + \\gamma)(\\alpha^{2} + \\beta^{2} + \\gamma^{2} - \\alpha\\beta - \\beta\\gamma - \\gamma\\alpha)$" }
      ]
    },
    {
      h: "Analytic geometry — the line",
      items: [
        { n: "Distance between two points", v: "$AB = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$" },
        { n: "Slope", v: "$m = \\dfrac{y_{2} - y_{1}}{x_{2} - x_{1}}$" },
        { n: "Forms of the line", v: "$y - y_{1} = m(x - x_{1}) \\quad y = mx + c \\quad \\dfrac{x}{a} + \\dfrac{y}{b} = 1 \\quad ax + by + c = 0$" },
        { n: "Parallel and perpendicular", v: "$m_{1} = m_{2} \\qquad m_{1}m_{2} = -1$" },
        { n: "Distance from a point to a line", v: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$" },
        { n: "A pair of lines", v: "$ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$", note: "represents a pair of lines exactly when $\\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0$." },
        { n: "The angle between them", v: "$\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{a + b}$", note: "Parallel when $h^{2} = ab$, perpendicular when $a + b = 0$." },
        { n: "Distance between parallel lines", v: "$d = \\dfrac{|c_{1} - c_{2}|}{\\sqrt{a^{2} + b^{2}}}$", note: "for $ax + by + c_{1} = 0$ and $ax + by + c_{2} = 0$." }
      ]
    },
    {
      h: "Analytic geometry — the circle and the conics",
      items: [
        { n: "The circle", v: "$(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$" },
        { n: "General form", v: "$x^{2} + y^{2} + 2gx + 2fy + c = 0$", note: "centre $(-g, -f)$ and radius $\\sqrt{g^{2} + f^{2} - c}$. If the leading coefficient is not 1, divide first." },
        { n: "Tangency of a line and a circle", v: "$d(\\text{centre}, \\text{line}) = r$", note: "This is the condition behind every find-$k$ question." },
        { n: "The parabola", v: "$y^{2} = 4ax$: vertex $(0,0)$, focus $(a, 0)$, directrix $x = -a$, axis $y = 0$, latus rectum $4a$" },
        { n: "The other three", v: "$y^{2} = -4ax$: focus $(-a, 0)$, directrix $x = a$; $x^{2} = 4ay$: focus $(0, a)$, directrix $y = -a$; $x^{2} = -4ay$: focus $(0, -a)$, directrix $y = a$" },
        { n: "The ellipse", v: "$\\dfrac{x^{2}}{a^{2}} + \\dfrac{y^{2}}{b^{2}} = 1 \\; (a > b)$", note: "vertices $(\\pm a, 0)$, foci $(\\pm ae, 0)$ with $b^{2} = a^{2}(1 - e^{2})$, directrices $x = \\pm \\dfrac{a}{e}$, major axis $2a$, minor axis $2b$." },
        { n: "Which conic is it", v: "line: no squares; pair of lines: $x^{2}$, $xy$, $y^{2}$; circle: equal $x^{2}$ and $y^{2}$ with no $xy$; parabola: only one of $x^{2}$, $y^{2}$; ellipse: unequal $x^{2}$ and $y^{2}$ of the same sign" }
      ]
    }
  ];

  window.renderFormulaPage = function (main, api) {
    var el = api.el, fmt = api.fmt;
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">The rule book</span><h1>Formulas and constants</h1>' +
      '<div class="en">Every rule of the course</div>' +
      '<p>Every rule that the explanations and the questions lean on, grouped by chapter, on one page. Read it before the exam and again the morning of it.</p>' +
      '<p class="ar-inline" dir="rtl" lang="ar">كل قوانين المنهج مجمعة في صفحة واحدة، مرتبة حسب الفصل. راجعها قبل الامتحان.</p>';
    main.appendChild(head);

    var body = el("section", "ch-body");
    GROUPS.forEach(function (g) {
      var gh = el("div", "fgroup-h", fmt(g.h));
      gh.id = "fgroup-" + String(g.h).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      body.appendChild(gh);
      var grid = el("div", "fgrid");
      g.items.forEach(function (it) {
        var card = el("div", "fitem");
        card.appendChild(el("b", null, fmt(it.n)));
        card.appendChild(el("div", "fx", fmt(it.v)));
        if (it.note) card.appendChild(el("p", null, fmt(it.note)));
        grid.appendChild(card);
      });
      body.appendChild(grid);
    });
    var TR = window.STRUCTURE && window.STRUCTURE.trigReference;
    if (TR && api.renderBlocks && api.chapterById) {
      var ch = api.chapterById(TR.ch);
      if (ch) {
        var tblocks = [];
        TR.ranges.forEach(function (r) { tblocks = tblocks.concat(ch.blocks.slice(r[0], r[1] + 1)); });
        var det = el("details", "fmore");
        det.id = "fgroup-trigonometry-in-full";
        det.appendChild(el("summary", null, "The trigonometry in full: the identities, where each one comes from, and worked examples"));
        det.appendChild(api.renderBlocks(tblocks.map(api.stripNum || function (b) { return b; })));
        body.appendChild(det);
      }
    }
    if (TR && TR.quiz && api.buildQuiz && api.topicQuestions) {
      var tq = api.topicQuestions({ quiz: [TR.quiz] });
      if (tq.length) body.appendChild(api.buildQuiz(tq, "Questions on the trigonometric identities", {
        note: "Choose one answer; the correction appears immediately with the reason. Your answers are saved on this device."
      }));
    }
    main.appendChild(body);
    if (api.appendNavGrid) api.appendNavGrid("formulas");
  };
})();
