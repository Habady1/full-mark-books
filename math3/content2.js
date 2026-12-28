/* Lessons 8–14, the rules page and the list of slide mistakes. Same line format as content1.js. */
LESSONS.push({ id: 'maxmin', t: 'Maxima and minima', src: 'Lecture 4, Section 4, the doctor’s explanation', part: 'Using partial derivatives', body: [
r`<p class="lead">A maximum is a hilltop, a minimum is the bottom of a bowl, a saddle point is neither. At all three, $f_x=0$ and $f_y=0$.</p>
<div class="rule"><h3>The test</h3>$$\D=f_{xx}\,f_{yy}-(f_{xy})^2$$
<table class="tb"><thead><tr><th>$\D$</th><th>$f_{xx}$</th><th>The point is</th></tr></thead><tbody>
<tr><td>$>0$</td><td>$<0$</td><td>Maximum</td></tr><tr><td>$>0$</td><td>$>0$</td><td>Minimum</td></tr><tr><td>$<0$</td><td>any</td><td>Saddle point</td></tr><tr><td>$=0$</td><td>any</td><td>The test fails, no conclusion</td></tr></tbody></table>
<p>The printed slides use other letters for the same thing: $l=f_{xx},\;m=f_{xy},\;n=f_{yy}$ and $\D=ln-m^2$.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Find $f_x$ and $f_y$, and put each one $=0$.</li><li>Solve the two equations to get the <b>stationary points</b>.</li><li>Find $f_{xx},f_{yy},f_{xy}$.</li><li>For every point, calculate $\D$ and look at $f_{xx}$.</li><li>For a max or a min, put the point in $f$ to get the value.</li></ol></div>`,
ex('m1', 'The doctor’s example', 'The doctor’s explanation, Lecture 4 Problem 1, Section 4 Q1', r`Locate the stationary points and examine their nature: $u=x^4+y^4-2x^2+4xy-2y^2$`, r`
u_x=4x^3-4x+4y=0\quad\to(1)
? At a stationary point the surface is flat, so both first derivatives are $0$.
u_y=4y^3+4x-4y=0\quad\to(2)
? Differentiate by $y$: $y^4$ gives $4y^3$, $4xy$ gives $4x$, and $-2y^2$ gives $-4y$. It must be $0$ too.
# Add (1) and (2):
4x^3+4y^3=0
? $4y$ cancels $-4y$, and $-4x$ cancels $4x$.
x^3=-y^3
? Divide by $4$, then move $y^3$ to the other side.
y=-x\quad\to(3)
? Take the cube root of both sides. The cube root of a minus is a minus.
# Put (3) in (1):
4x^3-8x=0
? $4y=-4x$, so $-4x-4x=-8x$.
x(x^2-2)=0
? Divide by $4$, then take the common $x$ out.
x=0,\;\sqrt2,\;-\sqrt2
? When two things multiply to $0$, one of them is $0$. So $x=0$, or $x^2=2$, and that gives $x=\pm\sqrt2$.
\text{Points: }(0,0),\quad(\sqrt2,-\sqrt2),\quad(-\sqrt2,\sqrt2)
? From (3), each $y$ is the opposite of its $x$.
u_{xx}=12x^2-4,\qquad u_{yy}=12y^2-4,\qquad u_{xy}=4
? Differentiate $u_x$ by $x$, then $u_y$ by $y$, then $u_x$ by $y$. We need all three for the test.
# At (0, 0):
\D=(-4)(-4)-(4)^2=0
? $\D=u_{xx}u_{yy}-(u_{xy})^2$. Put $x=0$ and $y=0$ in the three second derivatives.
! (0,0):\;\text{the test fails, not an extreme point}
? When the test gives $0$ it cannot decide. The doctor writes that this point is not an extreme point.
# At (√2, −√2) and (−√2, √2):
\D=(20)(20)-(4)^2=384>0
? $x^2=2$ and $y^2=2$ at both points, so $u_{xx}=12(2)-4=20$ and $u_{yy}=20$.
u_{xx}=20>0
? $\D>0$ says maximum or minimum. $u_{xx}>0$ curves up like a bowl, so it is a minimum.
u=4+4-4-8-4=-8
? Put the point in $u$ itself to get the value. $x^4=4$, $y^4=4$, $-2x^2=-4$, $4xy=-8$, $-2y^2=-4$.
! (\sqrt2,-\sqrt2),\;(-\sqrt2,\sqrt2):\;\text{Minimum}=-8
? Both points give the same numbers, so both are a minimum with the same value.`, { surf: 1 }),
r`<div class="warn"><b>Mistake in Section 4.</b> The section divides $u_x$ by $4$ but leaves $u_{xy}=4$, so it gets $\D=-15$ and calls $(0,0)$ a saddle point by the test. With the correct numbers $\D=0$, which is what the doctor writes by hand. The two minimum points are the same either way.<br>If you are asked what $(0,0)$ really is: $u(x,x)=2x^4>0$ but $u(x,0)=x^4-2x^2<0$ near it, so it is neither a maximum nor a minimum.</div>`,
ex('m2', 'Product with a bracket', 'The doctor’s explanation, Lecture 4 Problem 2', r`Investigate the maxima and minima of $f(x,y)=x^3y^2(1-x-y)$`, r`
f=x^3y^2-x^4y^2-x^3y^3
? Open the bracket first, so you only need the power rule.
f_x=3x^2y^2-4x^3y^2-3x^2y^3=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a maximum or a minimum. $y$ is a number here.
x^2y^2(3-4x-3y)=0\quad\to(1)
? Taking $x^2y^2$ out leaves a simple straight equation.
f_y=2x^3y-2x^4y-3x^3y^2=0
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
x^3y(2-2x-3y)=0\quad\to(2)
? Take the common $x^3y$ out. This leaves a small bracket that is easy to solve.
3-4x-3y=0
? From (1), the bracket must be $0$. The other choice, $x=0$ or $y=0$, does not help the test.
2-2x-3y=0
? If $x=0$ or $y=0$, then $\D=0$ and the test fails. So use the two brackets.
# Subtract them:
1-2x=0
? $3-2=1$, $-4x-(-2x)=-2x$, and $-3y$ cancels $-3y$. We subtract to lose $y$.
x=\frac12
? Move $1$, then divide by $-2$.
2-1-3y=0
? Put $x=\frac12$ in the second bracket: $2x=1$.
y=\frac13
? $1-3y=0$, so $3y=1$.
\text{Point: }\left(\frac12,\frac13\right)
? Put $x$ and $y$ together. This is the point we test.
f_{xx}=6xy^2-12x^2y^2-6xy^3=\frac13-\frac13-\frac19=-\frac19
? Differentiate $f_x$ by $x$ again. Then put $x=\frac12$ and $y=\frac13$.
f_{yy}=2x^3-2x^4-6x^3y=\frac14-\frac18-\frac14=-\frac18
? Differentiate $f_y$ by $y$ again. Then put the point in.
f_{xy}=6x^2y-8x^3y-9x^2y^2=\frac12-\frac13-\frac14=-\frac{1}{12}
? Differentiate $f_x$ by $y$. Then put the point in.
\D=\left(-\frac19\right)\left(-\frac18\right)-\left(-\frac{1}{12}\right)^2
? $\D=f_{xx}f_{yy}-(f_{xy})^2$.
\D=\frac{1}{72}-\frac{1}{144}=\frac{1}{144}>0
? $\frac19\cdot\frac18=\frac{1}{72}$, because minus times minus is plus. $\left(\frac{1}{12}\right)^2=\frac{1}{144}$. And $\frac{1}{72}=\frac{2}{144}$.
f_{xx}<0
? $\D>0$ says maximum or minimum. $f_{xx}<0$ curves down like a hill, so it is a maximum.
f\left(\frac12,\frac13\right)=\frac18\cdot\frac19\left(1-\frac12-\frac13\right)=\frac{1}{72}\cdot\frac16
? Put the point in $f$ itself to get the value. $x^3=\frac18$, $y^2=\frac19$, and the bracket is $\frac16$.
! \text{Maximum at }\left(\frac12,\frac13\right),\text{ value }\frac{1}{432}
? $72\times6=432$.`),
ex('m3', 'Word problem', 'The doctor’s explanation, Lecture 4 Problem 3, Section 4', r`Find three positive numbers whose sum is $100$ and whose product is maximum.`, r`
x+y+z=100
? Give the three numbers letters. This is the first thing the question says: the sum is $100$.
z=100-x-y
? The test works with two letters, so use the sum to remove $z$.
f(x,y)=xyz=xy(100-x-y)
? This is the second thing: we want the biggest product. We put $z$ in, so only two letters are left.
f=100xy-x^2y-xy^2
? Open the bracket, so it is easy to differentiate.
f_x=100y-2xy-y^2=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a maximum. $y$ is a number here.
y(100-2x-y)=0\quad\to(1)
? Take $y$ out as a common factor.
f_y=100x-x^2-2xy=0
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
x(100-x-2y)=0\quad\to(2)
? Take the common $x$ out.
# The numbers are positive, so solve the brackets:
100-2x-y=0
? This is the bracket from (1). $y=0$ is not allowed, because the numbers are positive.
200-2x-4y=0
? This is the second bracket times $2$. Now $2x$ cancels when you subtract.
# Subtract them:
-100+3y=0
? $100-200=-100$, $-2x$ cancels $-2x$, and $-y-(-4y)=3y$.
y=\frac{100}{3}
? Move $-100$, then divide by $3$.
x=\frac{100}{3}
? Put $y=\frac{100}{3}$ in $100-2x-y=0$: $2x=\frac{200}{3}$, so $x=\frac{100}{3}$.
f_{xx}=-2y=-\frac{200}{3}
? Differentiate $f_x$ by $x$ again: only $-2xy$ has $x$. Then put $y=\frac{100}{3}$.
f_{yy}=-2x=-\frac{200}{3}
? Differentiate $f_y$ by $y$ again: only $-2xy$ has $y$. Then put $x=\frac{100}{3}$.
f_{xy}=100-2x-2y=-\frac{100}{3}
? Differentiate $f_x$ by $y$. Then put the point in: $\frac{300-200-200}{3}=-\frac{100}{3}$.
\D=\left(-\frac{200}{3}\right)\left(-\frac{200}{3}\right)-\left(-\frac{100}{3}\right)^2=\frac{10000}{3}>0
? $\D=f_{xx}f_{yy}-(f_{xy})^2$, at $x=y=\frac{100}{3}$.
f_{xx}<0\quad\text{Maximum}
? $\D>0$ says maximum or minimum. $f_{xx}<0$ curves down like a hill, so it is a maximum.
z=100-\frac{100}{3}-\frac{100}{3}
? Go back to $z=100-x-y$ to get the third number.
! x=y=z=\frac{100}{3}
? The three numbers are equal. Check: their sum is $100$.`),
{ gen: 'maxmin', t: 'Classify the points' },
r`<h2>Solve these on paper</h2>`,
pr('m4', r`$f=2(x^2-y^2)-x^4+y^4$`, 'Lecture 4 Problem 4', 'Find the maxima and minima.', r`
f_x=4x-4x^3=0
? From $f=2x^2-2y^2-x^4+y^4$. The terms with only $y$ become $0$.
4x(1-x^2)=0
x=0,\;\pm1
f_y=-4y+4y^3=0
-4y(1-y^2)=0
y=0,\;\pm1
? Every $x$ goes with every $y$, so there are nine points.
f_{xx}=4-12x^2,\qquad f_{yy}=-4+12y^2,\qquad f_{xy}=0
\D=(4-12x^2)(-4+12y^2)
? $f_{xy}=0$, because no term has $x$ and $y$ together.
# At (0, ±1):
\D=(4)(8)=32>0,\qquad f_{xx}=4>0
f(0,\pm1)=0-2-0+1=-1
! (0,\pm1):\;\text{Minimum, value }-1
# At (±1, 0):
\D=(-8)(-4)=32>0,\qquad f_{xx}=-8<0
f(\pm1,0)=2-0-1+0=1
! (\pm1,0):\;\text{Maximum, value }1
# At (0, 0):
\D=(4)(-4)=-16<0
# At (±1, ±1):
\D=(-8)(8)=-64<0
! (0,0)\text{ and }(\pm1,\pm1):\;\text{Saddle points}
? $\D<0$ is always a saddle point. You do not need $f_{xx}$.`),
pr('m5', r`$f=x^3y^2(12-3x-4y)$`, 'Section 4 Q2', 'Find the extreme values.', r`
f=12x^3y^2-3x^4y^2-4x^3y^3
? Open the bracket first, so you only need the power rule.
f_x=36x^2y^2-12x^3y^2-12x^2y^3=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a maximum or a minimum. $y$ is a number here.
12x^2y^2(3-x-y)=0\quad\to(1)
? Take the common $12x^2y^2$ out. This leaves a small bracket that is easy to solve.
f_y=24x^3y-6x^4y-12x^3y^2=0
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
6x^3y(4-x-2y)=0\quad\to(2)
? Take the common $6x^3y$ out.
3-x-y=0
? From (1), the bracket must be $0$.
4-x-2y=0
? From (2), the bracket must be $0$.
# Subtract them:
-1+y=0
? $3-4=-1$, $-x$ cancels $-x$, and $-y-(-2y)=y$. We subtract to lose $x$.
y=1,\qquad x=2
? $y=1$ from the line above. Put it in $3-x-y=0$ to get $x=2$.
\text{Point: }(2,1)
? If $x=0$ or $y=0$, then $\D=0$ and the test fails, so only this point is used.
f_{xx}=72xy^2-36x^2y^2-24xy^3=144-144-48=-48
? The numbers come from putting $x=2$ and $y=1$ in.
f_{yy}=24x^3-6x^4-24x^3y=192-96-192=-96
? Differentiate $f_y$ by $y$ again. Then put $x=2$ and $y=1$.
f_{xy}=72x^2y-24x^3y-36x^2y^2=288-192-144=-48
? Differentiate $f_x$ by $y$. Then put $x=2$ and $y=1$.
\D=(-48)(-96)-(-48)^2=4608-2304=2304>0
? $\D=f_{xx}f_{yy}-(f_{xy})^2$. It is positive, so this point is a maximum or a minimum.
f_{xx}<0
? $\D>0$ and $f_{xx}<0$, so it is a maximum.
f(2,1)=(8)(1)(12-6-4)=16
? Put the point in $f$ itself to get the value. $x^3=8$, $y^2=1$, and the bracket is $2$.
! \text{Maximum at }(2,1),\text{ value }16
? $\D>0$ and $f_{xx}<0$ together mean maximum.`),
r`<div class="warn"><b>Mistake in Section 4.</b> The section divides $f_x$ by $12$ and $f_y$ by $6$ before the second derivatives and gets $\D=48$. You may divide to solve the equations, but take $f_{xx},f_{yy},f_{xy}$ from the original $f_x,f_y$. The answer, maximum at $(2,1)$, is still right.</div>`,
pr('m6', r`$f=x^2y-3x^2-2y^2-4y+3$`, 'Section 4 Q3', 'Find the extreme values.', r`
f_x=2xy-6x=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a maximum or a minimum. $y$ is a number here.
2x(y-3)=0\quad\to(1)
? A product is $0$ when one part is $0$. So there are two cases: $y=3$ or $x=0$.
f_y=x^2-4y-4=0\quad\to(2)
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
# From (1), y = 3:
x^2-12-4=0
? Put $y=3$ in (2): $-4y=-12$.
x=\pm4
? $x^2=16$, and a square has two roots, $+4$ and $-4$.
# From (1), x = 0:
-4y-4=0
? Put $x=0$ in (2), so $x^2$ disappears.
y=-1
? Move $-4$, then divide by $-4$.
\text{Points: }(4,3),\quad(-4,3),\quad(0,-1)
? $y=3$ came with $x=4$ and $x=-4$. $x=0$ came with $y=-1$.
f_{xx}=2y-6,\qquad f_{yy}=-4,\qquad f_{xy}=2x
? Differentiate $f_x$ by $x$, then $f_y$ by $y$, then $f_x$ by $y$. We need all three for the test.
# At (4, 3) and (−4, 3):
\D=(0)(-4)-(\pm8)^2=-64<0
? $\D=f_{xx}f_{yy}-(f_{xy})^2$. At $y=3$, $f_{xx}=2(3)-6=0$.
! (4,3)\text{ and }(-4,3):\;\text{Saddle points}
? $\D<0$ always means a saddle point: up in one direction and down in the other.
# At (0, −1):
\D=(-8)(-4)-(0)^2=32>0,\qquad f_{xx}=-8<0
? Put $x=0$ and $y=-1$: $f_{xx}=-2-6=-8$, $f_{yy}=-4$ and $f_{xy}=0$.
f(0,-1)=0-0-2+4+3=5
? Put the point in $f$ itself to get the value.
! (0,-1):\;\text{Maximum, value }5
? $\D>0$ and $f_{xx}<0$ together mean maximum.`),
pr('m7', r`$f=x^4+y^4-4a^2xy$`, 'Section 4 Q4, Assignment', 'Find the extreme values.', r`
f_x=4x^3-4a^2y=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat there. $a$ and $y$ are numbers here.
y=\frac{x^3}{a^2}\quad\to(1)
? Divide by $4$, then get $y$ alone. We will put it in the other equation.
f_y=4y^3-4a^2x=0
? Differentiate by $y$ and put it equal to $0$. $a$ and $x$ are numbers here.
y^3=a^2x\quad\to(2)
? Divide by $4$, then move $a^2x$ to the other side.
# Put (1) in (2):
\frac{x^9}{a^6}=a^2x
? $y^3=\left(\frac{x^3}{a^2}\right)^3=\frac{x^9}{a^6}$.
x(x^8-a^8)=0
? Multiply by $a^6$: $x^9=a^8x$. Move it to one side, then take the common $x$ out. Do not divide by $x$, or you lose the point $(0,0)$.
x=0,\;\pm a
? $x^8=a^8$ gives $x=\pm a$.
\text{Points: }(0,0),\quad(a,a),\quad(-a,-a)
? Put each $x$ in (1) to get its $y$.
f_{xx}=12x^2,\qquad f_{yy}=12y^2,\qquad f_{xy}=-4a^2
? Differentiate $f_x$ by $x$, then $f_y$ by $y$, then $f_x$ by $y$. We need all three for the test.
# At (0, 0):
\D=0-16a^4=-16a^4<0
? Put $x=0$ and $y=0$: $f_{xx}$ and $f_{yy}$ are $0$, and $(-4a^2)^2=16a^4$.
! (0,0):\;\text{Saddle point}
? $\D<0$ always means a saddle point.
# At (a, a) and (−a, −a):
\D=(12a^2)(12a^2)-16a^4=128a^4>0,\qquad f_{xx}=12a^2>0
? $x^2=a^2$ and $y^2=a^2$ at both points. $144a^4-16a^4=128a^4$.
f=a^4+a^4-4a^4=-2a^4
? Put the point in $f$ itself. $xy=a^2$ at both points, so $-4a^2xy=-4a^4$.
! (a,a)\text{ and }(-a,-a):\;\text{Minimum, value }-2a^4
? $\D>0$ and $f_{xx}>0$ together mean minimum.`),
pr('m8', r`$f=xy(a-x-y)$`, 'Section 4 Q5, Assignment', r`Find the extreme values. Take $a>0$.`, r`
f=axy-x^2y-xy^2
? Open the bracket, so it is easy to differentiate.
f_x=ay-2xy-y^2=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat there. $a$ and $y$ are numbers here.
y(a-2x-y)=0\quad\to(1)
? Take the common $y$ out.
f_y=ax-x^2-2xy=0
? Differentiate by $y$ and put it equal to $0$. $a$ and $x$ are numbers here.
x(a-x-2y)=0\quad\to(2)
? Take the common $x$ out.
\text{Points: }(0,0),\quad(a,0),\quad(0,a),\quad\left(\frac a3,\frac a3\right)
? Each equation can be $0$ in two ways, so there are four combinations.
f_{xx}=-2y,\qquad f_{yy}=-2x,\qquad f_{xy}=a-2x-2y
? Differentiate $f_x$ by $x$, then $f_y$ by $y$, then $f_x$ by $y$. We need all three for the test.
# At (0, 0), (a, 0) and (0, a):
\D=0-a^2=-a^2<0
? At these points $x$ or $y$ is $0$, so $f_{xx}f_{yy}=0$. $f_{xy}$ is $a$ or $-a$, and its square is $a^2$.
! (0,0),(a,0),(0,a):\;\text{Saddle points}
? $\D<0$ always means a saddle point.
# At (a/3, a/3):
\D=\left(-\frac{2a}{3}\right)\left(-\frac{2a}{3}\right)-\left(-\frac a3\right)^2=\frac{a^2}{3}>0
? Put $x=\frac a3$ and $y=\frac a3$ in the three. $\frac{4a^2}{9}-\frac{a^2}{9}=\frac{3a^2}{9}=\frac{a^2}{3}$.
f_{xx}=-\frac{2a}{3}<0
? $a>0$, so this is negative and the point is a maximum.
f=\frac{a^2}{9}\left(a-\frac{2a}{3}\right)=\frac{a^3}{27}
? Put the point in $f$ itself. $xy=\frac{a^2}{9}$, and the bracket is $\frac a3$.
! \left(\frac a3,\frac a3\right):\;\text{Maximum, value }\frac{a^3}{27}
? $\D>0$ and $f_{xx}<0$ together mean maximum.`),
]});

LESSONS.push({ id: 'taylor', t: 'Taylor’s series', src: 'Lecture 5, Section 5', part: 'Using partial derivatives', body: [
r`<p class="lead">Rewrite $f(x,y)$ as powers of $(x-a)$ and $(y-b)$. You need the function and its derivatives at the point $(a,b)$.</p>
<div class="rule"><h3>Standard form, up to second order</h3>
$$\begin{aligned}f(x,y)={}&f(a,b)\\&+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2\\&+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}$$
<h3>Third order part, only if needed</h3>
$$\begin{aligned}\frac{1}{3!}\big[&f_{xxx}(x-a)^3+3f_{xxy}(x-a)^2(y-b)\\&+3f_{xyy}(x-a)(y-b)^2+f_{yyy}(y-b)^3\big]\end{aligned}$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Read $a$ and $b$ from the question. “In powers of $(x-1)$ and $(y+2)$” means $a=1,\;b=-2$.</li><li>Make a list of six lines: $f,\,f_x,\,f_y,\,f_{xy},\,f_{xx},\,f_{yy}$. Beside each one, its value at $(a,b)$.</li><li>Put the six numbers in the standard form.</li><li>Take the common factor out.</li></ol></div>`,
ex('t1', 'The lecture example', 'The doctor’s explanation, Lecture 5 Problem 1, Section 5 Q1', r`Expand $e^x\cos y$ about the point $\left(1,\frac\pi4\right)$`, r`
f=e^x\cos y\qquad\to\quad f\left(1,\tfrac\pi4\right)=\frac{e}{\sqrt2}
? Put $x=1$ and $y=\frac\pi4$ in. $\cos\frac\pi4=\sin\frac\pi4=\frac{1}{\sqrt2}$ and $e^1=e$.<br>Do the same in every line below.
f_x=e^x\cos y\qquad\to\quad f_x\left(1,\tfrac\pi4\right)=\frac{e}{\sqrt2}
? By $x$, $\cos y$ is a number and $e^x$ stays $e^x$. So nothing changes.
f_y=-e^x\sin y\qquad\to\quad f_y\left(1,\tfrac\pi4\right)=-\frac{e}{\sqrt2}
? The derivative of $\cos y$ is $-\sin y$. $e^x$ is a number here.
f_{xy}=-e^x\sin y\qquad\to\quad f_{xy}\left(1,\tfrac\pi4\right)=-\frac{e}{\sqrt2}
? Take $f_x=e^x\cos y$ and differentiate it by $y$: $\cos y$ gives $-\sin y$. At $\frac\pi4$, $\sin y=\frac{1}{\sqrt2}$.
f_{xx}=e^x\cos y\qquad\to\quad f_{xx}\left(1,\tfrac\pi4\right)=\frac{e}{\sqrt2}
? Take $f_x$ and differentiate it by $x$ again. $e^x$ stays, so nothing changes.
f_{yy}=-e^x\cos y\qquad\to\quad f_{yy}\left(1,\tfrac\pi4\right)=-\frac{e}{\sqrt2}
? Take $f_y=-e^x\sin y$ and differentiate it by $y$ again: $\sin y$ gives $\cos y$, and the minus stays.
! \begin{aligned}e^x\cos y=\frac{e}{\sqrt2}\Big[&1+(x-1)-\left(y-\tfrac\pi4\right)\\&-(x-1)\left(y-\tfrac\pi4\right)+\tfrac12(x-1)^2\\&-\tfrac12\left(y-\tfrac\pi4\right)^2+\cdots\Big]\end{aligned}
? Put these six numbers in Taylor's formula. $\frac{e}{\sqrt2}$ is in all of them, so take it out.`),
r`<div class="warn"><b>Slide mistake.</b> Lecture 5 writes $f_{xx}=-e^x\cos y$. It has no minus: differentiating $e^x\cos y$ by $x$ changes nothing. The section and the final answer are right.</div>`,
ex('t2', 'Polynomial, third order', 'The doctor’s explanation, Lecture 5 Problem 2, Section 5', r`Expand $x^2y+3y-2$ in powers of $(x-1)$ and $(y+2)$`, r`
a=1,\qquad b=-2
? $(y+2)=(y-(-2))$, so $b=-2$.
f=x^2y+3y-2\qquad\to\quad f(1,-2)=-2-6-2=-10
? Put $x=1$ and $y=-2$ in $f$. Do the same in every line below.
f_x=2xy\qquad\to\quad f_x(1,-2)=-4
? By $x$: $x^2y$ gives $2xy$, and the rest gives $0$. Then $2(1)(-2)=-4$.
f_y=x^2+3\qquad\to\quad f_y(1,-2)=4
? By $y$: $x^2y$ gives $x^2$, and $3y$ gives $3$. Then $1+3=4$.
f_{xx}=2y\qquad\to\quad f_{xx}(1,-2)=-4
? Take $f_x=2xy$ and differentiate it by $x$ again. Then $2(-2)=-4$.
f_{xy}=2x\qquad\to\quad f_{xy}(1,-2)=2
? Take $f_x=2xy$ and differentiate it by $y$. Then $2(1)=2$.
f_{yy}=0
? Take $f_y=x^2+3$ and differentiate it by $y$. There is no $y$, so it is $0$.
f_{xxy}=2
? Take $f_{xx}=2y$ and differentiate it by $y$.
f_{xxx}=f_{xyy}=f_{yyy}=0
? $f$ is a polynomial, so its derivatives end. This is why there are no dots at the end.
\begin{aligned}f={}&-10-4(x-1)+4(y+2)+\tfrac12(-4)(x-1)^2\\&+2(x-1)(y+2)+\tfrac16\left[3(2)(x-1)^2(y+2)\right]\end{aligned}
? $\frac16=\frac{1}{3!}$, and the $3$ is in front of $f_{xxy}$ in the third order formula.
! \begin{aligned}x^2y+3y-2={}&-10-4(x-1)+4(y+2)\\&-2(x-1)^2+2(x-1)(y+2)\\&+(x-1)^2(y+2)\end{aligned}
? Multiply the numbers: $\frac12(-4)=-2$, and $\frac16\cdot3\cdot2=1$.`),
r`<div class="warn"><b>Slide mistakes.</b> In this problem Lecture 5 writes $f_x(1,-2)=-10$, $f_{xy}(1,-2)=4$ and starts the answer with $+10$. The correct values are $-4$, $2$ and $-10$. Check with $x=1,y=-2$: the left side is $-10$, so the answer must start with $-10$.</div>`,
{ gen: 'taylor', t: 'The six numbers' },
r`<h2>Solve these on paper</h2>`,
pr('t3', r`$f(x,y)=x\,e^y$ near $(1,0)$`, 'Section 5 Q2', 'Expand.', r`
f=xe^y\qquad\to\quad f(1,0)=1
? Put $x=1$ and $y=0$ in. $e^0=1$. Do the same in every line below.
f_x=e^y\qquad\to\quad f_x(1,0)=1
? By $x$, $e^y$ is a number and $x$ gives $1$. Then put $y=0$: $e^0=1$.
f_y=xe^y\qquad\to\quad f_y(1,0)=1
? By $y$, $x$ is a number and $e^y$ stays. Then put $x=1$ and $y=0$.
f_{xy}=e^y\qquad\to\quad f_{xy}(1,0)=1
? Take $f_x=e^y$ and differentiate it by $y$. It stays the same.
f_{xx}=0
? Take $f_x=e^y$ and differentiate it by $x$. There is no $x$, so it is $0$.
f_{yy}=xe^y\qquad\to\quad f_{yy}(1,0)=1
? Take $f_y=xe^y$ and differentiate it by $y$ again. It stays the same.
! xe^y=1+(x-1)+y+(x-1)y+\tfrac12y^2+\cdots
? $b=0$, so $(y-b)$ is just $y$. $f_{xx}=0$, so its term disappears.`),
pr('t4', r`$f(x,y)=e^{xy}$ near $(1,1)$`, 'Section 5 Q3', 'Expand.', r`
f=e^{xy}\qquad\to\quad f(1,1)=e
? Put $x=1$ and $y=1$ in: $e^{1\cdot1}=e$. Do the same in every line below.
f_x=ye^{xy}\qquad\to\quad f_x(1,1)=e
? $e$ to a power stays, times the derivative of the power. $xy$ by $x$ is $y$.
f_y=xe^{xy}\qquad\to\quad f_y(1,1)=e
? $e$ to a power stays, times the derivative of the power. $xy$ by $y$ is $x$.
f_{xy}=(1+xy)e^{xy}\qquad\to\quad f_{xy}(1,1)=2e
? $f_x=y\,e^{xy}$ has $y$ in both parts, so use the product rule.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
f_{xx}=y^2e^{xy}\qquad\to\quad f_{xx}(1,1)=e
? Take $f_x=ye^{xy}$ and differentiate it by $x$ again. $y$ is a number, and the power gives another $y$.
f_{yy}=x^2e^{xy}\qquad\to\quad f_{yy}(1,1)=e
? Take $f_y=xe^{xy}$ and differentiate it by $y$ again. $x$ is a number, and the power gives another $x$.
! \begin{aligned}e^{xy}=e\Big[&1+(x-1)+(y-1)+2(x-1)(y-1)\\&+\tfrac12(x-1)^2+\tfrac12(y-1)^2+\cdots\Big]\end{aligned}
? Put the values in the Taylor formula with $a=1$ and $b=1$. Every value has $e$, so take $e$ out. $f_{xy}=2e$, so it gives the $2$.`),
]});

LESSONS.push({ id: 'double', t: 'Double integrals', src: 'Lecture 6, Section 6', part: 'Multiple integrals', body: [
r`<p class="lead">Do the inside integral first and treat the other letter as a number. Then do the outside.</p>
<div class="rule"><h3>Order</h3>
$$\int_a^b\int_c^d f(x,y)\,dy\,dx$$$$=\int_a^b\left[\int_c^d f(x,y)\,dy\right]dx$$
<p>The first $d$ goes with the inside limits. In $dy\,dx$ the inside limits are for $y$.</p>
<p>If all limits are numbers, you may swap the order: $\int_a^b\int_c^d f\,dy\,dx=\int_c^d\int_a^b f\,dx\,dy$.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Integrate the inside. Put its limits: top minus bottom.</li><li>Simplify until only one letter is left.</li><li>Integrate the outside and put its limits.</li><li>If the inside cannot be integrated, like $\int e^{x^2}dx$, <b>draw the region and reverse the order</b>.</li></ol></div>`,
ex('i50', 'Limits with a letter', 'The doctor’s explanation, Lecture 6 Example 50, Section 6 Ex 2', r`Evaluate $\int_0^1\!\int_x^1(x^2+y^2)\,dy\,dx$`, r`
=\int_0^1\left[x^2y+\frac{y^3}{3}\right]_x^1dx
? The inside is $dy$, so $x^2$ is a number here.
=\int_0^1\left[\left(x^2+\frac13\right)-\left(x^3+\frac{x^3}{3}\right)\right]dx
? Put $y=1$, then subtract what you get with $y=x$.
=\int_0^1\left(x^2+\frac13-\frac{4x^3}{3}\right)dx
? Put the same letters together: $-x^3-\frac{x^3}{3}=-\frac{4x^3}{3}$.
=\left[\frac{x^3}{3}+\frac x3-\frac{x^4}{3}\right]_0^1
? Integrate by $x$: add $1$ to the power and divide by it. $\frac43\cdot\frac{x^4}{4}=\frac{x^4}{3}$.
=\frac13+\frac13-\frac13
? Put $x=1$. Then put $x=0$, and all of it gives $0$.
! =\frac13
? $\frac13-\frac13=0$, so only one $\frac13$ is left.`),
ex('i52', 'Reverse the order', 'The doctor’s explanation, Lecture 6 Example 52, Section 6 Ex 4', r`Evaluate $\iint_R e^{x^2}\,dx\,dy$ where $R:\;2y\le x\le2$ and $0\le y\le1$`, r`
# This cannot be integrated by x, so integrate by y first.
? $\int e^{x^2}\,dx$ needs an $x$ beside it. Change the order, and the $x$ appears.
# From the drawing: y goes from 0 up to the line, x goes from 0 to 2.
x=2y\;\Rightarrow\;y=\frac x2
? Get $y$ alone, because now $y$ is the inside integral and we need its limits.
I=\int_0^2\int_0^{\frac x2}e^{x^2}\,dy\,dx
? It is the same region, only read the other way.
=\int_0^2\left[y\,e^{x^2}\right]_0^{\frac x2}dx
? By $y$, $e^{x^2}$ is only a number, so its integral is $y$ times it.
=\frac12\int_0^2x\,e^{x^2}\,dx
? Put $y=\frac x2$, then $y=0$. The $\frac12$ is a number, so it goes outside.
# Let:
u=x^2,\qquad du=2x\,dx,\qquad x\,dx=\frac12du
? The derivative of $x^2$ is $2x$, and we have $x$ next to $e^{x^2}$. That is why this substitution works.
=\frac12\cdot\frac12\int_0^4e^u\,du
? The limits change with the letter: $x=0$ gives $u=0$ and $x=2$ gives $u=4$.
=\frac14\left[e^u\right]_0^4
? The integral of $e^u$ is $e^u$. $\frac12\cdot\frac12=\frac14$.
! =\frac14\left(e^4-1\right)
? Put $u=4$, then $u=0$. $e^0=1$.`, { reg: 'r52' }),
ex('i53', 'Reverse the order, with a root', 'The doctor’s explanation, Lecture 6 Example 53, Section 6 Ex 5', r`Evaluate $\int_0^2\!\int_0^{\frac{y^2}{2}}\frac{y}{\sqrt{x^2+y^2+1}}\,dx\,dy$`, r`
# From the drawing: y goes from the curve up to 2, x goes from 0 to 2.
x=\frac{y^2}{2}\;\Rightarrow\;y=\sqrt{2x}
? Get $y$ alone, because now $y$ is the inside integral and we need its limits. Multiply by $2$, then take the root.
I=\int_0^2\int_{\sqrt{2x}}^2\frac{y}{\sqrt{x^2+y^2+1}}\,dy\,dx
? By $x$ it is hard. By $y$ it is easy: the $y$ on top is half the derivative of $x^2+y^2+1$.
=\int_0^2\left[\sqrt{x^2+y^2+1}\right]_{\sqrt{2x}}^2dx
? The derivative of $x^2+y^2+1$ by $y$ is $2y$, and we have $y$ on the top. So the integral is the root itself.
=\int_0^2\left[\sqrt{x^2+5}-\sqrt{x^2+2x+1}\right]dx
? At the lower limit $y^2=2x$. And $x^2+2x+1=(x+1)^2$, so that root disappears.
=\int_0^2\sqrt{x^2+5}\,dx-\int_0^2(x+1)\,dx
? $x^2+2x+1=(x+1)^2$, so its root is $x+1$. Then split it into two integrals.
# Use this rule:
\int\sqrt{x^2+a^2}\,dx=\frac x2\sqrt{x^2+a^2}+\frac{a^2}{2}\ln\left(x+\sqrt{x^2+a^2}\right)
? This is a ready rule. Here $a^2=5$.
\int_0^2\sqrt{x^2+5}\,dx=\left[\frac x2\sqrt{x^2+5}+\frac52\ln\left(x+\sqrt{x^2+5}\right)\right]_0^2
? Put $a^2=5$ in the rule, with limits from $0$ to $2$.
=3+\frac52\ln5-\frac52\ln\sqrt5
? Put $x=2$: $\sqrt{4+5}=3$, so you get $3$ and $\frac52\ln(2+3)$. Put $x=0$: you get $0$ and $\frac52\ln\sqrt5$.
=3+\frac54\ln5
? $\ln\sqrt5=\frac12\ln5$, so $\frac52-\frac54=\frac54$.
\int_0^2(x+1)\,dx=\left[\frac{x^2}{2}+x\right]_0^2=4
? Integrate each term. Put $x=2$: $2+2=4$. Put $x=0$: $0$.
I=3+\frac54\ln5-4
? The first integral minus the second one.
! I=\frac54\ln5-1
? $3-4=-1$.`, { reg: 'r53' }),
r`<p class="src">Section 6 prints the inside limit of this one as $\frac{x^2}{2}$. It is $\frac{y^2}{2}$, as in the lecture. The slides write $\log$ for $\ln$.</p>`,
{ gen: 'double', t: 'Evaluate the double integral' },
r`<h2>Solve these on paper</h2>`,
pr('i49', r`$\int_0^1\!\int_0^2(x+2)\,dy\,dx$`, 'The doctor’s explanation, Lecture 6 Example 49, Section 6 Ex 1', 'Evaluate.', r`
=\int_0^1\left[xy+2y\right]_0^2dx
? The inside is $dy$, so $x+2$ is a number and its integral is $(x+2)y$.
=\int_0^1(2x+4)\,dx
? Put $y=2$: $2x+4$. Put $y=0$: $0$.
=\left[x^2+4x\right]_0^1
? Integrate by $x$: $2x$ gives $x^2$, and $4$ gives $4x$.
=1+4
? Put $x=1$. Then put $x=0$, and it gives $0$.
! =5
? Add them.`),
pr('i51', r`$\int_2^3\!\int_1^2\frac{dx\,dy}{xy}$`, 'The doctor’s explanation, Lecture 6 Example 51, Section 6 Ex 3', 'Evaluate.', r`
=\int_2^3\frac{1}{y}\left[\ln x\right]_1^2dy
? $\int\frac1x\,dx=\ln x$. The $\frac1y$ is a number here, so it waits outside.
=(\ln2-\ln1)\int_2^3\frac{dy}{y}
? The $x$ part has no $y$ in it, so it comes out as a number. $\ln1=0$.
=\ln2\left[\ln y\right]_2^3
? $\ln1=0$, so the first bracket is $\ln2$. It is a number, so it stays in front. The integral of $\frac1y$ is $\ln y$.
=\ln2\,(\ln3-\ln2)
? Put $y=3$, then $y=2$, and subtract.
! =\ln2\,\ln\frac32
? Subtracting two $\ln$ divides their insides: $\ln3-\ln2=\ln\frac32$.`),
pr('i54', 'Volume in the first octant', 'The doctor’s explanation, Lecture 6 Example 54', r`The cylinder $x^2+z^2=1$ is cut by the planes $y=0,\;z=0$ and $x=y$. Find the volume of the region in the first octant.`, r`
z=\sqrt{1-x^2}
? $z$ is the height of the solid. In the first octant $z$ is positive, so take the positive root.
# In the xy plane the region is bounded by x = 0, x = 1, y = 0 and y = x:
V=\iint z\,dy\,dx=\int_0^1\int_0^x\sqrt{1-x^2}\,dy\,dx
? The volume is the height $z$ added over the base, so $\sqrt{1-x^2}$ goes inside the integral.
=\int_0^1\sqrt{1-x^2}\left[y\right]_0^xdx
? There is no $y$ in $\sqrt{1-x^2}$, so it is a number here and stays outside. The integral of $1$ by $y$ is $y$.
=\int_0^1x\sqrt{1-x^2}\,dx
? Put $y=x$, then $y=0$.
=-\frac13\left[(1-x^2)^{\frac32}\right]_0^1
? The derivative of $1-x^2$ is $-2x$, so you get $-\frac12\cdot\frac23=-\frac13$.
! V=\frac13\text{ cubic units}
? Put $x=1$: the bracket is $0$. Put $x=0$: the bracket is $1$. So $-\frac13(0-1)=\frac13$.`),
]});

LESSONS.push({ id: 'triple', t: 'Triple integrals', src: 'Lecture 6, Section 6', part: 'Multiple integrals', body: [
r`<p class="lead">Same idea, three times: $z$ first, then $y$, then $x$.</p>
<div class="rule"><h3>Order</h3>$$\int_{x_1}^{x_2}\!\int_{y_1(x)}^{y_2(x)}\!\int_{z_1(x,y)}^{z_2(x,y)}f\,dz\,dy\,dx$$$$=\int_{x_1}^{x_2}\left[\int_{y_1}^{y_2}\left[\int_{z_1}^{z_2}f\,dz\right]dy\right]dx$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Integrate by $z$, with $x$ and $y$ as numbers. Put the limits. Now there is no $z$.</li><li>Integrate by $y$, with $x$ as a number. Put the limits.</li><li>Integrate by $x$.</li></ol></div>`,
ex('i63', 'Number limits', 'The doctor’s explanation, Lecture 6 Example 63, Section 6 Ex 6', r`Evaluate $\int_0^2\!\int_1^3\!\int_1^2xy^2z\,dz\,dy\,dx$`, r`
=\int_0^2\int_1^3\left[\frac{xy^2z^2}{2}\right]_1^2dy\,dx
? $x$ and $y$ are numbers while you integrate by $z$.
=\int_0^2\int_1^3\left(2xy^2-\frac{xy^2}{2}\right)dy\,dx
? Put $z=2$: $\frac{4xy^2}{2}=2xy^2$. Put $z=1$: $\frac{xy^2}{2}$. Then subtract.
=\frac32\int_0^2\int_1^3xy^2\,dy\,dx
? $2-\frac12=\frac32$, and a number can come out in front.
=\frac32\int_0^2\left[\frac{xy^3}{3}\right]_1^3dx
? Integrate by $y$: $y^2$ gives $\frac{y^3}{3}$, and $x$ is a number.
=\frac12\int_0^2(27x-x)\,dx
? Put $y=3$: $27x$. Put $y=1$: $x$. And $\frac32\cdot\frac13=\frac12$.
=13\int_0^2x\,dx
? $27x-x=26x$, and half of it is $13x$.
=13\left[\frac{x^2}{2}\right]_0^2
? Integrate by $x$: $x$ gives $\frac{x^2}{2}$.
! =26
? Put $x=2$: $13\cdot\frac42=26$. Put $x=0$: $0$.`),
ex('i64', 'Letter limits', 'Lecture 6 Example 64', r`Evaluate $\int_0^a\!\int_0^x\!\int_0^yxyz\,dz\,dy\,dx$`, r`
=\int_0^a\int_0^x\left[\frac{xyz^2}{2}\right]_0^ydy\,dx
=\frac12\int_0^a\int_0^xxy^3\,dy\,dx
? The limit $z=y$ gives $y^2$, and $y\cdot y^2=y^3$.
=\frac12\int_0^a\left[\frac{xy^4}{4}\right]_0^xdx
=\frac18\int_0^ax^5\,dx
? The limit $y=x$ gives $x^4$, and $x\cdot x^4=x^5$.
=\frac18\left[\frac{x^6}{6}\right]_0^a
! =\frac{a^6}{48}`),
{ gen: 'triple', t: 'Evaluate the triple integral' },
r`<h2>Solve this on paper</h2>`,
pr('i65', r`$\int_0^\pi\!\int_0^{\frac\pi2}\!\int_0^1r^2\sin\theta\,dr\,d\theta\,d\phi$`, 'The doctor’s explanation, Lecture 6 Example 65', 'Evaluate.', r`
=\int_0^\pi\int_0^{\frac\pi2}\sin\theta\left[\frac{r^3}{3}\right]_0^1d\theta\,d\phi
? Integrate by $r$ first. $\sin\theta$ has no $r$, so it is a number here. $r^2$ gives $\frac{r^3}{3}$.
=\frac13\int_0^\pi\int_0^{\frac\pi2}\sin\theta\,d\theta\,d\phi
? Put $r=1$: $\frac13$. Put $r=0$: $0$. The $\frac13$ is a number, so it goes outside.
=\frac13\int_0^\pi\left[-\cos\theta\right]_0^{\frac\pi2}d\phi
? The integral of $\sin\theta$ is $-\cos\theta$. That is where the $\cos$ comes from.
=\frac13\int_0^\pi(0+1)\,d\phi
? $-\cos\frac\pi2=0$, and minus $(-\cos0)$ is $+1$.
=\frac13\left[\phi\right]_0^\pi
? The integral of $1$ by $\phi$ is $\phi$.
! =\frac\pi3
? Put $\phi=\pi$, then $\phi=0$.`),
]});

LESSONS.push({ id: 'separable', t: 'Separation of variables', src: 'Lecture 7, Section 7', part: 'Differential equations', body: [
r`<p class="lead">Put every $y$ with $dy$ on one side, every $x$ with $dx$ on the other, then integrate both sides.</p>
<div class="rule"><h3>Words you need</h3>
<p><b>Order</b>: the highest derivative in the equation. $\quad$<b>Degree</b>: the power of that highest derivative.</p>
$$\left(\frac{d^2x}{dt^2}\right)^3+2\left(\frac{dx}{dt}\right)^5=7$$<p>This one is second order, degree three.</p>
<p><b>General solution</b>: still has $c$. $\quad$<b>Particular solution</b>: $c$ is found from the <b>boundary conditions</b>.</p></div>
<div class="rule"><h3>The three types</h3>
$$\dd{y}{x}=f(x)\;\Rightarrow\;y=\int f(x)\,dx$$
$$\dd{y}{x}=f(y)\;\Rightarrow\;\int\frac{dy}{f(y)}=\int dx$$
$$\dd{y}{x}=f(x)\cdot f(y)\;\Rightarrow\;\int\frac{dy}{f(y)}=\int f(x)\,dx$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Get $\dd{y}{x}$ alone.</li><li>Separate the letters.</li><li>Integrate both sides and write $+c$ <b>once</b>.</li><li>If they give a condition, put it in, find $c$, and write the full answer again.</li></ol></div>`,
ex('o2', 'General solution', 'Lecture 7 Problem 2, Section 7', r`Determine the general solution of $x\dd{y}{x}=2-4x^3$`, r`
\dd{y}{x}=\frac2x-\frac{4x^3}{x}
? Divide both sides by $x$ to get $\dd{y}{x}$ alone.
dy=\left(\frac2x-4x^2\right)dx
? Multiply both sides by $dx$. We want $dy$ alone on one side, and everything with $x$ on the other.
\int dy=\int\left(\frac2x-4x^2\right)dx
? Now each side has only its own letter, so you can integrate both sides.
! y=2\ln x-\frac43x^3+c
? $\int\frac1x\,dx=\ln x$. One $c$ is enough for both sides.`),
ex('o4', 'Particular solution', 'Lecture 7 Problem 4, Section 7', r`Solve $2t\left(t-\dd{\theta}{t}\right)=5$, given $\theta=2$ when $t=1$`, r`
t-\dd{\theta}{t}=\frac{5}{2t}
? Divide both sides by $2t$ to free the bracket.
\dd{\theta}{t}=t-\frac{5}{2t}
? Get $\dd{\theta}{t}$ alone: move $t$ to the other side, then multiply by $-1$.
\int d\theta=\int\left(t-\frac{5}{2t}\right)dt
? Multiply by $dt$. Now each side has only its own letter, so integrate both sides.
\theta=\frac{t^2}{2}-\frac52\ln t+c\qquad\text{general solution}
? $t$ gives $\frac{t^2}{2}$ and $\frac1t$ gives $\ln t$. It is called general because $c$ can still be any number.
# Since θ = 2 when t = 1:
2=\frac12-\frac52\ln1+c
? Put $\theta=2$ and $t=1$ in, to find $c$.
c=\frac32
? $\ln1=0$, so $c=2-\frac12$.
! \theta=\frac{t^2}{2}-\frac52\ln t+\frac32\qquad\text{particular solution}
? Put $c=\frac32$ back. It is called particular because there is no unknown number left.`),
{ gen: 'separable', t: 'Find the particular solution' },
r`<h2>Solve these on paper</h2>`,
pr('o3', r`$5\dd{y}{x}+2x=3$`, 'Lecture 7 Problem 3', r`Find the particular solution given $y=1\frac25$ when $x=2$.`, r`
\dd{y}{x}=\frac{3-2x}{5}=\frac35-\frac{2x}{5}
? Move $2x$ to the other side, then divide by $5$.
y=\int\left(\frac35-\frac{2x}{5}\right)dx
? Multiply by $dx$ and integrate both sides. The integral of $dy$ is $y$.
y=\frac{3x}{5}-\frac{x^2}{5}+c
? $\frac35$ gives $\frac{3x}{5}$. $\frac{2x}{5}$ gives $\frac{x^2}{5}$. Add $c$.
# Since y = 1⅖ when x = 2:
\frac75=\frac65-\frac45+c
? $1\frac25=\frac75$.
c=1
? $\frac65-\frac45=\frac25$, and $\frac75-\frac25=1$.
! y=\frac{3x}{5}-\frac{x^2}{5}+1
? Put $c=1$ back in the general solution.`),
pr('o5', r`Bending moment: $\dd{M}{x}=-w(l-x)$`, 'Lecture 7 Problem 5, Section 7', r`$w$ and $l$ are constants. Find $M$ in terms of $x$ given $M=\frac12wl^2$ when $x=0$.`, r`
dM=(-wl+wx)\,dx
? Multiply both sides by $dx$ and open the bracket: $-w(l-x)=-wl+wx$.
\int dM=\int(-wl+wx)\,dx
? Now each side has only its own letter, so integrate both sides.
M=-wlx+\frac12wx^2+c\qquad\text{general solution}
? $-wl$ is a number, so it gives $-wlx$. $wx$ gives $\frac12wx^2$. Add $c$.
# Since M = ½wl² when x = 0:
c=\frac12wl^2
? With $x=0$ the other two terms are $0$.
M=\frac12wl^2-wlx+\frac12wx^2
? Put $c=\frac12wl^2$ back in the general solution.
M=\frac12w(l^2-2lx+x^2)
? Take the common $\frac12w$ out. $wlx$ is $2$ times $\frac12wlx$, so it gives $2lx$.
! M=\frac12w(l-x)^2\qquad\text{particular solution}
? $l^2-2lx+x^2$ is the perfect square $(l-x)^2$.`),
pr('o178-1', r`$\dd{y}{x}=\cos4x-2x$`, 'Section 7, Lecture 7 Exercise 178, 1', 'Solve.', r`
dy=(\cos4x-2x)\,dx
? Multiply both sides by $dx$. We want $dy$ alone on one side, and everything with $x$ on the other.
\int dy=\int(\cos4x-2x)\,dx
? Now each side has only its own letter, so integrate both sides.
! y=\frac14\sin4x-x^2+c
? The integral of $\cos$ is $\sin$. The inside is $4x$, so divide by $4$.`),
pr('o178-2', r`$2x\dd{y}{x}=3-x^3$`, 'Section 7, Lecture 7 Exercise 178, 2', 'Solve.', r`
\dd{y}{x}=\frac{3}{2x}-\frac{x^3}{2x}
? Divide both sides by $2x$ to get $\dd{y}{x}$ alone.
dy=\left(\frac{3}{2x}-\frac12x^2\right)dx
? Multiply both sides by $dx$. $\frac{x^3}{2x}=\frac12x^2$.
\int dy=\int\left(\frac{3}{2x}-\frac12x^2\right)dx
? Now each side has only its own letter, so integrate both sides.
! y=\frac32\ln x-\frac16x^3+c
? $\frac{3}{2x}$ gives $\frac32\ln x$. $\frac12x^2$ gives $\frac12\cdot\frac{x^3}{3}=\frac16x^3$. Add $c$.`),
pr('o178-3', r`$\dd{y}{x}+x=3$`, 'Section 7, Lecture 7 Exercise 178, 3', r`Solve, given $y=2$ when $x=1$.`, r`
dy=(3-x)\,dx
? Move $x$ to the other side, then multiply by $dx$.
\int dy=\int(3-x)\,dx
? Now each side has only its own letter, so integrate both sides.
y=3x-\frac12x^2+c
? $3$ gives $3x$, and $x$ gives $\frac12x^2$. Add $c$.
# Since y = 2 when x = 1:
2=3-\frac12+c
? Put $y=2$ and $x=1$ in, to find $c$.
c=-\frac12
? $3-\frac12=\frac52$, and $2-\frac52=-\frac12$.
! y=3x-\frac12x^2-\frac12
? Put $c=-\frac12$ back in the general solution.`),
pr('o178-4', r`$3\dd{y}{\theta}+\sin\theta=0$`, 'Section 7 Assignment, Exercise 178, 4', r`Solve, given $y=\frac23$ when $\theta=\frac\pi3$.`, r`
\dd{y}{\theta}=-\frac13\sin\theta
? Move $\sin\theta$ to the other side, then divide by $3$.
\int dy=-\frac13\int\sin\theta\,d\theta
? Multiply by $d\theta$. Now each side has only its own letter, so integrate both sides. $-\frac13$ is a number, so it goes outside.
y=\frac13\cos\theta+c
? The integral of $\sin\theta$ is $-\cos\theta$, and minus times minus is plus.
# Since y = ⅔ when θ = π/3:
\frac23=\frac13\left(\frac12\right)+c
? $\cos\frac\pi3=\frac12$.
c=\frac12
? $\frac13\cdot\frac12=\frac16$, and $\frac23-\frac16=\frac46-\frac16=\frac12$.
! y=\frac13\cos\theta+\frac12
? Put $c=\frac12$ back in the general solution.`),
pr('o178-5', r`$\frac{1}{e^x}+2=x-3\dd{y}{x}$`, 'Section 7 Assignment, Exercise 178, 5', r`Solve, given $y=1$ when $x=0$.`, r`
3\dd{y}{x}=x-2-e^{-x}
? Get $\dd{y}{x}$ alone on one side. $\frac{1}{e^x}=e^{-x}$.
\dd{y}{x}=\frac13\left(x-2-e^{-x}\right)
? Divide both sides by $3$, to get $\dd{y}{x}$ alone.
y=\frac13\left(\frac{x^2}{2}-2x+e^{-x}\right)+c
? The integral of $-e^{-x}$ is $+e^{-x}$.
# Since y = 1 when x = 0:
1=\frac13(1)+c
? Put $y=1$ and $x=0$ in, to find $c$. Only $e^0=1$ is left in the bracket.
c=\frac23
? $1-\frac13=\frac23$.
! y=\frac16\left(x^2-4x+\frac{2}{e^x}+4\right)
? $\frac23=\frac46$, so everything fits in one bracket with $\frac16$.`),
pr('o178-6', r`$\dd{y}{x}+\frac{x^2}{2}=3x$`, 'Section 7 Assignment, Exercise 178, 6', r`The gradient of a curve is given by this equation. Find the equation of the curve.`, r`
\dd{y}{x}=3x-\frac{x^2}{2}
? Move $\frac{x^2}{2}$ to the other side.
\int dy=\int\left(3x-\frac{x^2}{2}\right)dx
? Multiply by $dx$. Now each side has only its own letter, so integrate both sides.
! y=\frac32x^2-\frac{x^3}{6}+c
? $3x$ gives $\frac32x^2$. $\frac{x^2}{2}$ gives $\frac12\cdot\frac{x^3}{3}=\frac{x^3}{6}$. Add $c$.
# The slide cuts the question here. If a point is given, put it in to find c.`),
]});

LESSONS.push({ id: 'exact', t: 'Exact equations', src: 'Section 8', part: 'Differential equations', body: [
r`<p class="lead">Write the equation as $M\,dx+N\,dy=0$, test it, then use one formula.</p>
<div class="rule"><h3>The test</h3>$$\pd{M}{y}=\pd{N}{x}\;\Rightarrow\;\text{exact}$$
<h3>The solution</h3>$$\underset{(y\text{ constant})}{\int M\,dx}\;+\;\underset{(\text{terms free from }x)}{\int N\,dy}=c$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Arrange as $M\,dx+N\,dy=0$. $M$ is everything with $dx$, $N$ everything with $dy$, signs included.</li><li>Find $\pd{M}{y}$ and $\pd{N}{x}$. If equal, write “the equation is exact”.</li><li>Integrate all of $M$ by $x$, with $y$ constant.</li><li>From $N$, take <b>only the terms that have no $x$</b> and integrate them by $y$. If there are none, use $0$.</li><li>Add them and write $=c$.</li></ol></div>`,
ex('q1', r`Starting from $\dd{y}{x}$`, 'Section 8, Lecture 9 Problem 1', r`Solve $\dd{y}{x}+\frac{y\cos x+\sin y+y}{\sin x+x\cos y+x}=0$`, r`
(y\cos x+\sin y+y)\,dx+(\sin x+x\cos y+x)\,dy=0
? Multiply by the denominator and by $dx$ to get the form $M\,dx+N\,dy=0$.
M=y\cos x+\sin y+y
? $M$ is everything multiplied by $dx$.
N=\sin x+x\cos y+x
? $N$ is everything multiplied by $dy$.
\pd{M}{y}=\cos x+\cos y+1
? $x$ is a number here. $y\cos x$ gives $\cos x$, $\sin y$ gives $\cos y$ and $y$ gives $1$.
\pd{N}{x}=\cos x+\cos y+1
? $y$ is a number here. $\sin x$ gives $\cos x$, $x\cos y$ gives $\cos y$ and $x$ gives $1$.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so $M$ and $N$ come from one function. Then the formula works.
\int M\,dx+\int N\,dy=c
? This is the formula for exact equations. In the first integral $y$ is a number. In the second, take only the terms of $N$ that have no $x$.
# Every term of N has x, so the second integral is 0:
? $\int M\,dx$ already covers the terms that have $x$. Adding them again would count them twice.
\int(y\cos x+\sin y+y)\,dx+\int0\,dy=c
? Put $M$ in the first integral, and $0$ in the second.
! y\sin x+(\sin y+y)\,x=c
? The integral of $\cos x$ is $\sin x$. $\sin y+y$ has no $x$, so it is only multiplied by $x$.`),
ex('q3', 'Watch the signs', 'Section 8, Lecture 9 Problem 3', r`Solve $(x+y-1)\,dy-(x-y+2)\,dx=0$`, r`
M=-(x-y+2)
? $M$ multiplies $dx$ and $N$ multiplies $dy$. The minus belongs to $M$.
N=x+y-1
? $N$ is everything multiplied by $dy$.
\pd{M}{y}=1,\qquad\pd{N}{x}=1
? $M=-x+y-2$, so by $y$ it is $1$. $N=x+y-1$, so by $x$ it is $1$.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so the formula works.
# Terms of N free from x: y − 1
\int-(x-y+2)\,dx+\int(y-1)\,dy=c
? Use the formula $\int M\,dx+\int N\,dy=c$. In the second integral, take only the terms of $N$ that have no $x$.
-\frac{x^2}{2}+xy-2x+\frac{y^2}{2}-y=c
? First integral, with $y$ as a number: $-x$ gives $-\frac{x^2}{2}$, $y$ gives $xy$, $-2$ gives $-2x$.<br>Second integral: $y$ gives $\frac{y^2}{2}$, $-1$ gives $-y$.
! x^2-y^2-2xy+4x+2y=c_1
? Multiply by $-2$ to remove the fractions. $-2c$ is still a constant, so call it $c_1$.`),
{ gen: 'exact', t: 'Solve the exact equation' },
r`<h2>Solve these on paper</h2>`,
pr('q2', r`$\left(1+e^{\frac xy}\right)dx+e^{\frac xy}\left(1-\frac xy\right)dy=0$`, 'Section 8, Lecture 9 Problem 2', 'Solve.', r`
M=1+e^{\frac xy}
? $M$ is everything multiplied by $dx$.
N=e^{\frac xy}\left(1-\frac xy\right)
? $N$ is everything multiplied by $dy$.
\pd{M}{y}=e^{\frac xy}\left(\frac{-x}{y^2}\right)
? $e$ to a power stays, times the derivative of the power. $\frac xy$ by $y$ gives $\frac{-x}{y^2}$.
\pd{N}{x}=e^{\frac xy}\left(\frac{-1}{y}\right)+\left(1-\frac xy\right)e^{\frac xy}\left(\frac1y\right)
? Product rule, because $x$ is in both parts of $N$.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
\pd{N}{x}=e^{\frac xy}\left(\frac{-x}{y^2}\right)
? $\frac{-1}{y}$ and $\frac1y$ cancel.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so the formula works.
\int\left(1+e^{\frac xy}\right)dx+\int0\,dy=c
? Both terms of $N$ have $x$, so the second integral is $0$.
x+\frac{e^{\frac xy}}{\frac1y}=c
? $y$ is a number here, so divide by $\frac1y$, the derivative of the power.
! x+y\,e^{\frac xy}=c
? Dividing by $\frac1y$ is the same as multiplying by $y$.`),
pr('q4', r`$(e^y+1)\cos x\,dx+e^y\sin x\,dy=0$`, 'Section 8, Lecture 9 Problem 4', 'Solve.', r`
M=(e^y+1)\cos x
? $M$ is everything multiplied by $dx$.
N=e^y\sin x
? $N$ is everything multiplied by $dy$.
\pd{M}{y}=e^y\cos x
? $\cos x$ is a number here. $e^y$ stays, and $1$ gives $0$.
\pd{N}{x}=e^y\cos x
? $e^y$ is a number here, and $\sin x$ gives $\cos x$.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so the formula works.
\int(e^y+1)\cos x\,dx+\int0\,dy=c
? $N$ has $\sin x$, so nothing in it is free from $x$.
! (e^y+1)\sin x=c
? The integral of $\cos x$ is $\sin x$. $e^y+1$ is a number here.`),
r`<div class="warn"><b>Slide mistake.</b> The lecture ends problem 4 with $e^y\sin x=c$ and loses the $+1$. $(e^y+1)$ is constant when you integrate by $x$, so it stays: $(e^y+1)\sin x=c$.</div>`,
]});

LESSONS.push({ id: 'linear', t: 'Linear equations with constant coefficients', src: 'Lecture 9', part: 'Differential equations', body: [
r`<p class="lead">Change the equation into an ordinary equation in $m$. Its roots give you the answer directly.</p>
<div class="rule"><h3>Symbols</h3><p>$D$ means $\dd{}{x}$, so $D^2y=\frac{d^2y}{dx^2}$ and $D^3y=\frac{d^3y}{dx^3}$.</p><p>The equation is written $f(D)\,y=0$. The <b>auxiliary equation (A.E)</b> is $f(m)=0$.</p></div>
<div class="rule"><h3>From the roots to the answer</h3><table class="tb"><thead><tr><th>Roots of the A.E</th><th>Complementary function $y_c$</th></tr></thead><tbody>
<tr><td>Real and different: $m_1,m_2,m_3$</td><td>$c_1e^{m_1x}+c_2e^{m_2x}+c_3e^{m_3x}$</td></tr>
<tr><td>Two equal: $m_1,m_1,m_3$</td><td>$(c_1+c_2x)\,e^{m_1x}+c_3e^{m_3x}$</td></tr>
<tr><td>Three equal: $m_1,m_1,m_1$</td><td>$(c_1+c_2x+c_3x^2)\,e^{m_1x}$</td></tr></tbody></table>
<p class="src">The lecture table has the first two rows. The third continues the same pattern.</p></div>
<div class="warn"><b>Slide mistake.</b> The lecture prints $(c_1+c_2)e^{m_1x}$ for equal roots, in the table and in problem 1. The $x$ is missing. $c_1+c_2$ would be only one constant. The correct form is $(c_1+c_2x)e^{m_1x}$, and the lecture itself writes it that way in problem 2.</div>
<div class="how"><h3>How to solve</h3><ol><li>Write it with $D$.</li><li>Change $D$ to $m$ and put it $=0$.</li><li>Factor. For third or fourth degree, try $m=1,-1,2,-2$ until one gives $0$, then divide.</li><li>Write $y$ from the table.</li></ol></div>`,
ex('n1', 'Third order, two equal roots', 'Lecture 9 Solved problem 1', r`Solve $\frac{d^3y}{dx^3}-3\dd{y}{x}+2y=0$`, r`
(D^3-3D+2)\,y=0
? $D$ means $\frac{d}{dx}$, so $D^3y$ is the third derivative. Then take $y$ out.
\text{A.E:}\quad m^3-3m+2=0
? Put $y=e^{mx}$. Every derivative brings down one $m$, so write $m$ in place of $D$.
# m = 1 works, because 1 − 3 + 2 = 0. Divide by (m − 1):
(m-1)(m^2+m-2)=0
? Try $1$, $-1$, $2$ in place of $m$ until you get $0$. $m=1$ works, so $(m-1)$ is a factor.
(m-1)(m-1)(m+2)=0
m=1,\;1,\;-2
! y=(c_1+c_2x)\,e^{x}+c_3\,e^{-2x}
? $m=1$ comes twice, so the second one gets an $x$.`),
ex('n2', 'Fourth order, two pairs', 'Lecture 9 Solved problem 2', r`Solve $(D^4-2D^3-3D^2+4D+4)\,y=0$`, r`
\text{A.E:}\quad m^4-2m^3-3m^2+4m+4=0
# m = −1 works, because 1 + 2 − 3 − 4 + 4 = 0:
(m+1)(m^3-3m^2+4)=0
# m = −1 works again, because −1 − 3 + 4 = 0:
(m+1)(m+1)(m^2-4m+4)=0
(m+1)^2(m-2)^2=0
? $m^2-4m+4=(m-2)^2$.
m=-1,\;-1,\;2,\;2
! y=(c_1+c_2x)\,e^{-x}+(c_3+c_4x)\,e^{2x}
? Both roots come twice, so each one gets its own bracket with $x$.`),
{ gen: 'linear', t: 'Find the roots and the solution' },
]});

/* The main lessons, one for each lecture of the doctor. g = the sign on its tile, in = its parts. */
const MAIN = [
  { id: 'm1', g: 'f', t: 'Functions of two variables', src: 'Lecture 1, Section 1, Sheet 1', in: { domain: 'Domain', limits: 'Limits and continuity' } },
  { id: 'm2', g: '\\partial', t: 'Partial derivatives', src: 'Lecture 2, Section 2, Sheet 4', in: { partial: 'First order', second: 'Second order and proofs' } },
  { id: 'm3', g: 'J', t: 'Chain rule and Jacobian', src: 'Lecture 3, Section 3', in: { chain: 'Chain rule', jacobian: 'Jacobian', depend: 'Functional dependence' } },
  { id: 'm4', g: '\\cap', t: 'Maxima and minima', src: 'Lecture 4, Section 4', in: { maxmin: '' } },
  { id: 'm5', g: '\\Sigma', t: 'Taylor’s series', src: 'Lecture 5, Section 5', in: { taylor: '' } },
  { id: 'm6', g: '{\\textstyle\\iint}', t: 'Double and triple integrals', src: 'Lecture 6, Section 6', in: { double: 'Double integrals', triple: 'Triple integrals' } },
  { id: 'm7', g: 'dy', t: 'Differential equations', src: 'Lectures 7 and 9, Sections 7 and 8', in: { separable: 'Separation of variables', exact: 'Exact', linear: 'Constant coefficients' } },
];
/* Every “prove that”, “show that” and “verify that” in the lectures, sections and sheets. */
const PROOFS = ['p3', 'e139-8', 'x1', 'x2', 'x5', 's4-4-1', 's4-4-2', 'x4', 'x3', 'x14-3', 'x6', 'x14-4', 'x14-5', 'x14-6', 'x14-7', 'c3', 'c1', 'c2', 'j4', 'f1', 'j2', 'f2ii'];

const RULES = r`
<h2>Derivatives</h2><table class="tb g2"><tbody>
<tr><td>$\dd{}{x}x^n=n\,x^{n-1}$</td><td>$\dd{}{x}(u)^n=n\,u^{n-1}\,u'$</td></tr>
<tr><td>$\dd{}{x}e^{u}=u'\,e^{u}$</td><td>$\dd{}{x}\ln u=\frac{u'}{u}$</td></tr>
<tr><td>$\dd{}{x}\sin u=u'\cos u$</td><td>$\dd{}{x}\cos u=-u'\sin u$</td></tr>
<tr><td>$\dd{}{x}\tan u=u'\sec^2u$</td><td>$\dd{}{x}\sqrt u=\frac{u'}{2\sqrt u}$</td></tr>
<tr><td>$\dd{}{x}\sin^{-1}u=\frac{u'}{\sqrt{1-u^2}}$</td><td>$\dd{}{x}\cos^{-1}u=\frac{-u'}{\sqrt{1-u^2}}$</td></tr>
<tr><td>$\dd{}{x}\tan^{-1}u=\frac{u'}{1+u^2}$</td><td>Product: $(uv)'=u'v+uv'$</td></tr>
<tr><td colspan="2">Quotient: $\left(\frac uv\right)'=\frac{v\,u'-u\,v'}{v^2}$</td></tr></tbody></table>
<h2>Integrals</h2><table class="tb g2"><tbody>
<tr><td>$\int x^n\,dx=\frac{x^{n+1}}{n+1}+c$</td><td>$\int\frac{dx}{x}=\ln x+c$</td></tr>
<tr><td>$\int e^{ax}\,dx=\frac1a\,e^{ax}+c$</td><td>$\int\frac{f'(x)}{f(x)}\,dx=\ln f(x)+c$</td></tr>
<tr><td>$\int\cos ax\,dx=\frac1a\sin ax+c$</td><td>$\int\sin ax\,dx=-\frac1a\cos ax+c$</td></tr>
<tr><td>$\int f'\,f^n\,dx=\frac{f^{n+1}}{n+1}+c$</td><td>$\int f'\,e^{f}\,dx=e^{f}+c$</td></tr></tbody></table>
$$\int\sqrt{x^2+a^2}\,dx=\frac x2\sqrt{x^2+a^2}+\frac{a^2}{2}\ln\left(x+\sqrt{x^2+a^2}\right)+c$$
<h2>Logs and powers</h2><table class="tb g2"><tbody>
<tr><td>$\ln ab=\ln a+\ln b$</td><td>$\ln\frac ab=\ln a-\ln b$</td></tr>
<tr><td>$\ln a^n=n\ln a$</td><td>$\ln1=0,\quad\ln e=1$</td></tr>
<tr><td>$\frac{1}{x^n}=x^{-n}$</td><td>$\sqrt x=x^{\frac12}$</td></tr></tbody></table>
<h2>Trigonometry</h2><table class="tb g2"><tbody>
<tr><td>$\sin^2\theta+\cos^2\theta=1$</td><td>$\sin2\theta=2\sin\theta\cos\theta$</td></tr>
<tr><td>$\cos2\theta=\cos^2\theta-\sin^2\theta$</td><td>$\cos\frac\pi4=\sin\frac\pi4=\frac{1}{\sqrt2}$</td></tr>
<tr><td>$\cos\frac\pi3=\frac12,\quad\sin\frac\pi3=\frac{\sqrt3}{2}$</td><td>$\cos\frac{3\pi}{2}=0,\quad\sin\frac{3\pi}{2}=-1$</td></tr></tbody></table>
<h2>Inverse tan</h2><p>$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\frac{x+y}{1-xy}\right)$</p>
<h2>Same family</h2><p class="src">Your files do not write these ones. They are the missing members of the rules above, in case the doctor changes the function.</p>
<table class="tb g2"><tbody>
<tr><td>$\dd{}{x}\cot u=-u'\csc^2u$</td><td>$\dd{}{x}\sec u=u'\sec u\tan u$</td></tr>
<tr><td>$\dd{}{x}\csc u=-u'\csc u\cot u$</td><td>$\dd{}{x}a^{u}=u'\,a^{u}\ln a$</td></tr>
<tr><td>$\dd{}{x}\cot^{-1}u=\frac{-u'}{1+u^2}$</td><td>$\int\sec^2ax\,dx=\frac1a\tan ax+c$</td></tr>
<tr><td>$\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x+c$</td><td>$\int\frac{dx}{1+x^2}=\tan^{-1}x+c$</td></tr></tbody></table>
<p>Differential equations, when the roots of the A.E are complex, $m=a\pm ib$:</p>
$$y_c=e^{ax}\left(c_1\cos bx+c_2\sin bx\right)$$`;

const FORMULAS = [
['domain', 'Domain', r`$$\sqrt{\;\ge0\;}\qquad\ln(\;>0\;)\qquad\text{denominator}\ne0$$`],
['limits', 'Limits', r`<p>$\frac00$: factor, or conjugate. No limit: put $y=mx$ and $m$ stays.</p>`],
['partial', 'Partial derivatives', r`$$f_x:\;y\text{ constant}\qquad f_y:\;x\text{ constant}\qquad f_{xy}=f_{yx}$$$$f_x=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}$$`],
['chain', 'Chain rule', r`$$\pd{z}{x}=\pd{z}{u}\pd{u}{x}+\pd{z}{v}\pd{v}{x}$$$$\pd{z}{y}=\pd{z}{u}\pd{u}{y}+\pd{z}{v}\pd{v}{y}$$$$\dd{z}{t}=\pd{z}{x}\dd{x}{t}+\pd{z}{y}\dd{y}{t}$$`],
['jacobian', 'Jacobian', r`$$\J{u,v}{x,y}=\begin{vmatrix}u_x&u_y\\v_x&v_y\end{vmatrix}=u_xv_y-u_yv_x\qquad JJ'=1$$`],
['depend', 'Dependence', r`$$J=0\;\Rightarrow\;\text{dependent}\qquad J\ne0\;\Rightarrow\;\text{independent}$$$$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\frac{x+y}{1-xy}\right)$$`],
['maxmin', 'Max and min', r`$$f_x=0,\;f_y=0\qquad\D=f_{xx}f_{yy}-(f_{xy})^2$$<p>$\D>0,f_{xx}<0$: max. $\;\D>0,f_{xx}>0$: min. $\;\D<0$: saddle. $\;\D=0$: fails.</p>`],
['taylor', 'Taylor', r`$$\begin{aligned}f(x,y)={}&f+f_x(x-a)+f_y(y-b)+\tfrac12f_{xx}(x-a)^2\\&+f_{xy}(x-a)(y-b)+\tfrac12f_{yy}(y-b)^2+\cdots\end{aligned}$$`],
['double', 'Double and triple integrals', r`<p>Inside first, other letters constant. If stuck, draw the region and reverse the order.</p>`],
['separable', 'Separation of variables', r`$$\int\frac{dy}{f(y)}=\int f(x)\,dx+c$$`],
['exact', 'Exact', r`$$\pd{M}{y}=\pd{N}{x}\qquad\underset{(y\text{ constant})}{\int M\,dx}+\underset{(\text{free from }x)}{\int N\,dy}=c$$`],
['linear', 'Constant coefficients', r`$$f(m)=0$$$$m_1\ne m_2:\quad y=c_1e^{m_1x}+c_2e^{m_2x}$$$$m_1=m_2:\quad y=(c_1+c_2x)e^{m_1x}$$`]];

const FIXES = [
['domain', 'Lecture 1, level curves', r`Lists $z=6$ for $z=\sqrt{35-x^2-y^2}$`, r`Impossible, the biggest $z$ is $\sqrt{35}\cong5.92$`],
['depend', 'Lecture 3, dependence 2 (i)', r`$J=-e^x$`, r`$J=-e^{2x}$`],
['maxmin', 'Section 4, Q1', r`$\D=-15$ at $(0,0)$, saddle point`, r`$\D=0$, the test fails`],
['maxmin', 'Section 4, Q2', r`$\D=48$ at $(2,1)$`, r`$\D=2304$, still a maximum`],
['taylor', 'Lecture 5, problem 1', r`$f_{xx}=-e^x\cos y$`, r`$f_{xx}=e^x\cos y$`],
['taylor', 'Lecture 5, problem 2', r`$f_x=-10,\;f_{xy}=4$, answer starts $+10$`, r`$f_x=-4,\;f_{xy}=2$, answer starts $-10$`],
['double', 'The doctor’s explanation, Lecture 6 example 53', r`$\int\sqrt{x^2+5}\,dx$ has $\frac{25}{2}\log$`, r`$\frac52\log$, because $a^2=(\sqrt5)^2=5$`],
['double', 'Section 6, example 5', r`Inside limit $\frac{x^2}{2}$`, r`Inside limit $\frac{y^2}{2}$`],
['exact', 'Lecture 9, exact problem 4', r`$e^y\sin x=c$`, r`$(e^y+1)\sin x=c$`],
['linear', 'Lecture 9, table and problem 1', r`$(c_1+c_2)e^{m_1x}$`, r`$(c_1+c_2x)e^{m_1x}$`]];
