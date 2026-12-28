/* Lessons 1–7. Text uses $…$ for math. In a solution every line is one math line; "# " starts a line of words, "? " says why the line above is true (only the important ones) and "! " is the boxed final answer. */
const r = String.raw;
const ex = (id, t, src, q, sol, fig) => ({ k: 'ex', id, t, src, q, sol, fig });      // worked example, open
const pr = (id, t, src, q, sol, fig) => ({ k: 'pr', id, t, src, q, sol, fig });      // solve on paper, solution hidden
const LESSONS = [];

LESSONS.push({ id: 'domain', t: 'Domain', src: 'Section 1', part: 'Functions of two variables', body: [
r`<p class="lead">$z=f(x,y)$ takes a point $(x,y)$ and gives one number $z$. The <b>domain</b> $D$ is every point $(x,y)$ you are allowed to put in.</p>
<div class="rule"><h3>Rules for the domain</h3><table class="tb"><thead><tr><th>Function has</th><th>Write</th></tr></thead><tbody>
<tr><td>Polynomial, $e^{(\;)}$, $\sin$, $\cos$, odd root</td><td>$D=\R^2$ (all points)</td></tr>
<tr><td>Even root $\sqrt{\text{inside}}$</td><td>inside $\ge 0$</td></tr>
<tr><td>$\ln(\text{inside})$</td><td>inside $>0$</td></tr>
<tr><td>Fraction</td><td>denominator $\ne 0$</td></tr></tbody></table></div>
<div class="how"><h3>How to solve</h3><ol><li>Find the root, the $\ln$ or the denominator.</li><li>Write its condition from the table and simplify it.</li><li>Write $D=\{(x,y):\text{condition}\}$.</li><li>Sketch: draw the boundary, <b>solid</b> for $\ge,\le$ and <b>dashed</b> for $>,<,\ne$.</li><li>Test one point, then shade the side that works.</li></ol></div>
<div class="warn"><b>Careful.</b> When you multiply or divide by a negative number, flip the sign: $-x^2-y^2\ge-25$ becomes $x^2+y^2\le 25$.</div>`,
ex('d-val', 'Function values', 'The doctor’s explanation, Lecture 1, Section 1', r`Find the value: (1) $f(x,y)=x\cos(y)$ at $\left(-3,\frac{3\pi}{2}\right)$ and $\left(2,\frac{\pi}{3}\right)$. (2) $f(x,y)=\frac{x^2+y}{y}$ at $(5,3)$ and $(-4,4)$.`, r`
f\left(-3,\frac{3\pi}{2}\right)=-3\cos\left(\frac{3\pi}{2}\right)=0
? Put $x=-3$ and $y=\frac{3\pi}{2}$ in $x\cos(y)$.<br>$\cos\frac{3\pi}{2}=0$, so the answer is $0$.
f\left(2,\frac{\pi}{3}\right)=2\cos\left(\frac{\pi}{3}\right)=1
? Put $x=2$ and $y=\frac{\pi}{3}$ in the same function. $\cos\frac{\pi}{3}=\frac12$.
f(5,3)=\frac{(5)^2+3}{3}=\frac{28}{3}
? This is the second function. Put $x=5$ and $y=3$ in.
f(-4,4)=\frac{(-4)^2+4}{4}=5
? The same second function. Put $x=-4$ and $y=4$ in. $(-4)^2=16$, so $\frac{16+4}{4}=\frac{20}{4}=5$.
# The points on the surface are:
? A point is $(x,y,z)$, and $z$ is the answer you just got.
! \left(-3,\frac{3\pi}{2},0\right),\quad\left(2,\frac{\pi}{3},1\right)
? These are the two points of the first function: $x$ and $y$ from the question, then the answers $0$ and $1$.
! \left(5,3,\frac{28}{3}\right),\quad(-4,4,5)
? These are the two points of the second function, with the answers $\frac{28}{3}$ and $5$.`),
ex('d-25', 'Square root', 'The doctor’s explanation, Lecture 1, Section 1', r`Find the domain of $f(x,y)=\sqrt{25-x^2-y^2}$`, r`
25-x^2-y^2\ge 0
? A square root accepts only $0$ or a positive number.
-x^2-y^2\ge -25
? Move $25$ to the other side, so its sign changes. We want $x$ and $y$ alone on one side.
x^2+y^2\le 25
? We don't want the minus signs, so multiply by $-1$. That always turns $\ge$ into $\le$.
! D=\{(x,y):x^2+y^2\le 25\}
? This is how to write the domain: all the points $(x,y)$ that make the condition true. It is a circle with radius $5$ and everything inside it.`, { d: 'c25' }),
ex('d-ln', 'Logarithm', 'The doctor’s explanation, Lecture 1', r`Find the domain of $g(x,y)=\ln(x^2-y)$`, r`
x^2-y>0
? $\ln$ accepts only positive numbers, not $0$. So write $>$, not $\ge$.
x^2>y
? Move $y$ to the other side, so its sign changes.
! D=\{(x,y):y<x^2\}
? It is the condition from the line above, written as a set. $y<x^2$ is the same as $x^2>y$, only read from the other side.`, { d: 'par' }),
ex('d-mix', 'Root and fraction together', 'The doctor’s explanation, Lecture 1', r`Find the domain of $g(x,y)=\sqrt{\frac{xy}{x^2+y^2}}$`, r`
# Root:
\frac{xy}{x^2+y^2}\ge 0
? It is under the root, so it must be $0$ or positive.
xy\ge 0
? $x^2+y^2$ is never negative, so only $xy$ decides the sign.
# Denominator:
x^2+y^2\ne 0
? It is the denominator, and you can never divide by $0$.
(x,y)\ne(0,0)
? $x^2+y^2$ is $0$ only when $x$ and $y$ are both $0$.
! D=\{(x,y):xy\ge 0,\;(x,y)\ne(0,0)\}
? Both conditions must be true together, so write them with a comma between them.`, { d: 'xy' }),
r`<h2 data-not-in-sections>Level curves</h2><p>A level curve is what you get when you fix $z$ to a number and draw the curve in the $xy$ plane. Put $z=0$, then $1$, then $2$, and so on.</p>`,
ex('d-lev', 'Level curves of a dome', 'Lecture 1', r`Sketch the level curves of $z=\sqrt{35-x^2-y^2}$`, r`
# Let z = 0:
0=\sqrt{35-x^2-y^2}
x^2+y^2=35\qquad\text{radius }\sqrt{35}\cong 5.92
? $x^2+y^2=r^2$ is a circle around the origin, so the radius is the root of the number.
# Let z = 1:
1^2=35-x^2-y^2
x^2+y^2=34\qquad\text{radius }\sqrt{34}\cong 5.83
# Let z = 2:
2^2=35-x^2-y^2
x^2+y^2=31\qquad\text{radius }\sqrt{31}\cong 5.57
# The same way for z = 3, 4, 5:
x^2+y^2=26,\qquad x^2+y^2=19,\qquad x^2+y^2=10
! \text{Circles centred at the origin: }x^2+y^2=35-z^2
? A bigger $z$ leaves a smaller number, so the circles get smaller as you go up.`, { d: 'lev' }),
r`<div class="warn" data-not-in-sections><b>Slide mistake.</b> The lecture also lists $z=6$. That gives $x^2+y^2=35-36=-1$, which is impossible. The top of the dome is $z=\sqrt{35}\cong5.92$, so stop at $z=5$.</div>`,
{ gen: 'domain', t: 'Find the domain' },
r`<h2>Solve these on paper</h2>`,
pr('s1-1', r`$f(x,y)=\sqrt{y-x-2}$`, 'Section 1, Sheet 1, 1', 'Find and sketch the domain.', r`
y-x-2\ge 0
? It is under the root, so it must be $0$ or positive.
y-x\ge 2
? Move $-2$ to the other side, so it becomes $+2$.
! D=\{(x,y):y-x\ge 2\}
? It is the condition from the line above. We write it as a set because the domain is all the points $(x,y)$ that make it true.
# Draw the line y = x + 2. Get two points:
x=0\;\to\;y=2,\qquad y=0\;\to\;x=-2
? Put $0$ for each letter in $y-x=2$. The points are $(0,2)$ and $(-2,0)$. Two points are enough to draw a line.
# Solid line. Test (0, 0) to know the side: 0 ≥ 2 is wrong, so shade the other side.
? Solid, because $\ge$ includes the line. We test one point because a whole side is either all right or all wrong.`, { d: 's1' }),
pr('s1-2', r`$f(x,y)=\ln(x^2+y^2-4)$`, 'Section 1, Sheet 1, 2', 'Find and sketch the domain.', r`
x^2+y^2-4>0
? It is inside $\ln$, so it must be positive.
x^2+y^2>4
? Move $-4$ to the other side, so it becomes $+4$.
! D=\{(x,y):x^2+y^2>4\}
? It is the condition from the line above, written as a set. It is everything outside a circle with radius $2$. The circle itself is not included, because of $>$.
# Draw a dashed circle of radius 2 and shade outside it.
? The radius is $2$ because $4=2^2$. Dashed, because $>$ does not include the circle.`, { d: 's2' }),
pr('s1-3', r`$f(x,y)=4x-7y$`, 'Section 1, Sheet 1, 3', 'Find and sketch the domain.', r`
# Polynomial, so every point works.
? There is no root, no $\ln$ and no fraction, so nothing can go wrong.
! D=\R^2
? $\R^2$ means every point in the plane: any $x$ with any $y$.
# Shade the whole plane. There is no line to draw.`, { d: 's3' }),
pr('s1-4', r`$f(x,y)=\sqrt{9-x^2}$`, 'Section 1, Sheet 1, 4', 'Find and sketch the domain.', r`
9-x^2\ge 0
? It is under the root, so it must be $0$ or positive.
-x^2\ge -9
? Move $9$ to the other side, so its sign changes.
x^2\le 9
? We don't want the minus sign, so multiply by $-1$. That always turns $\ge$ into $\le$.
-3\le x\le 3
? There is no $y$ under the root, so $y$ can be any number.
! D=\{(x,y):-3\le x\le 3\}
? It is the condition from the line above, written as a set. $y$ is not in the function, so $y$ can be anything.
# Draw the two lines x = −3 and x = 3, both solid, and shade between them.
? They stand up because only $x$ is in the condition. Solid, because $\le$ includes the lines.`, { d: 's4' }),
pr('s1-5', r`$f(x,y)=\ln(y-2x)$`, 'Section 1, Sheet 1, 5', 'Find and sketch the domain.', r`
y-2x>0
? It is inside $\ln$, so it must be positive.
! D=\{(x,y):y-2x>0\}
? It is the condition from the line above. We write it as a set because the domain is all the points $(x,y)$ that make it true.
# Draw the line y = 2x. Get two points:
x=0\;\to\;y=0,\qquad x=1\;\to\;y=2
? Put $x=0$ and $x=1$ in $y=2x$. The points are $(0,0)$ and $(1,2)$.
# Dashed line. Test (0, 1): 1 − 0 > 0 is right, so shade its side.
? Dashed, because $>$ does not include the line. We don't test $(0,0)$ because the line passes through it.`, { d: 's5' }),
pr('s1-6', r`$h(x,t)=\frac{1}{x+t}$`, 'Section 1, Sheet 1, 6', 'Find and sketch the domain.', r`
x+t\ne 0
? You can never divide by $0$.
x\ne -t
? Move $t$ to the other side, so its sign changes.
! D=\{(x,t):x\ne -t\}
? It is the condition from the line above, written as a set: every point except the ones on the line $x=-t$.
# Draw the line x = −t. Get two points:
t=0\;\to\;x=0,\qquad t=1\;\to\;x=-1
? Put $t=0$ and $t=1$ in $x=-t$. The points $(x,t)$ are $(0,0)$ and $(-1,1)$.
# Dashed line. Shade both sides of it.
? Dashed, because $\ne$ removes the line. Only the line is wrong, so both sides are right.`, { d: 's6' }),
pr('s1-7', r`$f(x,y)=\frac{\sqrt{x+y+1}}{x-1}$`, 'Section 1, Sheet 1, 7', 'Find and sketch the domain.', r`
# Root:
x+y+1\ge 0
? It is under the root, so it must be $0$ or positive.
x+y\ge -1
? Move $1$ to the other side, so it becomes $-1$.
# Denominator:
x-1\ne 0
? It is the denominator, and you can never divide by $0$.
x\ne 1
? Move $-1$ to the other side, so it becomes $+1$.
! D=\{(x,y):x+y\ge -1,\;x\ne 1\}
? Both conditions must be true together.
# Draw the line x + y = −1. Get two points:
x=0\;\to\;y=-1,\qquad y=0\;\to\;x=-1
? Put $0$ for each letter in $x+y=-1$. The points are $(0,-1)$ and $(-1,0)$.
# This line is solid. Test (0, 0): 0 ≥ −1 is right, so shade its side.
? Solid, because $\ge$ includes the line. We test one point to know which side is right.
# Then draw x = 1 dashed.
? Dashed, because $x\ne1$ removes this line.`, { d: 's7' }),
pr('s1-8', r`$f(x,y)=x\ln(y^2-x)$`, 'Section 1, Sheet 1, 8', 'Find and sketch the domain.', r`
y^2-x>0
? It is inside $\ln$, so it must be positive. The $x$ in front can be any number.
y^2>x
? Move $-x$ to the other side, so it becomes $+x$.
! D=\{(x,y):y^2>x\}
? It is the condition from the line above. We write it as a set because the domain is all the points $(x,y)$ that make it true.
# Draw the curve x = y². Get its points:
y=0\;\to\;x=0,\qquad y=\pm1\;\to\;x=1,\qquad y=\pm2\;\to\;x=4
? Put easy numbers for $y$ in $x=y^2$. The points are $(0,0)$, $(1,1)$, $(1,-1)$, $(4,2)$ and $(4,-2)$.
# Dashed curve. Test (−1, 0): 0 > −1 is right, so shade its side.
? Dashed, because $>$ does not include the curve. We test one point to know which side is right.`, { d: 's8' }),
pr('d-more1', r`$z=\sqrt{4-x^2-y^2}$`, 'The doctor’s explanation, Lecture 1', 'Find the domain.', r`
4-x^2-y^2\ge 0
? It is under the root, so it must be $0$ or positive.
4\ge x^2+y^2
? Move $-x^2-y^2$ to the other side, so both become positive.
! D=\{(x,y):x^2+y^2\le 4\}
? It is the condition from the line above, written as a set, read from the other side. It is a circle with radius $2$ and everything inside it.`, { d: 'c4' }),
pr('d-more2', r`$z=\ln(1-x-y)$`, 'The doctor’s explanation, Lecture 1', 'Find the domain.', r`
1-x-y>0
? It is inside $\ln$, so it must be positive.
1>x+y
? Move $-x-y$ to the other side, so both become positive.
! D=\{(x,y):x+y<1\}
? It is the condition from the line above, written as a set, read from the other side.`, { d: 'l1' }),
pr('d-more3', r`$f(x,y)=\sin\left(\frac{x-1}{y-1}\right)$`, 'The doctor’s explanation, Lecture 1', 'Find the domain.', r`
# Sine accepts everything, but the fraction inside does not.
y-1\ne 0
? It is the denominator, and you can never divide by $0$.
y\ne 1
? Move $-1$ to the other side, so it becomes $+1$.
! D=\{(x,y):y\ne 1\}
? It is the condition from the line above, written as a set: every point except the ones on the line $y=1$.`),
pr('d-more4', r`$f(x,y)=2xy-3x+4y$ and $z=\cos(x)\sin(y)$`, 'The doctor’s explanation, Lecture 1', 'Find the domain of each.', r`
# Polynomial, and sine and cosine: every point works in both.
! D=\R^2
? There is no root, no $\ln$ and no letter in a denominator, so nothing can go wrong. $\R^2$ means every point in the plane.`),
]});

LESSONS.push({ id: 'limits', t: 'Limits and continuity', src: 'Sheet 2, Sheet 3', part: 'Functions of two variables', body: [
r`<p class="lead">Put the point in. If you get a number, that is the limit. If you get $\frac{0}{0}$, simplify first.</p>
<div class="how"><h3>How to solve $\frac{0}{0}$</h3><ol><li>No roots: <b>factor</b> the numerator or the denominator, then cancel.</li><li>There is a root: multiply top and bottom by the <b>conjugate</b>, or factor using $a^2-b^2=(a-b)(a+b)$.</li><li>Put the point in again.</li></ol></div>
<div class="rule"><h3>Limit does not exist</h3><p>Put $y=mx$. If the answer still has $m$ in it, it changes with the path, so the limit <b>does not exist</b>.</p></div>
<div class="rule"><h3>Continuity</h3><p>These functions are continuous at every point of their domain. So find the points that are not allowed: denominator $=0$, or inside of $\ln$ $\le0$. Everything else is continuous.</p></div>
<p class="src">You have no lecture file on this topic, only Sheets 2 and 3. The methods here are the standard ones for these questions.</p>`,
ex('s2-3', 'Factor and cancel', 'Sheet 2, 3', r`Find $\lim_{(x,y)\to(1,1)}\frac{xy-y-2x+2}{x-1}$`, r`
=\lim_{(x,y)\to(1,1)}\frac{y(x-1)-2(x-1)}{x-1}
? The point gives $\frac00$, so factor.<br>Take $y$ out of $xy-y$ and $-2$ out of $-2x+2$. Both leave $x-1$.
=\lim_{(x,y)\to(1,1)}\frac{(x-1)(y-2)}{x-1}
=\lim_{(x,y)\to(1,1)}(y-2)
? $x$ gets close to $1$ but is never $1$, so you may cancel $x-1$.
=1-2
! =-1`),
ex('s2-4', 'Conjugate', 'Sheet 2, 4', r`Find $\lim_{(x,y)\to(2,0)}\frac{\sqrt{2x-y}-2}{2x-y-4}$`, r`
=\lim_{(x,y)\to(2,0)}\frac{\sqrt{2x-y}-2}{2x-y-4}\cdot\frac{\sqrt{2x-y}+2}{\sqrt{2x-y}+2}
? The point gives $\frac00$ and there is a root. Use the conjugate.
=\lim_{(x,y)\to(2,0)}\frac{2x-y-4}{(2x-y-4)(\sqrt{2x-y}+2)}
? $(a-b)(a+b)=a^2-b^2$, so the root disappears from the top: $(2x-y)-4$.
=\lim_{(x,y)\to(2,0)}\frac{1}{\sqrt{2x-y}+2}
=\frac{1}{\sqrt{4}+2}
? Now put the point in: $2x-y=2(2)-0=4$.
! =\frac{1}{4}`),
ex('s2-9', 'Does not exist', 'Sheet 2, 9', r`Find $\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$`, r`
# Let y = mx:
? $y=mx$ is a line through $(0,0)$. Each $m$ is another direction.
\lim_{x\to0}\frac{x(mx)}{x^2+(mx)^2}
=\lim_{x\to0}\frac{mx^2}{x^2(1+m^2)}
=\frac{m}{1+m^2}
# The value changes with m.
? $m=0$ gives $0$ but $m=1$ gives $\frac12$. A limit must be one number.
! \text{The limit does not exist}`),
ex('s3-3', 'Continuity', 'Sheet 3, 3', r`Where is $g(x,y)=\frac{x^2+y^2}{x^2-3x+2}$ continuous?`, r`
x^2-3x+2\ne 0
? Find where the denominator is $0$.
(x-1)(x-2)\ne 0
x\ne 1,\quad x\ne 2
! \text{Continuous at all }(x,y)\text{ except }x=1\text{ and }x=2`),
{ gen: 'limit', t: 'Find the limit' },
r`<h2>Solve these on paper</h2>`,
pr('s2-1', r`$\lim_{(x,y)\to(1,1)}\frac{x^2-2xy+y^2}{x-y}$`, 'Sheet 2, 1', 'Find the limit.', r`
=\lim_{(x,y)\to(1,1)}\frac{(x-y)^2}{x-y}
? The top is a perfect square: $x^2-2xy+y^2=(x-y)^2$. One $x-y$ cancels.
=\lim_{(x,y)\to(1,1)}(x-y)
=1-1
! =0`),
pr('s2-2', r`$\lim_{(x,y)\to(1,1)}\frac{x^2-y^2}{x-y}$`, 'Sheet 2, 2', 'Find the limit.', r`
=\lim_{(x,y)\to(1,1)}\frac{(x-y)(x+y)}{x-y}
? The top is a difference of squares: $x^2-y^2=(x-y)(x+y)$.
=\lim_{(x,y)\to(1,1)}(x+y)
=1+1
! =2`),
pr('s2-5', r`$\lim_{(x,y)\to(4,3)}\frac{\sqrt{x}-\sqrt{y+1}}{x-y-1}$`, 'Sheet 2, 5', 'Find the limit.', r`
=\lim_{(x,y)\to(4,3)}\frac{\sqrt{x}-\sqrt{y+1}}{x-(y+1)}
=\lim_{(x,y)\to(4,3)}\frac{\sqrt{x}-\sqrt{y+1}}{(\sqrt{x}-\sqrt{y+1})(\sqrt{x}+\sqrt{y+1})}
? $x=(\sqrt x)^2$ and $y+1=\left(\sqrt{y+1}\right)^2$, so the bottom is a difference of squares.
=\lim_{(x,y)\to(4,3)}\frac{1}{\sqrt{x}+\sqrt{y+1}}
=\frac{1}{\sqrt4+\sqrt4}
? Put $x=4$ and $y=3$ in.
! =\frac{1}{4}`),
pr('s2-6', r`$\lim_{(x,y)\to(2,2)}\frac{x+y-4}{\sqrt{x+y}-2}$`, 'Sheet 2, 6', 'Find the limit.', r`
=\lim_{(x,y)\to(2,2)}\frac{(\sqrt{x+y}-2)(\sqrt{x+y}+2)}{\sqrt{x+y}-2}
? $x+y-4=\left(\sqrt{x+y}\right)^2-2^2$, a difference of squares.
=\lim_{(x,y)\to(2,2)}(\sqrt{x+y}+2)
=\sqrt4+2
! =4`),
pr('s2-7', r`$\lim_{(x,y)\to(2,-4)}\frac{y+4}{x^2y-xy+4x^2-4x}$`, 'Sheet 2, 7', 'Find the limit.', r`
=\lim_{(x,y)\to(2,-4)}\frac{y+4}{y(x^2-x)+4(x^2-x)}
? The first two terms share $y$ and the last two share $4$. Both leave the same bracket.
=\lim_{(x,y)\to(2,-4)}\frac{y+4}{(x^2-x)(y+4)}
=\lim_{(x,y)\to(2,-4)}\frac{1}{x^2-x}
=\frac{1}{4-2}
! =\frac{1}{2}`),
pr('s2-8', r`$\lim_{(x,y)\to(0,0)}\frac{x-y+2\sqrt{x}-2\sqrt{y}}{\sqrt{x}-\sqrt{y}}$`, 'Sheet 2, 8', 'Find the limit.', r`
=\lim_{(x,y)\to(0,0)}\frac{(\sqrt{x}-\sqrt{y})(\sqrt{x}+\sqrt{y})+2(\sqrt{x}-\sqrt{y})}{\sqrt{x}-\sqrt{y}}
? $x-y=(\sqrt x)^2-(\sqrt y)^2$, a difference of squares.
=\lim_{(x,y)\to(0,0)}(\sqrt{x}+\sqrt{y}+2)
=0+0+2
! =2`),
pr('s2-10', r`$\lim_{(x,y)\to(-1,1)}\frac{x^2+2xy^2+y^4}{x+y^2}$`, 'Sheet 2, 10', 'Find the limit.', r`
=\lim_{(x,y)\to(-1,1)}\frac{(x+y^2)^2}{x+y^2}
? The top is a perfect square: $x^2+2x(y^2)+(y^2)^2$.
=\lim_{(x,y)\to(-1,1)}(x+y^2)
=-1+1
! =0`),
pr('s2-11', r`$\lim_{(x,y)\to(2,-1)}\frac{x^3+2x^2y-xy-2y^2}{x+2y}$`, 'Sheet 2, 11', 'Find the limit.', r`
=\lim_{(x,y)\to(2,-1)}\frac{x^2(x+2y)-y(x+2y)}{x+2y}
? Group the terms to get $x+2y$ on top, because that is what makes the denominator $0$.
=\lim_{(x,y)\to(2,-1)}\frac{(x+2y)(x^2-y)}{x+2y}
=\lim_{(x,y)\to(2,-1)}(x^2-y)
=4+1
! =5`),
pr('s3-1', r`$f(x,y)=\ln(x^2+y^2)$`, 'Sheet 3, 1', 'At what points is it continuous?', r`
x^2+y^2>0
? $\ln$ accepts only positive numbers.
# This is true everywhere except the origin.
! \text{Continuous at all }(x,y)\ne(0,0)`),
pr('s3-2', r`$f(x,y)=\frac{x+y}{x-y}$`, 'Sheet 3, 2', 'At what points is it continuous?', r`
x-y\ne 0
? $x-y$ is the denominator, and you can never divide by $0$.
! \text{Continuous at all }(x,y)\text{ with }x\ne y`),
pr('s3-4', r`$g(x,y)=\frac{1}{x^2-y}$`, 'Sheet 3, 4', 'At what points is it continuous?', r`
x^2-y\ne 0
? $x^2-y$ is the denominator, and you can never divide by $0$.
! \text{Continuous at all }(x,y)\text{ with }y\ne x^2`),
]});

LESSONS.push({ id: 'partial', t: 'First partial derivatives', src: 'Lecture 2, Section 2, Sheet 4', part: 'Partial differentiation', body: [
r`<p class="lead">Differentiate with respect to one letter and treat every other letter as a number.</p>
<div class="rule"><h3>Symbols</h3><p>$f_x=\pd{f}{x}$ means $y$ is constant. $\qquad f_y=\pd{f}{y}$ means $x$ is constant.</p><p>Use $\partial$ when there are two or more variables, and $d$ when there is only one.</p>
<h3>Definition</h3>
$$\pd{z}{x}=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}$$
$$\pd{z}{y}=\lim_{\Delta y\to0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}$$
<p>$\Delta x$ is how much $x$ moved. The printed slide writes it $\delta x$. <a href="#delta">See it with real numbers</a>. <a href="#go-x-def1">Solved example from the January 2025 final</a></p></div>
<div class="how"><h3>How to solve</h3><ol><li>Rewrite roots and fractions as powers: $\frac{1}{\sqrt{x^2+y^2}}=(x^2+y^2)^{-\frac12}$.</li><li>For $f_x$: a term with no $x$ becomes $0$. A number or a $y$ that multiplies $x$ stays.</li><li>Function inside a function: derivative of the outside, times the derivative of the inside.</li></ol></div>
<p>The derivative rules you need are on the <a href="#rules">Rules page</a>.</p>`,
r`<div class="rule" id="delta"><h3>What is $\Delta x$? See it with real numbers</h3>
<p>Take $f=3x-2y$. The question is: <b>if I move $x$ a little, how much does $f$ move?</b></p>
<table class="tb"><thead><tr><th></th><th>$x$</th><th>$y$</th><th>$f=3x-2y$</th></tr></thead><tbody>
<tr><td>Before</td><td>$2$</td><td>$1$</td><td>$6-2=4$</td></tr>
<tr><td>After</td><td>$2.1$</td><td>$1$</td><td>$6.3-2=4.3$</td></tr>
<tr><td><b>Moved by</b></td><td><b>$0.1$</b></td><td>$0$</td><td><b>$0.3$</b></td></tr></tbody></table>
<p>$x$ moved by $0.1$. <b>That $0.1$ is $\Delta x$.</b> It is only a name for “how much $x$ moved”.</p>
<p>Now divide: how much $f$ moved, over how much $x$ moved.</p>$$\frac{0.3}{0.1}=3$$<p>So $f_x=3$. When $x$ moves, $f$ moves $3$ times as much.</p>
<h3>The definition says the same thing</h3><table class="tb"><tbody>
<tr><td>$f(x+\Delta x,y)$</td><td>$f$ after the move, $4.3$</td></tr><tr><td>$f(x,y)$</td><td>$f$ before the move, $4$</td></tr><tr><td>Top: after $-$ before</td><td>how much $f$ moved, $0.3$</td></tr><tr><td>Bottom: $\Delta x$</td><td>how much $x$ moved, $0.1$</td></tr></tbody></table>
<h3>Why $\Delta x\to0$?</h3><p>If there is a square, the answer changes with the size of the move. Take $f=x^2$ at $x=3$, so $f=9$ before the move:</p>
<table class="tb"><thead><tr><th>$\Delta x$</th><th>$f$ after</th><th>$f$ moved</th><th>Divide</th></tr></thead><tbody>
<tr><td>$1$</td><td>$16$</td><td>$7$</td><td>$7$</td></tr><tr><td>$0.1$</td><td>$9.61$</td><td>$0.61$</td><td>$6.1$</td></tr><tr><td>$0.01$</td><td>$9.0601$</td><td>$0.0601$</td><td>$6.01$</td></tr></tbody></table>
<p>The smaller the move, the closer you get to $6$. So $6$ is the derivative at $x=3$. The rule gives the same: $2x=2(3)=6$.</p>
<h3>In the exam</h3><p>Do not choose a number for $\Delta x$. Leave it as a letter, cancel it from the top and the bottom, then put $\Delta x=0$ in what is left.</p></div>`,
ex('p1', 'Polynomial', 'The doctor’s explanation, Lecture 2 Problem 1, Section 2, Sheet 4 [2] 5', r`$z=5x^4+2x^3y^2-3y$. Find $\pd{z}{x}$ and $\pd{z}{y}$`, r`
\pd{z}{x}=5(4x^3)+2(3x^2)y^2-0
? $y$ is a number here. $y^2$ multiplies $x^3$, so it stays. $-3y$ stands alone, so it becomes $0$.
! \pd{z}{x}=20x^3+6x^2y^2
? $20$ is $5\times4$ and $6$ is $2\times3$.
\pd{z}{y}=0+2x^3(2y)-3
? Now $x$ is the number, so $5x^4$ becomes $0$ and $2x^3$ stays.
! \pd{z}{y}=4x^3y-3
? $4$ is $2\times2$. The $0$ comes from the term with no $y$, so it disappears.`),
ex('p2', 'Two functions multiplied', 'The doctor’s explanation, Lecture 2 Problem 2', r`$y=4\sin3x\cos2t$. Find $\pd{y}{x}$ and $\pd{y}{t}$`, r`
\pd{y}{x}=4\cos2t\,(3\cos3x)
? $\sin3x$ gives $3\cos3x$. $\cos2t$ has no $x$, so it stays.
! \pd{y}{x}=12\cos3x\cos2t
? $12$ is $4\times3$. The $3$ came from inside $\sin3x$.
\pd{y}{t}=4\sin3x\,(-2\sin2t)
? $\cos2t$ gives $-2\sin2t$. $\sin3x$ has no $t$, so it stays.
! \pd{y}{t}=-8\sin3x\sin2t
? $-8$ is $4\times(-2)$. The $-2$ came from $\cos2t$, which gives $-2\sin2t$.`),
ex('p3', 'Prove that', 'The doctor’s explanation, Lecture 2 Problem 3, Sheet 4 [3]', r`$z=\sin xy$. Show that $\frac{1}{y}\pd{z}{x}=\frac{1}{x}\pd{z}{y}$`, r`
\pd{z}{x}=y\cos xy
? $\sin$ becomes $\cos$. Then multiply by the derivative of the inside: $xy$ by $x$ is $y$.
\pd{z}{y}=x\cos xy
? $\sin$ gives $\cos$. The $x$ in front comes from the inside: $xy$ by $y$ is $x$.
\text{L.H.S}=\frac{1}{y}\,(y\cos xy)=\cos xy
? $y\cos xy$ is the $\pd{z}{x}$ you found. The $y$ on the top and the bottom cancels. We do each side alone to see if they are the same.
\text{R.H.S}=\frac{1}{x}\,(x\cos xy)=\cos xy
? $x\cos xy$ is the $\pd{z}{y}$ you found. The $x$ on the top and the bottom cancels.
! \text{L.H.S}=\text{R.H.S}
? Both sides gave $\cos xy$, so they are equal. That is what the question asked for.`),
ex('p4', 'Root in the denominator', 'The doctor’s explanation, Lecture 2 Problem 4, Section 2, Sheet 4 [2] 6', r`$z=\frac{1}{\sqrt{x^2+y^2}}$. Find $\pd{z}{x}$ and $\pd{z}{y}$`, r`
z=(x^2+y^2)^{-\frac12}
? $\sqrt{\;}$ is the power $\frac12$, and it is on the bottom, so the power is $-\frac12$. We do this to use the power rule.
\pd{z}{x}=-\frac12(x^2+y^2)^{-\frac32}(2x)
? $2x$ is the derivative of the inside. Its $2$ cancels the $\frac12$.
! \pd{z}{x}=\frac{-x}{\sqrt{(x^2+y^2)^3}}
? $-\frac12\times2x=-x$. The negative power goes to the bottom, and the power $\frac32$ is the root of the cube.
\pd{z}{y}=-\frac12(x^2+y^2)^{-\frac32}(2y)
? The same steps, but by $y$. Bring the power down, subtract $1$ from it, then multiply by the derivative of the inside. $x^2$ is a number now, and $y^2$ gives $2y$.
! \pd{z}{y}=\frac{-y}{\sqrt{(x^2+y^2)^3}}
? $-\frac12\times2y=-y$. The rest is the same as before.`),
ex('p6', 'Pendulum', 'The doctor’s explanation, Lecture 2 Problem 6, Section 2', r`$t=2\pi\sqrt{\frac{l}{g}}$. Find $\pd{t}{l}$ and $\pd{t}{g}$`, r`
t=\frac{2\pi}{\sqrt g}\,\sqrt l
? Split the root: $\sqrt{\frac lg}=\frac{\sqrt l}{\sqrt g}$. By $l$, everything with $g$ is just a number in front.
\pd{t}{l}=\frac{2\pi}{\sqrt g}\left(\frac12\,l^{-\frac12}\right)
? $\sqrt l$ is $l^{\frac12}$. The $\frac12$ comes down in front, and the new power is $\frac12-1=-\frac12$.
! \pd{t}{l}=\frac{\pi}{\sqrt{lg}}
? The $2$ cancels the $\frac12$, and $l^{-\frac12}=\frac{1}{\sqrt l}$. Then $\sqrt g\,\sqrt l=\sqrt{lg}$.
t=2\pi\sqrt l\;g^{-\frac12}
? Now by $g$, so everything with $l$ is the number in front. $\frac{1}{\sqrt g}=g^{-\frac12}$.
\pd{t}{g}=2\pi\sqrt l\left(-\frac12\,g^{-\frac32}\right)
? The $-\frac12$ is the power of $g$, and it comes down in front. The new power is $-\frac12-1=-\frac32$.
! \pd{t}{g}=-\pi\sqrt{\frac{l}{g^3}}
? The $2$ cancels the $\frac12$, and $g^{-\frac32}=\frac{1}{\sqrt{g^3}}$. Then $\frac{\sqrt l}{\sqrt{g^3}}=\sqrt{\frac{l}{g^3}}$.`),
ex('s4-1-2', 'Using the definition', 'Sheet 4 [1] 2', r`Use the definition to find $f_x$ and $f_y$ for $f(x,y)=x^2y^2+xy-7$`, r`
# Δx is how much x moved. Δy is how much y moved. Leave them as letters.
f_x=\lim_{\Delta x\to0}\frac{(x+\Delta x)^2y^2+(x+\Delta x)y-7-(x^2y^2+xy-7)}{\Delta x}
? This is the definition:<br>1. Put $x+\Delta x$ in place of every $x$.<br>2. Subtract $f$.<br>3. Divide by $\Delta x$.
=\lim_{\Delta x\to0}\frac{2x\,\Delta x\,y^2+(\Delta x)^2y^2+y\,\Delta x}{\Delta x}
? Every term without $\Delta x$ cancels. Now you can divide by $\Delta x$.
=\lim_{\Delta x\to0}(2xy^2+\Delta x\,y^2+y)
! f_x=2xy^2+y
? $\Delta x$ goes to $0$, so the term that still has it disappears.
f_y=\lim_{\Delta y\to0}\frac{x^2(y+\Delta y)^2+x(y+\Delta y)-7-(x^2y^2+xy-7)}{\Delta y}
? The same definition, with $y+\Delta y$ in place of every $y$.
=\lim_{\Delta y\to0}\frac{2x^2y\,\Delta y+x^2(\Delta y)^2+x\,\Delta y}{\Delta y}
=\lim_{\Delta y\to0}(2x^2y+x^2\,\Delta y+x)
! f_y=2x^2y+x`),
{ gen: 'partial', t: 'Find both partial derivatives' },
r`<h2>Solve these on paper</h2>`,
pr('s4-1-1', r`$f(x,y)=3x-2y$`, 'Sheet 4 [1] 1', r`Find $f_x$ and $f_y$ using the definition.`, r`
# Δx is how much x moved. Δy is how much y moved. Leave them as letters.
f_x=\lim_{\Delta x\to0}\frac{3(x+\Delta x)-2y-(3x-2y)}{\Delta x}
? The definition: put $x+\Delta x$ in place of $x$, subtract $f$, divide by $\Delta x$.
=\lim_{\Delta x\to0}\frac{3x+3\Delta x-2y-3x+2y}{\Delta x}
? Open the brackets: $3(x+\Delta x)=3x+3\Delta x$, and the minus changes the signs of $(3x-2y)$.
=\lim_{\Delta x\to0}\frac{3\Delta x}{\Delta x}
? $3x$ cancels $-3x$, and $-2y$ cancels $+2y$.
! f_x=3
? $\Delta x$ on top cancels $\Delta x$ at the bottom.
f_y=\lim_{\Delta y\to0}\frac{3x-2(y+\Delta y)-(3x-2y)}{\Delta y}
? The same definition for $y$: put $y+\Delta y$ in place of $y$.
=\lim_{\Delta y\to0}\frac{3x-2y-2\Delta y-3x+2y}{\Delta y}
=\lim_{\Delta y\to0}\frac{-2\Delta y}{\Delta y}
! f_y=-2`),
pr('s4-1-3', r`$f(x,y)=\sqrt x-\sqrt y$`, 'Sheet 4 [1] 3', r`Find $f_x$ and $f_y$ using the definition.`, r`
# Δx is how much x moved. Δy is how much y moved. Leave them as letters.
f_x=\lim_{\Delta x\to0}\frac{\sqrt{x+\Delta x}-\sqrt x}{\Delta x}
? Put $x+\Delta x$ in place of $x$ and subtract $f$. The two $\sqrt y$ cancel.
=\lim_{\Delta x\to0}\frac{\sqrt{x+\Delta x}-\sqrt x}{\Delta x}\cdot\frac{\sqrt{x+\Delta x}+\sqrt x}{\sqrt{x+\Delta x}+\sqrt x}
? $\Delta x=0$ gives $\frac00$. Use the conjugate to remove the roots.
=\lim_{\Delta x\to0}\frac{\Delta x}{\Delta x\,(\sqrt{x+\Delta x}+\sqrt x)}
! f_x=\frac{1}{2\sqrt x}
? When $\Delta x=0$ the two roots are equal: $\sqrt x+\sqrt x=2\sqrt x$.
f_y=\lim_{\Delta y\to0}\frac{-\sqrt{y+\Delta y}+\sqrt y}{\Delta y}
=\lim_{\Delta y\to0}\frac{-\Delta y}{\Delta y\,(\sqrt{y+\Delta y}+\sqrt y)}
? The conjugate again, exactly like $f_x$.
! f_y=-\frac{1}{2\sqrt y}`),

pr('s4-2-1', r`$f(x,y)=xy^4-2x^2y^5+4x^6-3y^2$`, 'Sheet 4 [2] 1', r`Find $f_x$ and $f_y$.`, r`
! f_x=y^4-4xy^5+24x^5
? $y$ is a number here. $-3y^2$ has no $x$, so it becomes $0$.
! f_y=4xy^3-10x^2y^4-6y
? Now $x$ is the number, so $4x^6$ becomes $0$.`),
pr('s4-2-2', r`$f(x,y)=(x-y)\sin(x+y)$`, 'Sheet 4 [2] 2', r`Find $f_x$ and $f_y$.`, r`
# Product rule: first' × second + first × second'
f_x=(1)\sin(x+y)+(x-y)\cos(x+y)(1)
? $x-y$ by $x$ gives $1$.<br>$\sin$ becomes $\cos$, times the derivative of its inside, which is $1$ too.
! f_x=\sin(x+y)+(x-y)\cos(x+y)
f_y=(-1)\sin(x+y)+(x-y)\cos(x+y)(1)
? $x-y$ by $y$ gives $-1$. The minus comes from there.
! f_y=-\sin(x+y)+(x-y)\cos(x+y)`),
pr('s4-2-3', r`$f(x,y)=\ln\sqrt{x^2+y^2}$`, 'Sheet 4 [2] 3', r`Find $f_x$ and $f_y$.`, r`
f=\frac12\ln(x^2+y^2)
? The root is a power of $\frac12$, and $\ln$ brings a power down in front.
f_x=\frac12\cdot\frac{2x}{x^2+y^2}
? $\ln$: the derivative of the inside goes on top, the inside goes below.
! f_x=\frac{x}{x^2+y^2}
f_y=\frac12\cdot\frac{2y}{x^2+y^2}
! f_y=\frac{y}{x^2+y^2}`),
pr('s4-2-4', r`$f(x,y)=xy\,e^{x^2+y^2}$`, 'Sheet 4 [2] 4', r`Find $f_x$ and $f_y$.`, r`
f_x=y\,e^{x^2+y^2}+xy\,(2x)\,e^{x^2+y^2}
? $x$ is in $xy$ and in $e^{x^2+y^2}$, so use the product rule. $2x$ is the derivative of the power.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
! f_x=y(1+2x^2)\,e^{x^2+y^2}
f_y=x\,e^{x^2+y^2}+xy\,(2y)\,e^{x^2+y^2}
! f_y=x(1+2y^2)\,e^{x^2+y^2}`),
pr('s4-2-7', r`$z=x^3y^2-\frac{y}{x^2}+\frac1y$`, 'Sheet 4 [2] 7, Lecture 2 Exercise 139', r`Find $\pd{z}{x}$ and $\pd{z}{y}$.`, r`
z=x^3y^2-y\,x^{-2}+y^{-1}
? Write the fractions as powers: $\frac{1}{x^2}=x^{-2}$ and $\frac1y=y^{-1}$. Then use the power rule.
\pd{z}{x}=3x^2y^2+2y\,x^{-3}
! \pd{z}{x}=3x^2y^2+\frac{2y}{x^3}
\pd{z}{y}=2x^3y-x^{-2}-y^{-2}
! \pd{z}{y}=2x^3y-\frac{1}{x^2}-\frac{1}{y^2}`),
pr('s4-2-8', r`$z=\cos3x\sin4y$`, 'Sheet 4 [2] 8, Section 2', r`Find $\pd{z}{x}$ and $\pd{z}{y}$.`, r`
! \pd{z}{x}=-3\sin3x\sin4y
? $\cos$ gives $-\sin$. The $3$ comes from the inside: $3x$ by $x$ is $3$. $\sin4y$ has no $x$, so it stays.
! \pd{z}{y}=4\cos3x\cos4y
? $\sin$ gives $\cos$. The $4$ comes from the inside: $4y$ by $y$ is $4$. $\cos3x$ has no $y$, so it stays.`),
pr('e139-a', r`$z=2xy,\quad z=x^3-2xy+y^2,\quad z=\frac{x}{y}$`, 'Section 2, Lecture 2 Exercise 139, 1 to 3', r`Find $\pd{z}{x}$ and $\pd{z}{y}$ for each.`, r`
# First function, z = 2xy:
! \pd{z}{x}=2y,\qquad\pd{z}{y}=2x
? By $x$, $2y$ is the number in front, so $x$ gives $2y$. By $y$, $2x$ is the number in front.
# Second function, z = x³ − 2xy + y²:
! \pd{z}{x}=3x^2-2y,\qquad\pd{z}{y}=-2x+2y
? By $x$: $x^3$ gives $3x^2$, $-2xy$ gives $-2y$, and $y^2$ gives $0$.<br>By $y$: $x^3$ gives $0$, $-2xy$ gives $-2x$, and $y^2$ gives $2y$.
# Third function, z = x ÷ y:
z=x\,y^{-1}
? This is $\frac xy$ written as a power, so the power rule works for $y$.
! \pd{z}{x}=\frac1y,\qquad\pd{z}{y}=-\frac{x}{y^2}
? By $x$, $y^{-1}$ is the number in front, and it is $\frac1y$.<br>By $y$, $x$ is the number in front, and $y^{-1}$ gives $-y^{-2}=-\frac{1}{y^2}$.`),
pr('e139-4', r`$z=\sin(4x+3y)$`, 'Section 2, Lecture 2 Exercise 139, 4', r`Find $\pd{z}{x}$ and $\pd{z}{y}$.`, r`
! \pd{z}{x}=4\cos(4x+3y)
? $\sin$ gives $\cos$ and the inside stays. Then multiply by the derivative of the inside: $4x+3y$ by $x$ is $4$.
! \pd{z}{y}=3\cos(4x+3y)
? $\sin$ gives $\cos$ and the inside stays. The $3$ comes from the inside: $4x+3y$ by $y$ is $3$.`),
pr('p5', r`Gas: $pV=mRT$`, 'The doctor’s explanation, Lecture 2 Problem 5', r`$m$ and $R$ are constants. Find $\pd{p}{T}$ and $\pd{p}{V}$.`, r`
p=\frac{mRT}{V}
? Divide $pV=mRT$ by $V$ to get $p$ alone.
! \pd{p}{T}=\frac{mR}{V}
? $T$ has no power, so it gives $1$. Everything else is a number and stays.
p=mRT\,V^{-1}
? $\frac1V=V^{-1}$, so the power rule works.
\pd{p}{V}=mRT\,(-V^{-2})
? $p=mRT\,V^{-1}$. $V^{-1}$ gives $-V^{-2}$, and that is where the minus comes from. $mRT$ is a number here.
! \pd{p}{V}=-\frac{mRT}{V^2}
? $V^{-2}=\frac{1}{V^2}$, so it goes to the bottom.`),
pr('e139-7', r`Cone: $V=\frac13\pi r^2h$`, 'Lecture 2 Exercise 139, 7', r`Find $\pd{V}{h}$ and $\pd{V}{r}$.`, r`
! \pd{V}{h}=\frac13\pi r^2
? $\frac13\pi r^2$ is only a number here, and the derivative of $h$ is $1$.
\pd{V}{r}=\frac13\pi h\,(2r)
! \pd{V}{r}=\frac23\pi rh`),
pr('e139-8', r`Resonance: $f_r=\frac{1}{2\pi\sqrt{LC}}$`, 'Section 2, Lecture 2 Exercise 139, 8', r`Show that $\pd{f_r}{L}=\frac{-1}{4\pi\sqrt{CL^3}}$`, r`
f_r=\frac{1}{2\pi\sqrt C}\;L^{-\frac12}
? $\sqrt{LC}=\sqrt L\sqrt C$, and $\frac{1}{\sqrt L}=L^{-\frac12}$. Now only $L$ is left to differentiate.
\pd{f_r}{L}=\frac{1}{2\pi\sqrt C}\left(-\frac12\,L^{-\frac32}\right)
? Everything without $L$ is a number in front. Bring the power down, then subtract $1$ from it: $-\frac12-1=-\frac32$.
=\frac{-1}{4\pi\sqrt C}\;L^{-\frac32}
? The $\frac14$ comes from $\frac12\cdot\frac12$. The minus comes from the power $-\frac12$.
! \pd{f_r}{L}=\frac{-1}{4\pi\sqrt{CL^3}}
? $L^{-\frac32}=\frac{1}{\sqrt{L^3}}$, so both roots join into one.`),
pr('e139-9', r`Plucked string`, 'Lecture 2 Exercise 139, 9', r`$y=\sin\left(\frac{n\pi}{L}\right)x\left\{k\cos\left(\frac{n\pi b}{L}\right)t+c\sin\left(\frac{n\pi b}{L}\right)t\right\}$. Find $\pd{y}{t}$ and $\pd{y}{x}$.`, r`
# The x and the t are inside the sine and cosine. For t, the first sine is constant:
! \pd{y}{t}=\frac{n\pi b}{L}\sin\left(\frac{n\pi}{L}\right)x\left\{c\cos\left(\frac{n\pi b}{L}\right)t-k\sin\left(\frac{n\pi b}{L}\right)t\right\}
? $\cos$ gives $-\sin$, so the $k$ term gets the minus. $\frac{n\pi b}{L}$ is the number next to $t$.
# For x, the whole bracket is constant:
! \pd{y}{x}=\frac{n\pi}{L}\cos\left(\frac{n\pi}{L}\right)x\left\{k\cos\left(\frac{n\pi b}{L}\right)t+c\sin\left(\frac{n\pi b}{L}\right)t\right\}`),
]});

LESSONS.push({ id: 'second', t: 'Second order and proofs', src: 'Lecture 2, Section 2, Sheet 4', part: 'Partial differentiation', body: [
r`<p class="lead">Differentiate twice. The mixed ones come out equal, and the exam loves to ask you to prove it.</p>
<div class="rule"><h3>Symbols</h3>
$$f_{xx}=\pds{f}{x}\qquad f_{yy}=\pds{f}{y}$$
$$\pdm{f}{x}{y}=\pd{}{x}\left(\pd{f}{y}\right)$$$$\pdm{f}{y}{x}=\pd{}{y}\left(\pd{f}{x}\right)$$
$$f_{xy}=f_{yx}$$</div>
<div class="how"><h3>How to solve “verify” or “show that”</h3><ol><li>Simplify first. For $\ln$ of a fraction, split it: $\ln\frac{a}{bc}=\ln a-\ln b-\ln c$.</li><li>Find the first derivatives.</li><li>Differentiate each one with respect to the other letter.</li><li>Work out the L.H.S and the R.H.S separately, then write that they are equal.</li></ol></div>
<div class="rule"><h3>Inverse functions</h3>
$$\dd{}{x}\sin^{-1}x=\frac{1}{\sqrt{1-x^2}}$$$$\dd{}{x}\cos^{-1}x=\frac{-1}{\sqrt{1-x^2}}$$$$\dd{}{x}\tan^{-1}x=\frac{1}{1+x^2}$$</div>
<p class="src">In your slides $\log$ always means $\ln$ (base $e$).</p>`,
ex('x1', 'Verify the mixed derivatives', 'The doctor’s explanation, Lecture 2 Example 1', r`Verify that $\pdm{u}{x}{y}=\pdm{u}{y}{x}$ where $u=\ln\left(\frac{x^2+y^2}{xy}\right)$`, r`
u=\ln(x^2+y^2)-\ln x-\ln y
? $\frac{x^2+y^2}{xy}$: the top gives $+\ln(x^2+y^2)$, and the bottom $xy$ gives $-\ln x-\ln y$. We do this because short terms are easier.
\pd{u}{x}=\frac{2x}{x^2+y^2}-\frac1x
? $\ln$: the derivative of the inside over the inside. $\ln y$ has no $x$, so it becomes $0$.
\pdm{u}{y}{x}=\frac{0-(2y)(2x)}{(x^2+y^2)^2}=-\frac{4xy}{(x^2+y^2)^2}\quad\to(1)
? The $0$ is the derivative of the top $2x$ by $y$. The $2y$ is the derivative of the bottom $x^2+y^2$. The bottom is squared.<br>$0-(2y)(2x)=-4xy$. The $\frac1x$ has no $y$, so it gives $0$.<br>Quotient rule: $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$
\pd{u}{y}=\frac{2y}{x^2+y^2}-\frac1y
? $x^2+y^2$ by $y$ gives $2y$ on the top. $-\ln x$ has no $y$, so it gives $0$. $-\ln y$ gives $-\frac1y$.
\pdm{u}{x}{y}=\frac{0-(2x)(2y)}{(x^2+y^2)^2}=-\frac{4xy}{(x^2+y^2)^2}\quad\to(2)
? The $0$ is the derivative of the top $2y$ by $x$. The $2x$ is the derivative of the bottom.<br>$0-(2x)(2y)=-4xy$. The $\frac1y$ has no $x$, so it gives $0$.
# From (1) and (2):
! \pdm{u}{x}{y}=\pdm{u}{y}{x}
? (1) and (2) are both $-\frac{4xy}{(x^2+y^2)^2}$. That is what the question asked us to show.`),
ex('x4', 'Show that the sum is zero', 'Section 2, Lecture 2 Example 4', r`$u=\sin^{-1}\left(\frac xy\right)+\tan^{-1}\left(\frac yx\right)$. Show that $x\pd{u}{x}+y\pd{u}{y}=0$`, r`
\pd{u}{x}=\frac{1}{\sqrt{1-\left(\frac xy\right)^2}}\left(\frac1y\right)+\frac{1}{1+\left(\frac yx\right)^2}\left(\frac{-y}{x^2}\right)
? $\sin^{-1}(\;)$ gives $\frac{1}{\sqrt{1-(\;)^2}}$ and $\tan^{-1}(\;)$ gives $\frac{1}{1+(\;)^2}$.<br>Multiply each one by the derivative of its inside: $\frac1y$ and $\frac{-y}{x^2}$.
x\pd{u}{x}=\frac{x}{\sqrt{y^2-x^2}}-\frac{xy}{x^2+y^2}\quad\to(1)
? Multiply by $x$, because the question has $x\pd{u}{x}$.<br>First part: $x\cdot\frac1y=\frac xy$, and $y\sqrt{1-\frac{x^2}{y^2}}=\sqrt{y^2-x^2}$<br>Second part: $x\cdot\frac{-y}{x^2}=\frac{-y}{x}$, and $\frac{-y}{x}\cdot\frac{x^2}{x^2+y^2}=\frac{-xy}{x^2+y^2}$
\pd{u}{y}=\frac{1}{\sqrt{1-\left(\frac xy\right)^2}}\left(\frac{-x}{y^2}\right)+\frac{1}{1+\left(\frac yx\right)^2}\left(\frac1x\right)
? The same two rules, $\sin^{-1}$ and $\tan^{-1}$, but the inside is differentiated by $y$: $\frac xy$ gives $\frac{-x}{y^2}$, and $\frac yx$ gives $\frac1x$.
y\pd{u}{y}=\frac{-x}{\sqrt{y^2-x^2}}+\frac{xy}{x^2+y^2}\quad\to(2)
? Multiply by $y$, because the question has $y\pd{u}{y}$.<br>$y\cdot\frac{-x}{y^2}=\frac{-x}{y}$, and $y\sqrt{1-\frac{x^2}{y^2}}=\sqrt{y^2-x^2}$<br>$\frac yx\cdot\frac{x^2}{x^2+y^2}=\frac{xy}{x^2+y^2}$
# Add (1) and (2):
! x\pd{u}{x}+y\pd{u}{y}=0
? The first parts are the same with opposite signs, and so are the second parts. Everything gives $0$.`),
ex('x6', 'Three variables', 'Section 2, Lecture 2 Example 6', r`$V=(x^2+y^2+z^2)^{-\frac12}$. Show that $\pds{V}{x}+\pds{V}{y}+\pds{V}{z}=0$`, r`
\pd{V}{x}=-x(x^2+y^2+z^2)^{-\frac32}
? $-\frac12$ comes down and the power becomes $-\frac32$. Then times the inside $2x$: $-\frac12\times2x=-x$.
\pds{V}{x}=-(x^2+y^2+z^2)^{-\frac32}+3x^2(x^2+y^2+z^2)^{-\frac52}
? The first term comes from differentiating $-x$: it gives $-1$, and the bracket stays.<br>The second comes from differentiating the bracket: $-\frac32\cdot2x=-3x$, times the $-x$ in front gives $+3x^2$.<br>Product rule: $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
\pds{V}{x}=(x^2+y^2+z^2)^{-\frac52}\left[3x^2-(x^2+y^2+z^2)\right]
? Take $(\;)^{-\frac52}$ out of both. The second term leaves $3x^2$. The first leaves one bracket, because $-\frac52+1=-\frac32$.
# y and z are the same, only the letter changes. Add the three:
\pds{V}{x}+\pds{V}{y}+\pds{V}{z}=(\;)^{-\frac52}\left[3(x^2+y^2+z^2)-3(x^2+y^2+z^2)\right]
? $(\;)$ is the bracket $x^2+y^2+z^2$, only written shorter.<br>$3x^2+3y^2+3z^2=3(x^2+y^2+z^2)$, and we subtract the bracket three times.
! \pds{V}{x}+\pds{V}{y}+\pds{V}{z}=0
? $3(x^2+y^2+z^2)-3(x^2+y^2+z^2)=0$, and $0$ times anything is $0$.`),
ex('x14-3', 'Using a substitution', 'Section 2, Lecture 2 Exercise 1.4, 3', r`$u=\sin^{-1}\left(\frac{\sqrt x-\sqrt y}{\sqrt x+\sqrt y}\right)$. Show that $\pd{u}{x}=-\frac yx\pd{u}{y}$`, r`
# Let:
a=\sqrt x,\qquad b=\sqrt y,\qquad t=\frac{a-b}{a+b}
? They are only short names: $a$ for $\sqrt x$, $b$ for $\sqrt y$ and $t$ for the inside of $\sin^{-1}$. We do this so there are no roots.
\pd{t}{x}=\frac{2b}{(a+b)^2}\cdot\frac{1}{2a}=\frac{b}{a(a+b)^2}
? $t$ by $a$, times $a$ by $x$. For $t$ use the quotient rule:<br>$\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}=\frac{(a+b)-(a-b)}{(a+b)^2}$
\pd{t}{y}=\frac{-2a}{(a+b)^2}\cdot\frac{1}{2b}=\frac{-a}{b(a+b)^2}
? $t$ by $b$, times $b$ by $y$. The top is $-(a+b)-(a-b)=-2a$.
# u is made of t, so go through t:
\pd{u}{x}=\frac{1}{\sqrt{1-t^2}}\pd{t}{x},\qquad\pd{u}{y}=\frac{1}{\sqrt{1-t^2}}\pd{t}{y}
? $u=\sin^{-1}t$, and that gives $\frac{1}{\sqrt{1-t^2}}$. Then multiply by the derivative of $t$. The first fraction is the same in both.
# Divide them:
\pd{u}{x}\div\pd{u}{y}=\frac{b}{a(a+b)^2}\cdot\frac{b(a+b)^2}{-a}=-\frac{b^2}{a^2}=-\frac yx
? We divide because the question compares $\pd{u}{x}$ with $\pd{u}{y}$. The root part and $(a+b)^2$ are in both, so they cancel. Then $b^2=y$ and $a^2=x$.
! \pd{u}{x}=-\frac yx\pd{u}{y}
? Multiply both sides by $\pd{u}{y}$, so it goes to the right side. That is what the question asked for.`),
{ gen: 'second', t: 'Find the second derivatives' },
r`<h2>Solve these on paper</h2>`,
pr('s4-4-1', r`$f(x,y)=\cos2x-x^2e^{5y}+3y^2$`, 'Sheet 4 [4] 1', r`Find the 2nd order derivatives and verify $f_{xy}=f_{yx}$.`, r`
f_x=-2\sin2x-2xe^{5y}
? $\cos2x$ gives $-2\sin2x$.
f_y=-5x^2e^{5y}+6y
? $\cos2x$ has no $y$, so it becomes $0$. The $5$ is from the power $5y$.
! f_{xx}=-4\cos2x-2e^{5y}
! f_{yy}=-25x^2e^{5y}+6
f_{xy}=\pd{}{y}(f_x)=-10xe^{5y}
? $\cos2x$ and $3y^2$ have one letter only, so they disappear from the mixed derivative.
f_{yx}=\pd{}{x}(f_y)=-10xe^{5y}
! f_{xy}=f_{yx}=-10xe^{5y}`),
pr('s4-4-2', r`$f(x,y)=x\,e^{-x^2y^2}$`, 'Sheet 4 [4] 2', r`Find the 2nd order derivatives and verify $f_{xy}=f_{yx}$.`, r`
f_x=e^{-x^2y^2}+x(-2xy^2)e^{-x^2y^2}
? Product rule. The derivative of the power $-x^2y^2$ by $x$ is $-2xy^2$.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
f_x=(1-2x^2y^2)e^{-x^2y^2}
f_y=x(-2x^2y)e^{-x^2y^2}
f_y=-2x^3y\,e^{-x^2y^2}
f_{xx}=(-4xy^2)e^{-x^2y^2}+(1-2x^2y^2)(-2xy^2)e^{-x^2y^2}
? Product rule again, on the $f_x$ you just found.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
! f_{xx}=(-6xy^2+4x^3y^4)\,e^{-x^2y^2}
f_{yy}=(-2x^3)e^{-x^2y^2}+(-2x^3y)(-2x^2y)e^{-x^2y^2}
! f_{yy}=(-2x^3+4x^5y^2)\,e^{-x^2y^2}
f_{xy}=(-4x^2y)e^{-x^2y^2}+(1-2x^2y^2)(-2x^2y)e^{-x^2y^2}
f_{xy}=(-6x^2y+4x^4y^3)\,e^{-x^2y^2}
f_{yx}=(-6x^2y)e^{-x^2y^2}+(-2x^3y)(-2xy^2)e^{-x^2y^2}
f_{yx}=(-6x^2y+4x^4y^3)\,e^{-x^2y^2}
! f_{xy}=f_{yx}`),
pr('x2', r`$f=\tan^{-1}\left(\frac yx\right)$`, 'Lecture 2 Example 2', r`Verify that $\pdm{f}{y}{x}=\pdm{f}{x}{y}$.`, r`
\pd{f}{x}=\frac{1}{1+\left(\frac yx\right)^2}\left(\frac{-y}{x^2}\right)=\frac{-y}{x^2+y^2}
? $\tan^{-1}(\;)$ gives $\frac{1}{1+(\;)^2}$ times the derivative of the inside.<br>Then multiply top and bottom by $x^2$.
\pd{f}{y}=\frac{1}{1+\left(\frac yx\right)^2}\left(\frac1x\right)=\frac{x}{x^2+y^2}
\pdm{f}{y}{x}=\frac{(x^2+y^2)(-1)-(-y)(2y)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}
? <b>Quotient rule:</b> $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$<br>First (top) is $-y$. Its derivative by $y$ is $-1$.<br>Second (bottom) is $x^2+y^2$. Its derivative by $y$ is $2y$.<br>Here the page writes the second before the derivative of the first. It is the same multiplication.
\pdm{f}{x}{y}=\frac{(x^2+y^2)(1)-x(2x)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}
? <b>Quotient rule:</b> $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$<br>First (top) is $x$. Its derivative by $x$ is $1$.<br>Second (bottom) is $x^2+y^2$. Its derivative by $x$ is $2x$.
! \pdm{f}{y}{x}=\pdm{f}{x}{y}`),
pr('x3', r`$u(x+y)=x^2+y^2$`, 'Lecture 2 Example 3', r`Prove that $\left(\pd{u}{x}-\pd{u}{y}\right)^2=4\left(1-\pd{u}{x}-\pd{u}{y}\right)$`, r`
u=\frac{x^2+y^2}{x+y}
? Get $u$ alone first, so you can differentiate it.
\pd{u}{x}=\frac{(x+y)(2x)-(x^2+y^2)(1)}{(x+y)^2}=\frac{x^2+2xy-y^2}{(x+y)^2}
? <b>Quotient rule:</b> $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$<br>First (top) is $x^2+y^2$. Its derivative by $x$ is $2x$.<br>Second (bottom) is $x+y$. Its derivative by $x$ is $1$.<br>Here the page writes the second before the derivative of the first. It is the same multiplication.
\pd{u}{y}=\frac{(x+y)(2y)-(x^2+y^2)(1)}{(x+y)^2}=\frac{y^2+2xy-x^2}{(x+y)^2}
# R.H.S:
1-\pd{u}{x}-\pd{u}{y}=1-\frac{4xy}{(x+y)^2}=\frac{(x-y)^2}{(x+y)^2}
? The two tops add to $4xy$, and $(x+y)^2-4xy=(x-y)^2$.
4\left(1-\pd{u}{x}-\pd{u}{y}\right)=\frac{4(x-y)^2}{(x+y)^2}
# L.H.S:
\pd{u}{x}-\pd{u}{y}=\frac{2(x^2-y^2)}{(x+y)^2}=\frac{2(x-y)}{x+y}
? $x^2-y^2=(x-y)(x+y)$, so one $x+y$ cancels.
\left(\pd{u}{x}-\pd{u}{y}\right)^2=\frac{4(x-y)^2}{(x+y)^2}
! \text{L.H.S}=\text{R.H.S}`),
pr('x5', r`$f=x^2\tan^{-1}\left(\frac yx\right)-y^2\tan^{-1}\left(\frac xy\right)$`, 'Lecture 2 Example 5', r`Prove that $\pdm{f}{x}{y}=\pdm{f}{y}{x}$`, r`
\pd{f}{x}=2x\tan^{-1}\left(\frac yx\right)-\frac{x^2y}{x^2+y^2}-\frac{y^3}{x^2+y^2}
? $x^2$ gives $2x$.<br>$\tan^{-1}\frac yx$ gives $\frac{-y}{x^2+y^2}$.<br>$\tan^{-1}\frac xy$ gives $\frac{y}{x^2+y^2}$.
\pd{f}{x}=2x\tan^{-1}\left(\frac yx\right)-y
? Join the two fractions: $\frac{y(x^2+y^2)}{x^2+y^2}=y$.
\pdm{f}{y}{x}=2x\cdot\frac{x}{x^2+y^2}-1=\frac{x^2-y^2}{x^2+y^2}\quad\to(1)
\pd{f}{y}=\frac{x^3}{x^2+y^2}-2y\tan^{-1}\left(\frac xy\right)+\frac{xy^2}{x^2+y^2}
\pd{f}{y}=x-2y\tan^{-1}\left(\frac xy\right)
\pdm{f}{x}{y}=1-2y\cdot\frac{y}{x^2+y^2}=\frac{x^2-y^2}{x^2+y^2}\quad\to(2)
# From (1) and (2):
! \pdm{f}{x}{y}=\pdm{f}{y}{x}`),
pr('x14-1', r`$u=e^{x^2+y^2+z^2}$`, 'Section 2, Lecture 2 Exercise 1.4, 1', r`Find $\frac{\partial^3u}{\partial x\,\partial y\,\partial z}$`, r`
\pd{u}{z}=2z\,e^{x^2+y^2+z^2}
? The $2z$ comes from the power: $x^2+y^2+z^2$ by $z$ gives $2z$. $e$ to the power stays the same.
\pdm{u}{y}{z}=4yz\,e^{x^2+y^2+z^2}
? $2z$ is a number now. $e$ to a power stays, times the derivative of the power by $y$, which is $2y$. $2z\cdot2y=4yz$.
! \frac{\partial^3u}{\partial x\,\partial y\,\partial z}=8xyz\,e^{x^2+y^2+z^2}
? $4yz$ is a number now. The derivative of the power by $x$ is $2x$. $4yz\cdot2x=8xyz$.`),
pr('x14-2i', r`$u=x^{xy}$`, 'Lecture 2 Exercise 1.4, 2 (i)', 'Find the first order derivatives.', r`
\ln u=xy\ln x
? $x$ is in the base and in the power. Take $\ln$, and the power comes down.
\frac1u\pd{u}{x}=y\ln x+xy\cdot\frac1x
? The derivative of $\ln u$ is $\frac1u$ times the derivative of $u$. Multiply by $u$ at the end.
! \pd{u}{x}=x^{xy}(y\ln x+y)
\frac1u\pd{u}{y}=x\ln x
! \pd{u}{y}=x^{xy+1}\ln x
? $x^{xy}\cdot x=x^{xy+1}$.`),
pr('x14-2ii', r`$u=\ln\left(x+\sqrt{x^2-y^2}\right)$`, 'Section 2, Lecture 2 Exercise 1.4, 2 (ii)', 'Find the first order derivatives.', r`
\pd{}{x}\left(x+\sqrt{x^2-y^2}\right)=1+\frac{x}{\sqrt{x^2-y^2}}=\frac{x+\sqrt{x^2-y^2}}{\sqrt{x^2-y^2}}
? The $1$ comes from $x$. The root gives $\frac{2x}{2\sqrt{x^2-y^2}}$, and the $2$ cancels.<br>Then write $1$ as $\frac{\sqrt{x^2-y^2}}{\sqrt{x^2-y^2}}$ to add them.
\pd{u}{x}=\frac{1}{x+\sqrt{x^2-y^2}}\cdot\frac{x+\sqrt{x^2-y^2}}{\sqrt{x^2-y^2}}
? The first fraction is $\frac{1}{\text{inside}}$, from $\ln$. The second is the derivative of the inside, from the line above.
! \pd{u}{x}=\frac{1}{\sqrt{x^2-y^2}}
? $x+\sqrt{x^2-y^2}$ is on the top and on the bottom, so it cancels.
\pd{}{y}\left(x+\sqrt{x^2-y^2}\right)=\frac{-y}{\sqrt{x^2-y^2}}
? Now the inside by $y$. $x$ gives $0$. The root gives $\frac12(x^2-y^2)^{-\frac12}(-2y)$, and the $2$ cancels the $\frac12$.
! \pd{u}{y}=\frac{-y}{\sqrt{x^2-y^2}}\left(x+\sqrt{x^2-y^2}\right)^{-1}
? $\ln$ gives $\frac{1}{\text{inside}}$ times the derivative of the inside. The power $-1$ is only another way to write $\frac{1}{\text{inside}}$.`),
pr('x14-4', r`$u=e^x(x\cos y-y\sin y)$`, 'Lecture 2 Exercise 1.4, 4', r`Prove that $\pds{u}{x}+\pds{u}{y}=0$`, r`
\pd{u}{x}=e^x(x\cos y-y\sin y)+e^x\cos y
? Product rule. $e^x$ stays $e^x$, and the derivative of the bracket by $x$ is only $\cos y$.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
\pds{u}{x}=e^x(x\cos y-y\sin y+2\cos y)\quad\to(1)
\pd{u}{y}=e^x(-x\sin y-\sin y-y\cos y)
? $e^x$ is a number here.<br>$\cos y$ gives $-\sin y$.<br>$y\sin y$ needs the product rule: $\sin y+y\cos y$.<br><b>Product rule:</b> $(\text{der first})(\text{second})+(\text{der second})(\text{first})$
\pds{u}{y}=e^x(-x\cos y-2\cos y+y\sin y)\quad\to(2)
# Add (1) and (2):
! \pds{u}{x}+\pds{u}{y}=0
? Every term in (2) is the opposite of a term in (1).`),
pr('x14-5', r`$u=a\ln(x^2+y^2)+b\tan^{-1}\left(\frac yx\right)$`, 'Lecture 2 Exercise 1.4, 5', r`Prove that $\pds{u}{x}+\pds{u}{y}=0$`, r`
\pd{u}{x}=\frac{2ax-by}{x^2+y^2}
? The $\ln$ part gives $\frac{2ax}{x^2+y^2}$ and the $\tan^{-1}$ part gives $\frac{-by}{x^2+y^2}$.
\pds{u}{x}=\frac{2a(x^2+y^2)-2x(2ax-by)}{(x^2+y^2)^2}
? <b>Quotient rule:</b> $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$<br>First (top) is $2ax-by$. Its derivative by $x$ is $2a$.<br>Second (bottom) is $x^2+y^2$. Its derivative by $x$ is $2x$.
\pds{u}{x}=\frac{2a(y^2-x^2)+2bxy}{(x^2+y^2)^2}\quad\to(1)
\pd{u}{y}=\frac{2ay+bx}{x^2+y^2}
\pds{u}{y}=\frac{2a(x^2+y^2)-2y(2ay+bx)}{(x^2+y^2)^2}
\pds{u}{y}=\frac{2a(x^2-y^2)-2bxy}{(x^2+y^2)^2}\quad\to(2)
# Add (1) and (2):
! \pds{u}{x}+\pds{u}{y}=0
? The two tops are opposites, so they cancel.`),
pr('x14-6', r`$z=\tan(y-ax)+(y+ax)^{\frac32}$`, 'Lecture 2 Exercise 1.4, 6', r`Prove that $\pds{z}{x}-a^2\pds{z}{y}=0$`, r`
\pd{z}{x}=-a\sec^2(y-ax)+\frac32a(y+ax)^{\frac12}
? The derivative of $\tan$ is $\sec^2$. The inside $y-ax$ gives $-a$ by $x$, and $y+ax$ gives $a$.
\pds{z}{x}=2a^2\sec^2(y-ax)\tan(y-ax)+\frac34a^2(y+ax)^{-\frac12}\quad\to(1)
? The derivative of $\sec^2$ is $2\sec^2\tan$. The second time gives $-a$ or $a$ again, so both terms get $a^2$.
\pd{z}{y}=\sec^2(y-ax)+\frac32(y+ax)^{\frac12}
\pds{z}{y}=2\sec^2(y-ax)\tan(y-ax)+\frac34(y+ax)^{-\frac12}\quad\to(2)
\pds{z}{x}=a^2\pds{z}{y}
! \pds{z}{x}-a^2\pds{z}{y}=0`),
pr('x14-7', r`$u=\begin{vmatrix}x^2&y^2&z^2\\x&y&z\\1&1&1\end{vmatrix}$`, 'Lecture 2 Exercise 1.4, 7', r`Prove that $\pd{u}{x}+\pd{u}{y}+\pd{u}{z}=0$`, r`
u=x^2(y-z)-y^2(x-z)+z^2(x-y)
? Open the determinant along the first row with signs + − +.
\pd{u}{x}=2x(y-z)-y^2+z^2
\pd{u}{y}=x^2-2y(x-z)-z^2
\pd{u}{z}=-x^2+y^2+2z(x-y)
# Add them. The squares cancel:
=2xy-2xz-2xy+2yz+2xz-2yz
! \pd{u}{x}+\pd{u}{y}+\pd{u}{z}=0`),
]});

LESSONS.push({ id: 'chain', t: 'Chain rule', src: 'Lecture 3, Section 3, the doctor’s explanation', part: 'Partial differentiation', body: [
r`<p class="lead">$z$ depends on $u,v$, and they depend on $x,y$. Draw the tree, multiply along each branch, add the branches.</p>
<div class="rule"><h3>Chain rule</h3><div data-tree="z:u,v:x,y"></div>
$$\pd{z}{x}=\pd{z}{u}\pd{u}{x}+\pd{z}{v}\pd{v}{x}$$
$$\pd{z}{y}=\pd{z}{u}\pd{u}{y}+\pd{z}{v}\pd{v}{y}$$</div>
<div class="rule"><h3>Total derivative</h3><p>$z=f(x,y)$, but $x$ and $y$ both depend on one letter $t$.</p><div data-tree="z:x,y:t"></div>
$$\dd{z}{t}=\pd{z}{x}\dd{x}{t}+\pd{z}{y}\dd{y}{t}$$
<p class="src">The doctor writes $\pd{z}{t}$ here. It means the same thing.</p></div>

<div class="how"><h3>How to solve</h3><ol><li>Give each bracket a name: $r,s,t$.</li><li>Draw the tree.</li><li>Find all the small derivatives first.</li><li>Write one chain rule line for each letter and put the numbers in.</li><li>Add them.</li></ol></div>`,
ex('c3', 'Function of three brackets', 'The doctor’s explanation, Lecture 3 Problem 3, Section 3', r`$u=f(y-z,\;z-x,\;x-y)$. Prove that $\pd{u}{x}+\pd{u}{y}+\pd{u}{z}=0$`, r`
# Let:
r=y-z,\qquad s=z-x,\qquad t=x-y
? The function has three brackets inside. One letter for each bracket makes it $u=f(r,s,t)$, so the chain rule is easy.
\pd{u}{x}=\pd{u}{r}\pd{r}{x}+\pd{u}{s}\pd{s}{x}+\pd{u}{t}\pd{t}{x}
? This is the chain rule. $u$ is made of $r$, $s$ and $t$, and each one can have $x$ in it. So there are three roads to $x$, and we add them.
=\pd{u}{r}(0)+\pd{u}{s}(-1)+\pd{u}{t}(1)=-\pd{u}{s}+\pd{u}{t}
? The three numbers are $\pd{r}{x}$, $\pd{s}{x}$ and $\pd{t}{x}$. $r=y-z$ has no $x$, so it gives $0$. $s=z-x$ gives $-1$. $t=x-y$ gives $1$.
# The same rule by y, then by z:
\pd{u}{y}=\pd{u}{r}(1)+\pd{u}{s}(0)+\pd{u}{t}(-1)=\pd{u}{r}-\pd{u}{t}
? Three roads to $y$. $r=y-z$ gives $1$. $s=z-x$ has no $y$, so it gives $0$. $t=x-y$ gives $-1$.
\pd{u}{z}=\pd{u}{r}(-1)+\pd{u}{s}(1)+\pd{u}{t}(0)=-\pd{u}{r}+\pd{u}{s}
? Three roads to $z$. $r=y-z$ gives $-1$. $s=z-x$ gives $1$. $t=x-y$ has no $z$, so it gives $0$.
# Add the three:
! \pd{u}{x}+\pd{u}{y}+\pd{u}{z}=0
? Each one appears once with $+$ and once with $-$, so everything cancels.`, { tree: 'u:r,s,t:x,y,z' }),
ex('c1', 'The bracket squared', 'Lecture 3 Problem 1', r`$U=\ln(x^3+y^3+z^3-3xyz)$. Prove that $\left(\pd{}{x}+\pd{}{y}+\pd{}{z}\right)^2U=\frac{-9}{(x+y+z)^2}$`, r`
\pd{U}{x}=\frac{3x^2-3yz}{x^3+y^3+z^3-3xyz}
? The derivative of $\ln$: the derivative of the inside on top, the inside itself below.
\pd{U}{y}=\frac{3y^2-3xz}{x^3+y^3+z^3-3xyz}
\pd{U}{z}=\frac{3z^2-3xy}{x^3+y^3+z^3-3xyz}
\pd{U}{x}+\pd{U}{y}+\pd{U}{z}=\frac{3(x^2+y^2+z^2-xy-yz-zx)}{(x+y+z)(x^2+y^2+z^2-xy-yz-zx)}
? The bottom uses the rule $x^3+y^3+z^3-3xyz$ $=(x+y+z)$ $(x^2+y^2+z^2-xy-yz-zx)$. The long bracket cancels.
\pd{U}{x}+\pd{U}{y}+\pd{U}{z}=\frac{3}{x+y+z}
\left(\pd{}{x}+\pd{}{y}+\pd{}{z}\right)^2U=\left(\pd{}{x}+\pd{}{y}+\pd{}{z}\right)\frac{3}{x+y+z}
? The square means do it twice. The first time gave $\frac{3}{x+y+z}$.
=-\frac{3}{(x+y+z)^2}-\frac{3}{(x+y+z)^2}-\frac{3}{(x+y+z)^2}
? $x$, $y$ and $z$ each give the same result.
! =\frac{-9}{(x+y+z)^2}`),
{ gen: 'chain', t: 'Total derivative' },
r`<h2>Solve this on paper</h2>`,
pr('c2', r`$x^xy^yz^z=e$`, 'Lecture 3 Problem 2', r`Show that at $x=y=z$: $\pdm{z}{x}{y}=-(x\ln ex)^{-1}$`, r`
# Take ln of both sides:
x\ln x+y\ln y+z\ln z=1
? $\ln$ turns the product into a sum and brings the powers down. $\ln e=1$.
# Differentiate with respect to x, then y:
(1+\ln z)\pd{z}{x}=-(1+\ln x)
? The derivative of $x\ln x$ is $\ln x+1$. $z$ depends on $x$, so its term also gets $\pd{z}{x}$.
\pd{z}{x}=-\frac{1+\ln x}{1+\ln z}\quad\to(1)
\pd{z}{y}=-\frac{1+\ln y}{1+\ln z}\quad\to(2)
# Differentiate (2) with respect to x. Remember z depends on x:
\pdm{z}{x}{y}=-(1+\ln y)\left[-(1+\ln z)^{-2}\cdot\frac1z\pd{z}{x}\right]
\pdm{z}{x}{y}=\frac{1+\ln y}{z(1+\ln z)^2}\pd{z}{x}
# At x = y = z, from (1):
\pd{z}{x}=-1
? When $x=z$, the top and the bottom of (1) are equal.
\pdm{z}{x}{y}=\frac{1+\ln x}{x(1+\ln x)^2}(-1)
=-\frac{1}{x(1+\ln x)}
# Since 1 = ln e:
1+\ln x=\ln e+\ln x=\ln ex
! \pdm{z}{x}{y}=-(x\ln ex)^{-1}`),
]});

LESSONS.push({ id: 'jacobian', t: 'Jacobian', src: 'Lecture 3, Section 3, the doctor’s explanation', part: 'Partial differentiation', body: [
r`<p class="lead">The Jacobian is a determinant of partial derivatives. First row is $u$, second row is $v$. Columns are $x$ then $y$.</p>
<div class="rule"><h3>Two variables</h3>
$$J=\frac{\partial(u,v)}{\partial(x,y)}=\J{u,v}{x,y}=\begin{vmatrix}u_x&u_y\\v_x&v_y\end{vmatrix}=u_xv_y-u_yv_x$$
<h3>Three variables</h3>
$$\J{u,v,w}{x,y,z}=\begin{vmatrix}u_x&u_y&u_z\\v_x&v_y&v_z\\w_x&w_y&w_z\end{vmatrix}$$
<p>Open it along the first row with signs $+\;-\;+$</p>
$$\begin{aligned}={}&u_x(v_yw_z-v_zw_y)-u_y(v_xw_z-v_zw_x)\\&+u_z(v_xw_y-v_yw_x)\end{aligned}$$</div>
<div class="rule"><h3>Properties</h3>
$$J\,J'=1\qquad\text{so}\qquad\J{x,y}{u,v}=\frac{1}{\J{u,v}{x,y}}$$
$$\frac{\partial(u,v)}{\partial(x,y)}=\frac{\partial(u,v)}{\partial(r,s)}\cdot\frac{\partial(r,s)}{\partial(x,y)}$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Look at which letters are on top. Those are the functions, the rows.</li><li>If they give you $u=\dots$ but ask for $\frac{\partial(x,y,z)}{\partial(u,v,w)}$, find $J$ the easy way round, then flip it.</li><li>Write all the derivatives, then the determinant, then open it.</li></ol></div>`,
ex('j1', 'Find it, then flip it', 'The doctor’s explanation, Lecture 3 Jacobian 1', r`$x+y^2=u,\quad y+z^2=v,\quad z+x^2=w$. Find $\frac{\partial(x,y,z)}{\partial(u,v,w)}$`, r`
u_x=1,\qquad u_y=2y,\qquad u_z=0
? $u=x+y^2$: by $x$ it is $1$, by $y$ it is $2y$, by $z$ it is $0$.<br>Do the same for $v$ and $w$.
v_x=0,\qquad v_y=1,\qquad v_z=2z
? $v=y+z^2$. It has no $x$, so by $x$ it is $0$. By $y$ it gives $1$, and $z^2$ gives $2z$.
w_x=2x,\qquad w_y=0,\qquad w_z=1
? $w=z+x^2$. $x^2$ gives $2x$, there is no $y$, and $z$ gives $1$.
\J{u,v,w}{x,y,z}=\begin{vmatrix}1&2y&0\\0&1&2z\\2x&0&1\end{vmatrix}
? The nine numbers come from the three lines above: row 1 is $u$, row 2 is $v$, row 3 is $w$.<br>We find this one first because $u,v,w$ are already written with $x,y,z$. The question wants the opposite, so we flip it at the end.
# Open along the first row, signs + − +. For each number cover its row and column, then multiply the four that stay crosswise, ↘ minus ↙:
=1(1-0)-2y(0-4xz)+0
? <b>First number $1$:</b> cover its row and column. $1\cdot1-2z\cdot0=1-0$<br><b>Second number $2y$, sign $-$:</b> cover its row and column. $0\cdot1-2z\cdot2x=0-4xz$<br><b>Third number:</b> it is $0$, so its part is $0$.
=1+8xyz
? $1(1-0)=1$<br>$-2y(0-4xz)=-2y(-4xz)=+8xyz$, because minus times minus is plus.
# The question wants the opposite one. The rule:
J\,J'=1
? $J$ is the one you found and $J'$ is the opposite one. You memorize this rule. It saves you from finding $x,y,z$ alone, and that is very hard here.
! \frac{\partial(x,y,z)}{\partial(u,v,w)}=\frac{1}{1+8xyz}
? $J\,J'=1$ gives $J'=\frac1J$, and $J=1+8xyz$.`),
ex('j3', 'Find x, y, z first', 'Lecture 3 Jacobian 3, Section 3', r`$x+y+z=u,\quad y+z=uv,\quad z=uvw$. Evaluate $\frac{\partial(x,y,z)}{\partial(u,v,w)}$`, r`
z=uvw
? This one is given, and it already has only $u,v,w$. We need $x$, $y$ and $z$ alone, because the question asks for the derivatives of $x,y,z$.
y=uv-z=uv-uvw=uv(1-w)
? From the second equation $y+z=uv$, move $z$: $y=uv-z$<br>Then put $z=uvw$: $y=uv-uvw$<br>Take the common $uv$ out: $\frac{uv}{uv}=1$ and $\frac{uvw}{uv}=w$, so $uv(1-w)$.
x=u-(y+z)=u-uv=u(1-v)
? From the first equation $x+(y+z)=u$, move $(y+z)$: $x=u-(y+z)$<br>The second equation says $y+z=uv$, so $x=u-uv$<br>Take the common $u$ out: $\frac uu=1$ and $\frac{uv}{u}=v$, so $u(1-v)$.
\J{x,y,z}{u,v,w}=\begin{vmatrix}1-v&-u&0\\v(1-w)&u(1-w)&-uv\\vw&uw&uv\end{vmatrix}
? Each row is one letter, differentiated by $u$, then $v$, then $w$.<br>Row 1: $x=u-uv$ gives $1-v$, then $-u$, then $0$.<br>Row 2: $y=uv-uvw$ gives $v-vw$, then $u-uw$, then $-uv$.<br>Row 3: $z=uvw$ gives $vw$, then $uw$, then $uv$.
# R₂ + R₃ → R₂:
=\begin{vmatrix}1-v&-u&0\\v&u&0\\vw&uw&uv\end{vmatrix}
? We do this to get another $0$. Adding a row to another does not change the determinant.<br>$v(1-w)+vw=v-vw+vw=v$<br>$u(1-w)+uw=u-uw+uw=u$<br>$-uv+uv=0$
# Open along the first row, signs + − +. For each number cover its row and column, then multiply the four that stay crosswise, ↘ minus ↙:
=(1-v)(u^2v)+u(uv^2)
? <b>First number $1-v$:</b> cover its row and column. $u\cdot uv-0\cdot uw=u^2v$<br><b>Second number $-u$, sign $-$:</b> $-(-u)=+u$. Cover its row and column. $v\cdot uv-0\cdot vw=uv^2$<br><b>Third number:</b> it is $0$, so its part is $0$.
=u^2v-u^2v^2+u^2v^2
? Each term comes from one multiplication:<br>$1\times u^2v=u^2v$<br>$-v\times u^2v=-u^2v^2$<br>$u\times uv^2=u^2v^2$<br>We open the bracket so the same terms can cancel.
! =u^2v
? $-u^2v^2$ and $+u^2v^2$ are exactly the same with opposite signs, so they give $0$. Only $u^2v$ is left.`),
ex('j4', 'Polar', 'Lecture 3 Jacobian 4, Section 3', r`$u=x^2-y^2,\quad v=2xy$ where $x=r\cos\theta,\quad y=r\sin\theta$. Show that $\frac{\partial(u,v)}{\partial(r,\theta)}=4r^3$`, r`
u=x^2-y^2=r^2\cos2\theta
? $x^2=r^2\cos^2\theta$ and $y^2=r^2\sin^2\theta$. Take $r^2$ out: $\cos^2\theta-\sin^2\theta=\cos2\theta$.
v=2xy=r^2\sin2\theta
? $2r^2\sin\theta\cos\theta$, and $2\sin\theta\cos\theta=\sin2\theta$.
\J{u,v}{r,\theta}=\begin{vmatrix}2r\cos2\theta&-2r^2\sin2\theta\\2r\sin2\theta&2r^2\cos2\theta\end{vmatrix}
? Row 1 is $u$, row 2 is $v$. First by $r$, then by $\theta$. $\cos$ gives $-\sin$, so that one is negative.
=(2r\cos2\theta)(2r^2\cos2\theta)-(-2r^2\sin2\theta)(2r\sin2\theta)
? Multiply crosswise, ↘ minus ↙. The first two are on ↘ and the last two are on ↙.
! =4r^3(\cos^22\theta+\sin^22\theta)=4r^3
? $2r\cdot2r^2=4r^3$ in both, and minus a minus gives plus. Take $4r^3$ out. Then $\cos^22\theta+\sin^22\theta=1$, so only $4r^3$ is left.`),
{ gen: 'jacobian', t: 'Find the Jacobian' },
r`<h2>Solve this on paper</h2>`,
pr('j5', r`$u=\frac{yz}{x},\quad v=\frac{xz}{y},\quad w=\frac{xy}{z}$`, 'Section 3 Assignment, Lecture 3 Jacobian 5', r`Find $\frac{\partial(u,v,w)}{\partial(x,y,z)}$`, r`
u_x=-\frac{yz}{x^2},\qquad u_y=\frac zx,\qquad u_z=\frac yx
? $u=\frac{yz}{x}$. By $x$, $\frac1x$ gives $-\frac{1}{x^2}$ and $yz$ is a number. By $y$, $\frac zx$ is the number in front of $y$. By $z$, $\frac yx$ is the number in front of $z$.
v_x=\frac zy,\qquad v_y=-\frac{xz}{y^2},\qquad v_z=\frac xy
? $v=\frac{xz}{y}$. $\frac zy$ is the number in front of $x$. By $y$, $\frac1y$ gives $-\frac{1}{y^2}$. $\frac xy$ is the number in front of $z$.
w_x=\frac yz,\qquad w_y=\frac xz,\qquad w_z=-\frac{xy}{z^2}
? $w=\frac{xy}{z}$. $\frac yz$ is the number in front of $x$, and $\frac xz$ is in front of $y$. By $z$, $\frac1z$ gives $-\frac{1}{z^2}$.
J=\begin{vmatrix}-\frac{yz}{x^2}&\frac zx&\frac yx\\[4pt]\frac zy&-\frac{xz}{y^2}&\frac xy\\[4pt]\frac yz&\frac xz&-\frac{xy}{z^2}\end{vmatrix}
? The nine come from the three lines above: row 1 is $u$, row 2 is $v$, row 3 is $w$.
# Take 1/x², 1/y², 1/z² out of the rows, then yz, xz, xy out of the columns:
=\frac{(yz)(xz)(xy)}{x^2y^2z^2}\begin{vmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{vmatrix}
? Row 1 has $\frac{1}{x^2}$ in it, row 2 has $\frac{1}{y^2}$ and row 3 has $\frac{1}{z^2}$. Then the columns have $yz$, $xz$ and $xy$.<br>We take them out to leave only $1$ and $-1$. The fraction in front is $1$, because $(yz)(xz)(xy)=x^2y^2z^2$.
# Open along the first row, signs + − +:
! =-1(1-1)-1(-1-1)+1(1+1)=4
? The fraction in front is $1$.<br><b>First number $-1$:</b> cover its row and column. $(-1)(-1)-1\cdot1=1-1$<br><b>Second number $1$, sign $-$:</b> $1\cdot(-1)-1\cdot1=-1-1$<br><b>Third number $1$:</b> $1\cdot1-(-1)\cdot1=1+1$<br>So $0+2+2=4$.`),
]});

LESSONS.push({ id: 'depend', t: 'Functional dependence', src: 'Lecture 3, Section 3, the doctor’s explanation', part: 'Partial differentiation', body: [
r`<p class="lead">$u$ and $v$ are <b>dependent</b> if one can be written using the other. The Jacobian tells you.</p>
<div class="rule"><h3>The test</h3>$$J=0\;\Rightarrow\;\text{functionally dependent}$$$$J\ne0\;\Rightarrow\;\text{functionally independent}$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Find $J$.</li><li>If $J\ne0$, write “independent” and stop.</li><li>If $J=0$, write “dependent”, then find the relation: change $v$ until you see $u$ inside it.</li></ol></div>
<div class="rule"><h3>Remember</h3>$$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\frac{x+y}{1-xy}\right)$$</div>`,
ex('f1', 'Dependent, with inverse tan', 'The doctor’s explanation, Lecture 3, Section 3', r`$u=\frac{x+y}{1-xy},\quad v=\tan^{-1}x+\tan^{-1}y$. Find $\frac{\partial(u,v)}{\partial(x,y)}$. Hence prove that $u$ and $v$ are functionally dependent and find the relation.`, r`
u_x=\frac{1(1-xy)-(-y)(x+y)}{(1-xy)^2}=\frac{1+y^2}{(1-xy)^2}
? <b>Quotient rule:</b> $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$<br>First (top) is $x+y$. Its derivative by $x$ is $1$.<br>Second (bottom) is $1-xy$. Its derivative by $x$ is $-y$.<br>The top becomes $1-xy+xy+y^2$, and $xy$ cancels.
u_y=\frac{1(1-xy)-(-x)(x+y)}{(1-xy)^2}=\frac{1+x^2}{(1-xy)^2}
? The same quotient rule, but by $y$.<br>First (top) is $x+y$. Its derivative by $y$ is $1$.<br>Second (bottom) is $1-xy$. Its derivative by $y$ is $-x$.<br>Open the top: $1-xy+x^2+xy=1+x^2$
v_x=\frac{1}{1+x^2},\qquad v_y=\frac{1}{1+y^2}
? The derivative of $\tan^{-1}x$ is $\frac{1}{1+x^2}$. $\tan^{-1}y$ has no $x$, so it becomes $0$.
\J{u,v}{x,y}=\begin{vmatrix}\frac{1+y^2}{(1-xy)^2}&\frac{1+x^2}{(1-xy)^2}\\[6pt]\frac{1}{1+x^2}&\frac{1}{1+y^2}\end{vmatrix}
? These are the four derivatives you just found. Row 1 is $u_x$ then $u_y$. Row 2 is $v_x$ then $v_y$.
=\frac{1+y^2}{(1-xy)^2}\cdot\frac{1}{1+y^2}-\frac{1+x^2}{(1-xy)^2}\cdot\frac{1}{1+x^2}
? Multiply crosswise, ↘ minus ↙: $u_x$ times $v_y$, minus $u_y$ times $v_x$.
=\frac{1}{(1-xy)^2}-\frac{1}{(1-xy)^2}=0
? $1+y^2$ is on the top and the bottom of the first part, so it cancels. $1+x^2$ cancels in the second part. What is left is the same thing twice, so it gives $0$.
# So u and v are functionally dependent.
v=\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\frac{x+y}{1-xy}\right)
? This is a ready rule: $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\left(\frac{x+y}{1-xy}\right)$. We use it because its inside is the same as $u$.
! v=\tan^{-1}(u)
? $\frac{x+y}{1-xy}$ is exactly $u$ from the question, so put $u$ in its place.`),
ex('f2i', 'Independent', 'The doctor’s explanation, Lecture 3 2 (i), Section 3 Assignment', r`$u=e^x\sin y,\quad v=e^x\cos y$. Dependent or not?`, r`
u_x=e^x\sin y,\qquad u_y=e^x\cos y
? $u=e^x\sin y$. By $x$, $\sin y$ is a number and $e^x$ stays $e^x$. By $y$, $e^x$ is a number and $\sin y$ gives $\cos y$.
v_x=e^x\cos y,\qquad v_y=-e^x\sin y
? $e^x$ stays $e^x$ by $x$. By $y$, $\sin y$ gives $\cos y$ and $\cos y$ gives $-\sin y$.
\J{u,v}{x,y}=\begin{vmatrix}e^x\sin y&e^x\cos y\\e^x\cos y&-e^x\sin y\end{vmatrix}
? These are the four derivatives you found. Row 1 is $u$ and row 2 is $v$. We do this because $J=0$ means dependent, and any other answer means independent.
=-e^{2x}\sin^2y-e^{2x}\cos^2y
? Multiply crosswise, ↘ minus ↙:<br>↘ $e^x\sin y\cdot(-e^x\sin y)=-e^{2x}\sin^2y$<br>↙ $e^x\cos y\cdot e^x\cos y=e^{2x}\cos^2y$<br>And $e^x\cdot e^x=e^{2x}$.
=-e^{2x}(\sin^2y+\cos^2y)
? Both terms have $-e^{2x}$, so take it out. We do this because $\sin^2+\cos^2$ is a rule we know.
=-e^{2x}\ne0
? $\sin^2y+\cos^2y=1$, and $e^{2x}$ is never $0$.
! u\text{ and }v\text{ are functionally independent}
? $J\ne0$, so no relation joins them. Dependent only when $J=0$.`),
r`<div class="warn"><b>Slide mistake.</b> The slide writes $J=-e^x$. Multiplying $e^x\cdot e^x$ gives $e^{2x}$, so $J=-e^{2x}$. The conclusion is the same.</div>`,
{ gen: 'depend', t: 'Dependent or independent' },
r`<h2>Solve these on paper</h2>`,
pr('f2ii', r`$u=\frac xy,\quad v=\frac{x+y}{x-y}$`, 'Lecture 3 2 (ii), Section 3 Assignment', 'Are they functionally dependent? If yes, find the relation.', r`
u_x=\frac1y,\qquad u_y=-\frac{x}{y^2}
? $u=\frac xy$. By $x$, $\frac1y$ is a number and stays. By $y$, $\frac1y$ gives $-\frac{1}{y^2}$, and $x$ is a number.
v_x=\frac{(x-y)-(x+y)}{(x-y)^2}=\frac{-2y}{(x-y)^2}
? The top is $x+y$ and gives $1$. The bottom is $x-y$ and gives $1$.<br>So $1(x-y)-1(x+y)=-2y$. The bottom is squared.<br>Quotient rule: $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$
v_y=\frac{(x-y)+(x+y)}{(x-y)^2}=\frac{2x}{(x-y)^2}
? The same quotient rule, but by $y$.<br>First (top) is $x+y$. Its derivative by $y$ is $1$.<br>Second (bottom) is $x-y$. Its derivative by $y$ is $-1$.<br>Open the top: $x-y+x+y=2x$
\J{u,v}{x,y}=\begin{vmatrix}\frac1y&-\frac{x}{y^2}\\[6pt]\frac{-2y}{(x-y)^2}&\frac{2x}{(x-y)^2}\end{vmatrix}
? These are the four derivatives you found. Row 1 is $u$ and row 2 is $v$. We do this because $J=0$ means dependent.
=\frac{2x}{y(x-y)^2}-\frac{2x}{y(x-y)^2}=0
? Multiply crosswise, ↘ minus ↙:<br>↘ $\frac1y\cdot\frac{2x}{(x-y)^2}=\frac{2x}{y(x-y)^2}$<br>↙ $-\frac{x}{y^2}\cdot\frac{-2y}{(x-y)^2}=\frac{2x}{y(x-y)^2}$<br>They are the same, so they give $0$.
# So u and v are functionally dependent. Divide v by y:
v=\frac{y\left(\frac xy+1\right)}{y\left(\frac xy-1\right)}
? Take $y$ out of the top and the bottom: $x=y\cdot\frac xy$ and $y=y\cdot1$. We do this to make $\frac xy$ appear, because that is $u$.
! v=\frac{u+1}{u-1}
? The $y$ on the top and the bottom cancels. Then put $u$ in place of $\frac xy$.`),
pr('j2', r`$u=x+y+z$, $\;v=x^2+y^2+z^2-2xy-2yz-2xz$, $\;w=x^3+y^3+z^3-3xyz$`, 'The doctor’s explanation, Lecture 3 Jacobian 2, Section 3', 'Show that they are functionally related.', r`
J=\begin{vmatrix}1&1&1\\2x-2y-2z&2y-2x-2z&2z-2y-2x\\3x^2-3yz&3y^2-3xz&3z^2-3xy\end{vmatrix}
? Row 1 is $u$ by $x$, $y$ and $z$: all $1$. Row 2 is $v$: $x^2-2xy-2xz$ by $x$ gives $2x-2y-2z$. Row 3 is $w$: $x^3-3xyz$ by $x$ gives $3x^2-3yz$.
# C₂ − C₁ → C₂ and C₃ − C₁ → C₃:
=\begin{vmatrix}1&0&0\\2x-2y-2z&4(y-x)&4(z-x)\\3x^2-3yz&3(y-x)u&3(z-x)u\end{vmatrix}
? The first row was $1,1,1$. Subtracting makes two zeros, so only one small determinant is left.<br>Row 2: $(2y-2x-2z)-(2x-2y-2z)=4y-4x=4(y-x)$<br>Row 3: $3y^2-3xz-(3x^2-3yz)$<br>$=3(y-x)(y+x)+3z(y-x)$<br>$=3(y-x)(x+y+z)$<br>$=3(y-x)u$, because $x+y+z=u$.
# Cover the row and column of the 1:
=4(y-x)\cdot3(z-x)u-3(y-x)u\cdot4(z-x)
? Multiply the four that stay, crosswise:<br>↘ $4(y-x)\cdot3(z-x)u$<br>↙ $3(y-x)u\cdot4(z-x)$<br>Then ↘ minus ↙.
=12u\left[(y-x)(z-x)-(y-x)(z-x)\right]
? Both terms have $12u$: $4\times3=12$. Take it out to see what is left.
=0
? The two things inside the bracket are exactly the same, so one minus the other is $0$.
! u,v,w\text{ are functionally related}
? $J=0$ means one of them can be written using the others.`),
]});
