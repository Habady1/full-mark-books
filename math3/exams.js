/* Real final exams of Math 3, every question solved. The papers are in ../exams/.
   XQ = the questions that are not already in a lesson, same line format as content1.js. les = the lesson it belongs to, need = the method in METHODS when it is not in the lecture files.
   EXAMS = the papers: q is a list of [title, page, [label, question], …]. A question that came again has the same name in both papers, and a question of a sheet keeps the name it has in its lesson. */
const XQ = [];
const xq = (id, les, t, q, sol, o = {}) => XQ.push({ k: 'pr', id, les, t, q, sol, src: 'Final exam', ...o });

/* ---------- domain and limits ---------- */
xq('x-dom1', 'domain', 'Domain, square root', r`Find and sketch the domain of $f(x,y)=\sqrt{y^2-x}$`, r`
y^2-x\ge0
? It is under a square root, so it must be $0$ or positive.
x\le y^2
? Move $-x$ to the other side, so it becomes $+x$. Then read it from the other side.
! D=\{(x,y):x\le y^2\}
? It is the condition from the line above. We write it as a set because the domain is all the points $(x,y)$ that make it true.
# Draw the curve x = y². Get its points:
y=0\;\to\;x=0,\qquad y=\pm1\;\to\;x=1,\qquad y=\pm2\;\to\;x=4
? Put easy numbers for $y$ in $x=y^2$. The points are $(0,0)$, $(1,1)$, $(1,-1)$, $(4,2)$ and $(4,-2)$.
# Solid curve. Test (−1, 0): 0 − (−1) = 1 ≥ 0 is right, so shade its side.
? Solid, because $\ge$ includes the curve. We test one point to know which side is right.`, { fig: { d: 'x1' } });
xq('x-dom2', 'domain', 'Domain, logarithm over a fraction', r`Find and sketch the domain of $f(x,y)=\frac{\ln(x+y+1)}{y-x}$`, r`
# Logarithm:
x+y+1>0
? $\ln$ accepts only positive numbers.
x+y>-1
? Move $1$ to the other side, so it becomes $-1$.
# Denominator:
y-x\ne0
? You can never divide by $0$.
y\ne x
? Move $-x$ to the other side, so it becomes $+x$.
! D=\{(x,y):x+y>-1,\;y\ne x\}
? Both conditions must be true together, so write them with a comma between them.
# Draw the two lines. Get two points for each:
x+y=-1:\quad(0,-1),\;(-1,0)\qquad\qquad y=x:\quad(0,0),\;(1,1)
? Put $0$ for each letter in $x+y=-1$. For $y=x$, both numbers are the same.
# Both are dashed. Test (0, 0) in the first condition: 0 > −1 is right, so shade its side.
? Dashed, because $>$ and $\ne$ do not include the line. $y\ne x$ only removes a line, so it needs no test.`, { fig: { d: 'x2' } });
xq('x-dom3', 'domain', 'Domain, cosine of a fraction', r`Find the domain of $f(x,y)=\cos\left(\frac{x}{y-5}\right)$`, r`
# Cosine accepts everything, but the fraction inside does not.
y-5\ne0
? You can never divide by $0$.
y\ne5
? Move $-5$ to the other side, so it becomes $+5$.
! D=\{(x,y):y\ne5\}
? It is the condition from the line above, written as a set: every point except the ones on the line $y=5$.`, { fig: { d: 'x3' } });
xq('x-dom4', 'domain', 'Domain, root of a fraction', r`Find the domain of $f(x,y)=\sqrt{\frac{x+y}{x-y}}$`, r`
\frac{x+y}{x-y}\ge0,\qquad x-y\ne0
? Under the root: $0$ or positive. The denominator: never $0$.
# The fraction is positive when the top and the bottom have the same sign.
# Case 1, both positive:
x+y\ge0\quad\text{and}\quad x-y>0
? A fraction is positive when the top and the bottom are both plus. The bottom has $>$ and not $\ge$, because it can never be $0$.
# Case 2, both negative:
x+y\le0\quad\text{and}\quad x-y<0
? It is also positive when both are minus, because minus over minus is plus. So there is a second part.
! D=\left\{(x,y):\frac{x+y}{x-y}\ge0,\;x\ne y\right\}
? $x+y$ may be $0$ because it is on top. $x-y$ may not.`, { fig: { d: 'x4' } });
xq('x-dom5', 'domain', 'Domain, logarithm', r`Find and sketch the domain of $f(x,y)=\ln(x-y^2)$`, r`
x-y^2>0
? It is inside $\ln$, so it must be positive.
x>y^2
? Move $-y^2$ to the other side, so it becomes $+y^2$.
! D=\{(x,y):x>y^2\}
? It is the condition from the line above. We write it as a set because the domain is all the points $(x,y)$ that make it true.
# Draw the curve x = y². Get its points:
y=0\;\to\;x=0,\qquad y=\pm1\;\to\;x=1,\qquad y=\pm2\;\to\;x=4
? Put easy numbers for $y$ in $x=y^2$. The points are $(0,0)$, $(1,1)$, $(1,-1)$, $(4,2)$ and $(4,-2)$.
# Dashed curve. Test (1, 0): 1 − 0 > 0 is right, so shade its side.
? Dashed, because $>$ does not include the curve. We test one point to know which side is right.`, { fig: { d: 'x5' } });
xq('x-dom6', 'domain', 'Domain, outside a circle', r`Find and sketch the domain of $f(x,y)=\sqrt{x^2+y^2-4}$`, r`
x^2+y^2-4\ge0
? It is under the root, so it must be $0$ or positive.
x^2+y^2\ge4
? Move $-4$ to the other side, so it becomes $+4$.
! D=\{(x,y):x^2+y^2\ge4\}
? It is the condition from the line above, written as a set. It is the circle with radius $2$ and everything outside it.
# Draw a solid circle of radius 2 and shade outside it.
? The radius is $2$ because $4=2^2$. Solid, because $\ge$ includes the circle.`, { fig: { d: 'x6' } });
xq('x-lim1', 'limits', 'Limit that does not exist', r`Show that $\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ does not exist`, r`
# Let y = mx:
\lim_{x\to0}\frac{x^2-(mx)^2}{x^2+(mx)^2}
? $y=mx$ is a line through $(0,0)$. Each $m$ is another direction.
=\lim_{x\to0}\frac{x^2(1-m^2)}{x^2(1+m^2)}
=\frac{1-m^2}{1+m^2}
# The value changes with m.
? $m=0$ gives $1$, but $m=1$ gives $0$. A limit must be one number.
! \text{The limit does not exist}`);

/* ---------- partial derivatives ---------- */
xq('x-def1', 'partial', 'Partial derivatives from the definition', r`Using the basic definition of partial derivative, find $\pd{f}{x}$ and $\pd{f}{y}$ for $f(x,y)=xy^2+yx^2+5$`, r`
# Δx is how much x moved. Δy is how much y moved. Leave them as letters.
# Part 1, by x:
\pd{f}{x}=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
? $f(x+\Delta x,y)-f(x,y)$ is how much $f$ changed. $\Delta x$ is how much $x$ moved. The question asks for this definition by name.
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+y(x+\Delta x)^2-xy^2-yx^2}{\Delta x}
? The first part is $f$ with $x+\Delta x$ in place of every $x$. The terms with minus are $f$ itself from the question. $5-5=0$, so the $5$ is gone.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? $y^2\Delta x$ comes from the first bracket. $2xy\,\Delta x$ and $y(\Delta x)^2$ come from the square. Every term without $\Delta x$ cancels with $f$.
! \pd{f}{x}=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)=y^2+2xy
? $\Delta x$ is in every term, so one cancels from each. Then $\Delta x$ goes to $0$, so $y\,\Delta x$ disappears.
# Part 2, by y:
\pd{f}{y}=\lim_{\Delta y\to0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}
? The same definition, but now $y$ moves and $x$ stays.
=\lim_{\Delta y\to0}\frac{x(y+\Delta y)^2+(y+\Delta y)x^2-xy^2-yx^2}{\Delta y}
? The first part is $f$ with $y+\Delta y$ in place of every $y$. The terms with minus are $f$ itself. $5-5=0$ again.
=\lim_{\Delta y\to0}\frac{2xy\,\Delta y+x(\Delta y)^2+x^2\,\Delta y}{\Delta y}
? $2xy\,\Delta y$ and $x(\Delta y)^2$ come from the square. $x^2\Delta y$ comes from the second bracket. Every term without $\Delta y$ cancels with $f$.
! \pd{f}{y}=\lim_{\Delta y\to0}(2xy+x\,\Delta y+x^2)=2xy+x^2
? $\Delta y$ is in every term, so one cancels from each. Then $\Delta y$ goes to $0$, so $x\,\Delta y$ disappears.`);
xq('x-def2', 'partial', 'Partial derivative from the definition', r`Using the definition of partial derivative, find $f_x$ for $f(x,y)=xy^2+x^2y+4$`, r`
# Δx is how much x moved. Leave it as a letter.
f_x=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
? This is the definition, and the question asks for it by name. It says: how much did $f$ change when $x$ moved a little, divided by how much $x$ moved.
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+(x+\Delta x)^2y+4-(xy^2+x^2y+4)}{\Delta x}
? The first part is $f$ with $x+\Delta x$ in place of every $x$. The bracket after the minus is $f$ itself from the question.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? $(x+\Delta x)y^2$ gives $y^2\Delta x$. $(x+\Delta x)^2=x^2+2x\,\Delta x+(\Delta x)^2$, times $y$, gives $2xy\,\Delta x$ and $y(\Delta x)^2$. Every term without $\Delta x$ cancels with $f$, and so does the $4$.
=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)
? $\Delta x$ is in every term on the top, so one cancels with the bottom.
! f_x=y^2+2xy
? $\Delta x$ goes to $0$, so the term that still has it disappears.`);
xq('x-slope', 'partial', 'Slope of the tangent line', r`Let $f(x,y)=4-2x^2-y^2$. Find the slope of the tangent line at the point $(1,1,1)$ on the curve formed by the intersection of the surface $z=f(x,y)$ and (i) the plane $y=1$, (ii) the plane $x=1$`, r`
# (i) The plane y = 1:
f_x=-4x
? In the plane $y=1$ only $x$ changes. So the slope is $f_x$.
f_x(1,1)=-4(1)
! \text{slope}=-4
# (ii) The plane x = 1:
f_y=-2y
? In the plane $x=1$ only $y$ changes. So the slope is $f_y$.
f_y(1,1)=-2(1)
! \text{slope}=-2`);
xq('x-lap', 'second', 'Laplace’s equation', r`Show that the function $u(x,y)=e^x\sin y$ is a solution of Laplace’s equation $\pds{u}{x}+\pds{u}{y}=0$`, r`
\pd{u}{x}=e^x\sin y
? By $x$, $\sin y$ is a number and $e^x$ stays $e^x$.
\pds{u}{x}=e^x\sin y\quad\to(1)
? $e^x$ does not change when you differentiate it, and $\sin y$ is a number here.
\pd{u}{y}=e^x\cos y
? By $y$, $e^x$ is a number and $\sin y$ gives $\cos y$.
\pds{u}{y}=-e^x\sin y\quad\to(2)
? $\sin y$ gives $\cos y$, then $\cos y$ gives $-\sin y$.
# Add (1) and (2):
\pds{u}{x}+\pds{u}{y}=e^x\sin y-e^x\sin y
? The first part is (1) and the second is (2). We add them because Laplace's equation adds them.
! \pds{u}{x}+\pds{u}{y}=0
? They are the same with opposite signs, so they give $0$. That is what the question asked for.
# So u is a solution of Laplace's equation.`);
xq('x-sec', 'second', 'Second partial derivatives', r`Find the second partial derivatives $\pds{z}{x},\;\pds{z}{y},\;\pdm{z}{x}{y}$ for $z(x,y)=\sin(2x+4y)$`, r`
\pd{z}{x}=2\cos(2x+4y)
? $\sin$ gives $\cos$. The $2$ in front comes from the inside: $2x+4y$ by $x$ is $2$.
\pd{z}{y}=4\cos(2x+4y)
? $\sin$ gives $\cos$. The $4$ in front comes from the inside: $2x+4y$ by $y$ is $4$.
! \pds{z}{x}=-4\sin(2x+4y)
? Take $\pd{z}{x}=2\cos(2x+4y)$ and differentiate it by $x$ again. $\cos$ gives $-\sin$, and the inside gives $2$: $2\times2=4$.
! \pds{z}{y}=-16\sin(2x+4y)
? Take $\pd{z}{y}=4\cos(2x+4y)$ and differentiate it by $y$ again. $\cos$ gives $-\sin$, and the inside gives $4$: $4\times4=16$.
! \pdm{z}{x}{y}=-8\sin(2x+4y)
? Take $\pd{z}{y}=4\cos(2x+4y)$ and differentiate it by $x$: $4\times2=8$.`);
xq('x-sinxy2', 'second', 'Prove that, with $\\sin xy$', r`If $z=\sin xy$, prove that $\frac1y\pd{z}{x}=\frac1x\pd{z}{y}$ and $z_{xy}-z_{yx}=0$`, r`
\frac1y\pd{z}{x}=\frac1y(y\cos xy)=\cos xy
? $\pd{z}{x}=y\cos xy$: $\sin$ gives $\cos$, and the $y$ comes from the inside, $xy$ by $x$. It cancels with $\frac1y$.
\frac1x\pd{z}{y}=\frac1x(x\cos xy)=\cos xy
? $\pd{z}{y}=x\cos xy$: the $x$ comes from the inside, $xy$ by $y$. It cancels with $\frac1x$.
! \frac1y\pd{z}{x}=\frac1x\pd{z}{y}
? Both are $\cos xy$.
# For the second part:
z_{xy}=\cos xy-xy\sin xy
? It is $z_x=y\cos xy$ by $y$, and $y$ is there twice, so it gives two parts. $y$ gives $1$, so $\cos xy$. Then $\cos xy$ gives $-x\sin xy$, times $y$.
z_{yx}=\cos xy-xy\sin xy
? It is $z_y=x\cos xy$ by $x$, and $x$ is there twice, so it gives two parts. $x$ gives $1$, so $\cos xy$. Then $\cos xy$ gives $-y\sin xy$, times $x$.
! z_{xy}-z_{yx}=0
? $z_{xy}$ and $z_{yx}$ are both $\cos xy-xy\sin xy$, so one minus the other is $0$.`);

/* ---------- chain rule ---------- */
xq('x-ch1', 'chain', 'Chain rule with $s$ and $t$', r`Use the chain rule to find $\pd{z}{t},\;\pd{z}{s}$ where $z(x,y)=\sin^{-1}(x+y)$, $\;x=s+t$, $\;y=s-t$. (The paper writes arcsin.)`, r`
# The question asks for two answers. Both need this first:
\pd{z}{x}=\pd{z}{y}=\frac{1}{\sqrt{1-(x+y)^2}}
? The $\sin^{-1}$ rule: $\frac{\text{der inside}}{\sqrt{1-\text{inside}^2}}$. The inside is $x+y$, and it gives $1$ by $x$ and $1$ by $y$. So the two are the same.
# Part 1, by t:
\pd{z}{t}=\pd{z}{x}\pd{x}{t}+\pd{z}{y}\pd{y}{t}=\pd{z}{x}(1)+\pd{z}{y}(-1)
? Two roads to $t$: through $x$ and through $y$. $x=s+t$ gives $1$, and $y=s-t$ gives $-1$.
! \pd{z}{t}=0
? $\pd{z}{x}$ and $\pd{z}{y}$ are both $\frac{1}{\sqrt{1-(x+y)^2}}$. One has $(1)$ and the other has $(-1)$, so they cancel and give $0$.
# Part 2, by s:
\pd{z}{s}=\pd{z}{x}\pd{x}{s}+\pd{z}{y}\pd{y}{s}=\pd{z}{x}(1)+\pd{z}{y}(1)
? Two roads to $s$. $x=s+t$ gives $1$, and $y=s-t$ gives $1$ too.
=\frac{1}{\sqrt{1-(x+y)^2}}+\frac{1}{\sqrt{1-(x+y)^2}}=\frac{2}{\sqrt{1-(x+y)^2}}
? The same thing twice, so $1+1=2$ on the top. This is where the $2$ comes from.
x+y=(s+t)+(s-t)=2s\;\Rightarrow\;(x+y)^2=4s^2
? The answer must have $s$ and $t$, not $x$ and $y$. $t$ cancels, and $(2s)^2=4s^2$.
! \pd{z}{s}=\frac{2}{\sqrt{1-4s^2}}
? The $2$ is from adding the same thing twice. The $4s^2$ is $(x+y)^2$. We write it with $s$ because the answer must have $s$ and $t$.`, { fig: { tree: 'z:x,y:s,t' } });
xq('x-ch2', 'chain', 'Chain rule with $u$ and $v$', r`If $z=u^2-v^2$, $\;u=x\cos y$ and $v=x\sin y$, find $\pd{z}{x}$ and $\pd{z}{y}$`, r`
\pd{z}{u}=2u,\qquad\pd{z}{v}=-2v
? $u^2$ gives $2u$ and $-v^2$ gives $-2v$. $z$ is made of $u$ and $v$, so we start with them.
\pd{u}{x}=\cos y,\qquad\pd{v}{x}=\sin y
? $x\cos y$ by $x$ gives $\cos y$, and $x\sin y$ by $x$ gives $\sin y$. The $y$ part is a number here.
\pd{u}{y}=-x\sin y,\qquad\pd{v}{y}=x\cos y
? By $y$, $x$ is a number. $\cos$ gives $-\sin$ and $\sin$ gives $\cos$.
# Part 1, by x:
\pd{z}{x}=\pd{z}{u}\pd{u}{x}+\pd{z}{v}\pd{v}{x}=2u\cos y-2v\sin y
? Two roads to $x$: through $u$ and through $v$. $2u$ and $-2v$ are from the first line. $\cos y$ and $\sin y$ are from the second.
! \pd{z}{x}=2x(\cos^2y-\sin^2y)=2x\cos2y
? The question wants the answer in $x$ and $y$, so $u$ becomes $x\cos y$ and $v$ becomes $x\sin y$. Then $\cos^2y-\sin^2y=\cos2y$.
# Part 2, by y:
\pd{z}{y}=\pd{z}{u}\pd{u}{y}+\pd{z}{v}\pd{v}{y}=-2ux\sin y-2vx\cos y
? Two roads to $y$: $2u$ times $-x\sin y$, and $-2v$ times $x\cos y$. They come from the first and the third lines.
! \pd{z}{y}=-4x^2\sin y\cos y=-2x^2\sin2y
? $u$ and $v$ become $x\cos y$ and $x\sin y$ again. Both terms are $-2x^2\sin y\cos y$, so together $-4$. And $2\sin y\cos y=\sin2y$.
# Shorter way, when the question does not say “use the chain rule”: put u and v in first.
z=x^2\cos^2y-x^2\sin^2y=x^2\cos2y
? Now differentiate this by $x$ and by $y$. You get the same two answers.`, { fig: { tree: 'z:u,v:x,y' } });
xq('x-tank', 'chain', 'Water tank', r`A water tank has the shape of a circular cone with base radius $2$ m and height $4$ m. The radius of the cone is always half the height. If water is being pumped into the tank at a rate of $2$ m³ per min, find the rate at which the water level is rising when the water is $3$ m deep. (The paper prints “circular half”. It means a cone.)`, r`
# Given and asked:
\dd{V}{t}=2,\qquad\text{find }\dd{h}{t}\text{ when }h=3
V=\frac13\pi r^2h
? The volume of a cone. $h$ is the depth of the water and $r$ is the radius of its surface.
r=\frac h2
? The question says the radius is always half the height.
V=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi h^3}{12}
? Now $V$ has only one letter.
\dd{V}{t}=\frac{3\pi h^2}{12}\dd{h}{t}=\frac{\pi h^2}{4}\dd{h}{t}
? $h$ changes with $t$, so its derivative is multiplied by $\dd{h}{t}$.
2=\frac{\pi(3)^2}{4}\dd{h}{t}
\dd{h}{t}=\frac{8}{9\pi}
! \dd{h}{t}=\frac{8}{9\pi}\cong0.28\text{ m per min}`, { need: 'rates', fig: { tank: 1 } });

/* ---------- max and min, Taylor ---------- */
xq('x-max1', 'maxmin', 'Max, min and saddle points', r`Find the local maximum and minimum values and saddle points for $f(x,y)=x^3-12xy+8y^3$`, r`
f_x=3x^2-12y=0\;\Rightarrow\;y=\frac{x^2}{4}\quad\to(1)
? $x^3$ gives $3x^2$ and $-12xy$ gives $-12y$. It is $0$ because the surface is flat there. Then $12y=3x^2$, and $\frac{3}{12}=\frac14$.
f_y=-12x+24y^2=0\;\Rightarrow\;x=2y^2\quad\to(2)
? $-12xy$ gives $-12x$ and $8y^3$ gives $24y^2$. Then $12x=24y^2$, and $\frac{24}{12}=2$.
# Put (1) in (2):
x=2\left(\frac{x^2}{4}\right)^2=\frac{x^4}{8}\;\Rightarrow\;x(x^3-8)=0\;\Rightarrow\;x=0,\;2
? Each equation has $x$ and $y$ together, and you can't solve one equation with two unknowns. Now only $x$ is left.<br>$2\left(\frac{x^2}{4}\right)^2=\frac{2x^4}{16}=\frac{x^4}{8}$<br>Multiply by $8$ and move $8x$: $x^4-8x=0$. Then take $x$ out: $x=0$, or $x^3=8$ and that gives $2$.
# Put each x in (1) to get y:
\text{Points: }(0,0),\quad(2,1)
? A point needs $x$ and $y$. Each $y$ comes from (1): $x=0$ gives $\frac04=0$, and $x=2$ gives $\frac44=1$.
f_{xx}=6x,\qquad f_{yy}=48y,\qquad f_{xy}=-12
? $3x^2$ by $x$ gives $6x$. $24y^2$ by $y$ gives $48y$. $-12y$ by $y$ gives $-12$. We need them for the test.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
! (0,0):\;\D=(0)(0)-(-12)^2=-144<0,\;\text{Saddle point}
? The numbers come from the second derivatives at $x=0$ and $y=0$: $6(0)=0$, $48(0)=0$ and $-12$. Negative always means saddle.
(2,1):\quad\D=(12)(48)-(-12)^2=432>0,\qquad f_{xx}=12>0
? The numbers come from the second derivatives at $x=2$ and $y=1$: $6(2)=12$, $48(1)=48$ and $-12$.
! (2,1):\;\text{Minimum}=8-24+8=-8
? It is a minimum because $\D>0$ and $f_{xx}>0$. The numbers come from putting $x=2$ and $y=1$ in $f$: $x^3=8$, $-12xy=-24$ and $8y^3=8$.
# There is no local maximum.`);
xq('x-crit', 'maxmin', 'Critical points', r`Find the critical points of the function $f(x,y)=x^3+y^2-2xy+7x-8y+2$, then determine whether they are local minima, local maxima or saddle points`, r`
f_x=3x^2-2y+7=0\quad\to(1)
? $x^3$ gives $3x^2$, $-2xy$ gives $-2y$ and $7x$ gives $7$. It is $0$ because the surface is flat there.
f_y=2y-2x-8=0\;\Rightarrow\;y=x+4\quad\to(2)
? $y^2$ gives $2y$, $-2xy$ gives $-2x$ and $-8y$ gives $-8$. Then divide by $2$ and move $x$ and $4$ to the other side.
# Put (2) in (1):
3x^2-2(x+4)+7=3x^2-2x-1=0\;\Rightarrow\;x=-\frac13,\quad x=1
? (1) has $x$ and $y$ together, and you can't solve one equation with two unknowns. Now only $x$ is left.<br>$-2(x+4)=-2x-8$, and $-8+7=-1$.<br>Then $3x^2-2x-1=(3x+1)(x-1)$. The calculator, EQN mode, gives the same two roots.
# Put each x in (2) to get y:
\text{Points: }\left(-\frac13,\frac{11}{3}\right),\quad(1,5)
? A point needs $x$ and $y$. Each $y$ comes from (2): $-\frac13+4=\frac{11}{3}$ and $1+4=5$.
f_{xx}=6x,\qquad f_{yy}=2,\qquad f_{xy}=-2
? $3x^2$ by $x$ gives $6x$. $2y$ by $y$ gives $2$. $-2y$ by $y$ gives $-2$. We need them for the test.
# The test:
\D=f_{xx}f_{yy}-(f_{xy})^2
? You memorize this formula. It tells you the kind of the point, and that is why we found the three second derivatives.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.<br>$\D=0$: the test fails.
! \left(-\frac13,\frac{11}{3}\right):\;\D=(-2)(2)-(-2)^2=-8<0,\;\text{Saddle point}
? The numbers come from the second derivatives at $x=-\frac13$: $6\left(-\frac13\right)=-2$, $2$ and $-2$. Negative always means saddle.
(1,5):\quad\D=(6)(2)-(-2)^2=8>0,\qquad f_{xx}=6>0
? The numbers come from the second derivatives at $x=1$: $6(1)=6$, $2$ and $-2$.
! (1,5):\;\text{Local minimum}=-15
? It is a minimum because $\D>0$ and $f_{xx}>0$. The $-15$ comes from putting $x=1$ and $y=5$ in $f$: $1+25-10+7-40+2$.`);
xq('x-tay', 'taylor', 'Second order Taylor polynomial', r`Find the second order Taylor polynomial for $f(x,y)=e^{x+y}-\sin(xy)$ at $(0,0)$`, r`
# 1. Write the formula:
\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\&+\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\&+\tfrac12f_{yy}(a,b)(y-b)^2+\cdots\end{aligned}
? This is Taylor's formula, you memorize it. It needs six numbers: $f,\;f_x,\;f_y,\;f_{xx},\;f_{xy},\;f_{yy}$. That is why we find them next. The point is $(0,0)$, so $a=0$ and $b=0$.
# 2. Find the six numbers. Put x = 0 and y = 0 in each one:
f=e^{x+y}-\sin(xy)\;\to\;1
? $e^0=1$ and $\sin0=0$.
f_x=e^{x+y}-y\cos(xy)\;\to\;1
? $e^{x+y}$ stays. The $y$ comes from inside $\sin(xy)$. Then $1-0=1$.
f_y=e^{x+y}-x\cos(xy)\;\to\;1
? $e^{x+y}$ stays. The $x$ comes from inside $\sin(xy)$. Then $1-0=1$.
f_{xx}=e^{x+y}+y^2\sin(xy)\;\to\;1
? $f_x$ by $x$: $\cos(xy)$ gives $-y\sin(xy)$, and minus times minus is plus. Then $1+0=1$.
f_{yy}=e^{x+y}+x^2\sin(xy)\;\to\;1
? $f_y$ by $y$: $\cos(xy)$ gives $-x\sin(xy)$, and minus times minus is plus. Then $1+0=1$.
f_{xy}=e^{x+y}-\cos(xy)+xy\sin(xy)\;\to\;0
? $f_x$ by $y$: $-y\cos(xy)$ has $y$ twice, so it gives two parts: $-\cos(xy)$ and $+xy\sin(xy)$. Then $1-1+0=0$.
# 3. Put the six numbers in the formula:
=1+1(x-0)+1(y-0)+\tfrac12(1)(x-0)^2+0+\tfrac12(1)(y-0)^2
? Each number goes in its place in the formula. $f_{xy}=0$, so its term is $0$.
! f(x,y)\cong1+x+y+\tfrac12x^2+\tfrac12y^2
? $(x-0)$ is just $x$ and $(y-0)$ is just $y$.`);

/* ---------- double and triple integrals ---------- */
xq('x-dbl1', 'double', 'Double integral', r`Evaluate the double integral $\int_1^2\!\int_1^x(2x^2y^{-2}+2y)\,dy\,dx$`, r`
=\int_1^2\left[-\frac{2x^2}{y}+y^2\right]_1^xdx
? $y^{-2}$ gives $-\frac1y$. $x$ is a number here.
=\int_1^2\left[(-2x+x^2)-(-2x^2+1)\right]dx
? The first bracket is the top limit $y=x$: $-\frac{2x^2}{x}+x^2=-2x+x^2$<br>The second is the bottom limit $y=1$: $-\frac{2x^2}{1}+1=-2x^2+1$<br>It is always top minus bottom.
=\int_1^2(3x^2-2x-1)\,dx
? The minus changes both signs in the second bracket. $x^2+2x^2=3x^2$.
=\left[x^3-x^2-x\right]_1^2
? $3x^2$ gives $x^3$, $-2x$ gives $-x^2$ and $-1$ gives $-x$.
! =(8-4-2)-(1-1-1)=3
? The first bracket is the top limit $x=2$ and it gives $2$. The second is the bottom limit $x=1$ and it gives $-1$. Then $2-(-1)=3$.`);
xq('x-vol', 'double', 'Volume of a solid', r`Find the volume of the solid region bounded by the surface $f(x,y)=e^{-x^2}$ and the planes $z=0,\;y=0,\;y=x$ and $x=1$`, r`
# Points of the line y = x, from x = 0 to x = 1:
x=0\;\to\;y=0,\qquad x=1\;\to\;y=1
? We need two points to draw the line $y=x$. They are $(0,0)$ and $(1,1)$. Then draw $x=1$ and $y=0$.
# From the drawing: y goes from 0 to x, and x goes from 0 to 1.
V=\int_0^1\int_0^xe^{-x^2}\,dy\,dx
? The height is $z=e^{-x^2}$, added over the base. Use $dy$ first, because $e^{-x^2}$ cannot be integrated by $x$ alone.
=\int_0^1\left[y\,e^{-x^2}\right]_0^xdx=\int_0^1x\,e^{-x^2}\,dx
? $e^{-x^2}$ has no $y$, so it is a number here. Then put $y=x$ and $y=0$.
u=-x^2,\qquad du=-2x\,dx,\qquad x\,dx=-\frac12du
? The $x$ beside $e^{-x^2}$ is almost the derivative of the power, so this substitution works. $-\frac12$ comes from dividing by $-2$.
=-\frac12\left[e^{-x^2}\right]_0^1
? The $-\frac12$ is from $x\,dx=-\frac12du$. $e^u$ stays $e^u$, and $u$ is $-x^2$.
! V=-\frac12\left(e^{-1}-1\right)=\frac12\left(1-\frac1e\right)\cong0.316\text{ cubic units}
? $e^{-1}$ is the top limit $x=1$ and $1$ is the bottom limit $x=0$. The minus in front changes both signs, and $e^{-1}=\frac1e$.`, { fig: { reg: 'x1' } });
xq('x-dbl2', 'double', 'Double integral, letter limits', r`Evaluate $\int_1^2\!\int_y^{y^2}dx\,dy$`, r`
=\int_1^2\left[x\right]_y^{y^2}dy
? The $x$ comes from $dx$: there is only $1$ inside, and $1$ gives $x$.
=\int_1^2(y^2-y)\,dy
? $y^2$ is the top limit and $y$ is the bottom one.
=\left[\frac{y^3}{3}-\frac{y^2}{2}\right]_1^2
? $y^2$ gives $\frac{y^3}{3}$ and $y$ gives $\frac{y^2}{2}$.
=\left(\frac83-2\right)-\left(\frac13-\frac12\right)
? The first bracket is the top limit $y=2$. The second is the bottom limit $y=1$.
=\frac23+\frac16
? $\frac83-\frac63=\frac23$. And $\frac13-\frac12=-\frac16$, with a minus in front it becomes plus.
! =\frac56
? $\frac46+\frac16=\frac56$.`);
xq('x-tri1', 'triple', 'Triple integral', r`Evaluate $\int_0^1\!\int_0^{x^2}\!\int_0^{xy}(xy+2z)\,dz\,dy\,dx$`, r`
=\int_0^1\int_0^{x^2}\left[xyz+z^2\right]_0^{xy}dy\,dx
? $xy$ gives $xyz$, because it is a number here. $2z$ gives $z^2$.
=\int_0^1\int_0^{x^2}2x^2y^2\,dy\,dx
? $z=xy$ is the top limit: $xy\cdot xy=x^2y^2$ and $(xy)^2=x^2y^2$, so together $2x^2y^2$. The bottom limit gives $0$.
=\int_0^1\left[\frac{2x^2y^3}{3}\right]_0^{x^2}dx
? Integrate by $y$: $y^2$ gives $\frac{y^3}{3}$, and $2x^2$ is a number.
=\frac23\int_0^1x^8\,dx
? $(x^2)^3=x^6$, and $x^2\cdot x^6=x^8$.
=\frac23\left[\frac{x^9}{9}\right]_0^1
? Integrate by $x$: $x^8$ gives $\frac{x^9}{9}$.
! =\frac{2}{27}
? At the top limit $x=1$: $\frac23\cdot\frac19=\frac{2}{27}$. At $x=0$: $0$.`);

/* ---------- separation of variables ---------- */
xq('x-sep1', 'separable', 'Separable, initial value problem', r`Solve the initial value problem $\cos x\,(e^{2y}-y)\dd{y}{x}=e^y\sin2x$, $\;y(0)=0$`, r`
\frac{e^{2y}-y}{e^y}\,dy=\frac{\sin2x}{\cos x}\,dx
? Both come from dividing: $e^y$ goes under the $y$ side and $\cos x$ goes under the $x$ side. We want every $y$ with $dy$ and every $x$ with $dx$.
\frac{e^{2y}}{e^y}-\frac{y}{e^y}=e^y-ye^{-y},\qquad\frac{\sin2x}{\cos x}=\frac{2\sin x\cos x}{\cos x}=2\sin x
? $e^{2y}$ over $e^y$ leaves $e^y$, and $\frac{1}{e^y}=e^{-y}$. $\sin2x=2\sin x\cos x$, so $\cos x$ cancels. We do this to get terms we can integrate.
\int(e^y-ye^{-y})\,dy=\int2\sin x\,dx
? These are the two sides from the line above. We have $dy$ and $dx$, so we integrate both sides.
# The part with y times e needs by parts. The formula:
\int u\,dv=uv-\int v\,du
? You memorize this formula. We need it because $y$ and $e^{-y}$ are multiplied. Take $u=y$, so $du=dy$. Take $dv=e^{-y}dy$, so $v=-e^{-y}$.
\int ye^{-y}\,dy=-ye^{-y}+\int e^{-y}\,dy=-ye^{-y}-e^{-y}
? $uv$ is $y$ times $-e^{-y}$. Minus $\int v\,du$ becomes $+\int e^{-y}dy$, because $v$ is negative. Then $e^{-y}$ gives $-e^{-y}$.
e^y+ye^{-y}+e^{-y}=-2\cos x+c
? $e^y$ stays $e^y$. The minus in front of $ye^{-y}$ changes both signs of the by parts answer. $2\sin x$ gives $-2\cos x$. $c$ comes from integrating.
# Since y = 0 when x = 0:
1+0+1=-2+c\;\Rightarrow\;c=4
? The $1$ is $e^0$, the $0$ is $ye^{-y}$ with $y=0$, and the last $1$ is $e^{-0}$. The $-2$ is $-2\cos0$. We do this to find $c$.
! e^y+ye^{-y}+e^{-y}=4-2\cos x
? $4$ is the $c$ you just found.`);
xq('x-sep2', 'separable', 'Separable', r`Solve $2y\,dy=(x^2+1)\,dx$`, r`
\int2y\,dy=\int(x^2+1)\,dx
? The letters are already separated, so integrate both sides.
! y^2=\frac{x^3}{3}+x+c
? $2y$ gives $y^2$. $x^2$ gives $\frac{x^3}{3}$, and $1$ gives $x$. One $c$ is enough for both sides.`);

/* ---------- homogeneous ---------- */
const H = { need: 'homo' }, L = { need: 'lin' };
xq('x-hom1', 'separable', 'Homogeneous', r`Solve the differential equation $(x^2-y^2)\,dx+xy\,dy=0$`, r`
\dd{y}{x}=\frac{y^2-x^2}{xy}
? Move $(x^2-y^2)\,dx$ to the other side, then divide by $xy$ and $dx$.
# Every term has degree 2, so it is homogeneous. Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=\frac{v^2x^2-x^2}{x\cdot vx}=\frac{v^2-1}{v}
x\dd{v}{x}=v-\frac1v-v=-\frac1v
? $\frac{v^2-1}{v}=v-\frac1v$. The two $v$ cancel.
v\,dv=-\frac{dx}{x}
\frac{v^2}{2}=-\ln x+c
# Now go back from v to y:
v=\frac yx
\frac{y^2}{2x^2}=-\ln x+c
! y^2=2x^2(c-\ln x)`, H);
xq('x-hom2', 'separable', 'Homogeneous or not', r`Determine whether the following differential equation is homogeneous or nonhomogeneous and find the general solution: $x\dd{y}{x}=y+x\,e^{\frac yx}$`, r`
\dd{y}{x}=\frac yx+e^{\frac yx}
? Divide by $x$.
! \text{The right side has only }\frac yx\text{, so it is homogeneous.}
# Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=v+e^v
x\dd{v}{x}=e^v
e^{-v}\,dv=\frac{dx}{x}
? Divide by $e^v$ and by $x$.
-e^{-v}=\ln x+c
# Now go back from v to y:
v=\frac yx
! -e^{-\frac yx}=\ln x+c`, H);

/* ---------- exact ---------- */
xq('x-ex1', 'exact', 'Exact or not', r`Determine whether the following differential equation is exact or not exact and find the general solution: $(e^{2y}-y\cos xy)\,dx+(2xe^{2y}-x\cos xy+2y)\,dy=0$`, r`
M=e^{2y}-y\cos xy,\qquad N=2xe^{2y}-x\cos xy+2y
? $M$ is what is beside $dx$ in the question, and $N$ is what is beside $dy$.
# The test. It is exact when these two are the same:
\pd{M}{y}=2e^{2y}-\cos xy+xy\sin xy
? $e^{2y}$ gives $2e^{2y}$. $y\cos xy$ has $y$ twice, so it gives two parts: $\cos xy$ and $-xy\sin xy$. The minus in front changes both signs.
\pd{N}{x}=2e^{2y}-\cos xy+xy\sin xy\qquad\text{Exact}
? $2xe^{2y}$ gives $2e^{2y}$. $x\cos xy$ has $x$ twice, so it gives the same two parts. $2y$ gives $0$. It is the same as the line above, so it is exact.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int(e^{2y}-y\cos xy)\,dx+\int2y\,dy=c
? The $2y$ comes from $N$: it is the only term with no $x$. The others already come from the first integral.
! xe^{2y}-\sin xy+y^2=c
? The integral of $y\cos xy$ by $x$ is $y\cdot\frac{\sin xy}{y}=\sin xy$.`);
xq('x-ex2', 'exact', 'Exact or not', r`Determine whether the following differential equation is exact or not exact and find the general solution: $(ye^{2x}+8)\,dx=\left(\frac12e^{2x}-7y\right)dy$`, r`
# As printed:
M=ye^{2x}+8,\qquad N=-\frac12e^{2x}+7y
? $M$ is beside $dx$. The $N$ side was on the right of $=$, so moving it changes its signs.
# The test. It is exact when these two are the same:
! \pd{M}{y}=e^{2x},\qquad\pd{N}{x}=-e^{2x}\qquad\text{Not exact}
? $ye^{2x}$ by $y$ gives $e^{2x}$. $-\frac12e^{2x}$ by $x$ gives $-e^{2x}$, because $\frac12\cdot2=1$. One is plus and one is minus, so it is not exact.
# Only the sign is different, so the paper most likely has a printing mistake. With + it is exact:
\pd{M}{y}=e^{2x},\qquad\pd{N}{x}=e^{2x}\qquad\text{Exact}
? Now $N=\frac12e^{2x}-7y$, and they are equal.
# The formula:
\int M\,dx+\int(N\text{ without the terms that have }x)\,dy=c
? You memorize this formula, and it works only when the equation is exact. That is why we did the test first.<br>The first integral already gives every term that has $x$. So from $N$ we take only what has no $x$, or we count it twice.
\int(ye^{2x}+8)\,dx+\int-7y\,dy=c
? The $-7y$ comes from $N=\frac12e^{2x}-7y$: it is the only term with no $x$.
! \frac12ye^{2x}+8x-\frac72y^2=c
? $ye^{2x}$ gives $\frac12ye^{2x}$, because of the $2$ in the power. $8$ gives $8x$ and $-7y$ gives $-\frac72y^2$.
# In an exam: write the test, then ask about the sign.`);

/* ---------- linear, first order ---------- */
xq('x-lin1', 'separable', 'Linear, initial value problem', r`Solve the initial value problem $\dd{y}{x}-2xy=2$, $\;y(0)=1$`, r`
P=-2x,\qquad Q=2
? Compare with $\dd{y}{x}+Py=Q$. The minus belongs to $P$.
\mu=e^{\int-2x\,dx}=e^{-x^2}
y\,e^{-x^2}=\int2e^{-x^2}\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$.
# This integral has no ordinary answer, so keep it from 0 to x:
y\,e^{-x^2}=2\int_0^xe^{-t^2}\,dt+c
? The letter inside is $t$, because $x$ is now the limit.
# Since y = 1 when x = 0:
1=0+c
? From $0$ to $0$ the integral is $0$.
! y=e^{x^2}\left(1+2\int_0^xe^{-t^2}\,dt\right)
? Some books write $2\int_0^xe^{-t^2}dt=\sqrt\pi\,\text{erf}(x)$. It is the same answer.`, L);
xq('x-lin2', 'separable', 'Linear', r`Solve the linear differential equation $(4y-3x)\,dx+5x\,dy=0$`, r`
5x\dd{y}{x}+4y=3x
? Divide by $dx$ and move $-3x$ to the other side.
\dd{y}{x}+\frac{4}{5x}y=\frac35
? Divide by $5x$, so that $\dd{y}{x}$ is alone.
P=\frac{4}{5x},\qquad Q=\frac35
\mu=e^{\int\frac{4}{5x}dx}=e^{\frac45\ln x}=x^{\frac45}
y\,x^{\frac45}=\int\frac35x^{\frac45}\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$.
y\,x^{\frac45}=\frac35\cdot\frac59x^{\frac95}+c
? Add $1$ to the power: $\frac45+1=\frac95$. Dividing by $\frac95$ is multiplying by $\frac59$.
y\,x^{\frac45}=\frac13x^{\frac95}+c
! y=\frac x3+c\,x^{-\frac45}`, L);
xq('x-lin3', 'separable', 'Linear', r`Solve $x\dd{y}{x}-4y=x^6e^x$`, r`
\dd{y}{x}-\frac4xy=x^5e^x
? Divide by $x$, so that $\dd{y}{x}$ is alone.
P=-\frac4x,\qquad Q=x^5e^x
\mu=e^{\int-\frac4xdx}=e^{-4\ln x}=x^{-4}
y\,x^{-4}=\int x^{-4}\,x^5e^x\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$.
y\,x^{-4}=\int xe^x\,dx+c
y\,x^{-4}=xe^x-e^x+c
? By parts: $u=x$ and $dv=e^xdx$.
! y=x^5e^x-x^4e^x+c\,x^4`, L);

/* ---------- second order, constant coefficients ---------- */
xq('x-2nd1', 'linear', 'Second order, with conditions', r`Solve the second order differential equation using the characteristic equation: $y''+11y'+24y=0$, $\;y(0)=0$, $\;y'(0)=-7$`, r`
m^2+11m+24=0
? The characteristic equation is the A.E of the lecture: $m^2$ for $y''$, $m$ for $y'$, $1$ for $y$.
(m+3)(m+8)=0
m=-3,\;-8
y=c_1e^{-3x}+c_2e^{-8x}
# Since y(0) = 0:
0=c_1+c_2\quad\to(1)
y'=-3c_1e^{-3x}-8c_2e^{-8x}
# Since y'(0) = −7:
-7=-3c_1-8c_2\quad\to(2)
# From (1), c₂ = −c₁. Put it in (2):
-7=5c_1
c_1=-\frac75,\qquad c_2=\frac75
! y=-\frac75e^{-3x}+\frac75e^{-8x}`);
const CX = r`<br>$m=a\pm ib$ gives $y=e^{ax}(c_1\cos bx+c_2\sin bx)$.`;
xq('x-2nd2', 'linear', 'Second order, complex roots', r`Solve the second order differential equation using the characteristic equation: $y''+y=0$, $\;y(0)=2$, $\;y'(0)=3$`, r`
m^2+1=0
m^2=-1
m=\pm i
? The roots are complex, with $a=0$ and $b=1$.${CX}
y=c_1\cos x+c_2\sin x
? $e^{0x}=1$, so nothing stands in front.
# Since y(0) = 2:
c_1=2
? $\cos0=1$ and $\sin0=0$.
y'=-c_1\sin x+c_2\cos x
# Since y'(0) = 3:
c_2=3
! y=2\cos x+3\sin x`);
xq('x-2nd3', 'linear', 'Second order', r`Solve the second order differential equation $y''-6y'+8y=0$`, r`
m^2-6m+8=0
? Put $m^2$ for $y''$, $m$ for $y'$ and $1$ for $y$.
(m-2)(m-4)=0
m=2,\;4
! y=c_1e^{2x}+c_2e^{4x}`);

/* ---------- undetermined coefficients ---------- */
const UC = { need: 'uc' }, VP = { need: 'vp' };
xq('x-uc1', 'linear', 'Undetermined coefficients', r`Find the general solution of $y''-y'-2y=3x^2+x-5$ using the method of undetermined coefficients`, r`
m^2-m-2=0
(m-2)(m+1)=0
y_c=c_1e^{2x}+c_2e^{-x}
# The right side is a second degree polynomial, so let:
y_p=Ax^2+Bx+C
y_p'=2Ax+B,\qquad y_p''=2A
2A-(2Ax+B)-2(Ax^2+Bx+C)=3x^2+x-5
? Put them in the equation, then compare the two sides.
x^2:\quad-2A=3\;\Rightarrow\;A=-\frac32
x:\quad-2A-2B=1\;\Rightarrow\;B=1
\text{number:}\quad2A-B-2C=-5\;\Rightarrow\;C=\frac12
y_p=-\frac32x^2+x+\frac12
! y=c_1e^{2x}+c_2e^{-x}-\frac32x^2+x+\frac12`, UC);

/* ---------- variation of parameters ---------- */
xq('x-vp1', 'linear', 'Variation of parameters', r`Find the general solution of $y''-y=x$ using the method of variation of parameters`, r`
m^2-1=0
m=1,\;-1
y_c=c_1e^x+c_2e^{-x}
y_1=e^x,\qquad y_2=e^{-x},\qquad g=x
W=\begin{vmatrix}e^x&e^{-x}\\e^x&-e^{-x}\end{vmatrix}=-1-1=-2
? The second row is the derivative of the first row.
u_1=-\int\frac{y_2\,g}{W}\,dx=\frac12\int xe^{-x}\,dx=\frac12(-xe^{-x}-e^{-x})
? By parts.
u_2=\int\frac{y_1\,g}{W}\,dx=-\frac12\int xe^x\,dx=-\frac12(xe^x-e^x)
y_p=u_1y_1+u_2y_2
=\frac12(-x-1)-\frac12(x-1)
=-x
! y=c_1e^x+c_2e^{-x}-x`, VP);

/* ---------- series and numerical methods ---------- */
xq('x-ps', 'linear', 'Power series', r`$y''+11y'+24y=0$, $\;y(0)=0$, $\;y'(0)=-7$. Find $y$ as a polynomial of degree $4$, using the power series method`, r`
# Let:
y=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4+\cdots
y'=a_1+2a_2x+3a_3x^2+4a_4x^3+\cdots
y''=2a_2+6a_3x+12a_4x^2+\cdots
a_0=y(0)=0,\qquad a_1=y'(0)=-7
? Put $x=0$ in $y$ and in $y'$. Only the first number stays.
# In the equation every power of x must be 0. The numbers:
2a_2+11a_1+24a_0=0
a_2=\frac{77}{2}
# The x terms:
6a_3+22a_2+24a_1=0
6a_3=-847+168
a_3=-\frac{679}{6}
# The x² terms:
12a_4+33a_3+24a_2=0
12a_4=\frac{7469}{2}-924=\frac{5621}{2}
a_4=\frac{5621}{24}
! y=-7x+\frac{77}{2}x^2-\frac{679}{6}x^3+\frac{5621}{24}x^4`, { need: 'ps' });

/* ---------- the papers ---------- */
const EXAMS = [
  { id: 'jan25', t: 'January 2025', by: 'Dr Mahmoud Al Nahhass', mine: 1, d: 'All departments, 40 marks, 3 hours', f: 'math3-jan-2025', n: 2, q: [
    ['Question 1, 20 marks', 1, ['a) i', 'x-dom1'], ['a) ii', 'x-dom2'], ['b)', 'x-lim1'], ['c)', 'x-def1'], ['d)', 'x-slope'], ['e)', 'x-lap'], ['f)', 'x-dbl1'], ['g)', 'x-vol']],
    ['Question 2, 20 marks', 2, ['a.', 'x-sep1'], ['b.', 'x-hom1'], ['c.', 'x-ex1'], ['d.', 'x-lin1'], ['e. i', 'x-2nd1'], ['e. ii', 'x-2nd2']]] },
  { id: 'jan24', t: 'January 2024', by: 'Dr Mahmoud Al Nahhass', mine: 1, d: 'Power, communication and computer, 40 marks, 3 hours. The civil paper had the same questions', f: 'math3-jan-2024', n: 2, q: [
    ['Question 1, 8 marks', 1, ['a) i', 'x-dom3'], ['a) ii', 'x-dom4'], ['b)', 'x-sec']],
    ['Question 2, 8 marks', 1, ['a)', 'x-ch1'], ['b)', 'x-tank']],
    ['Question 3, 8 marks', 1, ['a)', 'x-tay'], ['b)', 'x-max1']],
    ['Question 4, 8 marks', 2, ['a.', 'x-lin2'], ['b.', 'x-hom2']],
    ['Question 5, 8 marks', 2, ['a.', 'x-ex2'], ['b.', 'x-2nd3']]] },
  { id: 'may25', t: 'Second term 2025', by: 'Dr Hussein Elmasry and Dr Ahmed Shehata', d: '40 marks, 3 hours', f: 'math3-term2-2025', n: 2, q: [
    ['Question 1, 20 marks', 1, ['(a) 1', 'x-dom5'], ['(a) 2', 'x-dom6'], ['(b) 1', 's2-2'], ['(b) 2', 's2-8'], ['(c)', 'x-crit'], ['(d) 1', 'x-sep2'], ['(d) 2', 'x-hom1'], ['(d) 3', 'x-ex1'], ['(d) 4', 'x-lin3']],
    ['Question 2, 20 marks', 1, ['(a)', 'x-def2'], ['(b) 1', 'x-ch2'], ['(b) 2', 'x-sinxy2'], ['(c) 1', 'x-dbl2'], ['(c) 2', 'x-tri1'], ['(d) 1', 'x-uc1', 2], ['(d) 2', 'x-vp1', 2], ['(d) 3', 'x-ps', 2]]] }
];

/* Methods that the exams use and your lecture files do not explain. */
const METHODS = [
['homo', 'Homogeneous equations', r`<p>Every term has the same degree, or the right side has only $\frac yx$.</p>
<ol><li>Write $\dd{y}{x}=\cdots$</li><li>Let $y=vx$. Then $\dd{y}{x}=v+x\dd{v}{x}$.</li><li>$x$ cancels on the right side.</li><li>Move $v$ to the right side.</li><li>Now it is separable: every $v$ with $dv$, every $x$ with $dx$.</li><li>Integrate, then put $v=\frac yx$ back.</li></ol>`],
['lin', 'Linear equations, first order', r`$$\dd{y}{x}+P\,y=Q$$<p>$P$ and $Q$ have only $x$ or numbers.</p>
<ol><li>Divide until $\dd{y}{x}$ is alone.</li><li>Read $P$ (with its sign) and $Q$.</li><li>Find $\mu=e^{\int P\,dx}$.</li><li>Write $y\,\mu=\int\mu\,Q\,dx+c$.</li><li>Divide by $\mu$.</li></ol><p>Remember: $e^{n\ln x}=x^n$.</p>`],
['rates', 'Rate of change with time', r`<ol><li>Write what is given and what is asked, as derivatives by $t$.</li><li>Write the formula that joins the letters, like $V=\frac13\pi r^2h$.</li><li>Use the shape to keep only one letter.</li><li>Differentiate both sides by $t$.</li><li>Put the numbers in <b>after</b> you differentiate.</li></ol>`],
['uc', 'Undetermined coefficients', r`$$y=y_c+y_p$$<ol><li>Find $y_c$ from the roots, with the right side $=0$.</li><li>Choose $y_p$ from the right side:</li></ol>
<table class="tb"><thead><tr><th>Right side</th><th>Let $y_p=$</th></tr></thead><tbody><tr><td>polynomial, degree 2</td><td>$Ax^2+Bx+C$</td></tr><tr><td>$e^{kx}$</td><td>$Ae^{kx}$</td></tr><tr><td>$\sin kx$ or $\cos kx$</td><td>$A\cos kx+B\sin kx$</td></tr></tbody></table>
<ol start="3"><li>Put $y_p$ in the equation and compare the two sides to find $A,B,C$.</li><li>If $y_p$ is already in $y_c$, multiply it by $x$.</li></ol>`],
['vp', 'Variation of parameters', r`<ol><li>Find $y_c=c_1y_1+c_2y_2$ from the roots.</li><li>$g$ is the right side, when $y''$ stands alone.</li><li>Find $W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}$</li></ol>
$$u_1=-\int\frac{y_2\,g}{W}\,dx\qquad u_2=\int\frac{y_1\,g}{W}\,dx$$$$y_p=u_1y_1+u_2y_2$$`],
['ps', 'Power series', r`<ol><li>Let $y=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4$.</li><li>$a_0=y(0)$ and $a_1=y'(0)$.</li><li>Put $y,y',y''$ in the equation.</li><li>The total of every power of $x$ must be $0$. This gives $a_2$, then $a_3$, then $a_4$.</li></ol>`]
];
