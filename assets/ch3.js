window.CONTENT.chapters.push({
  id: "ch3",
  num: "Chapter 3",
  title: "Parametric differentiation",
  en: "Parametric differentiation",
  summary: "When x and y are both given in terms of a parameter t, the derivative is $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$. This chapter does the first derivative that way, then the second derivative, then implicit differentiation done twice, and finishes with the proof questions where a given y has to satisfy a differential equation.",
  blocks: [
    { t: "h", x: "1) What a parametric curve is" },
    {
      t: "p",
      x: "Sometimes $x$ and $y$ are not given to us as $y = f(x)$. Both are given in terms of a third variable, the parameter $t$:"
    },
    { t: "f", x: "$x = g(t), \\qquad y = f(t)$" },
    {
      t: "p",
      x: "Each value of $t$ produces one point $(x, y)$, and as $t$ runs through its values the point traces out the curve. Nothing about the curve has changed; only the way we describe it has."
    },
    {
      t: "ex",
      title: "Example 3.1 (the circle)",
      lines: [
        "Take $x = \\cos t$ and $y = \\sin t$.",
        "Then $x^2 + y^2 = \\cos^2 t + \\sin^2 t = 1$, so every point is on the unit circle.",
        "At $t = 0$: $(1, 0)$. At $t = \\dfrac{\\pi}{2}$: $(0, 1)$. At $t = \\pi$: $(-1, 0)$.",
        "So this one pair of equations draws the whole circle, and $t$ is simply the angle."
      ]
    },
    {
      t: "ex",
      title: "Example 3.2 (the parabola)",
      lines: [
        "Take $x = t^2$ and $y = 2t$.",
        "From the second equation $t = \\dfrac{y}{2}$, and substituting into the first gives $x = \\dfrac{y^2}{4}$, that is $y^2 = 4x$.",
        "So these two equations are the parabola $y^2 = 4x$ written in parametric form."
      ]
    },
    {
      t: "ar",
      x: [
        "أحيانًا لا تُعطى العلاقة على الصورة y = f(x)، بل يُعطى كل من x و y بدلالة متغير ثالث t يسمى البارامتر: x = g(t) و y = f(t). كل قيمة لـ t تعطي نقطة واحدة (x, y)، وعندما تتغير t ترسم النقطة المنحنى.",
        "مثال: x = cos t و y = sin t تعطي الدائرة x² + y² = 1، لأن cos² t + sin² t = 1. ومثال آخر: x = t² و y = 2t تعطي القطع المكافئ y² = 4x، لأن t = y ÷ 2 وبالتعويض x = y² ÷ 4.",
        "المنحنى نفسه لم يتغير، الذي تغير هو طريقة وصفه فقط."
      ]
    },
    { t: "h", x: "2) The first derivative: dy/dx from dy/dt and dx/dt" },
    {
      t: "p",
      x: "The chain rule gives the whole method in one line. If $y$ is a function of $t$ and $t$ is a function of $x$, then $\\dfrac{dy}{dx} = \\dfrac{dy}{dt}\\cdot\\dfrac{dt}{dx}$, and $\\dfrac{dt}{dx}$ is the reciprocal of $\\dfrac{dx}{dt}$. So:"
    },
    {
      t: "f",
      x: "$\\dfrac{dy}{dx} = \\dfrac{\\dfrac{dy}{dt}}{\\dfrac{dx}{dt}}, \\qquad \\text{provided } \\dfrac{dx}{dt} \\neq 0$"
    },
    {
      t: "note",
      x: "Differentiate $y$ with respect to $t$, differentiate $x$ with respect to $t$, then divide the first by the second. The answer usually still contains $t$, and that is correct: the slope of a parametric curve is a function of the parameter, not of $x$."
    },
    {
      t: "p",
      x: "Where $\\dfrac{dx}{dt} = 0$ the fraction has a zero on the bottom, and the tangent there is vertical. Where $\\dfrac{dy}{dt} = 0$ the tangent is horizontal."
    },
    {
      t: "ex",
      title: "Example 3.3 (from his sheet)",
      lines: [
        "Find $\\dfrac{dy}{dx}$ if $y = \\sin t$ and $x = \\cos^2 t$.",
        "$\\dfrac{dy}{dt} = \\cos t$.",
        "$\\dfrac{dx}{dt} = 2\\cos t\\cdot(-\\sin t) = -2\\sin t\\cos t$.",
        "$\\dfrac{dy}{dx} = \\dfrac{\\cos t}{-2\\sin t\\cos t} = -\\dfrac{1}{2\\sin t} = -\\dfrac{1}{2}\\csc t$.",
        "Since $y = \\sin t$, the answer can also be written $\\dfrac{dy}{dx} = -\\dfrac{1}{2y}$."
      ]
    },
    {
      t: "ex",
      title: "Example 3.4 (from his sheet)",
      lines: [
        "Find $\\dfrac{dy}{dx}$ if $y = \\sin^{-1} t$ and $x = \\sqrt{1 - t^2}$.",
        "$\\dfrac{dy}{dt} = \\dfrac{1}{\\sqrt{1 - t^2}}$.",
        "$\\dfrac{dx}{dt} = \\dfrac{-2t}{2\\sqrt{1 - t^2}} = \\dfrac{-t}{\\sqrt{1 - t^2}}$.",
        "$\\dfrac{dy}{dx} = \\dfrac{1}{\\sqrt{1 - t^2}} \\div \\dfrac{-t}{\\sqrt{1 - t^2}} = -\\dfrac{1}{t}$."
      ]
    },
    {
      t: "ar",
      x: [
        "قاعدة السلسلة تعطي الطريقة كلها في سطر واحد: dy ÷ dx = (dy ÷ dt) × (dt ÷ dx)، ومقلوب dx ÷ dt هو dt ÷ dx، ولذلك dy ÷ dx = (dy ÷ dt) ÷ (dx ÷ dt) بشرط أن dx ÷ dt لا تساوي صفرًا.",
        "اشتق y بالنسبة لـ t، ثم اشتق x بالنسبة لـ t، ثم اقسم الأولى على الثانية. الإجابة عادة تبقى فيها t، وهذا صحيح: ميل المنحنى البارامتري دالة في البارامتر لا في x.",
        "عندما dx ÷ dt = 0 يكون المماس رأسيًا، وعندما dy ÷ dt = 0 يكون المماس أفقيًا."
      ]
    },
    { t: "h", x: "3) The curves worth knowing by heart" },
    {
      t: "p",
      x: "These come up again and again in the questions, and their derivatives are worth being able to write straight away:"
    },
    {
      t: "table",
      head: ["Curve", "Parametric form", "$\\dfrac{dy}{dx}$"],
      rows: [
        ["Circle", "$x = a\\cos t,\\; y = a\\sin t$", "$-\\cot t$"],
        ["Ellipse", "$x = a\\cos t,\\; y = b\\sin t$", "$-\\dfrac{b}{a}\\cot t$"],
        ["Parabola", "$x = at^2,\\; y = 2at$", "$\\dfrac{1}{t}$"],
        ["Line through the origin", "$x = t,\\; y = mt$", "$m$"]
      ]
    },
    {
      t: "p",
      x: "Each one is checked the same way. For the parabola: $\\dfrac{dy}{dt} = 2a$ and $\\dfrac{dx}{dt} = 2at$, so $\\dfrac{dy}{dx} = \\dfrac{2a}{2at} = \\dfrac{1}{t}$."
    },
    { t: "h", x: "4) The second derivative" },
    {
      t: "p",
      x: "The first derivative came out as a function of $t$. To differentiate it again with respect to $x$, differentiate it with respect to $t$ and divide once more by $\\dfrac{dx}{dt}$:"
    },
    {
      t: "f",
      x: "$\\dfrac{d^2y}{dx^2} = \\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{\\dfrac{dx}{dt}}$"
    },
    {
      t: "note",
      x: "The mistake that costs marks here is writing $\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y/dt^2}{d^2x/dt^2}$. That is not the second derivative. The rule above is the only correct one: differentiate $\\dfrac{dy}{dx}$ with respect to $t$, then divide by $\\dfrac{dx}{dt}$ once."
    },
    {
      t: "ex",
      title: "Example 3.5 (from his sheet)",
      lines: [
        "If $x = \\cos\\left(\\dfrac{t}{t+1}\\right)$ and $y = \\sin\\left(\\dfrac{t}{t+1}\\right)$, prove that $y'' = -\\dfrac{1}{y^3}$.",
        "Put $u = \\dfrac{t}{t+1}$, so $\\dfrac{du}{dt} = \\dfrac{(t+1) - t}{(t+1)^2} = \\dfrac{1}{(t+1)^2}$.",
        "$\\dfrac{dy}{dt} = \\cos u\\cdot\\dfrac{1}{(t+1)^2}$ and $\\dfrac{dx}{dt} = -\\sin u\\cdot\\dfrac{1}{(t+1)^2}$.",
        "$y' = \\dfrac{dy}{dx} = \\dfrac{\\cos u}{-\\sin u} = -\\cot u$.",
        "Now differentiate $y'$ with respect to $t$: $\\dfrac{d}{dt}(-\\cot u) = \\csc^2 u\\cdot\\dfrac{du}{dt}$.",
        "$y'' = \\dfrac{\\csc^2 u\\cdot\\dfrac{du}{dt}}{-\\sin u\\cdot\\dfrac{du}{dt}} = -\\dfrac{\\csc^2 u}{\\sin u} = -\\dfrac{1}{\\sin^3 u} = -\\dfrac{1}{y^3}$."
      ]
    },
    {
      t: "ex",
      title: "Example 3.6 (from his sheet)",
      lines: [
        "If $x = \\sec\\sqrt{t}$ and $y = \\tan^2\\sqrt{t}$, prove that $y'' = 2$.",
        "The quick way: $\\sec^2\\sqrt{t} = 1 + \\tan^2\\sqrt{t}$, that is $x^2 = 1 + y$, so $y = x^2 - 1$.",
        "Then $\\dfrac{dy}{dx} = 2x$ and $\\dfrac{d^2y}{dx^2} = 2$.",
        "The slow way gives the same thing: $\\dfrac{dx}{dt} = \\sec\\sqrt{t}\\tan\\sqrt{t}\\cdot\\dfrac{1}{2\\sqrt{t}}$ and $\\dfrac{dy}{dt} = 2\\tan\\sqrt{t}\\sec^2\\sqrt{t}\\cdot\\dfrac{1}{2\\sqrt{t}}$, so $\\dfrac{dy}{dx} = \\dfrac{2\\tan\\sqrt{t}\\sec^2\\sqrt{t}}{\\sec\\sqrt{t}\\tan\\sqrt{t}} = 2\\sec\\sqrt{t} = 2x$."
      ]
    },
    {
      t: "ar",
      x: [
        "المشتقة الأولى خرجت دالة في t، وللحصول على المشتقة الثانية بالنسبة لـ x: اشتق dy ÷ dx بالنسبة لـ t، ثم اقسم مرة أخرى على dx ÷ dt.",
        "الغلط الشائع هو كتابة d²y ÷ dx² = (d²y ÷ dt²) ÷ (d²x ÷ dt²)، وهذا غير صحيح. القاعدة الصحيحة هي المذكورة فوق: اشتق dy ÷ dx بالنسبة لـ t ثم اقسم على dx ÷ dt مرة واحدة.",
        "في مثال الدائرة x = cos u و y = sin u مع u = t ÷ (t+1) وجدنا y′ = −cot u، ثم y″ = −csc² u ÷ sin u = −1 ÷ sin³ u = −1 ÷ y³."
      ]
    },
    { t: "h", x: "5) Implicit differentiation, done twice" },
    {
      t: "p",
      x: "When the relation between $x$ and $y$ is not solved for either of them, differentiate the whole equation term by term with respect to $x$, remembering that $y$ is a function of $x$. Doing it a second time means differentiating the first result again, and this time $y'$ itself appears as a product."
    },
    {
      t: "ex",
      title: "Example 3.7 (from his sheet)",
      lines: [
        "If $x^2 + y^2 = 1$, find $y'$ and then $y''$, and prove that $y^3y'' = -1$.",
        "Differentiate once: $2x + 2yy' = 0$, so $y' = -\\dfrac{x}{y}$.",
        "Differentiate again: $2 + 2(y')^2 + 2yy'' = 0$, that is $yy'' + (y')^2 = -1$.",
        "Substitute $y' = -\\dfrac{x}{y}$: $yy'' + \\dfrac{x^2}{y^2} = -1$.",
        "Multiply by $y^2$: $y^3y'' + x^2 = -y^2$, so $y^3y'' = -(x^2 + y^2) = -1$, using the original equation."
      ]
    },
    {
      t: "ar",
      x: [
        "لو كانت العلاقة بين x و y غير محلولة لأحدهما، اشتق المعادلة كلها حدًّا حدًّا بالنسبة لـ x مع اعتبار أن y دالة في x.",
        "وللمشتقة الثانية اشتق الناتج الأول مرة أخرى، وهنا تظهر y′ نفسها كحاصل ضرب، فتعوض بقيمتها من الخطوة الأولى.",
        "في المثال: من x² + y² = 1 نحصل على y′ = −x ÷ y، وبالاشتقاق مرة أخرى yy″ + (y′)² = −1، وبالتعويض والضرب في y² نحصل على y³y″ = −1."
      ]
    },
    { t: "h", x: "6) Proving a differential equation" },
    {
      t: "p",
      x: "The exam favourite. You are given $y$, and asked to prove it satisfies a differential equation of the second order. The method never changes:"
    },
    {
      t: "p",
      x: "Differentiate once. If a square root appears, isolate it or square the whole equation before differentiating again, so that no derivative of a root is left over. Then differentiate the second time and substitute both $y'$ and $y''$ into the equation you were given, and show it collapses to zero."
    },
    {
      t: "ex",
      title: "Example 3.8 (from his sheet)",
      lines: [
        "If $y = \\cos(m\\sin^{-1}x)$, prove that $(1 - x^2)y'' - xy' + m^2y = 0$.",
        "$y' = -\\sin(m\\sin^{-1}x)\\cdot m\\cdot\\dfrac{1}{\\sqrt{1 - x^2}}$.",
        "Multiply by $\\sqrt{1 - x^2}$: $\\sqrt{1 - x^2}\\,y' = -m\\sin(m\\sin^{-1}x)$.",
        "Differentiate this line with respect to $x$: $\\dfrac{-x}{\\sqrt{1 - x^2}}y' + \\sqrt{1 - x^2}\\,y'' = -m\\cos(m\\sin^{-1}x)\\cdot\\dfrac{m}{\\sqrt{1 - x^2}}$.",
        "Multiply through by $\\sqrt{1 - x^2}$: $-xy' + (1 - x^2)y'' = -m^2\\cos(m\\sin^{-1}x) = -m^2y$.",
        "So $(1 - x^2)y'' - xy' + m^2y = 0$."
      ]
    },
    {
      t: "ex",
      title: "Example 3.9 (from his sheet)",
      lines: [
        "If $y = (\\sin^{-1}x)^2$, prove that $(1 - x^2)y'' - xy' = 2$.",
        "$y' = 2\\sin^{-1}x\\cdot\\dfrac{1}{\\sqrt{1 - x^2}}$.",
        "Multiply by $\\sqrt{1 - x^2}$: $\\sqrt{1 - x^2}\\,y' = 2\\sin^{-1}x$.",
        "Differentiate: $\\dfrac{-x}{\\sqrt{1 - x^2}}y' + \\sqrt{1 - x^2}\\,y'' = \\dfrac{2}{\\sqrt{1 - x^2}}$.",
        "Multiply through by $\\sqrt{1 - x^2}$: $-xy' + (1 - x^2)y'' = 2$.",
        "So $(1 - x^2)y'' - xy' = 2$."
      ]
    },
    {
      t: "ex",
      title: "Example 3.10 (from his sheet)",
      lines: [
        "If $y = \\left(x + \\sqrt{1 + x^2}\\right)^2$, prove that $(1 + x^2)y'' + xy' - 4y = 0$.",
        "$y' = 2\\left(x + \\sqrt{1 + x^2}\\right)\\left(1 + \\dfrac{x}{\\sqrt{1 + x^2}}\\right) = 2\\left(x + \\sqrt{1 + x^2}\\right)\\cdot\\dfrac{\\sqrt{1 + x^2} + x}{\\sqrt{1 + x^2}}$.",
        "So $y' = \\dfrac{2\\left(x + \\sqrt{1 + x^2}\\right)^2}{\\sqrt{1 + x^2}} = \\dfrac{2y}{\\sqrt{1 + x^2}}$.",
        "Multiply by $\\sqrt{1 + x^2}$: $\\sqrt{1 + x^2}\\,y' = 2y$.",
        "Differentiate: $\\dfrac{x}{\\sqrt{1 + x^2}}y' + \\sqrt{1 + x^2}\\,y'' = 2y'$.",
        "Multiply through by $\\sqrt{1 + x^2}$: $xy' + (1 + x^2)y'' = 2\\sqrt{1 + x^2}\\,y' = 2\\cdot 2y = 4y$.",
        "So $(1 + x^2)y'' + xy' - 4y = 0$."
      ]
    },
    {
      t: "ar",
      x: [
        "هذا النوع هو الأكثر تكرارًا في الامتحان: يُعطى y ويُطلب إثبات أنه يحقق معادلة تفاضلية من الرتبة الثانية. والخطوات لا تتغير أبدًا.",
        "اشتق مرة واحدة. إذا ظهر جذر تربيعي، اعزل الجذر أو اضرب المعادلة كلها فيه قبل الاشتقاق الثاني حتى لا يبقى مشتق لجذر. ثم اشتق المرة الثانية وعوّض بـ y′ و y″ في المعادلة المطلوبة، وأثبت أنها تصبح صفرًا.",
        "في المثال الأول: y = cos(m sin⁻¹ x)، نضرب في الجذر ثم نشتق فنصل إلى (1 − x²)y″ − x y′ = −m² y، أي أن الطرف الأيسر كله صفر.",
        "وفي مثال y = (x + √(1 + x²))² نجد y′ = 2y ÷ √(1 + x²)، ثم نضرب في الجذر ونشتق فنصل إلى (1 + x²)y″ + x y′ = 4y."
      ]
    },
    { t: "h", x: "7) The steps in order" },
    {
      t: "p",
      x: "For any parametric question: differentiate $x$ and $y$ with respect to $t$ separately, divide, and simplify before substituting any value of $t$. For a second derivative, remember that you differentiate $\\dfrac{dy}{dx}$ with respect to $t$ and divide by $\\dfrac{dx}{dt}$ once more. For the proof questions, remove the roots early: a square root that survives into the second derivative is what makes the algebra look impossible."
    },
    {
      t: "note",
      x: "Every example on this page is from his own parametric sheet, and each one has been differentiated again independently to check the result before it went up."
    }
  ]
});
