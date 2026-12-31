/* The four sections of the course list, and the topic each block of the
   chapter files belongs to. Content stays in ch1..ch12.js and quizzes.js;
   this file only says which part of them opens where.
   parts:  {ch:"ch5", from:3, to:12}  a run of blocks from a chapter file
           {blocks:[ ... ]}           content written for this topic
   quiz:   {ch:"ch5", qs:[3,4,5]}     question indices from quizzes.js
   Topics that are not lines on his list (limits, the trigonometric identities,
   the second derivative, the ellipse and the hyperbola) sit inside the section
   that needs them.                                                          */
window.STRUCTURE = {
  "sections": [
    {
      "id": "diff",
      "en": "Differentiation",
      "ar": "التفاضل",
      "lede": "Limits, the derivative and every rule for finding it, the trigonometry the rules need, and L'Hôpital.",
      "topics": [
        {
          "id": "x-limits",
          "en": "Limits",
          "ar": "النهايات",
          "intro": "The limits the derivative and L'Hôpital rest on: substitution, the seven indeterminate forms, factoring, rationalising, limits at infinity and the trigonometric and $e$ limits.",
          "videoCh": "ch1",
          "parts": [
            {
              "ch": "ch1",
              "from": 0,
              "to": 41
            }
          ],
          "quiz": [
            {
              "ch": "ch1",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9
              ]
            }
          ]
        },
        {
          "id": "diff-basic",
          "en": "Basic rules",
          "ar": "قواعد الاشتقاق",
          "intro": "The derivative as a limit, then the rules that come out of it: constant, power, constant multiple, sum, product, quotient and the chain rule, with worked examples on each.",
          "videoCh": "ch2",
          "parts": [
            {
              "ch": "ch2",
              "from": 0,
              "to": 9
            },
            {
              "ch": "ch2",
              "from": 13,
              "to": 16
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                0,
                4,
                5,
                9,
                11
              ]
            }
          ]
        },
        {
          "id": "x-trig",
          "en": "Trigonometric identities",
          "ar": "المتطابقات المثلثية",
          "intro": "The identities, the sum and difference formulas, the double and half angle forms, product to sum, the inverse functions and the standard angles. Every differentiation and integration question uses them.",
          "videoCh": "ch12",
          "parts": [
            {
              "ch": "ch12",
              "from": 0,
              "to": 46
            },
            {
              "ch": "ch12",
              "from": 59,
              "to": 65
            }
          ],
          "quiz": [
            {
              "ch": "ch12",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                14,
                15
              ]
            }
          ]
        },
        {
          "id": "diff-trig",
          "en": "Trigonometric differentiation",
          "ar": "اشتقاق الدوال المثلثية",
          "intro": "The six trigonometric functions and their derivatives, and the chain rule applied to them.",
          "parts": [
            {
              "t": "table",
              "head": [
                "Function",
                "Derivative",
                "Function",
                "Derivative"
              ],
              "rows": [
                [
                  "$\\sin x$",
                  "$\\cos x$",
                  "$\\cos x$",
                  "$-\\sin x$"
                ],
                [
                  "$\\tan x$",
                  "$\\sec^{2}x$",
                  "$\\cot x$",
                  "$-\\csc^{2}x$"
                ],
                [
                  "$\\sec x$",
                  "$\\sec x\\tan x$",
                  "$\\csc x$",
                  "$-\\csc x\\cot x$"
                ]
              ]
            },
            {
              "t": "note",
              "x": "The derivative of every \"co-\" function takes a minus sign. And because the angle is usually a function of $x$ rather than $x$ itself, the chain rule decides the answer: the derivative of $\\sin(3x)$ is $3\\cos(3x)$, not $\\cos(3x)$."
            },
            {
              "t": "ex",
              "title": "Example (the trigonometric functions with the chain rule)",
              "lines": [
                "= $y = \\cos(3x^2) \\Rightarrow y' = -\\sin(3x^2)\\cdot 6x = -6x\\sin(3x^2)$",
                "= $y = \\sec(2x) \\Rightarrow y' = \\sec(2x)\\tan(2x)\\cdot 2 = 2\\sec(2x)\\tan(2x)$",
                "= $y = \\tan(x^2) \\Rightarrow y' = \\sec^2(x^2)\\cdot 2x = 2x\\sec^2(x^2)$"
              ]
            },
            {
              "ch": "ch2",
              "from": 17,
              "to": 17
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                1,
                8,
                14
              ]
            }
          ]
        },
        {
          "id": "diff-invtrig",
          "en": "Inverse trigonometric",
          "ar": "الدوال المثلثية العكسية",
          "intro": "All six inverse trigonometric functions, their derivatives, the sign pattern, and the chain rule inside them.",
          "parts": [
            {
              "ch": "ch2",
              "from": 18,
              "to": 24
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                12,
                13
              ]
            },
            {
              "ch": "ch12",
              "qs": [
                10
              ]
            }
          ]
        },
        {
          "id": "diff-explog",
          "en": "Exponential and logarithmic",
          "ar": "الأسية واللوغاريتمية",
          "intro": "$e^{x}$, $a^{x}$, $\\ln x$ and $\\log_a x$, then logarithmic differentiation for the case where the variable sits in the exponent.",
          "parts": [
            {
              "t": "table",
              "head": [
                "Function",
                "Derivative",
                "With an inside function",
                "Derivative"
              ],
              "rows": [
                [
                  "$e^{x}$",
                  "$e^{x}$",
                  "$e^{u}$",
                  "$u'e^{u}$"
                ],
                [
                  "$a^{x}$",
                  "$a^{x}\\ln a$",
                  "$a^{u}$",
                  "$u'a^{u}\\ln a$"
                ],
                [
                  "$\\ln x$",
                  "$\\dfrac{1}{x}$",
                  "$\\ln u$",
                  "$\\dfrac{u'}{u}$"
                ],
                [
                  "$\\log_a x$",
                  "$\\dfrac{1}{x\\ln a}$",
                  "$\\log_a u$",
                  "$\\dfrac{u'}{u\\ln a}$"
                ]
              ]
            },
            {
              "t": "ex",
              "title": "Example (exponential and logarithmic with the chain rule)",
              "lines": [
                "= $y = 2^{x} \\Rightarrow y' = 2^{x}\\ln 2$",
                "= $y = \\log_3(x^2 + 1) \\Rightarrow y' = \\dfrac{2x}{(x^2 + 1)\\ln 3}$",
                "= $y = x^2e^{-x} \\Rightarrow y' = 2xe^{-x} - x^2e^{-x} = e^{-x}\\left(2x - x^2\\right)$",
                "= $y = \\ln\\dfrac{x}{1 + x} = \\ln x - \\ln(1 + x) \\Rightarrow y' = \\dfrac{1}{x} - \\dfrac{1}{1 + x} = \\dfrac{1}{x(1 + x)}$"
              ]
            },
            {
              "ch": "ch2",
              "from": 30,
              "to": 32
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                2,
                3,
                6
              ]
            }
          ]
        },
        {
          "id": "diff-implicit",
          "en": "Implicit differentiation",
          "ar": "الاشتقاق الضمني",
          "intro": "When $y$ is not given on its own but mixed with $x$ inside one equation: differentiate both sides, keep a factor $\\dfrac{dy}{dx}$ on every derivative of $y$, and solve for it.",
          "parts": [
            {
              "ch": "ch2",
              "from": 25,
              "to": 29
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                7
              ]
            }
          ]
        },
        {
          "id": "x-secondderiv",
          "en": "The second derivative",
          "ar": "المشتقة الثانية",
          "intro": "Differentiating twice, and the prove-that questions that follow: differentiate twice, substitute into the left-hand side and simplify until it collapses.",
          "parts": [
            {
              "ch": "ch2",
              "from": 33,
              "to": 36
            }
          ],
          "quiz": [
            {
              "ch": "ch2",
              "qs": [
                10
              ]
            }
          ]
        },
        {
          "id": "diff-parametric",
          "en": "Parametric differentiation",
          "ar": "الاشتقاق البارامتري",
          "intro": "$x$ and $y$ both written in terms of $t$: the first derivative, the second derivative, implicit relations done twice, and the prove-that questions that follow from them.",
          "videoCh": "ch3",
          "parts": [
            {
              "ch": "ch3",
              "from": 0,
              "to": 39
            }
          ],
          "quiz": [
            {
              "ch": "ch3",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        },
        {
          "id": "diff-lhopital",
          "en": "L'Hôpital's rule",
          "ar": "قاعدة لوبيتال",
          "intro": "The rule, the seven indeterminate forms, and every case worked: the straight applications, the double application, $\\infty - \\infty$, $0 \\times \\infty$ and the exponent forms.",
          "videoCh": "ch4",
          "parts": [
            {
              "ch": "ch4",
              "from": 0,
              "to": 38
            }
          ],
          "quiz": [
            {
              "ch": "ch4",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "int",
      "en": "Integration",
      "ar": "التكامل",
      "lede": "The standard integrals, then every method on the course list, with the order to try them in.",
      "topics": [
        {
          "id": "int-basic",
          "en": "Basic rules",
          "ar": "قواعد التكامل",
          "intro": "The table of standard integrals to memorise, substitution as the first method to try, and the order that decides which method a question wants.",
          "videoCh": "ch5",
          "parts": [
            {
              "ch": "ch5",
              "from": 0,
              "to": 12
            },
            {
              "ch": "ch5",
              "from": 63,
              "to": 63
            },
            {
              "t": "p",
              "x": "The order that saves the most time: look for a substitution whose derivative is already present; if the integrand is a power of $\\tan$ and $\\sec$ (or $\\cot$ and $\\csc$), use the pattern in Trigonometric integrals; if it is a power of $\\sin$ and $\\cos$, odd powers go by substitution and even powers by the double-angle formula (Trigonometric powers); if the integrand is a product of two different kinds of function, use by parts; if it is a rational function, use partial fractions, dividing first when the top is not smaller than the bottom; if a square root of a quadratic appears, complete the square and then choose between a standard form and a trigonometric substitution. Expanding or simplifying first is always allowed, and often turns a hard-looking integral into a table entry."
            },
            {
              "ch": "ch5",
              "from": 65,
              "to": 65
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                10,
                11,
                12,
                13
              ]
            }
          ]
        },
        {
          "id": "int-trig",
          "en": "Integration of trigonometric functions",
          "ar": "تكامل الدوال المثلثية",
          "intro": "The standard trigonometric integrals, then powers of $\\tan$ and $\\sec$ (and the mirror pair $\\cot$ and $\\csc$): which factor to keep and what to turn the rest into.",
          "parts": [
            {
              "ch": "ch5",
              "from": 35,
              "to": 41
            },
            {
              "ch": "ch12",
              "from": 53,
              "to": 58
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                0,
                1,
                2
              ]
            },
            {
              "ch": "ch12",
              "qs": [
                11,
                12,
                13
              ]
            }
          ]
        },
        {
          "id": "int-powers",
          "en": "Trigonometric powers",
          "ar": "قوى الدوال المثلثية",
          "intro": "Powers of $\\sin$ and $\\cos$, alone and together: keep one factor when the power is odd, lower the power with the double angle when it is even.",
          "parts": [
            {
              "ch": "ch5",
              "from": 46,
              "to": 53
            },
            {
              "ch": "ch12",
              "from": 47,
              "to": 52
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                7,
                14,
                15,
                16
              ]
            },
            {
              "ch": "ch12",
              "qs": [
                6,
                7,
                8,
                9
              ]
            }
          ]
        },
        {
          "id": "int-longdiv",
          "en": "Long division",
          "ar": "القسمة المطولة",
          "intro": "When the degree of the top is not smaller than the degree of the bottom, the fraction cannot be integrated as it stands: divide first, then integrate the quotient and the remainder separately.",
          "parts": [
            {
              "t": "p",
              "x": "Long division turns an improper fraction into a polynomial plus a proper remainder. The polynomial integrates straight from the table, and the remainder is what the partial fractions method is for. The same step is needed before partial fractions whenever the degree of the numerator is greater than or equal to the degree of the denominator."
            },
            {
              "t": "ex",
              "title": "Example (a linear denominator)",
              "lines": [
                "$\\displaystyle\\int \\dfrac{x^2 + 3x + 5}{x + 1}\\,dx$",
                "Divide first: $x^2 + 3x + 5 = (x + 1)(x + 2) + 3$, so the fraction is $x + 2 + \\dfrac{3}{x + 1}$.",
                "Then $\\displaystyle\\int\\left(x + 2 + \\dfrac{3}{x + 1}\\right)dx = \\dfrac{x^2}{2} + 2x + 3\\ln|x + 1| + C$.",
                "Check by differentiating: $x + 2 + \\dfrac{3}{x + 1}$, which is the integrand."
              ]
            },
            {
              "t": "ex",
              "title": "Example (a quadratic denominator)",
              "lines": [
                "$\\displaystyle\\int \\dfrac{x^3 + x^2 + 1}{x^2 + 1}\\,dx$",
                "Divide first: $x^3 + x^2 + 1 = (x^2 + 1)(x + 1) - x$, so the fraction is $x + 1 - \\dfrac{x}{x^2 + 1}$.",
                "Then $\\displaystyle\\int\\left(x + 1 - \\dfrac{x}{x^2 + 1}\\right)dx = \\dfrac{x^2}{2} + x - \\dfrac{1}{2}\\ln\\left(x^2 + 1\\right) + C$, because the last term is a substitution with $u = x^2 + 1$.",
                "Check by differentiating: $x + 1 - \\dfrac{x}{x^2 + 1}$, which is the integrand."
              ]
            },
            {
              "t": "note",
              "x": "The division is where the marks go. A fraction whose top has the same degree as the bottom cannot be split into partial fractions as it stands, and a fraction whose top is higher still has to be divided before anything else is tried."
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                18,
                19
              ]
            }
          ]
        },
        {
          "id": "int-completesq",
          "en": "Completing the square",
          "ar": "إكمال المربع",
          "intro": "A quadratic that does not factor still becomes an arctangent or a logarithm once the square is completed, and the same first step turns a root into a trigonometric substitution.",
          "parts": [
            {
              "ch": "ch5",
              "from": 42,
              "to": 45
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                8
              ]
            }
          ]
        },
        {
          "id": "int-definite",
          "en": "Definite integral",
          "ar": "التكامل المحدود",
          "intro": "From antiderivative to number: the fundamental theorem, the properties of the limits, substitution with the limits converted, and the area between curves.",
          "videoCh": "ch6",
          "parts": [
            {
              "ch": "ch6",
              "from": 0,
              "to": 32
            }
          ],
          "quiz": [
            {
              "ch": "ch6",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            },
            {
              "ch": "ch5",
              "qs": [
                17
              ]
            }
          ]
        },
        {
          "id": "int-trigsub",
          "en": "Trigonometric substitution",
          "ar": "التعويض المثلثي",
          "intro": "The three substitutions that remove a square root of the form $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ or $\\sqrt{x^2 - a^2}$, and the triangle that turns the answer back into $x$.",
          "parts": [
            {
              "ch": "ch5",
              "from": 29,
              "to": 34
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                20,
                21
              ]
            }
          ]
        },
        {
          "id": "int-trigsub2",
          "en": "Trigonometric substitution by changing variables",
          "ar": "التعويض المثلثي بتغيير المتغير",
          "intro": "The same substitution after a change of variable: a linear term inside the root is removed by putting $u = x + \\dfrac{b}{2}$, and in a definite integral the limits change with the variable so the answer never has to be converted back.",
          "parts": [
            {
              "ch": "ch5",
              "from": 54,
              "to": 62
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                22
              ]
            }
          ]
        },
        {
          "id": "int-parts",
          "en": "Integration by parts",
          "ar": "التكامل بالتجزئة",
          "intro": "A product of two different kinds of function: the choice of $u$, the repeated rounds, and the table method for a polynomial times a trigonometric or exponential function.",
          "parts": [
            {
              "ch": "ch5",
              "from": 13,
              "to": 23
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                3,
                4,
                5,
                6
              ]
            }
          ]
        },
        {
          "id": "int-partfrac",
          "en": "Partial fractions",
          "ar": "الكسور الجزئية",
          "intro": "A factorable denominator split into simpler fractions that each integrate to a logarithm, with the repeated factor and irreducible quadratic cases.",
          "parts": [
            {
              "ch": "ch5",
              "from": 24,
              "to": 28
            }
          ],
          "quiz": [
            {
              "ch": "ch5",
              "qs": [
                9
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "alg",
      "en": "Algebra",
      "ar": "الجبر",
      "lede": "Determinants and Cramer's method, then the theory of equations and the Euler-Vieta relations.",
      "topics": [
        {
          "id": "alg-det",
          "en": "Determinants and Cramer's method",
          "ar": "المحددات وطريقة كرامر",
          "intro": "A linear system, the $2 \\times 2$ and $3 \\times 3$ determinants (including Sarrus), Cramer's rule for two and three unknowns, and what $\\Delta = 0$ means.",
          "videoCh": "ch7",
          "parts": [
            {
              "ch": "ch7",
              "from": 0,
              "to": 30
            }
          ],
          "quiz": [
            {
              "ch": "ch7",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        },
        {
          "id": "alg-theory",
          "en": "Theory of equations: Euler-Vieta",
          "ar": "نظرية المعادلات",
          "intro": "Roots and factors, the discriminant, complex numbers and their arithmetic, then the Euler-Vieta relations for the quadratic, the cubic and the quartic, and the problems built on them.",
          "videoCh": "ch8",
          "parts": [
            {
              "ch": "ch8",
              "from": 0,
              "to": 57
            }
          ],
          "quiz": [
            {
              "ch": "ch8",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "geo",
      "en": "Geometry",
      "ar": "الهندسة",
      "lede": "The pair of lines, the circle, the parabola, and the ellipse and hyperbola beyond them.",
      "topics": [
        {
          "id": "geo-pairlines",
          "en": "Equation of pair of lines",
          "ar": "معادلة الزوج من المستقيمات",
          "intro": "The line tools the pair needs (distance, slope, the forms of a line, the angle between two lines), then the second-degree equation, its two lines, the angle between them and where they meet.",
          "videoCh": "ch9",
          "parts": [
            {
              "ch": "ch9",
              "from": 0,
              "to": 50
            }
          ],
          "quiz": [
            {
              "ch": "ch9",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        },
        {
          "id": "geo-circle",
          "en": "Equation of circle",
          "ar": "معادلة الدائرة",
          "intro": "The standard equation, the general equation and what it must satisfy, writing the equation from a centre and a point, and the condition for a line to be a tangent.",
          "videoCh": "ch10",
          "parts": [
            {
              "ch": "ch10",
              "from": 0,
              "to": 25
            }
          ],
          "quiz": [
            {
              "ch": "ch10",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ]
            }
          ]
        },
        {
          "id": "geo-parabola",
          "en": "Parabola",
          "ar": "القطع المكافئ",
          "intro": "$y^2 = 4ax$ and its five properties, the other three standard positions, and the parabola with its vertex away from the origin.",
          "videoCh": "ch11",
          "parts": [
            {
              "ch": "ch11",
              "from": 0,
              "to": 18
            }
          ],
          "quiz": [
            {
              "ch": "ch11",
              "qs": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8
              ]
            }
          ]
        },
        {
          "id": "x-ellipse",
          "en": "Ellipse and hyperbola",
          "ar": "القطع الناقص والزائد",
          "intro": "The two conics the course list stops short of, with their centres, foci, axes, eccentricity and asymptotes.",
          "parts": [
            {
              "ch": "ch11",
              "from": 19,
              "to": 34
            }
          ],
          "quiz": [
            {
              "ch": "ch11",
              "qs": [
                9,
                10,
                11
              ]
            }
          ]
        }
      ]
    }
  ],
  "chapterSection": {
    "ch1": "diff",
    "ch2": "diff",
    "ch3": "diff",
    "ch4": "diff",
    "ch5": "int",
    "ch6": "int",
    "ch7": "alg",
    "ch8": "alg",
    "ch9": "geo",
    "ch10": "geo",
    "ch11": "geo",
    "ch12": "diff"
  }
};
