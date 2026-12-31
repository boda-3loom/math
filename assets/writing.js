/* Writing Questions: 40 written questions with full worked solutions. */
window.WRITING = {
 "meta": {
  "lede": "Forty written questions on the four sections of the course. Each one is an exam-style question that asks for full working, and each one has the complete solution behind the button on its right, step by step, with the check at the end that proves the answer.",
  "ar": "40 سؤال مقالي على الأربع أقسام، وكل سؤال معاه حل كامل بالخطوات والتحقق في الآخر. دوس «عرض الإجابة» تشوف الحل، ودوس تاني تقفله.",
  "note": "Every answer on this page was worked out and checked before it went up: each integral is differentiated back, each root is put back into its equation, and each conic is tested on its own points."
 },
 "sections": [
  {
   "id": "diff",
   "en": "Differentiation",
   "ar": "التفاضل",
   "lede": "Limits, the rules of differentiation, implicit and parametric curves, and the second derivative.",
   "questions": [
    {
     "q": "Differentiate $f(x)=\\sqrt{2x+1}$ from first principles.",
     "b": [
      {
       "t": "p",
       "x": "The first principle is the definition itself: $f'(x)=\\lim\\limits_{h \\to 0}\\dfrac{f(x+h)-f(x)}{h}$."
      },
      {
       "t": "p",
       "x": "Substituting our function, $f'(x)=\\lim\\limits_{h \\to 0}\\dfrac{\\sqrt{2(x+h)+1}-\\sqrt{2x+1}}{h}$."
      },
      {
       "t": "p",
       "x": "This is $\\dfrac{0}{0}$ as it stands, so multiply above and below by the conjugate $\\sqrt{2x+2h+1}+\\sqrt{2x+1}$:"
      },
      {
       "t": "f",
       "x": "$f'(x)=\\lim\\limits_{h \\to 0}\\dfrac{(2x+2h+1)-(2x+1)}{h\\left(\\sqrt{2x+2h+1}+\\sqrt{2x+1}\\right)}=\\lim\\limits_{h \\to 0}\\dfrac{2h}{h\\left(\\sqrt{2x+2h+1}+\\sqrt{2x+1}\\right)}$"
      },
      {
       "t": "p",
       "x": "The factor $h$ cancels, which is legitimate because inside the limit $h \\ne 0$:"
      },
      {
       "t": "f",
       "x": "$f'(x)=\\lim\\limits_{h \\to 0}\\dfrac{2}{\\sqrt{2x+2h+1}+\\sqrt{2x+1}}=\\dfrac{2}{\\sqrt{2x+1}+\\sqrt{2x+1}}=\\dfrac{1}{\\sqrt{2x+1}}$"
      },
      {
       "t": "p",
       "x": "So $f'(x)=\\dfrac{1}{\\sqrt{2x+1}}$ for every $x>-\\tfrac{1}{2}$. The chain rule gives the same answer in one line, $\\dfrac{1}{2\\sqrt{2x+1}}\\cdot 2$, which is the check."
      }
     ]
    },
    {
     "q": "Evaluate $\\lim\\limits_{x \\to 0}\\dfrac{1-\\cos x}{x^{2}}$.",
     "b": [
      {
       "t": "p",
       "x": "At $x=0$ the expression is $\\dfrac{1-1}{0}=\\dfrac{0}{0}$, so L'Hôpital's rule applies. Differentiate the top and the bottom separately:"
      },
      {
       "t": "f",
       "x": "$\\lim\\limits_{x \\to 0}\\dfrac{1-\\cos x}{x^{2}}=\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{2x}$"
      },
      {
       "t": "p",
       "x": "This is again $\\dfrac{0}{0}$, so apply the rule a second time:"
      },
      {
       "t": "f",
       "x": "$=\\lim\\limits_{x \\to 0}\\dfrac{\\cos x}{2}=\\dfrac{1}{2}$"
      },
      {
       "t": "p",
       "x": "So the limit is $\\dfrac{1}{2}$. The same result comes from the half-angle identity $1-\\cos x=2\\sin^{2}\\tfrac{x}{2}$, which turns the expression into $2\\left(\\dfrac{\\sin(x/2)}{x}\\right)^{2}$ with $\\dfrac{\\sin u}{u} \\to 1$."
      }
     ]
    },
    {
     "q": "If $x^{3}+y^{3}=3xy$, find $\\dfrac{dy}{dx}$.",
     "b": [
      {
       "t": "p",
       "x": "Differentiate both sides with respect to $x$, remembering that $y$ is a function of $x$, so every term in $y$ carries a factor $\\dfrac{dy}{dx}$:"
      },
      {
       "t": "f",
       "x": "$3x^{2}+3y^{2}\\dfrac{dy}{dx}=3y+3x\\dfrac{dy}{dx}$"
      },
      {
       "t": "p",
       "x": "Divide by 3 and gather the $\\dfrac{dy}{dx}$ terms on one side:"
      },
      {
       "t": "f",
       "x": "$x^{2}+y^{2}\\dfrac{dy}{dx}=y+x\\dfrac{dy}{dx}\\quad\\Rightarrow\\quad\\dfrac{dy}{dx}\\left(y^{2}-x\\right)=y-x^{2}$"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=\\dfrac{y-x^{2}}{y^{2}-x}$"
      },
      {
       "t": "note",
       "x": "The formula is stated for $y^{2} \\ne x$. Where $y^{2}=x$ the tangent is vertical and $\\dfrac{dy}{dx}$ does not exist."
      }
     ]
    },
    {
     "q": "A curve is given parametrically by $x=a\\cos^{3}t$, $y=a\\sin^{3}t$ with $a>0$. Find $\\dfrac{dy}{dx}$ and $\\dfrac{d^{2}y}{dx^{2}}$ in terms of $t$.",
     "b": [
      {
       "t": "p",
       "x": "Differentiate each coordinate with respect to the parameter:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dx}{dt}=-3a\\cos^{2}t\\sin t,\\qquad\\dfrac{dy}{dt}=3a\\sin^{2}t\\cos t$"
      },
      {
       "t": "p",
       "x": "Then divide, which is the whole of the parametric rule:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{3a\\sin^{2}t\\cos t}{-3a\\cos^{2}t\\sin t}=-\\tan t$"
      },
      {
       "t": "p",
       "x": "For the second derivative, differentiate $\\dfrac{dy}{dx}$ with respect to $t$ and divide again by $\\dfrac{dx}{dt}$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{\\dfrac{d}{dt}(-\\tan t)}{dx/dt}=\\dfrac{-\\sec^{2}t}{-3a\\cos^{2}t\\sin t}=\\dfrac{1}{3a\\cos^{4}t\\sin t}$"
      },
      {
       "t": "p",
       "x": "using $\\sec^{2}t=\\dfrac{1}{\\cos^{2}t}$. Both answers are functions of $t$ alone, which is what a parametric curve expects."
      }
     ]
    },
    {
     "q": "If $y=x^{2}\\ln x$, find $\\dfrac{d^{2}y}{dx^{2}}$.",
     "b": [
      {
       "t": "p",
       "x": "Product rule on the first derivative, with $u=x^{2}$ and $v=\\ln x$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=2x\\ln x+x^{2}\\cdot\\dfrac{1}{x}=2x\\ln x+x$"
      },
      {
       "t": "p",
       "x": "Differentiate again, term by term. For $2x\\ln x$ use the product rule once more:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d^{2}y}{dx^{2}}=\\left(2\\ln x+2x\\cdot\\dfrac{1}{x}\\right)+1=2\\ln x+3$"
      },
      {
       "t": "p",
       "x": "So $\\dfrac{d^{2}y}{dx^{2}}=3+2\\ln x$."
      }
     ]
    },
    {
     "q": "If $y=x\\tan^{-1}x-\\dfrac{1}{2}\\ln(1+x^{2})$, prove that $\\dfrac{dy}{dx}=\\tan^{-1}x$.",
     "b": [
      {
       "t": "p",
       "x": "Differentiate the first term by the product rule, and the second by the chain rule:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d}{dx}\\left(x\\tan^{-1}x\\right)=\\tan^{-1}x+x\\cdot\\dfrac{1}{1+x^{2}}$"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d}{dx}\\left(\\dfrac{1}{2}\\ln(1+x^{2})\\right)=\\dfrac{1}{2}\\cdot\\dfrac{2x}{1+x^{2}}=\\dfrac{x}{1+x^{2}}$"
      },
      {
       "t": "p",
       "x": "Subtract the second from the first:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=\\tan^{-1}x+\\dfrac{x}{1+x^{2}}-\\dfrac{x}{1+x^{2}}=\\tan^{-1}x$"
      },
      {
       "t": "p",
       "x": "The two fractions cancel, which is the point of the question: the given function is an antiderivative of $\\tan^{-1}x$."
      }
     ]
    },
    {
     "q": "Differentiate $y=\\dfrac{\\sin x}{1+\\cos x}$.",
     "b": [
      {
       "t": "p",
       "x": "Quotient rule, with the derivative of the bottom being $-\\sin x$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=\\dfrac{\\cos x(1+\\cos x)-\\sin x(-\\sin x)}{(1+\\cos x)^{2}}=\\dfrac{\\cos x+\\cos^{2}x+\\sin^{2}x}{(1+\\cos x)^{2}}$"
      },
      {
       "t": "p",
       "x": "Since $\\sin^{2}x+\\cos^{2}x=1$, the top becomes $\\cos x+1$, which is exactly the bottom:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=\\dfrac{1+\\cos x}{(1+\\cos x)^{2}}=\\dfrac{1}{1+\\cos x}$"
      },
      {
       "t": "note",
       "x": "Because $1+\\cos x=2\\cos^{2}\\tfrac{x}{2}$, the answer can also be written $\\dfrac{1}{2}\\sec^{2}\\tfrac{x}{2}$, which is the derivative of $\\tan\\tfrac{x}{2}$. The two routes agree, so the answer is confirmed."
      }
     ]
    },
    {
     "q": "If $y=x^{x}$ for $x>0$, find $\\dfrac{dy}{dx}$.",
     "b": [
      {
       "t": "p",
       "x": "A variable appears in both the base and the exponent, so take logarithms first:"
      },
      {
       "t": "f",
       "x": "$\\ln y=x\\ln x$"
      },
      {
       "t": "p",
       "x": "Now differentiate both sides with respect to $x$; on the left, $y$ is a function of $x$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{1}{y}\\dfrac{dy}{dx}=\\ln x+x\\cdot\\dfrac{1}{x}=\\ln x+1$"
      },
      {
       "t": "p",
       "x": "Multiply both sides by $y=x^{x}$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=x^{x}\\left(1+\\ln x\\right)$"
      }
     ]
    },
    {
     "q": "If $y=e^{x}\\sin x$, prove that $\\dfrac{d^{2}y}{dx^{2}}-2\\dfrac{dy}{dx}+2y=0$.",
     "b": [
      {
       "t": "p",
       "x": "First derivative, by the product rule:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=e^{x}\\sin x+e^{x}\\cos x=e^{x}\\left(\\sin x+\\cos x\\right)$"
      },
      {
       "t": "p",
       "x": "Second derivative, product rule on that:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d^{2}y}{dx^{2}}=e^{x}\\left(\\sin x+\\cos x\\right)+e^{x}\\left(\\cos x-\\sin x\\right)=2e^{x}\\cos x$"
      },
      {
       "t": "p",
       "x": "Substitute the three pieces into the left-hand side:"
      },
      {
       "t": "f",
       "x": "$2e^{x}\\cos x-2e^{x}\\left(\\sin x+\\cos x\\right)+2e^{x}\\sin x=e^{x}\\left(2\\cos x-2\\sin x-2\\cos x+2\\sin x\\right)=0$"
      },
      {
       "t": "p",
       "x": "Every term cancels, so the relation holds for all $x$."
      }
     ]
    },
    {
     "q": "Evaluate $\\lim\\limits_{x \\to 0^{+}}x^{x}$.",
     "b": [
      {
       "t": "p",
       "x": "The base and the exponent both depend on $x$, so write the power as an exponential:"
      },
      {
       "t": "f",
       "x": "$x^{x}=e^{x\\ln x}$"
      },
      {
       "t": "p",
       "x": "The limit of the exponent is $\\lim\\limits_{x \\to 0^{+}}x\\ln x$, which is the form $0\\cdot(-\\infty)$. Write it as a quotient and use L'Hôpital:"
      },
      {
       "t": "f",
       "x": "$\\lim\\limits_{x \\to 0^{+}}\\dfrac{\\ln x}{1/x}=\\lim\\limits_{x \\to 0^{+}}\\dfrac{1/x}{-1/x^{2}}=\\lim\\limits_{x \\to 0^{+}}(-x)=0$"
      },
      {
       "t": "p",
       "x": "Because $e^{u}$ is continuous, the limit passes inside:"
      },
      {
       "t": "f",
       "x": "$\\lim\\limits_{x \\to 0^{+}}x^{x}=e^{0}=1$"
      },
      {
       "t": "note",
       "x": "The approach is from the right only, since $x^{x}$ is defined for positive $x$."
      }
     ]
    },
    {
     "q": "Evaluate $\\lim\\limits_{x \\to 0}\\dfrac{\\tan x-\\sin x}{x^{3}}$.",
     "b": [
      {
       "t": "p",
       "x": "Write both terms over the same denominator:"
      },
      {
       "t": "f",
       "x": "$\\tan x-\\sin x=\\dfrac{\\sin x}{\\cos x}-\\sin x=\\sin x\\left(\\dfrac{1-\\cos x}{\\cos x}\\right)=\\dfrac{\\sin x\\left(1-\\cos x\\right)}{\\cos x}$"
      },
      {
       "t": "p",
       "x": "Now split the fraction into three factors whose limits are all known:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{\\tan x-\\sin x}{x^{3}}=\\dfrac{\\sin x}{x}\\cdot\\dfrac{1-\\cos x}{x^{2}}\\cdot\\dfrac{1}{\\cos x}$"
      },
      {
       "t": "p",
       "x": "Each factor has a limit: $1$, $\\dfrac{1}{2}$ and $1$. So the product tends to"
      },
      {
       "t": "f",
       "x": "$1\\cdot\\dfrac{1}{2}\\cdot 1=\\dfrac{1}{2}$"
      },
      {
       "t": "p",
       "x": "The same value comes from L'Hôpital applied three times, but the factorisation shows why it is $\\dfrac{1}{2}$ rather than anything else."
      }
     ]
    },
    {
     "q": "If $y=A\\cos(\\ln x)+B\\sin(\\ln x)$, where $A$ and $B$ are constants, prove that $x^{2}\\dfrac{d^{2}y}{dx^{2}}+x\\dfrac{dy}{dx}+y=0$.",
     "b": [
      {
       "t": "p",
       "x": "Differentiate, remembering that the derivative of $\\ln x$ is $\\dfrac{1}{x}$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{dy}{dx}=-A\\sin(\\ln x)\\cdot\\dfrac{1}{x}+B\\cos(\\ln x)\\cdot\\dfrac{1}{x}=\\dfrac{1}{x}\\left[-A\\sin(\\ln x)+B\\cos(\\ln x)\\right]$"
      },
      {
       "t": "p",
       "x": "Multiply by $x$ at once, which is one of the terms we need:"
      },
      {
       "t": "f",
       "x": "$x\\dfrac{dy}{dx}=-A\\sin(\\ln x)+B\\cos(\\ln x)$"
      },
      {
       "t": "p",
       "x": "Differentiate $\\dfrac{dy}{dx}=\\dfrac{1}{x}u$, where $u=-A\\sin(\\ln x)+B\\cos(\\ln x)$, by the product rule:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{d^{2}y}{dx^{2}}=-\\dfrac{1}{x^{2}}u+\\dfrac{1}{x}\\cdot\\dfrac{1}{x}\\left[-A\\cos(\\ln x)-B\\sin(\\ln x)\\right]$"
      },
      {
       "t": "p",
       "x": "Multiply by $x^{2}$:"
      },
      {
       "t": "f",
       "x": "$x^{2}\\dfrac{d^{2}y}{dx^{2}}=-u-A\\cos(\\ln x)-B\\sin(\\ln x)=A\\sin(\\ln x)-B\\cos(\\ln x)-A\\cos(\\ln x)-B\\sin(\\ln x)$"
      },
      {
       "t": "p",
       "x": "Now add the three pieces, $x^{2}y''$, $xy'$ and $y$:"
      },
      {
       "t": "f",
       "x": "$\\left[A\\sin-B\\cos-A\\cos-B\\sin\\right]+\\left[-A\\sin+B\\cos\\right]+\\left[A\\cos+B\\sin\\right]=0$"
      },
      {
       "t": "p",
       "x": "Every term appears twice with opposite signs, so the sum is zero for all $x>0$."
      }
     ]
    }
   ]
  },
  {
   "id": "int",
   "en": "Integration",
   "ar": "التكامل",
   "lede": "By parts, substitution, trigonometric integrals and substitutions, partial fractions, definite and improper integrals.",
   "questions": [
    {
     "q": "Evaluate $\\displaystyle\\int x\\,e^{2x}\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "Integration by parts with $u=x$ and $dv=e^{2x}dx$. Then $du=dx$ and $v=\\dfrac{1}{2}e^{2x}$, so"
      },
      {
       "t": "f",
       "x": "$\\int x\\,e^{2x}dx=x\\cdot\\dfrac{1}{2}e^{2x}-\\int\\dfrac{1}{2}e^{2x}\\,dx=\\dfrac{1}{2}x\\,e^{2x}-\\dfrac{1}{4}e^{2x}+C$"
      },
      {
       "t": "p",
       "x": "Taking out the common factor:"
      },
      {
       "t": "f",
       "x": "$\\int x\\,e^{2x}dx=\\dfrac{e^{2x}}{4}\\left(2x-1\\right)+C$"
      },
      {
       "t": "p",
       "x": "Check by differentiating: $\\dfrac{d}{dx}\\left[\\dfrac{e^{2x}(2x-1)}{4}\\right]=\\dfrac{2e^{2x}(2x-1)+2e^{2x}}{4}=\\dfrac{4x\\,e^{2x}}{4}=x\\,e^{2x}$, which is the integrand."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int \\ln x\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "There is only one function, so take $u=\\ln x$ and $dv=dx$. Then $du=\\dfrac{1}{x}dx$ and $v=x$:"
      },
      {
       "t": "f",
       "x": "$\\int \\ln x\\,dx=x\\ln x-\\int x\\cdot\\dfrac{1}{x}\\,dx=x\\ln x-\\int dx$"
      },
      {
       "t": "f",
       "x": "$\\int \\ln x\\,dx=x\\ln x-x+C$"
      },
      {
       "t": "p",
       "x": "Check: $\\dfrac{d}{dx}\\left(x\\ln x-x\\right)=\\ln x+x\\cdot\\dfrac{1}{x}-1=\\ln x$."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int \\tan^{-1}x\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "By parts with $u=\\tan^{-1}x$ and $dv=dx$, so $du=\\dfrac{dx}{1+x^{2}}$ and $v=x$:"
      },
      {
       "t": "f",
       "x": "$\\int \\tan^{-1}x\\,dx=x\\tan^{-1}x-\\int\\dfrac{x}{1+x^{2}}\\,dx$"
      },
      {
       "t": "p",
       "x": "For the remaining integral put $w=1+x^{2}$, $dw=2x\\,dx$, so the integral is $\\dfrac{1}{2}\\ln(1+x^{2})$:"
      },
      {
       "t": "f",
       "x": "$\\int \\tan^{-1}x\\,dx=x\\tan^{-1}x-\\dfrac{1}{2}\\ln\\left(1+x^{2}\\right)+C$"
      },
      {
       "t": "p",
       "x": "Check by differentiating, and the two middle terms cancel, leaving $\\tan^{-1}x$."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int \\sin^{3}x\\cos^{2}x\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "The power of sine is odd, so keep one $\\sin x$ for the differential and turn the rest into cosines:"
      },
      {
       "t": "f",
       "x": "$\\sin^{3}x\\cos^{2}x=\\sin x\\left(1-\\cos^{2}x\\right)\\cos^{2}x$"
      },
      {
       "t": "p",
       "x": "Put $u=\\cos x$, $du=-\\sin x\\,dx$. Then $\\sin x\\,dx=-du$:"
      },
      {
       "t": "f",
       "x": "$\\int \\sin x\\left(1-\\cos^{2}x\\right)\\cos^{2}x\\,dx=\\int-\\left(1-u^{2}\\right)u^{2}\\,du=\\int\\left(u^{4}-u^{2}\\right)du$"
      },
      {
       "t": "f",
       "x": "$=\\dfrac{u^{5}}{5}-\\dfrac{u^{3}}{3}+C=\\dfrac{\\cos^{5}x}{5}-\\dfrac{\\cos^{3}x}{3}+C$"
      },
      {
       "t": "p",
       "x": "Check: $\\dfrac{d}{dx}\\left[\\dfrac{\\cos^{5}x}{5}-\\dfrac{\\cos^{3}x}{3}\\right]=-\\cos^{4}x\\sin x+\\cos^{2}x\\sin x=\\sin x\\cos^{2}x\\left(1-\\cos^{2}x\\right)=\\sin^{3}x\\cos^{2}x$."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int\\dfrac{dx}{x^{2}+4x+13}$.",
     "b": [
      {
       "t": "p",
       "x": "The denominator does not factor over the reals, so complete the square:"
      },
      {
       "t": "f",
       "x": "$x^{2}+4x+13=\\left(x+2\\right)^{2}+9=\\left(x+2\\right)^{2}+3^{2}$"
      },
      {
       "t": "p",
       "x": "This is the standard form $\\displaystyle\\int\\dfrac{du}{u^{2}+a^{2}}=\\dfrac{1}{a}\\tan^{-1}\\dfrac{u}{a}+C$ with $u=x+2$, $du=dx$ and $a=3$:"
      },
      {
       "t": "f",
       "x": "$\\int\\dfrac{dx}{x^{2}+4x+13}=\\dfrac{1}{3}\\tan^{-1}\\left(\\dfrac{x+2}{3}\\right)+C$"
      },
      {
       "t": "p",
       "x": "Check: differentiating gives $\\dfrac{1}{3}\\cdot\\dfrac{1}{1+\\left(\\frac{x+2}{3}\\right)^{2}}\\cdot\\dfrac{1}{3}=\\dfrac{1}{9+\\left(x+2\\right)^{2}}$, which is the integrand."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int\\dfrac{x+1}{x^{2}-5x+6}\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "Factor the denominator and split into partial fractions:"
      },
      {
       "t": "f",
       "x": "$x^{2}-5x+6=\\left(x-2\\right)\\left(x-3\\right),\\qquad\\dfrac{x+1}{\\left(x-2\\right)\\left(x-3\\right)}=\\dfrac{A}{x-2}+\\dfrac{B}{x-3}$"
      },
      {
       "t": "p",
       "x": "Multiply through by the denominator: $x+1=A(x-3)+B(x-2)$."
      },
      {
       "t": "p",
       "x": "Put $x=2$: $3=A(-1)$, so $A=-3$. Put $x=3$: $4=B(1)$, so $B=4$."
      },
      {
       "t": "f",
       "x": "$\\dfrac{x+1}{x^{2}-5x+6}=\\dfrac{-3}{x-2}+\\dfrac{4}{x-3}$"
      },
      {
       "t": "f",
       "x": "$\\int\\dfrac{x+1}{x^{2}-5x+6}\\,dx=-3\\ln\\left|x-2\\right|+4\\ln\\left|x-3\\right|+C$"
      },
      {
       "t": "p",
       "x": "Check: $\\dfrac{-3}{x-2}+\\dfrac{4}{x-3}=\\dfrac{-3(x-3)+4(x-2)}{(x-2)(x-3)}=\\dfrac{x+1}{x^{2}-5x+6}$."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int\\sqrt{9-x^{2}}\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "Substitute $x=3\\sin\\theta$, so $dx=3\\cos\\theta\\,d\\theta$ and $\\sqrt{9-x^{2}}=3\\cos\\theta$ (for $-\\tfrac{\\pi}{2} \\le \\theta \\le \\tfrac{\\pi}{2}$):"
      },
      {
       "t": "f",
       "x": "$\\int\\sqrt{9-x^{2}}\\,dx=\\int 3\\cos\\theta\\cdot 3\\cos\\theta\\,d\\theta=9\\int\\cos^{2}\\theta\\,d\\theta$"
      },
      {
       "t": "p",
       "x": "Use $\\cos^{2}\\theta=\\dfrac{1+\\cos 2\\theta}{2}$:"
      },
      {
       "t": "f",
       "x": "$9\\int\\dfrac{1+\\cos 2\\theta}{2}\\,d\\theta=\\dfrac{9}{2}\\theta+\\dfrac{9}{4}\\sin 2\\theta+C$"
      },
      {
       "t": "p",
       "x": "Return to $x$: $\\theta=\\sin^{-1}\\dfrac{x}{3}$ and $\\sin 2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\dfrac{x}{3}\\cdot\\dfrac{\\sqrt{9-x^{2}}}{3}=\\dfrac{2x\\sqrt{9-x^{2}}}{9}$:"
      },
      {
       "t": "f",
       "x": "$\\int\\sqrt{9-x^{2}}\\,dx=\\dfrac{9}{2}\\sin^{-1}\\left(\\dfrac{x}{3}\\right)+\\dfrac{x}{2}\\sqrt{9-x^{2}}+C$"
      },
      {
       "t": "p",
       "x": "Check by differentiating: the first term gives $\\dfrac{9}{2}\\cdot\\dfrac{1}{\\sqrt{9-x^{2}}}$ and the second gives $\\dfrac{1}{2}\\sqrt{9-x^{2}}-\\dfrac{x^{2}}{2\\sqrt{9-x^{2}}}$. Over the common denominator $\\sqrt{9-x^{2}}$ the numerator becomes $\\dfrac{9-x^{2}-x^{2}+9}{2}=9-x^{2}$, so the sum is $\\sqrt{9-x^{2}}$, which is the integrand."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int\\dfrac{dx}{x\\ln x}$.",
     "b": [
      {
       "t": "p",
       "x": "Put $u=\\ln x$, so $du=\\dfrac{dx}{x}$ and the integral becomes one variable only:"
      },
      {
       "t": "f",
       "x": "$\\int\\dfrac{dx}{x\\ln x}=\\int\\dfrac{du}{u}=\\ln\\left|u\\right|+C$"
      },
      {
       "t": "f",
       "x": "$=\\ln\\left|\\ln x\\right|+C$"
      },
      {
       "t": "p",
       "x": "Check: $\\dfrac{d}{dx}\\ln\\left|\\ln x\\right|=\\dfrac{1}{\\ln x}\\cdot\\dfrac{1}{x}$, which is the integrand."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int_{0}^{\\pi/2}x\\sin x\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "By parts with $u=x$, $dv=\\sin x\\,dx$, so $du=dx$ and $v=-\\cos x$:"
      },
      {
       "t": "f",
       "x": "$\\int x\\sin x\\,dx=-x\\cos x+\\int\\cos x\\,dx=-x\\cos x+\\sin x$"
      },
      {
       "t": "p",
       "x": "Now apply the limits:"
      },
      {
       "t": "f",
       "x": "$\\int_{0}^{\\pi/2}x\\sin x\\,dx=\\left[-x\\cos x+\\sin x\\right]_{0}^{\\pi/2}=\\left(0+1\\right)-\\left(0+0\\right)=1$"
      },
      {
       "t": "p",
       "x": "So the definite integral equals $1$."
      }
     ]
    },
    {
     "q": "Find the area of the region enclosed between the line $y=2x$ and the parabola $y=x^{2}$.",
     "b": [
      {
       "t": "p",
       "x": "First find the points of intersection: $2x=x^{2}$, so $x^{2}-2x=0$ and $x=0$ or $x=2$."
      },
      {
       "t": "p",
       "x": "Between these two values the line lies above the parabola, since at $x=1$ the line gives $2$ and the parabola gives $1$. The area is therefore"
      },
      {
       "t": "f",
       "x": "$A=\\int_{0}^{2}\\left(2x-x^{2}\\right)dx=\\left[x^{2}-\\dfrac{x^{3}}{3}\\right]_{0}^{2}$"
      },
      {
       "t": "f",
       "x": "$=\\left(4-\\dfrac{8}{3}\\right)-0=\\dfrac{4}{3}$"
      },
      {
       "t": "p",
       "x": "So the enclosed area is $\\dfrac{4}{3}$ square units."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int_{0}^{\\infty}e^{-2x}\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "This is an improper integral, so replace the infinite limit by $b$ and let $b \\to \\infty$:"
      },
      {
       "t": "f",
       "x": "$\\int_{0}^{\\infty}e^{-2x}dx=\\lim\\limits_{b \\to \\infty}\\int_{0}^{b}e^{-2x}dx=\\lim\\limits_{b \\to \\infty}\\left[-\\dfrac{1}{2}e^{-2x}\\right]_{0}^{b}$"
      },
      {
       "t": "f",
       "x": "$=\\lim\\limits_{b \\to \\infty}\\left(-\\dfrac{1}{2}e^{-2b}+\\dfrac{1}{2}\\right)=\\dfrac{1}{2}$"
      },
      {
       "t": "p",
       "x": "because $e^{-2b} \\to 0$. The integral converges, and its value is $\\dfrac{1}{2}$."
      }
     ]
    },
    {
     "q": "Evaluate $\\displaystyle\\int\\sin^{2}x\\cos^{2}x\\,dx$.",
     "b": [
      {
       "t": "p",
       "x": "Both powers are even, so reduce the power with the double-angle formula. First write"
      },
      {
       "t": "f",
       "x": "$\\sin x\\cos x=\\dfrac{1}{2}\\sin 2x\\quad\\Rightarrow\\quad\\sin^{2}x\\cos^{2}x=\\dfrac{1}{4}\\sin^{2}2x$"
      },
      {
       "t": "p",
       "x": "Then use $\\sin^{2}2x=\\dfrac{1-\\cos 4x}{2}$:"
      },
      {
       "t": "f",
       "x": "$\\int\\sin^{2}x\\cos^{2}x\\,dx=\\dfrac{1}{4}\\int\\dfrac{1-\\cos 4x}{2}\\,dx=\\dfrac{1}{8}\\int dx-\\dfrac{1}{8}\\int\\cos 4x\\,dx$"
      },
      {
       "t": "f",
       "x": "$=\\dfrac{x}{8}-\\dfrac{\\sin 4x}{32}+C$"
      },
      {
       "t": "p",
       "x": "Check: $\\dfrac{d}{dx}\\left[\\dfrac{x}{8}-\\dfrac{\\sin 4x}{32}\\right]=\\dfrac{1}{8}-\\dfrac{4\\cos 4x}{32}=\\dfrac{1-\\cos 4x}{8}=\\dfrac{\\sin^{2}2x}{4}=\\sin^{2}x\\cos^{2}x$."
      }
     ]
    }
   ]
  },
  {
   "id": "alg",
   "en": "Algebra",
   "ar": "الجبر",
   "lede": "Theory of equations, the relations between roots and coefficients, and the complex numbers.",
   "questions": [
    {
     "q": "Solve $x^{3}-6x^{2}+11x-6=0$, and check the roots against the relations between the roots and the coefficients.",
     "b": [
      {
       "t": "p",
       "x": "The coefficients are integers with leading coefficient $1$, so a rational root must be a whole factor of $6$: try $x=1$."
      },
      {
       "t": "f",
       "x": "1-6+11-6=0"
      },
      {
       "t": "p",
       "x": "So $x-1$ is a factor. Divide the cubic by it (synthetic division on the coefficients $1,-6,11,-6$):"
      },
      {
       "t": "f",
       "x": "$x^{3}-6x^{2}+11x-6=\\left(x-1\\right)\\left(x^{2}-5x+6\\right)=\\left(x-1\\right)\\left(x-2\\right)\\left(x-3\\right)$"
      },
      {
       "t": "f",
       "x": "$x=1,\\qquad x=2,\\qquad x=3$"
      },
      {
       "t": "p",
       "x": "Check with Vieta for $x^{3}+bx^{2}+cx+d=0$, where the roots satisfy $\\alpha+\\beta+\\gamma=-b$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c$ and $\\alpha\\beta\\gamma=-d$:"
      },
      {
       "t": "f",
       "x": "$1+2+3=6=-(-6),\\qquad 2+6+3=11,\\qquad 1\\cdot 2\\cdot 3=6=-(-6)$"
      },
      {
       "t": "p",
       "x": "All three relations hold, so the roots are correct."
      }
     ]
    },
    {
     "q": "If $\\alpha,\\beta,\\gamma$ are the roots of $x^{3}+px^{2}+qx+r=0$, express $\\alpha^{2}+\\beta^{2}+\\gamma^{2}$, $\\alpha^{2}\\beta^{2}+\\beta^{2}\\gamma^{2}+\\gamma^{2}\\alpha^{2}$ and $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}+\\dfrac{1}{\\gamma}$ in terms of $p,q,r$.",
     "b": [
      {
       "t": "p",
       "x": "Start from Vieta:"
      },
      {
       "t": "f",
       "x": "$\\alpha+\\beta+\\gamma=-p,\\qquad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=q,\\qquad\\alpha\\beta\\gamma=-r$"
      },
      {
       "t": "p",
       "x": "Square the first relation and subtract twice the second:"
      },
      {
       "t": "f",
       "x": "$\\left(\\alpha+\\beta+\\gamma\\right)^{2}=\\alpha^{2}+\\beta^{2}+\\gamma^{2}+2\\left(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha\\right)$"
      },
      {
       "t": "f",
       "x": "$\\alpha^{2}+\\beta^{2}+\\gamma^{2}=p^{2}-2q$"
      },
      {
       "t": "p",
       "x": "In the same way, square the second relation:"
      },
      {
       "t": "f",
       "x": "$\\left(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha\\right)^{2}=\\alpha^{2}\\beta^{2}+\\beta^{2}\\gamma^{2}+\\gamma^{2}\\alpha^{2}+2\\alpha\\beta\\gamma\\left(\\alpha+\\beta+\\gamma\\right)$"
      },
      {
       "t": "p",
       "x": "so, substituting the three Vieta values,"
      },
      {
       "t": "f",
       "x": "$\\alpha^{2}\\beta^{2}+\\beta^{2}\\gamma^{2}+\\gamma^{2}\\alpha^{2}=q^{2}-2\\left(-r\\right)\\left(-p\\right)=q^{2}-2pr$"
      },
      {
       "t": "p",
       "x": "For the reciprocals, put them over one denominator:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}+\\dfrac{1}{\\gamma}=\\dfrac{\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha}{\\alpha\\beta\\gamma}=\\dfrac{q}{-r}=-\\dfrac{q}{r}$"
      },
      {
       "t": "note",
       "x": "Check on the cubic $x^{3}-6x^{2}+11x-6$ with roots $1,2,3$: here $p=-6$, $q=11$, $r=-6$, so $\\sum\\alpha^{2}=36-22=14$ and indeed $1+4+9=14$; $\\sum\\alpha^{2}\\beta^{2}=121-72=49$ and indeed $4+36+9=49$; $-\\dfrac{q}{r}=\\dfrac{11}{6}$ and indeed $1+\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{11}{6}$."
      }
     ]
    },
    {
     "q": "Solve $x^{3}+27=0$ completely over the complex numbers.",
     "b": [
      {
       "t": "p",
       "x": "Write the equation as $x^{3}=-27$. The right-hand side in polar form is $27\\left(\\cos\\pi+i\\sin\\pi\\right)$, and a number has three cube roots, spaced $\\dfrac{2\\pi}{3}$ apart in argument:"
      },
      {
       "t": "f",
       "x": "$x=3\\left(\\cos\\dfrac{\\pi+2k\\pi}{3}+i\\sin\\dfrac{\\pi+2k\\pi}{3}\\right),\\qquad k=0,1,2$"
      },
      {
       "t": "p",
       "x": "$k=0$ gives argument $\\dfrac{\\pi}{3}$; $k=1$ gives $\\pi$; $k=2$ gives $\\dfrac{5\\pi}{3}$:"
      },
      {
       "t": "f",
       "x": "$x_{1}=3\\left(\\dfrac{1}{2}+i\\dfrac{\\sqrt{3}}{2}\\right)=\\dfrac{3}{2}+\\dfrac{3\\sqrt{3}}{2}i,\\qquad x_{2}=3\\left(-1\\right)=-3,\\qquad x_{3}=\\dfrac{3}{2}-\\dfrac{3\\sqrt{3}}{2}i$"
      },
      {
       "t": "p",
       "x": "The same answer comes from factorising as a sum of cubes:"
      },
      {
       "t": "f",
       "x": "$x^{3}+27=\\left(x+3\\right)\\left(x^{2}-3x+9\\right)$"
      },
      {
       "t": "p",
       "x": "and solving the quadratic factor: $x=\\dfrac{3\\pm\\sqrt{9-36}}{2}=\\dfrac{3\\pm 3\\sqrt{3}\\,i}{2}$, which matches the two complex roots above."
      },
      {
       "t": "f",
       "x": "$x=-3,\\qquad x=\\dfrac{3}{2}\\pm\\dfrac{3\\sqrt{3}}{2}i$"
      }
     ]
    },
    {
     "q": "Given that $1+i$ is a root of $x^{3}-3x^{2}+4x-2=0$, find all the roots.",
     "b": [
      {
       "t": "p",
       "x": "The coefficients are real, so complex roots come in conjugate pairs: $1-i$ is also a root. The quadratic with these two roots is"
      },
      {
       "t": "f",
       "x": "$\\left(x-\\left(1+i\\right)\\right)\\left(x-\\left(1-i\\right)\\right)=\\left(x-1\\right)^{2}+1=x^{2}-2x+2$"
      },
      {
       "t": "p",
       "x": "Divide the cubic by this quadratic. Multiplying out,"
      },
      {
       "t": "f",
       "x": "$\\left(x^{2}-2x+2\\right)\\left(x-1\\right)=x^{3}-x^{2}-2x^{2}+2x+2x-2=x^{3}-3x^{2}+4x-2$"
      },
      {
       "t": "p",
       "x": "which is exactly the given polynomial, so the third factor is $x-1$ and the third root is $1$:"
      },
      {
       "t": "f",
       "x": "$x=1,\\qquad x=1+i,\\qquad x=1-i$"
      },
      {
       "t": "p",
       "x": "Check with Vieta: the sum of the roots is $1+1+i+1-i=3$, which equals $-\\left(-3\\right)$; the product is $1\\cdot\\left(1+i\\right)\\left(1-i\\right)=2$, which equals $-\\left(-2\\right)$."
      }
     ]
    },
    {
     "q": "Express $1-i\\sqrt{3}$ in polar form, and hence find $\\left(1-i\\sqrt{3}\\right)^{6}$.",
     "b": [
      {
       "t": "p",
       "x": "The modulus and the argument:"
      },
      {
       "t": "f",
       "x": "$r=\\sqrt{1^{2}+\\left(-\\sqrt{3}\\right)^{2}}=2,\\qquad\\tan\\theta=\\dfrac{-\\sqrt{3}}{1}$"
      },
      {
       "t": "p",
       "x": "The point lies in the fourth quadrant, so $\\theta=-\\dfrac{\\pi}{3}$:"
      },
      {
       "t": "f",
       "x": "$1-i\\sqrt{3}=2\\left(\\cos\\dfrac{\\pi}{3}-i\\sin\\dfrac{\\pi}{3}\\right)=2\\,\\text{cis}\\left(-\\dfrac{\\pi}{3}\\right)$"
      },
      {
       "t": "p",
       "x": "De Moivre's theorem: to raise to a power, raise the modulus to that power and multiply the argument by it."
      },
      {
       "t": "f",
       "x": "$\\left(1-i\\sqrt{3}\\right)^{6}=2^{6}\\,\\text{cis}\\left(-\\dfrac{6\\pi}{3}\\right)=64\\,\\text{cis}\\left(-2\\pi\\right)$"
      },
      {
       "t": "p",
       "x": "And $-2\\pi$ is a full turn, so $\\cos(-2\\pi)=1$ and $\\sin(-2\\pi)=0$:"
      },
      {
       "t": "f",
       "x": "$\\left(1-i\\sqrt{3}\\right)^{6}=64$"
      },
      {
       "t": "p",
       "x": "A real, positive answer, as it must be: the sixth power of a number of modulus $2$ has modulus $64$, and its argument is a whole number of turns."
      }
     ]
    },
    {
     "q": "If $\\omega$ is a complex cube root of unity, prove that $1+\\omega+\\omega^{2}=0$, and use the result to find $\\left(1+\\omega\\right)^{3}$ and $\\left(2+\\omega\\right)\\left(2+\\omega^{2}\\right)$.",
     "b": [
      {
       "t": "p",
       "x": "By definition $\\omega^{3}=1$ and $\\omega \\ne 1$. Factorise the difference of cubes:"
      },
      {
       "t": "f",
       "x": "$\\omega^{3}-1=\\left(\\omega-1\\right)\\left(\\omega^{2}+\\omega+1\\right)=0$"
      },
      {
       "t": "p",
       "x": "Since $\\omega \\ne 1$, the first factor is not zero, so the second one must be:"
      },
      {
       "t": "f",
       "x": "$\\omega^{2}+\\omega+1=0$"
      },
      {
       "t": "p",
       "x": "The two cube roots are $\\omega=\\dfrac{-1+i\\sqrt{3}}{2}$ and $\\omega^{2}=\\dfrac{-1-i\\sqrt{3}}{2}$, and adding the three numbers $1,\\omega,\\omega^{2}$ gives zero, which is the same statement."
      },
      {
       "t": "p",
       "x": "For the first expression, $1+\\omega=-\\omega^{2}$ from the relation above, so"
      },
      {
       "t": "f",
       "x": "$\\left(1+\\omega\\right)^{3}=\\left(-\\omega^{2}\\right)^{3}=-\\omega^{6}=-\\left(\\omega^{3}\\right)^{2}=-1$"
      },
      {
       "t": "p",
       "x": "For the second, expand and then use $\\omega+\\omega^{2}=-1$ and $\\omega^{3}=1$:"
      },
      {
       "t": "f",
       "x": "$\\left(2+\\omega\\right)\\left(2+\\omega^{2}\\right)=4+2\\omega^{2}+2\\omega+\\omega^{3}=4+2\\left(\\omega+\\omega^{2}\\right)+1=4-2+1=3$"
      }
     ]
    },
    {
     "q": "Find the square roots of $3+4i$.",
     "b": [
      {
       "t": "p",
       "x": "Let $\\left(x+iy\\right)^{2}=3+4i$ with $x$ and $y$ real. Expanding,"
      },
      {
       "t": "f",
       "x": "$x^{2}-y^{2}=3,\\qquad 2xy=4$"
      },
      {
       "t": "p",
       "x": "Also, the moduli must agree: $x^{2}+y^{2}=\\left|3+4i\\right|=\\sqrt{9+16}=5$."
      },
      {
       "t": "p",
       "x": "Adding and subtracting the two equations in $x^{2}$ and $y^{2}$:"
      },
      {
       "t": "f",
       "x": "$2x^{2}=8\\ \\Rightarrow\\ x^{2}=4,\\qquad 2y^{2}=2\\ \\Rightarrow\\ y^{2}=1$"
      },
      {
       "t": "p",
       "x": "So $x=\\pm 2$ and $y=\\pm 1$. Since $2xy=4>0$, $x$ and $y$ have the same sign, which leaves two answers:"
      },
      {
       "t": "f",
       "x": "$\\sqrt{3+4i}=\\pm\\left(2+i\\right)$"
      },
      {
       "t": "p",
       "x": "Check: $\\left(2+i\\right)^{2}=4+4i+i^{2}=4+4i-1=3+4i$."
      }
     ]
    },
    {
     "q": "Solve $2x^{4}-9x^{3}+14x^{2}-9x+2=0$.",
     "b": [
      {
       "t": "p",
       "x": "The coefficients read the same forwards and backwards, so the equation is reciprocal (palindromic). Divide through by $x^{2}$, which is safe because $x=0$ is not a root:"
      },
      {
       "t": "f",
       "x": "$2x^{2}-9x+14-\\dfrac{9}{x}+\\dfrac{2}{x^{2}}=0$"
      },
      {
       "t": "p",
       "x": "Group the terms that pair up:"
      },
      {
       "t": "f",
       "x": "$2\\left(x^{2}+\\dfrac{1}{x^{2}}\\right)-9\\left(x+\\dfrac{1}{x}\\right)+14=0$"
      },
      {
       "t": "p",
       "x": "Put $u=x+\\dfrac{1}{x}$. Then $x^{2}+\\dfrac{1}{x^{2}}=u^{2}-2$, so"
      },
      {
       "t": "f",
       "x": "$2\\left(u^{2}-2\\right)-9u+14=0\\quad\\Rightarrow\\quad 2u^{2}-9u+10=0\\quad\\Rightarrow\\quad\\left(2u-5\\right)\\left(u-2\\right)=0$"
      },
      {
       "t": "p",
       "x": "Case $u=2$: $x+\\dfrac{1}{x}=2$, so $x^{2}-2x+1=0$ and $x=1$ (a double root)."
      },
      {
       "t": "p",
       "x": "Case $u=\\dfrac{5}{2}$: $x+\\dfrac{1}{x}=\\dfrac{5}{2}$, so $2x^{2}-5x+2=0$, that is $\\left(2x-1\\right)\\left(x-2\\right)=0$, giving $x=\\dfrac{1}{2}$ and $x=2$."
      },
      {
       "t": "f",
       "x": "$x=1,\\ 1,\\ 2,\\ \\dfrac{1}{2}$"
      },
      {
       "t": "p",
       "x": "Check with Vieta: the sum of the roots is $1+1+2+\\dfrac{1}{2}=\\dfrac{9}{2}$, which equals $-\\dfrac{-9}{2}$; the product is $1\\cdot 1\\cdot 2\\cdot\\dfrac{1}{2}=1$, which equals $\\dfrac{2}{2}$."
      }
     ]
    }
   ]
  },
  {
   "id": "geo",
   "en": "Geometry",
   "ar": "الهندسة",
   "lede": "Pairs of straight lines, the circle, the parabola, the ellipse and the hyperbola.",
   "questions": [
    {
     "q": "Find the angle between the pair of lines $2x^{2}+7xy+3y^{2}=0$.",
     "b": [
      {
       "t": "p",
       "x": "The equation is homogeneous of the second degree, so it is a pair of straight lines through the origin. Factor it:"
      },
      {
       "t": "f",
       "x": "$2x^{2}+7xy+3y^{2}=\\left(2x+y\\right)\\left(x+3y\\right)=0$"
      },
      {
       "t": "p",
       "x": "so the two lines are $2x+y=0$ and $x+3y=0$, with slopes"
      },
      {
       "t": "f",
       "x": "$m_{1}=-2,\\qquad m_{2}=-\\dfrac{1}{3}$"
      },
      {
       "t": "p",
       "x": "Angle between two lines:"
      },
      {
       "t": "f",
       "x": "$\\tan\\theta=\\left|\\dfrac{m_{1}-m_{2}}{1+m_{1}m_{2}}\\right|=\\left|\\dfrac{-2+\\frac{1}{3}}{1+\\frac{2}{3}}\\right|=\\dfrac{\\frac{5}{3}}{\\frac{5}{3}}=1$"
      },
      {
       "t": "f",
       "x": "$\\theta=45^{\\circ}$"
      },
      {
       "t": "p",
       "x": "The general formula gives the same number: with $a=2$, $2h=7$ and $b=3$,"
      },
      {
       "t": "f",
       "x": "$\\tan\\theta=\\dfrac{2\\sqrt{h^{2}-ab}}{a+b}=\\dfrac{2\\sqrt{\\frac{49}{4}-6}}{5}=\\dfrac{2\\cdot\\frac{5}{2}}{5}=1$"
      }
     ]
    },
    {
     "q": "Show that $6x^{2}+5xy-6y^{2}=0$ represents a pair of perpendicular lines, and find the equations of the two lines.",
     "b": [
      {
       "t": "p",
       "x": "Factor the quadratic form:"
      },
      {
       "t": "f",
       "x": "$6x^{2}+5xy-6y^{2}=\\left(3x-2y\\right)\\left(2x+3y\\right)$"
      },
      {
       "t": "p",
       "x": "Indeed $\\left(3x-2y\\right)\\left(2x+3y\\right)=6x^{2}+9xy-4xy-6y^{2}=6x^{2}+5xy-6y^{2}$."
      },
      {
       "t": "f",
       "x": "$3x-2y=0\\qquad\\text{and}\\qquad 2x+3y=0$"
      },
      {
       "t": "p",
       "x": "Their slopes are $\\dfrac{3}{2}$ and $-\\dfrac{2}{3}$, and the product of the slopes is"
      },
      {
       "t": "f",
       "x": "$\\dfrac{3}{2}\\cdot\\left(-\\dfrac{2}{3}\\right)=-1$"
      },
      {
       "t": "p",
       "x": "so the two lines are perpendicular. This also follows from the coefficients at once: for $ax^{2}+2hxy+by^{2}=0$ the lines are perpendicular exactly when $a+b=0$, and here $6+\\left(-6\\right)=0$."
      }
     ]
    },
    {
     "q": "Find the centre and the radius of the circle $x^{2}+y^{2}-4x+6y-12=0$.",
     "b": [
      {
       "t": "p",
       "x": "Complete the square in $x$ and in $y$:"
      },
      {
       "t": "f",
       "x": "$\\left(x^{2}-4x\\right)+\\left(y^{2}+6y\\right)=12$"
      },
      {
       "t": "f",
       "x": "$\\left(x-2\\right)^{2}-4+\\left(y+3\\right)^{2}-9=12$"
      },
      {
       "t": "f",
       "x": "$\\left(x-2\\right)^{2}+\\left(y+3\\right)^{2}=25$"
      },
      {
       "t": "p",
       "x": "This is $\\left(x-h\\right)^{2}+\\left(y-k\\right)^{2}=r^{2}$, so"
      },
      {
       "t": "f",
       "x": "$\\text{centre}\\ \\left(2,-3\\right),\\qquad r=5$"
      },
      {
       "t": "p",
       "x": "The formula route gives the same thing: for $x^{2}+y^{2}+2gx+2fy+c=0$ the centre is $\\left(-g,-f\\right)=\\left(2,-3\\right)$ and the radius is $\\sqrt{g^{2}+f^{2}-c}=\\sqrt{4+9+12}=5$."
      }
     ]
    },
    {
     "q": "Find the equation of the circle that passes through the points $\\left(1,2\\right)$, $\\left(3,-4\\right)$ and $\\left(5,-6\\right)$.",
     "b": [
      {
       "t": "p",
       "x": "Let the circle be $x^{2}+y^{2}+Dx+Ey+F=0$ and substitute each point."
      },
      {
       "t": "p",
       "x": "From $\\left(1,2\\right)$: $1+4+D+2E+F=0$, that is $D+2E+F=-5$."
      },
      {
       "t": "p",
       "x": "From $\\left(3,-4\\right)$: $9+16+3D-4E+F=0$, that is $3D-4E+F=-25$."
      },
      {
       "t": "p",
       "x": "From $\\left(5,-6\\right)$: $25+36+5D-6E+F=0$, that is $5D-6E+F=-61$."
      },
      {
       "t": "p",
       "x": "Subtract the first equation from the second: $2D-6E=-20$, so $D-3E=-10$."
      },
      {
       "t": "p",
       "x": "Subtract the second from the third: $2D-2E=-36$, so $D-E=-18$."
      },
      {
       "t": "p",
       "x": "Subtracting these two: $-2E=8$, so $E=-4$, then $D=-22$, and from the first equation $F=-5-D-2E=-5+22+8=25$."
      },
      {
       "t": "f",
       "x": "$x^{2}+y^{2}-22x-4y+25=0$"
      },
      {
       "t": "p",
       "x": "Check: the centre is $\\left(11,2\\right)$ and the radius is $\\sqrt{121+4-25}=10$. The distances from the centre to the three points are $\\sqrt{100}=10$, $\\sqrt{64+36}=10$ and $\\sqrt{36+64}=10$, so all three lie on the circle."
      }
     ]
    },
    {
     "q": "For the parabola $y^{2}=8x$, find the focus, the directrix and the length of the latus rectum, and find the equation of the tangent at the point $\\left(2,4\\right)$.",
     "b": [
      {
       "t": "p",
       "x": "Compare with the standard form $y^{2}=4ax$: here $4a=8$, so $a=2$."
      },
      {
       "t": "f",
       "x": "$\\text{focus}\\ \\left(2,0\\right),\\qquad\\text{directrix}\\ x=-2,\\qquad\\text{latus rectum}=4a=8$"
      },
      {
       "t": "p",
       "x": "The tangent to $y^{2}=4ax$ at $\\left(x_{1},y_{1}\\right)$ is $yy_{1}=2a\\left(x+x_{1}\\right)$. With $a=2$ and $\\left(2,4\\right)$:"
      },
      {
       "t": "f",
       "x": "$4y=4\\left(x+2\\right)\\quad\\Rightarrow\\quad y=x+2$"
      },
      {
       "t": "p",
       "x": "Check: the point $\\left(2,4\\right)$ satisfies $y=x+2$, and the slope of the parabola at that point is found from $2y\\dfrac{dy}{dx}=8$, giving $\\dfrac{dy}{dx}=\\dfrac{4}{y}=1$, which is the slope of the tangent."
      }
     ]
    },
    {
     "q": "For the ellipse $9x^{2}+25y^{2}=225$, find the vertices, the foci, the eccentricity and the directrices.",
     "b": [
      {
       "t": "p",
       "x": "Divide by $225$ to put the equation in standard form:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{x^{2}}{25}+\\dfrac{y^{2}}{9}=1$"
      },
      {
       "t": "p",
       "x": "so $a^{2}=25$ and $b^{2}=9$ with $a>b$: the major axis is along $x$. Then"
      },
      {
       "t": "f",
       "x": "$a=5,\\qquad b=3,\\qquad c^{2}=a^{2}-b^{2}=25-9=16,\\qquad c=4$"
      },
      {
       "t": "f",
       "x": "$\\text{vertices}\\ \\left(\\pm 5,0\\right),\\qquad\\text{co-vertices}\\ \\left(0,\\pm 3\\right),\\qquad\\text{foci}\\ \\left(\\pm 4,0\\right)$"
      },
      {
       "t": "f",
       "x": "$e=\\dfrac{c}{a}=\\dfrac{4}{5},\\qquad\\text{directrices}\\ x=\\pm\\dfrac{a}{e}=\\pm\\dfrac{25}{4}$"
      },
      {
       "t": "p",
       "x": "Check: the point $\\left(5,0\\right)$ gives $9\\cdot 25=225$, and $\\left(0,3\\right)$ gives $25\\cdot 9=225$, so both vertices lie on the curve."
      }
     ]
    },
    {
     "q": "For the hyperbola $16x^{2}-9y^{2}=144$, find the vertices, the foci, the eccentricity and the asymptotes.",
     "b": [
      {
       "t": "p",
       "x": "Divide by $144$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{x^{2}}{9}-\\dfrac{y^{2}}{16}=1$"
      },
      {
       "t": "p",
       "x": "so $a^{2}=9$ and $b^{2}=16$, with the transverse axis along $x$. For a hyperbola $c^{2}=a^{2}+b^{2}$:"
      },
      {
       "t": "f",
       "x": "$a=3,\\qquad b=4,\\qquad c=\\sqrt{9+16}=5$"
      },
      {
       "t": "f",
       "x": "$\\text{vertices}\\ \\left(\\pm 3,0\\right),\\qquad\\text{foci}\\ \\left(\\pm 5,0\\right),\\qquad e=\\dfrac{c}{a}=\\dfrac{5}{3}$"
      },
      {
       "t": "p",
       "x": "The asymptotes are the lines through the centre with slopes $\\pm\\dfrac{b}{a}$:"
      },
      {
       "t": "f",
       "x": "$y=\\pm\\dfrac{4}{3}x$"
      },
      {
       "t": "p",
       "x": "Check: $\\left(3,0\\right)$ gives $16\\cdot 9=144$, and the point $\\left(5,\\dfrac{16}{3}\\right)$ on the right branch gives $16\\cdot 25-9\\cdot\\dfrac{256}{9}=400-256=144$."
      }
     ]
    },
    {
     "q": "Find the centre, the foci and the eccentricity of $4x^{2}+9y^{2}-16x+18y-11=0$.",
     "b": [
      {
       "t": "p",
       "x": "Group the $x$ terms and the $y$ terms and complete both squares:"
      },
      {
       "t": "f",
       "x": "$4\\left(x^{2}-4x\\right)+9\\left(y^{2}+2y\\right)=11$"
      },
      {
       "t": "f",
       "x": "$4\\left[\\left(x-2\\right)^{2}-4\\right]+9\\left[\\left(y+1\\right)^{2}-1\\right]=11$"
      },
      {
       "t": "f",
       "x": "$4\\left(x-2\\right)^{2}+9\\left(y+1\\right)^{2}=11+16+9=36$"
      },
      {
       "t": "p",
       "x": "Divide by $36$:"
      },
      {
       "t": "f",
       "x": "$\\dfrac{\\left(x-2\\right)^{2}}{9}+\\dfrac{\\left(y+1\\right)^{2}}{4}=1$"
      },
      {
       "t": "p",
       "x": "This is an ellipse with centre $\\left(2,-1\\right)$, $a^{2}=9$, $b^{2}=4$, so $a=3$, $b=2$ and $c=\\sqrt{a^{2}-b^{2}}=\\sqrt{5}$. The major axis is horizontal, so the foci sit $c$ to the left and right of the centre:"
      },
      {
       "t": "f",
       "x": "$\\text{centre}\\ \\left(2,-1\\right),\\qquad\\text{foci}\\ \\left(2\\pm\\sqrt{5},-1\\right),\\qquad e=\\dfrac{\\sqrt{5}}{3}$"
      },
      {
       "t": "p",
       "x": "Check on the vertex $\\left(5,-1\\right)$, which is $3$ to the right of the centre: $4\\cdot 25+9\\cdot 1-16\\cdot 5+18\\cdot\\left(-1\\right)-11=100+9-80-18-11=0$, so it lies on the curve, and the completed form gives $\\dfrac{3^{2}}{9}+0=1$."
      }
     ]
    }
   ]
  }
 ]
};
