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
? $x^4$ gives $4x^3$, $-2x^2$ gives $-4x$ and $4xy$ gives $4y$. It is $0$ because the surface is flat at these points.
u_y=4y^3+4x-4y=0\quad\to(2)
? $y^4$ gives $4y^3$, $4xy$ gives $4x$, $-2y^2$ gives $-4y$. It must be $0$ too.
# Add (1) and (2):
4x^3+4y^3=0\;\Rightarrow\;y=-x
? We add them because $-4x+4x$ and $4y-4y$ cancel. Then $4y^3=-4x^3$, so $y=-x$.
# Put y = −x in (1):
4x^3-8x=0\;\Rightarrow\;x=0,\;\sqrt2,\;-\sqrt2
? (1) has $x$ and $y$ together, and you can't solve one equation with two unknowns. With $y=-x$ only $x$ is left.<br>$4y$ becomes $-4x$, so $-4x-4x=-8x$. Then $4x(x^2-2)=0$.
# Put each x in y = −x:
\text{Points: }(0,0),\quad(\sqrt2,-\sqrt2),\quad(-\sqrt2,\sqrt2)
? A point needs $x$ and $y$. Each $y$ is its $x$ with the opposite sign.
u_{xx}=12x^2-4,\qquad u_{yy}=12y^2-4,\qquad u_{xy}=4
? $4x^3-4x$ by $x$ gives $12x^2-4$. $4y^3-4y$ by $y$ gives $12y^2-4$. $4y$ by $y$ gives $4$. We need them for the test.
# The test:
\D=u_{xx}u_{yy}-(u_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $u_{xx}>0$: minimum.<br>$\D>0$ and $u_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
(0,0):\quad\D=(-4)(-4)-(4)^2=0
? The numbers come from the second derivatives at $x=0$ and $y=0$: $12(0)-4=-4$, $-4$ and $4$. Then $16-16=0$.
! (0,0):\;\text{Not an extreme point}
? $\D=0$, so the test can't tell its kind. The doctor writes it this way.
# At (√2, −√2) and (−√2, √2):
\D=(20)(20)-(4)^2=384>0,\qquad u_{xx}=20>0
? The numbers come from $x^2=2$ and $y^2=2$: $12(2)-4=20$ for both. $u_{xy}$ is always $4$.
! \text{Minimum}=4+4-4-8-4=-8
? It is a minimum because $\D>0$ and $u_{xx}>0$. The numbers come from putting the point in $u$: $x^4=4$, $y^4=4$, $-2x^2=-4$, $4xy=-8$, $-2y^2=-4$.`, { surf: 1 }),
r`<div class="warn"><b>Mistake in Section 4.</b> The section divides $u_x$ by $4$ but leaves $u_{xy}=4$, so it gets $\D=-15$ and calls $(0,0)$ a saddle point by the test. With the correct numbers $\D=0$, which is what the doctor writes by hand. The two minimum points are the same either way.<br>If you are asked what $(0,0)$ really is: $u(x,x)=2x^4>0$ but $u(x,0)=x^4-2x^2<0$ near it, so it is neither a maximum nor a minimum.</div>`,
ex('m2', 'Product with a bracket', 'The doctor’s explanation, Lecture 4 Problem 2', r`Investigate the maxima and minima of $f(x,y)=x^3y^2(1-x-y)$`, r`
f=x^3y^2-x^4y^2-x^3y^3
? Open the bracket: $x^3y^2$ times $1$, times $-x$ and times $-y$. We do this so each term is easy to differentiate.
f_x=3x^2y^2-4x^3y^2-3x^2y^3=0\;\Rightarrow\;3-4x-3y=0\quad\to(1)
? $x^3$ gives $3x^2$ and $x^4$ gives $4x^3$. It is $0$ because the surface is flat there.<br>$3-4x-3y$ is what stays after you take $x^2y^2$ out. ($x=0$ or $y=0$ makes it $0$ too, but there the test gives $0$ and fails.)
f_y=2x^3y-2x^4y-3x^3y^2=0\;\Rightarrow\;2-2x-3y=0\quad\to(2)
? $y^2$ gives $2y$ and $y^3$ gives $3y^2$.<br>$2-2x-3y$ is what stays after you take $x^3y$ out.
# (1) − (2):
1-2x=0\;\Rightarrow\;x=\frac12
? Both equations have $-3y$, so we subtract to lose $y$. $3-2=1$ and $-4x+2x=-2x$.<br>Calculator, EQN mode: $4x+3y=3$ and $2x+3y=2$.
# Put x = ½ in (2):
2-1-3y=0\;\Rightarrow\;y=\frac13
? The $1$ is $2\cdot\frac12$. Now only $y$ is left. The point is $\left(\frac12,\frac13\right)$.
# The second derivatives at this point:
f_{xx}=6xy^2-12x^2y^2-6xy^3=-\frac19
? Differentiate $f_x$ by $x$ again. The $-\frac19$ comes from putting $x=\frac12$ and $y=\frac13$: $\frac13-\frac13-\frac19$.
f_{yy}=2x^3-2x^4-6x^3y=-\frac18
? Differentiate $f_y$ by $y$ again. The $-\frac18$ comes from putting the same point: $\frac14-\frac18-\frac14$.
f_{xy}=6x^2y-8x^3y-9x^2y^2=-\frac{1}{12}
? Differentiate $f_x$ by $y$. The $-\frac{1}{12}$ comes from putting the same point: $\frac12-\frac13-\frac14$.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
\D=\left(-\frac19\right)\left(-\frac18\right)-\left(-\frac{1}{12}\right)^2=\frac{1}{144}>0
? The three numbers are the second derivatives above. $\frac19\cdot\frac18=\frac{1}{72}$ and $\left(\frac{1}{12}\right)^2=\frac{1}{144}$. Then $\frac{2}{144}-\frac{1}{144}=\frac{1}{144}$.
! \text{Maximum at }\left(\frac12,\frac13\right)=\frac18\cdot\frac19\cdot\frac16=\frac{1}{432}
? $\D>0$ and $f_{xx}<0$ mean maximum. Put the point in $f$: $1-\frac12-\frac13=\frac16$.`),
ex('m3', 'Word problem', 'The doctor’s explanation, Lecture 4 Problem 3, Section 4', r`Find three positive numbers whose sum is $100$ and whose product is maximum.`, r`
f=xyz,\qquad x+y+z=100\;\Rightarrow\;z=100-x-y
? $f$ is the product, because the question wants the product maximum. The $100$ is the sum from the question. We get $z$ alone so we can remove it.
f=xy(100-x-y)=100xy-x^2y-xy^2
? Put $z=100-x-y$ in $xyz$, so only two letters are left. Then open the bracket.
f_x=100y-2xy-y^2=0\;\Rightarrow\;100-2x-y=0\quad\to(1)
? $100xy$ gives $100y$, $x^2y$ gives $2xy$ and $xy^2$ gives $y^2$.<br>$100-2x-y$ is what stays after you take $y$ out. $y$ is positive, so it is not $0$.
f_y=100x-x^2-2xy=0\;\Rightarrow\;100-x-2y=0\quad\to(2)
? $100xy$ gives $100x$, $x^2y$ gives $x^2$ and $xy^2$ gives $2xy$.<br>$100-x-2y$ is what stays after you take $x$ out.
# (1) − (2):
-x+y=0\;\Rightarrow\;y=x
? $100-100=0$, $-2x+x=-x$ and $-y+2y=y$. We subtract to lose the $100$.
# Put y = x in (1):
100-3x=0\;\Rightarrow\;x=y=\frac{100}{3}
? $-2x-x=-3x$. Now only $x$ is left, and $y$ is the same as $x$.
# The second derivatives at this point:
f_{xx}=-2y=-\frac{200}{3},\qquad f_{yy}=-2x=-\frac{200}{3}
? In $f_x$ only $-2xy$ has $x$, so it gives $-2y$. In $f_y$ only $-2xy$ has $y$, so it gives $-2x$. Then put $\frac{100}{3}$.
f_{xy}=100-2x-2y=-\frac{100}{3}
? $f_x=100y-2xy-y^2$ by $y$ gives $100-2x-2y$. Then $\frac{300-200-200}{3}=-\frac{100}{3}$.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
\D=\left(-\frac{200}{3}\right)^2-\left(-\frac{100}{3}\right)^2=\frac{10000}{3}>0
? The numbers are the second derivatives above: $\frac{40000}{9}-\frac{10000}{9}=\frac{30000}{9}$. It is positive and $f_{xx}<0$, so it is a maximum.
! x=y=z=\frac{100}{3}
? $z=100-\frac{100}{3}-\frac{100}{3}$.`),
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
? Open the bracket: $x^3y^2$ times $12$, times $-3x$ and times $-4y$. We do this so each term is easy to differentiate.
f_x=36x^2y^2-12x^3y^2-12x^2y^3=0\;\Rightarrow\;3-x-y=0\quad\to(1)
? $12\cdot3=36$, $3\cdot4=12$ and $4\cdot3=12$. It is $0$ because the surface is flat there.<br>$3-x-y$ is what stays after you take $12x^2y^2$ out. ($x=0$ or $y=0$ makes it $0$ too, but there the test gives $0$ and fails.)
f_y=24x^3y-6x^4y-12x^3y^2=0\;\Rightarrow\;4-x-2y=0\quad\to(2)
? $12\cdot2=24$, $3\cdot2=6$ and $4\cdot3=12$.<br>$4-x-2y$ is what stays after you take $6x^3y$ out.
# (1) − (2):
-1+y=0\;\Rightarrow\;y=1
? Both equations have $-x$, so we subtract to lose $x$. $3-4=-1$ and $-y+2y=y$.<br>Calculator, EQN mode: $x+y=3$ and $x+2y=4$.
# Put y = 1 in (1):
3-x-1=0\;\Rightarrow\;x=2
? Now only $x$ is left. The point is $(2,1)$.
# The second derivatives at this point:
f_{xx}=72xy^2-36x^2y^2-24xy^3=-48
? Differentiate $f_x$ by $x$ again. The $-48$ comes from putting $x=2$ and $y=1$: $144-144-48$.
f_{yy}=24x^3-6x^4-24x^3y=-96
? Differentiate $f_y$ by $y$ again. The $-96$ comes from putting $x=2$ and $y=1$: $192-96-192$.
f_{xy}=72x^2y-24x^3y-36x^2y^2=-48
? Differentiate $f_x$ by $y$. The $-48$ comes from putting $x=2$ and $y=1$: $288-192-144$.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
\D=(-48)(-96)-(-48)^2=2304>0
? The three numbers are the second derivatives above. $48\cdot96=4608$ and $48^2=2304$. Then $4608-2304=2304$.
! \text{Maximum at }(2,1)=(8)(1)(12-6-4)=16
? It is a maximum because $\D>0$ and $f_{xx}<0$. The $16$ comes from putting $x=2$ and $y=1$ in the question: $x^3=8$, $y^2=1$, and the bracket is $2$.`),
r`<div class="warn"><b>Mistake in Section 4.</b> The section divides $f_x$ by $12$ and $f_y$ by $6$ before the second derivatives and gets $\D=48$. You may divide to solve the equations, but take $f_{xx},f_{yy},f_{xy}$ from the original $f_x,f_y$. The answer, maximum at $(2,1)$, is still right.</div>`,
pr('m6', r`$f=x^2y-3x^2-2y^2-4y+3$`, 'Section 4 Q3', 'Find the extreme values.', r`
f_x=2xy-6x=0\;\Rightarrow\;x=0\;\text{ or }\;y=3\quad\to(1)
? $2x(y-3)=0$, so one of them is $0$.
f_y=x^2-4y-4=0\quad\to(2)
? $x^2y$ gives $x^2$, $-2y^2$ gives $-4y$ and $-4y$ gives $-4$. It is $0$ because the surface is flat there.
# Put y = 3 in (2):
y=3:\quad x^2-12-4=0\;\Rightarrow\;x=\pm4
? $y=3$ makes $f_x=0$, but the point must make $f_y=0$ too. So we use $f_y$ to get its $x$: $x^2=16$, and that has two roots.
# Put x = 0 in (2):
x=0:\quad-4y-4=0\;\Rightarrow\;y=-1
? $x=0$ makes $f_x=0$ too, so we use $f_y$ again to get its $y$: $-4y=4$.
\text{Points: }(4,3),\quad(-4,3),\quad(0,-1)
? $y=3$ came with $x=\pm4$, and $x=0$ came with $y=-1$.
f_{xx}=2y-6,\qquad f_{yy}=-4,\qquad f_{xy}=2x
? $2xy-6x$ by $x$ gives $2y-6$. $x^2-4y-4$ by $y$ gives $-4$. $2xy$ by $y$ gives $2x$. We need them for the test.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
! (\pm4,3):\;\D=(0)(-4)-(\pm8)^2=-64<0,\;\text{Saddle points}
? The numbers come from the second derivatives at $y=3$ and $x=\pm4$: $2(3)-6=0$, $-4$ and $2(\pm4)=\pm8$. Negative always means saddle.
(0,-1):\quad\D=(-8)(-4)-(0)^2=32>0,\qquad f_{xx}=-8<0
? The three numbers come from the second derivatives at $x=0$ and $y=-1$: $2(-1)-6=-8$, $-4$ and $2(0)=0$.
! (0,-1):\;\text{Maximum}=0-0-2+4+3=5
? It is a maximum because $\D>0$ and $f_{xx}<0$. The numbers come from putting $x=0$ and $y=-1$ in $f$: $-2(1)=-2$ and $-4(-1)=4$.`),
pr('m7', r`$f=x^4+y^4-4a^2xy$`, 'Section 4 Q4, Assignment', 'Find the extreme values.', r`
f_x=4x^3-4a^2y=0\;\Rightarrow\;y=\frac{x^3}{a^2}\quad\to(1)
? $x^4$ gives $4x^3$ and $4a^2xy$ gives $4a^2y$. Then move $4a^2y$ to the other side and divide by $4a^2$. We want $y$ alone to put it in the next one.
f_y=4y^3-4a^2x=0\;\Rightarrow\;y^3=a^2x\quad\to(2)
? $y^4$ gives $4y^3$ and $4a^2xy$ gives $4a^2x$. Then move it to the other side and divide by $4$.
# Put (1) in (2):
\frac{x^9}{a^6}=a^2x\;\Rightarrow\;x(x^8-a^8)=0\;\Rightarrow\;x=0,\;\pm a
? Each equation has $x$ and $y$ together, and you can't solve one equation with two unknowns. Now only $x$ is left.<br>$\left(\frac{x^3}{a^2}\right)^3=\frac{x^9}{a^6}$. Don't divide by $x$, or you lose $x=0$.
# Put each x in (1) to get y:
\text{Points: }(0,0),\quad(a,a),\quad(-a,-a)
? A point needs $x$ and $y$. Each $y$ comes from (1): $0$ gives $0$, $a$ gives $\frac{a^3}{a^2}=a$, and $-a$ gives $-a$.
f_{xx}=12x^2,\qquad f_{yy}=12y^2,\qquad f_{xy}=-4a^2
? $4x^3$ by $x$ gives $12x^2$. $4y^3$ by $y$ gives $12y^2$. $-4a^2y$ by $y$ gives $-4a^2$. We need them for the test.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
! (0,0):\;\D=0-16a^4<0,\;\text{Saddle point}
? The numbers come from the second derivatives at $x=0$ and $y=0$: $0$, $0$ and $-4a^2$, and $(-4a^2)^2=16a^4$. Negative always means saddle.
# At (a, a) and (−a, −a):
\D=(12a^2)(12a^2)-16a^4=128a^4>0,\qquad f_{xx}=12a^2>0
? The numbers come from $x^2=a^2$ and $y^2=a^2$: $12a^2$ for both. $12\cdot12=144$, and $144-16=128$.
! \text{Minimum}=a^4+a^4-4a^4=-2a^4
? It is a minimum because $\D>0$ and $f_{xx}>0$. The numbers come from putting $x=a$ and $y=a$ in $f$: $x^4=a^4$, $y^4=a^4$ and $4a^2xy=4a^4$.`),
pr('m8', r`$f=xy(a-x-y)$`, 'Section 4 Q5, Assignment', r`Find the extreme values. Take $a>0$.`, r`
f=axy-x^2y-xy^2
? Open the bracket: $xy$ times $a$, times $-x$ and times $-y$. We do this so each term is easy to differentiate.
f_x=y(a-2x-y)=0
? $f_x=ay-2xy-y^2$. Take the common $y$ out.
f_y=x(a-x-2y)=0
? $f_y=ax-x^2-2xy$. Take the common $x$ out.
# Each one is two parts multiplied, so one part is 0. Take every case:
y=0:\quad x(a-x)=0\;\Rightarrow\;x=0,\;a
? $y=0$ makes $f_x=0$. Put it in $f_y$: the bracket $a-x-2y$ becomes $a-x$.
x=0:\quad y(a-y)=0\;\Rightarrow\;y=0,\;a
? $x=0$ makes $f_y=0$. Put it in $f_x$: the bracket $a-2x-y$ becomes $a-y$.
a-2x-y=0,\quad a-x-2y=0\;\Rightarrow\;x=y=\frac a3
? This is when both brackets are $0$. Subtract them: $-x+y=0$, so $y=x$. Then $a-3x=0$, so $x=\frac a3$.
\text{Points: }(0,0),\quad(a,0),\quad(0,a),\quad\left(\frac a3,\frac a3\right)
? They are the results of the three cases above, written as $(x,y)$. $(0,0)$ came twice, so write it once.
f_{xx}=-2y,\qquad f_{yy}=-2x,\qquad f_{xy}=a-2x-2y
? $f_x=ay-2xy-y^2$ by $x$ gives $-2y$, and by $y$ gives $a-2x-2y$. $f_y=ax-x^2-2xy$ by $y$ gives $-2x$. We need them for the test.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
! (0,0),(a,0),(0,a):\;\D=0-a^2<0,\;\text{Saddle points}
? $x$ or $y$ is $0$, so $f_{xx}f_{yy}=0$. $f_{xy}$ is $a$ or $-a$.
# At (a/3, a/3):
\D=\left(-\frac{2a}{3}\right)^2-\left(-\frac a3\right)^2=\frac{a^2}{3}>0,\qquad f_{xx}=-\frac{2a}{3}<0
? The numbers come from the second derivatives at $x=y=\frac a3$: $-2y=-\frac{2a}{3}$, $-2x=-\frac{2a}{3}$ and $a-\frac{4a}{3}=-\frac a3$. Then $\frac{4a^2}{9}-\frac{a^2}{9}=\frac{a^2}{3}$.
! \text{Maximum}=\frac{a^2}{9}\cdot\frac a3=\frac{a^3}{27}
? $\D>0$ and $f_{xx}<0$ mean maximum. Put the point in $f$: $a-\frac{2a}{3}=\frac a3$.`),
]});

LESSONS.push({ id: 'taylor', t: 'Taylor’s series', src: 'Lecture 5, Section 5', part: 'Using partial derivatives', body: [
r`<p class="lead">Rewrite $f(x,y)$ as powers of $(x-a)$ and $(y-b)$. You need the function and its derivatives at the point $(a,b)$.</p>
<div class="rule"><h3>Standard form, up to second order</h3>
$$\begin{aligned}f(x,y)={}&f(a,b)\\&+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2\\&+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}$$
<h3>Third order part, only if needed</h3>
$$\begin{aligned}\frac{1}{3!}\big[&f_{xxx}(x-a)^3+3f_{xxy}(x-a)^2(y-b)\\&+3f_{xyy}(x-a)(y-b)^2+f_{yyy}(y-b)^3\big]\end{aligned}$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Read $a$ and $b$ from the question. “In powers of $(x-1)$ and $(y+2)$” means $a=1,\;b=-2$.</li><li>Make a list of six lines: $f,\,f_x,\,f_y,\,f_{xy},\,f_{xx},\,f_{yy}$. Beside each one, its value at $(a,b)$.</li><li>Put the six numbers in the standard form.</li><li>Take the common factor out.</li></ol></div>`,
ex('t1', 'The lecture example', 'The doctor’s explanation, Lecture 5 Problem 1, Section 5 Q1', r`Expand $e^x\cos y$ about the point $\left(1,\frac\pi4\right)$`, r`
# 1. Write the formula:
\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}
? This is Taylor's formula, you memorize it. It needs six numbers: $f,\;f_x,\;f_y,\;f_{xx},\;f_{xy},\;f_{yy}$. That is why we find them next. The point is $\left(1,\frac\pi4\right)$, so $a=1$ and $b=\frac\pi4$.
# 2. Find the six numbers. Put x = 1 and y = π/4 in each one:
f=e^x\cos y\;\to\;\frac{e}{\sqrt2}
? $e^1=e$ and $\cos\frac\pi4=\frac{1}{\sqrt2}$, so $e\cdot\frac{1}{\sqrt2}$.
f_x=e^x\cos y\;\to\;\frac{e}{\sqrt2}
? $e^x$ by $x$ stays $e^x$, so nothing changed and the number is the same.
f_y=-e^x\sin y\;\to\;-\frac{e}{\sqrt2}
? The minus comes from $\cos y$, which gives $-\sin y$. And $\sin\frac\pi4=\frac{1}{\sqrt2}$ too.
f_{xx}=e^x\cos y\;\to\;\frac{e}{\sqrt2}
? This is $f_x=e^x\cos y$ by $x$ again. $e^x$ stays, so nothing changed.
f_{xy}=-e^x\sin y\;\to\;-\frac{e}{\sqrt2}
? This is $f_x=e^x\cos y$ by $y$. $\cos y$ gives $-\sin y$.
f_{yy}=-e^x\cos y\;\to\;-\frac{e}{\sqrt2}
? This is $f_y=-e^x\sin y$ by $y$ again. $\sin y$ gives $\cos y$, and the minus stays.
# 3. Put the six numbers in the formula:
\begin{aligned}={}&\tfrac{e}{\sqrt2}+\tfrac{e}{\sqrt2}(x-1)-\tfrac{e}{\sqrt2}\left(y-\tfrac\pi4\right)+\tfrac12\cdot\tfrac{e}{\sqrt2}(x-1)^2\\&-\tfrac{e}{\sqrt2}(x-1)\left(y-\tfrac\pi4\right)-\tfrac12\cdot\tfrac{e}{\sqrt2}\left(y-\tfrac\pi4\right)^2+\cdots\end{aligned}
? Each number goes in its place in the formula. The two $\frac12$ are from the formula.
# 4. e ÷ √2 is in every term, so take it out:
! \begin{aligned}e^x\cos y=\frac{e}{\sqrt2}\Big[&1+(x-1)-\left(y-\tfrac\pi4\right)+\tfrac12(x-1)^2\\&-(x-1)\left(y-\tfrac\pi4\right)-\tfrac12\left(y-\tfrac\pi4\right)^2+\cdots\Big]\end{aligned}
? The $1$ is what is left from the first term. This is only to make the answer shorter.`),
r`<div class="warn"><b>Slide mistake.</b> Lecture 5 writes $f_{xx}=-e^x\cos y$. It has no minus: differentiating $e^x\cos y$ by $x$ changes nothing. The section and the final answer are right.</div>`,
ex('t2', 'Polynomial, third order', 'The doctor’s explanation, Lecture 5 Problem 2, Section 5', r`Expand $x^2y+3y-2$ in powers of $(x-1)$ and $(y+2)$`, r`
# 1. Write the formula, up to the third order:
\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2\end{aligned}
? This is Taylor's formula, you memorize it. It needs the numbers at the point $(a,b)$, and that is why we find them next.<br>$(x-1)$ gives $a=1$. $(y+2)=(y-(-2))$ gives $b=-2$.
\begin{aligned}+\tfrac{1}{3!}\big[&f_{xxx}(a,b)(x-a)^3+3f_{xxy}(a,b)(x-a)^2(y-b)\\&+3f_{xyy}(a,b)(x-a)(y-b)^2+f_{yyy}(a,b)(y-b)^3\big]\end{aligned}
? This is the third order part of the same formula. We need it here because $x^2y$ has power $2+1=3$, so $f_{xxy}$ is not $0$. The $3!$ is $3\cdot2\cdot1=6$.
# 2. Find the numbers. Put x = 1 and y = −2 in each one:
f=x^2y+3y-2\;\to\;-10
? $1(-2)+3(-2)-2=-2-6-2$.
f_x=2xy\;\to\;-4
? $x^2$ gives $2x$, and $3y-2$ has no $x$. Then $2(1)(-2)=-4$.
f_y=x^2+3\;\to\;4
? $x^2y$ gives $x^2$ and $3y$ gives $3$. Then $1+3=4$.
f_{xx}=2y\;\to\;-4,\qquad f_{xy}=2x\;\to\;2,\qquad f_{yy}=0
? $f_x=2xy$ by $x$ gives $2y$, and by $y$ gives $2x$. $f_y=x^2+3$ has no $y$, so it gives $0$.
f_{xxy}=2,\qquad f_{xxx}=f_{xyy}=f_{yyy}=0
? $f_{xx}=2y$ by $y$ gives $2$. The others have nothing left to differentiate, so they give $0$.
# 3. Put the numbers in the formula:
\begin{aligned}={}&-10-4(x-1)+4(y+2)+\tfrac12(-4)(x-1)^2\\&+2(x-1)(y+2)+\tfrac16\left[3(2)(x-1)^2(y+2)\right]\end{aligned}
? Each number goes in its place. The terms with $0$ disappear. The $\frac12$, the $\frac16$ and the $3$ are from the formula.
! \begin{aligned}x^2y+3y-2={}&-10-4(x-1)+4(y+2)\\&-2(x-1)^2+2(x-1)(y+2)\\&+(x-1)^2(y+2)\end{aligned}
? $-2$ comes from $\frac12(-4)$, and $1$ comes from $\frac16\cdot3\cdot2$.`),
r`<div class="warn"><b>Slide mistakes.</b> In this problem Lecture 5 writes $f_x(1,-2)=-10$, $f_{xy}(1,-2)=4$ and starts the answer with $+10$. The correct values are $-4$, $2$ and $-10$. Check with $x=1,y=-2$: the left side is $-10$, so the answer must start with $-10$.</div>`,
{ gen: 'taylor', t: 'The six numbers' },
r`<h2>Solve these on paper</h2>`,
pr('t3', r`$f(x,y)=x\,e^y$ near $(1,0)$`, 'Section 5 Q2', 'Expand.', r`
# 1. Write the formula:
\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}
? This is Taylor's formula, you memorize it. It needs six numbers: $f,\;f_x,\;f_y,\;f_{xx},\;f_{xy},\;f_{yy}$. That is why we find them next. The point is $(1,0)$, so $a=1$ and $b=0$.
# 2. Find the six numbers. Put x = 1 and y = 0 in each one:
f=xe^y\;\to\;1
? $1\cdot e^0=1$.
f_x=e^y\;\to\;1
? $x$ gives $1$, and $e^y$ is a number, so it stays. Then $e^0=1$.
f_y=xe^y\;\to\;1
? $e^y$ by $y$ stays $e^y$, and $x$ is a number. Then $1\cdot e^0=1$.
f_{xx}=0,\qquad f_{xy}=e^y\;\to\;1,\qquad f_{yy}=xe^y\;\to\;1
? $f_x=e^y$ has no $x$, so $f_{xx}=0$. By $y$ it stays $e^y$. $f_y=xe^y$ by $y$ stays the same.
# 3. Put the six numbers in the formula:
=1+1(x-1)+1(y-0)+\tfrac12(0)(x-1)^2+1(x-1)(y-0)+\tfrac12(1)(y-0)^2+\cdots
? Each number goes in its place in the formula. The two $\frac12$ are from the formula.
! xe^y=1+(x-1)+y+(x-1)y+\tfrac12y^2+\cdots
? $(y-0)$ is just $y$. The term with $0$ disappears.`),
pr('t4', r`$f(x,y)=e^{xy}$ near $(1,1)$`, 'Section 5 Q3', 'Expand.', r`
# 1. Write the formula:
\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}
? This is Taylor's formula, you memorize it. It needs six numbers: $f,\;f_x,\;f_y,\;f_{xx},\;f_{xy},\;f_{yy}$. That is why we find them next. The point is $(1,1)$, so $a=1$ and $b=1$.
# 2. Find the six numbers. Put x = 1 and y = 1 in each one:
f=e^{xy}\;\to\;e
? $e^{1\cdot1}=e$.
f_x=ye^{xy}\;\to\;e
? The $y$ comes from the power: $xy$ by $x$ is $y$. Then $1\cdot e=e$.
f_y=xe^{xy}\;\to\;e
? The $x$ comes from the power: $xy$ by $y$ is $x$. Then $1\cdot e=e$.
f_{xx}=y^2e^{xy}\;\to\;e,\qquad f_{yy}=x^2e^{xy}\;\to\;e
? $f_x$ by $x$ brings another $y$ down, so $y^2$. $f_y$ by $y$ brings another $x$ down, so $x^2$.
f_{xy}=(1+xy)e^{xy}\;\to\;2e
? $f_x=ye^{xy}$ has $y$ twice, so it gives two parts: $e^{xy}$ and $xy\,e^{xy}$. Then $1+1=2$.
# 3. Put the six numbers in the formula:
\begin{aligned}={}&e+e(x-1)+e(y-1)+\tfrac12e(x-1)^2\\&+2e(x-1)(y-1)+\tfrac12e(y-1)^2+\cdots\end{aligned}
? Each number goes in its place in the formula. The two $\frac12$ are from the formula.
# 4. e is in every term, so take it out:
! \begin{aligned}e^{xy}=e\Big[&1+(x-1)+(y-1)+\tfrac12(x-1)^2\\&+2(x-1)(y-1)+\tfrac12(y-1)^2+\cdots\Big]\end{aligned}
? The $1$ is what is left from the first term. This is only to make the answer shorter.`),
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
? $x^2$ gives $x^2y$, because it is a number when you integrate by $y$. $y^2$ gives $\frac{y^3}{3}$.
=\int_0^1\left[\left(x^2+\frac13\right)-\left(x^3+\frac{x^3}{3}\right)\right]dx
? The first bracket is $y=1$ and the second is $y=x$. They are the limits, and it is always top minus bottom.
=\int_0^1\left(x^2+\frac13-\frac{4x^3}{3}\right)dx
? $-\frac{4x^3}{3}$ comes from $-x^3-\frac{x^3}{3}$. We collect them so there is less to integrate.
=\left[\frac{x^3}{3}+\frac x3-\frac{x^4}{3}\right]_0^1
? Integrate by $x$: add $1$ to the power and divide by it. $\frac43\cdot\frac{x^4}{4}=\frac{x^4}{3}$.
=\frac13+\frac13-\frac13
? These are the three terms at $x=1$. At $x=0$ they are all $0$.
! =\frac13
? $\frac13-\frac13=0$, so only one $\frac13$ is left.`),
ex('i52', 'Reverse the order', 'The doctor’s explanation, Lecture 6 Example 52, Section 6 Ex 4', r`Evaluate $\iint_R e^{x^2}\,dx\,dy$ where $R:\;2y\le x\le2$ and $0\le y\le1$`, r`
# 1. Get the points of the line x = 2y:
y=0\;\to\;x=0,\qquad y=1\;\to\;x=2
? The question says $0\le y\le1$, so put $y=0$ and $y=1$ in $x=2y$.
\text{Points: }(0,0),\quad(2,1)
? Join them, then draw $x=2$ and $y=0$. The region is the triangle between them.
# 2. Read the new limits from the drawing, because by x it cannot be solved:
0\le y\le\frac x2,\qquad0\le x\le2
? The arrow starts at $y=0$ and stops at the line. $x=2y$ gives $y=\frac x2$.<br>Then $x$ goes from the first point $0$ to the last one $2$.
# 3. Solve:
I=\int_0^2\int_0^{\frac x2}e^{x^2}\,dy\,dx
? The limits come from step 2: $0$ and $\frac x2$ are for $y$, and $0$ and $2$ are for $x$. $dy$ is inside now.
=\int_0^2\left[y\,e^{x^2}\right]_0^{\frac x2}dx=\frac12\int_0^2x\,e^{x^2}\,dx
? By $y$, $e^{x^2}$ is a number, so you get $y$ times it. Then put $y=\frac x2$ and $y=0$.
u=x^2,\qquad du=2x\,dx,\qquad x\,dx=\frac12du
? Now there is an $x$ beside $e^{x^2}$, so this substitution works.<br>$x=0$ gives $u=0$ and $x=2$ gives $u=4$.
=\frac12\cdot\frac12\int_0^4e^u\,du=\frac14\left[e^u\right]_0^4
? The first $\frac12$ is from the line before. The second is from $x\,dx=\frac12du$. The limits $0$ and $4$ are $x^2$ at $x=0$ and $x=2$.
! =\frac14\left(e^4-1\right)
? $e^4$ is the top limit $u=4$, and $1$ is the bottom limit $u=0$, because $e^0=1$.`, { reg: 'r52' }),
ex('i53', 'Reverse the order, with a root', 'The doctor’s explanation, Lecture 6 Example 53, Section 6 Ex 5', r`Evaluate $\int_0^2\!\int_0^{\frac{y^2}{2}}\frac{y}{\sqrt{x^2+y^2+1}}\,dx\,dy$`, r`
# 1. Get the points of the curve x = ½y²:
y=0\;\to\;x=0,\qquad y=2\;\to\;x=2
? $y$ goes from $0$ to $2$, so put $y=0$ and $y=2$ in $x=\frac{y^2}{2}$.
\text{Points: }(0,0),\quad(2,2)
? Join them with a curve, then draw $x=0$ and $y=2$. The region is between them.
# 2. Read the new limits from the drawing, because by x it is hard:
\sqrt{2x}\le y\le2,\qquad0\le x\le2
? The arrow starts at the curve and stops at $y=2$. $x=\frac{y^2}{2}$ gives $y=\sqrt{2x}$.
# 3. Solve:
I=\int_0^2\int_{\sqrt{2x}}^2\frac{y}{\sqrt{x^2+y^2+1}}\,dy\,dx
? The limits come from step 2: $\sqrt{2x}$ and $2$ are for $y$, and $0$ and $2$ are for $x$. $dy$ is inside now.
=\int_0^2\left[\sqrt{x^2+y^2+1}\right]_{\sqrt{2x}}^2dx
? Check it backwards: the root by $y$ gives $\frac{2y}{2\sqrt{x^2+y^2+1}}$, and the $2$ cancels. That is what we had, so the integral is the root.
=\int_0^2\left[\sqrt{x^2+5}-\sqrt{x^2+2x+1}\right]dx
? Put $y=2$, so $y^2=4$. Then put $y=\sqrt{2x}$, so $y^2=2x$.
=\int_0^2\sqrt{x^2+5}\,dx-\int_0^2(x+1)\,dx
? $x^2+2x+1=(x+1)^2$, so its root is $x+1$.
# Use this rule for the first one:
\int\sqrt{x^2+a^2}\,dx=\frac x2\sqrt{x^2+a^2}+\frac{a^2}{2}\ln\left(x+\sqrt{x^2+a^2}\right)
? This is a ready rule, you memorize it. $5$ is in the place of $a^2$, so $\frac{a^2}{2}=\frac52$.
\int_0^2\sqrt{x^2+5}\,dx=\left(\frac22\sqrt9+\frac52\ln(2+\sqrt9)\right)-\left(0+\frac52\ln\sqrt5\right)
? The first bracket is the rule at $x=2$: $x^2+5=9$. The second is the rule at $x=0$: $x^2+5=5$.
=3+\frac52\ln5-\frac52\ln\sqrt5=3+\frac54\ln5
? $\sqrt9=3$, so the first part is $1\cdot3=3$ and $\ln(2+3)=\ln5$.<br>$\ln\sqrt5=\frac12\ln5$, so $\frac52\ln5-\frac54\ln5=\frac54\ln5$.
\int_0^2(x+1)\,dx=\left[\frac{x^2}{2}+x\right]_0^2=4
? At the top limit $x=2$: $2+2=4$. At the bottom limit $x=0$: $0$.
! I=3+\frac54\ln5-4=\frac54\ln5-1
? $3+\frac54\ln5$ is the first integral and $4$ is the second. $3-4=-1$.`, { reg: 'r53' }),
r`<p class="src">Section 6 prints the inside limit of this one as $\frac{x^2}{2}$. It is $\frac{y^2}{2}$, as in the lecture. The slides write $\log$ for $\ln$.</p>`,
{ gen: 'double', t: 'Evaluate the double integral' },
r`<h2>Solve these on paper</h2>`,
pr('i49', r`$\int_0^1\!\int_0^2(x+2)\,dy\,dx$`, 'The doctor’s explanation, Lecture 6 Example 49, Section 6 Ex 1', 'Evaluate.', r`
=\int_0^1\left[xy+2y\right]_0^2dx
? $x$ gives $xy$ and $2$ gives $2y$. The inside is $dy$, so $x$ is a number.
=\int_0^1(2x+4)\,dx
? At the top limit $y=2$: $2x+4$. At the bottom limit $y=0$: $0$. Top minus bottom.
=\left[x^2+4x\right]_0^1
? Integrate by $x$: $2x$ gives $x^2$, and $4$ gives $4x$.
=1+4
? At the top limit $x=1$: $1+4$. At the bottom limit $x=0$: $0$.
! =5
? $1+4=5$.`),
pr('i51', r`$\int_2^3\!\int_1^2\frac{dx\,dy}{xy}$`, 'The doctor’s explanation, Lecture 6 Example 51, Section 6 Ex 3', 'Evaluate.', r`
=\int_2^3\frac{1}{y}\left[\ln x\right]_1^2dy
? $\int\frac1x\,dx=\ln x$. The $\frac1y$ is a number here, so it waits outside.
=(\ln2-\ln1)\int_2^3\frac{dy}{y}
? The $x$ part has no $y$ in it, so it comes out as a number. $\ln1=0$.
=\ln2\left[\ln y\right]_2^3
? $\ln1=0$, so the first bracket is $\ln2$. It is a number, so it stays in front. The integral of $\frac1y$ is $\ln y$.
=\ln2\,(\ln3-\ln2)
? $\ln3$ is the top limit and $\ln2$ is the bottom one.
! =\ln2\,\ln\frac32
? Subtracting two $\ln$ divides their insides: $\ln3-\ln2=\ln\frac32$.`),
pr('i54', 'Volume in the first octant', 'The doctor’s explanation, Lecture 6 Example 54', r`The cylinder $x^2+z^2=1$ is cut by the planes $y=0,\;z=0$ and $x=y$. Find the volume of the region in the first octant.`, r`
z=\sqrt{1-x^2}
? It comes from the question: $x^2+z^2=1$, so $z^2=1-x^2$. $z$ is the height, and it is positive in the first octant.
# Points of the base, in the xy plane where z = 0:
z=0\;\to\;x=1
? Put $z=0$ in $x^2+z^2=1$: $x^2=1$, so $x=1$. That is where the cylinder meets the base, and it is why $x$ stops at $1$.
y=x:\quad(0,0),\;(1,1)
? Put $x=0$ and $x=1$ in $y=x$. Two points are enough to draw the line.
# In the xy plane the region is bounded by x = 0, x = 1, y = 0 and y = x:
V=\iint z\,dy\,dx=\int_0^1\int_0^x\sqrt{1-x^2}\,dy\,dx
? $\sqrt{1-x^2}$ is the height $z$. The limits come from the base: $y$ goes from $y=0$ to $y=x$, and $x$ goes from $0$ to $1$.
=\int_0^1\sqrt{1-x^2}\left[y\right]_0^xdx
? The $y$ comes from $dy$: the root has no $y$, so it is a number and stays outside.
=\int_0^1x\sqrt{1-x^2}\,dx
? The new $x$ comes from the top limit $y=x$. The bottom limit $y=0$ gives $0$.
u=1-x^2,\qquad du=-2x\,dx,\qquad x\,dx=-\frac12du
? The $x$ beside the root is almost the derivative of the inside, so this substitution works. $-\frac12$ comes from dividing by $-2$.
=-\frac12\left[\frac23(1-x^2)^{\frac32}\right]_0^1=-\frac13\left[(1-x^2)^{\frac32}\right]_0^1
? $\sqrt u=u^{\frac12}$ gives $\frac23u^{\frac32}$, and $u$ is $1-x^2$. Then $\frac12\cdot\frac23=\frac13$.
! V=\frac13\text{ cubic units}
? At the top limit $x=1$ the bracket is $0$. At the bottom limit $x=0$ it is $1$. So $-\frac13(0-1)=\frac13$.`, { reg: 'x1' }),
]});

LESSONS.push({ id: 'triple', t: 'Triple integrals', src: 'Lecture 6, Section 6', part: 'Multiple integrals', body: [
r`<p class="lead">Same idea, three times: $z$ first, then $y$, then $x$.</p>
<div class="rule"><h3>Order</h3>$$\int_{x_1}^{x_2}\!\int_{y_1(x)}^{y_2(x)}\!\int_{z_1(x,y)}^{z_2(x,y)}f\,dz\,dy\,dx$$$$=\int_{x_1}^{x_2}\left[\int_{y_1}^{y_2}\left[\int_{z_1}^{z_2}f\,dz\right]dy\right]dx$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Integrate by $z$, with $x$ and $y$ as numbers. Put the limits. Now there is no $z$.</li><li>Integrate by $y$, with $x$ as a number. Put the limits.</li><li>Integrate by $x$.</li></ol></div>`,
ex('i63', 'Number limits', 'The doctor’s explanation, Lecture 6 Example 63, Section 6 Ex 6', r`Evaluate $\int_0^2\!\int_1^3\!\int_1^2xy^2z\,dz\,dy\,dx$`, r`
=\int_0^2\int_1^3\left[\frac{xy^2z^2}{2}\right]_1^2dy\,dx
? $z$ gives $\frac{z^2}{2}$. $x$ and $y^2$ are numbers when you integrate by $z$.
=\int_0^2\int_1^3\left(2xy^2-\frac{xy^2}{2}\right)dy\,dx=\frac32\int_0^2\int_1^3xy^2\,dy\,dx
? $2xy^2$ is the top limit $z=2$: $\frac{4}{2}=2$. $\frac{xy^2}{2}$ is the bottom limit $z=1$. The $\frac32$ comes from $2-\frac12$.
=\frac32\int_0^2\left[\frac{xy^3}{3}\right]_1^3dx
? $y^2$ gives $\frac{y^3}{3}$. $x$ is a number here.
=\frac12\int_0^2(27x-x)\,dx=13\int_0^2x\,dx
? $27x$ is the top limit $y=3$: $3^3=27$. $x$ is the bottom limit $y=1$. The $\frac12$ comes from $\frac32\cdot\frac13$, and half of $26x$ is $13x$.
! =13\left[\frac{x^2}{2}\right]_0^2=26
? At the top limit $x=2$: $\frac42=2$, and $13\times2=26$. At $x=0$: $0$.`),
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
? $\sin\theta$ gives $-\cos\theta$. Check it backwards: $-\cos\theta$ gives $+\sin\theta$.
=\frac13\int_0^\pi(0+1)\,d\phi
? $-\cos\frac\pi2=0$, and minus $(-\cos0)$ is $+1$.
=\frac13\left[\phi\right]_0^\pi
? Inside there is only $0+1=1$, and the integral of $1$ by $\phi$ is $\phi$.
! =\frac\pi3
? The $\pi$ is the top limit. The bottom limit gives $0$.`),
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
\dd{y}{x}=\frac2x-\frac{4x^3}{x}=\frac2x-4x^2
? The $x$ under both comes from dividing by the $x$ beside $\dd{y}{x}$, to get it alone. Then $\frac{4x^3}{x}=4x^2$.
dy=\left(\frac2x-4x^2\right)dx
? Multiply both sides by $dx$. We want $dy$ alone on one side, and everything with $x$ on the other.
\int dy=\int\left(\frac2x-4x^2\right)dx
? We have $dy$ and we want $y$, so we integrate. We do it to both sides so they stay equal.
! y=2\ln x-\frac43x^3+c
? $\frac2x$ gives $2\ln x$. $4x^2$ gives $4\cdot\frac{x^3}{3}$. $c$ comes from integrating, and one $c$ is enough for both sides.`),
ex('o4', 'Particular solution', 'Lecture 7 Problem 4, Section 7', r`Solve $2t\left(t-\dd{\theta}{t}\right)=5$, given $\theta=2$ when $t=1$`, r`
\dd{\theta}{t}=t-\frac{5}{2t}
? $\frac{5}{2t}$ comes from dividing $5$ by $2t$. So $t-\dd{\theta}{t}=\frac{5}{2t}$, then move the letters to get $\dd{\theta}{t}$ alone.
\int d\theta=\int\left(t-\frac{5}{2t}\right)dt
? The $dt$ comes from multiplying both sides by it. We have $d\theta$ and we want $\theta$, so we integrate both sides.
\theta=\frac{t^2}{2}-\frac52\ln t+c\qquad\text{general solution}
? $t$ gives $\frac{t^2}{2}$. $\frac{5}{2t}=\frac52\cdot\frac1t$, and that gives $\frac52\ln t$. $c$ comes from integrating.
# Since θ = 2 when t = 1:
2=\frac12-\frac52\ln1+c\;\Rightarrow\;c=\frac32
? The $2$ is $\theta$ and the $\frac12$ is $\frac{t^2}{2}$ with $t=1$. $\ln1=0$, so $c=2-\frac12$. We do this to find $c$.
! \theta=\frac{t^2}{2}-\frac52\ln t+\frac32\qquad\text{particular solution}
? $\frac32$ is the $c$ you just found. Now there is no unknown number left, so it is the particular solution.`),
{ gen: 'separable', t: 'Find the particular solution' },
r`<h2>Solve these on paper</h2>`,
pr('o3', r`$5\dd{y}{x}+2x=3$`, 'Lecture 7 Problem 3', r`Find the particular solution given $y=1\frac25$ when $x=2$.`, r`
\dd{y}{x}=\frac{3-2x}{5}=\frac35-\frac{2x}{5}
? $-2x$ comes from moving $2x$ to the other side. The $5$ comes from dividing by the $5$ in front of $\dd{y}{x}$.
y=\int\left(\frac35-\frac{2x}{5}\right)dx
? Multiply by $dx$ and integrate both sides. The integral of $dy$ is $y$.
y=\frac{3x}{5}-\frac{x^2}{5}+c
? $\frac35$ gives $\frac{3x}{5}$. $\frac{2x}{5}$ gives $\frac{x^2}{5}$. Add $c$.
# Since y = 1⅖ when x = 2:
\frac75=\frac65-\frac45+c
? $1\frac25=\frac75$. The $\frac65$ is $\frac{3(2)}{5}$ and the $\frac45$ is $\frac{2^2}{5}$, because $x=2$. We do this to find $c$.
c=1
? $\frac65-\frac45=\frac25$, and $\frac75-\frac25=1$.
! y=\frac{3x}{5}-\frac{x^2}{5}+1
? The $1$ is the $c$ you just found. Now there is no unknown number left.`),
pr('o5', r`Bending moment: $\dd{M}{x}=-w(l-x)$`, 'Lecture 7 Problem 5, Section 7', r`$w$ and $l$ are constants. Find $M$ in terms of $x$ given $M=\frac12wl^2$ when $x=0$.`, r`
\int dM=\int(-wl+wx)\,dx
? $-w(l-x)=-wl+wx$, because minus times minus is plus. $dx$ comes from multiplying both sides by it, so we can integrate.
M=-wlx+\frac12wx^2+c\qquad\text{general solution}
? $-wl$ gives $-wlx$, because it is a number. $wx$ gives $\frac12wx^2$. $c$ comes from integrating.
# Since M = ½wl² when x = 0:
c=\frac12wl^2
? With $x=0$ the other two terms are $0$.
# Put c in the general solution:
M=-wlx+\frac12wx^2+\frac12wl^2
? The last term is the $c$ you just found.
M=\frac12w(l^2-2lx+x^2)
? $\frac12w$ is in the three terms, so take it out. $wlx=\frac12w\cdot2lx$, and that is where the $2$ comes from.
! M=\frac12w(l-x)^2\qquad\text{particular solution}
? $(l-x)^2=l^2-2lx+x^2$, so it is the same bracket written shorter.`),
pr('o178-1', r`$\dd{y}{x}=\cos4x-2x$`, 'Section 7, Lecture 7 Exercise 178, 1', 'Solve.', r`
dy=(\cos4x-2x)\,dx
? Multiply both sides by $dx$. We want $dy$ alone on one side, and everything with $x$ on the other.
\int dy=\int(\cos4x-2x)\,dx
? We have $dy$ and we want $y$, so we integrate. We do it to both sides so they stay equal.
! y=\frac14\sin4x-x^2+c
? The $\frac14$ comes from the $4x$ inside: $\sin4x$ gives $4\cos4x$, so divide by $4$. $-2x$ gives $-x^2$.`),
pr('o178-2', r`$2x\dd{y}{x}=3-x^3$`, 'Section 7, Lecture 7 Exercise 178, 2', 'Solve.', r`
\dd{y}{x}=\frac{3}{2x}-\frac{x^3}{2x}
? Divide $3$ by $2x$ and $x^3$ by $2x$. We do this to get $\dd{y}{x}$ alone.
dy=\left(\frac{3}{2x}-\frac12x^2\right)dx
? $\frac12x^2$ comes from $\frac{x^3}{2x}$. $dx$ goes to the other side so we can integrate.
\int dy=\int\left(\frac{3}{2x}-\frac12x^2\right)dx
? We have $dy$ and we want $y$, so we integrate. We do it to both sides so they stay equal.
! y=\frac32\ln x-\frac16x^3+c
? $\frac{3}{2x}$ gives $\frac32\ln x$. $\frac12x^2$ gives $\frac12\cdot\frac{x^3}{3}=\frac16x^3$. Add $c$.`),
pr('o178-3', r`$\dd{y}{x}+x=3$`, 'Section 7, Lecture 7 Exercise 178, 3', r`Solve, given $y=2$ when $x=1$.`, r`
dy=(3-x)\,dx
? $-x$ comes from moving $x$ to the other side. $dx$ goes there too, so we can integrate.
\int dy=\int(3-x)\,dx
? We have $dy$ and we want $y$, so we integrate. We do it to both sides so they stay equal.
y=3x-\frac12x^2+c
? $3$ gives $3x$, and $x$ gives $\frac12x^2$. Add $c$.
# Since y = 2 when x = 1:
2=3-\frac12+c
? The $2$ and the $1$ come from the question: $y=2$ when $x=1$. We use them to find $c$.
c=-\frac12
? $3-\frac12=\frac52$, and $2-\frac52=-\frac12$.
! y=3x-\frac12x^2-\frac12
? $-\frac12$ is the $c$ you just found.`),
pr('o178-4', r`$3\dd{y}{\theta}+\sin\theta=0$`, 'Section 7 Assignment, Exercise 178, 4', r`Solve, given $y=\frac23$ when $\theta=\frac\pi3$.`, r`
\dd{y}{\theta}=-\frac13\sin\theta
? The minus comes from moving $\sin\theta$ to the other side. The $\frac13$ comes from dividing by the $3$ in front.
\int dy=-\frac13\int\sin\theta\,d\theta
? The $d\theta$ comes from multiplying both sides by it. We have $dy$ and we want $y$, so we integrate both sides. $-\frac13$ is a number, so it goes outside.
y=\frac13\cos\theta+c
? $\sin\theta$ gives $-\cos\theta$, and $-\frac13$ times $-\cos\theta$ is $+\frac13\cos\theta$. $c$ comes from integrating.
# Since y = ⅔ when θ = π/3:
\frac23=\frac13\left(\frac12\right)+c
? The $\frac23$ is $y$ from the question, and the $\frac12$ is $\cos\frac\pi3$. We do this to find $c$.
c=\frac12
? $\frac13\cdot\frac12=\frac16$, and $\frac23-\frac16=\frac46-\frac16=\frac12$.
! y=\frac13\cos\theta+\frac12
? $\frac12$ is the $c$ you just found.`),
pr('o178-5', r`$\frac{1}{e^x}+2=x-3\dd{y}{x}$`, 'Section 7 Assignment, Exercise 178, 5', r`Solve, given $y=1$ when $x=0$.`, r`
3\dd{y}{x}=x-2-e^{-x}
? $e^{-x}$ is $\frac{1}{e^x}$. We move everything else away, because we want $\dd{y}{x}$ alone.
\dd{y}{x}=\frac13\left(x-2-e^{-x}\right)
? The $\frac13$ comes from dividing by the $3$ in front of $\dd{y}{x}$.
y=\frac13\left(\frac{x^2}{2}-2x+e^{-x}\right)+c
? $x$ gives $\frac{x^2}{2}$, $-2$ gives $-2x$ and $-e^{-x}$ gives $+e^{-x}$. $c$ comes from integrating.
# Since y = 1 when x = 0:
1=\frac13(1)+c
? The $1$ comes from the question: $y=1$ when $x=0$. In the bracket only $e^0=1$ is left. We do this to find $c$.
c=\frac23
? $1-\frac13=\frac23$.
y=\frac13\left(\frac{x^2}{2}-2x+e^{-x}\right)+\frac23
? The $\frac23$ is the $c$ you just found.
! y=\frac16\left(x^2-4x+\frac{2}{e^x}+4\right)
? This is only shorter. Take $\frac16$ out: $\frac13\cdot\frac{x^2}{2}=\frac16x^2$, $\frac23x=\frac16\cdot4x$, $\frac13e^{-x}=\frac16\cdot\frac{2}{e^x}$ and $\frac23=\frac16\cdot4$.`),
pr('o178-6', r`$\dd{y}{x}+\frac{x^2}{2}=3x$`, 'Section 7 Assignment, Exercise 178, 6', r`The gradient of a curve is given by this equation. Find the equation of the curve.`, r`
\dd{y}{x}=3x-\frac{x^2}{2}
? The minus comes from moving $\frac{x^2}{2}$ to the other side. We want $\dd{y}{x}$ alone.
\int dy=\int\left(3x-\frac{x^2}{2}\right)dx
? The $dx$ comes from multiplying both sides by it. We have $dy$ and we want $y$, so we integrate both sides.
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
? Multiply everything by $dx$ and by the bottom of the fraction. The top stays beside $dx$ and the bottom goes beside $dy$. We need this shape to use exact.
M=y\cos x+\sin y+y,\qquad N=\sin x+x\cos y+x
? $M$ is what is beside $dx$, and $N$ is what is beside $dy$.
# The test. It is exact when these two are the same:
\pd{M}{y}=\cos x+\cos y+1
? $y\cos x$ gives $\cos x$, $\sin y$ gives $\cos y$ and $y$ gives $1$. $x$ is a number here.
\pd{N}{x}=\cos x+\cos y+1\qquad\text{Exact}
? $\sin x$ gives $\cos x$, $x\cos y$ gives $\cos y$ and $x$ gives $1$. It is the same as the line above, so it is exact.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int(y\cos x+\sin y+y)\,dx+\int0\,dy=c
? The $0$ comes from $N=\sin x+x\cos y+x$: every term has $x$, and the second integral takes only terms with no $x$.
! y\sin x+(\sin y+y)\,x=c
? $y\cos x$ gives $y\sin x$. $\sin y+y$ is a number here, so it gives $(\sin y+y)x$. The integral of $0$ is a constant, so it is in $c$.`),
ex('q3', 'Watch the signs', 'Section 8, Lecture 9 Problem 3', r`Solve $(x+y-1)\,dy-(x-y+2)\,dx=0$`, r`
M=-(x-y+2),\qquad N=x+y-1
? $M$ is what is beside $dx$. The minus comes from $-(x-y+2)\,dx$ in the question. $N$ is what is beside $dy$.
# The test. It is exact when these two are the same:
\pd{M}{y}=1,\qquad\pd{N}{x}=1\qquad\text{Exact}
? $M=-x+y-2$ after you open the bracket, and $y$ gives $1$. $N=x+y-1$, and $x$ gives $1$. They are the same, so it is exact.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int-(x-y+2)\,dx+\int(y-1)\,dy=c
? $y-1$ comes from $N=x+y-1$ after you remove $x$. We remove it because the first integral already gives the terms with $x$.
-\frac{x^2}{2}+xy-2x+\frac{y^2}{2}-y=c
? $-x$ gives $-\frac{x^2}{2}$, $y$ gives $xy$ and $-2$ gives $-2x$. Then from $dy$: $y$ gives $\frac{y^2}{2}$ and $-1$ gives $-y$.
! x^2-y^2-2xy+4x+2y=c_1
? Multiply everything by $-2$, so the signs change and the fractions go. $-2c$ is still a constant, so call it $c_1$.`),
{ gen: 'exact', t: 'Solve the exact equation' },
r`<h2>Solve these on paper</h2>`,
pr('q2', r`$\left(1+e^{\frac xy}\right)dx+e^{\frac xy}\left(1-\frac xy\right)dy=0$`, 'Section 8, Lecture 9 Problem 2', 'Solve.', r`
M=1+e^{\frac xy},\qquad N=e^{\frac xy}\left(1-\frac xy\right)
? $M$ is what is beside $dx$ in the question, and $N$ is what is beside $dy$.
# The test. It is exact when these two are the same:
\pd{M}{y}=e^{\frac xy}\left(\frac{-x}{y^2}\right)
? $e$ stays, times the derivative of the power. $\frac xy$ by $y$ gives $\frac{-x}{y^2}$.
\pd{N}{x}=e^{\frac xy}\left(\frac{-1}{y}\right)+\left(1-\frac xy\right)e^{\frac xy}\left(\frac1y\right)=e^{\frac xy}\left(\frac{-x}{y^2}\right)\quad\text{Exact}
? $x$ is in both parts, so use the product rule:<br>$(\text{der first})(\text{second})+(\text{der second})(\text{first})$<br>$\frac{-1}{y}$ and $\frac1y$ cancel. The two are equal, so it is exact.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int\left(1+e^{\frac xy}\right)dx+\int0\,dy=c
? The $0$ comes from $N=e^{\frac xy}\left(1-\frac xy\right)$: every term has $x$, and the second integral takes only terms with no $x$.
! x+y\,e^{\frac xy}=c
? $1$ gives $x$. The $y$ in front comes from the power: $\frac xy$ by $x$ is $\frac1y$, and dividing by $\frac1y$ is multiplying by $y$.`),
pr('q4', r`$(e^y+1)\cos x\,dx+e^y\sin x\,dy=0$`, 'Section 8, Lecture 9 Problem 4', 'Solve.', r`
M=(e^y+1)\cos x,\qquad N=e^y\sin x
? $M$ is what is beside $dx$ in the question, and $N$ is what is beside $dy$.
# The test. It is exact when these two are the same:
\pd{M}{y}=e^y\cos x,\qquad\pd{N}{x}=e^y\cos x\qquad\text{Exact}
? $e^y+1$ by $y$ gives $e^y$, and $\cos x$ stays. $\sin x$ by $x$ gives $\cos x$, and $e^y$ stays. They are the same, so it is exact.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int(e^y+1)\cos x\,dx+\int0\,dy=c
? The $0$ comes from $N=e^y\sin x$: it has $x$, and the second integral takes only terms with no $x$.
! (e^y+1)\sin x=c
? $\cos x$ gives $\sin x$. $e^y+1$ has no $x$, so it is a number and stays.`),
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
['taylor', 'Taylor', r`$$\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}$$ Third order part, only when the question needs it: $$\begin{aligned}+\tfrac{1}{3!}\big[&f_{xxx}(a,b)(x-a)^3+3f_{xxy}(a,b)(x-a)^2(y-b)\\&+3f_{xyy}(a,b)(x-a)(y-b)^2+f_{yyy}(a,b)(y-b)^3\big]\end{aligned}$$`],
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
