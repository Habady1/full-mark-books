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
? Write the condition as a set: all the points that make it true.
# Draw x = y² as a solid curve and shade the side of (−1, 0).
? Solid, because $\ge$ includes the curve.<br>Test $(-1,0)$: $0-(-1)=1\ge0$, so this side works.`, { fig: { d: 'x1' } });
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
# Both lines are dashed. Shade the side of (0, 1).
? Dashed, because $>$ and $\ne$ do not include the line.<br>Test $(0,1)$: $0+1>-1$, so this side works.`, { fig: { d: 'x2' } });
xq('x-dom3', 'domain', 'Domain, cosine of a fraction', r`Find the domain of $f(x,y)=\cos\left(\frac{x}{y-5}\right)$`, r`
# Cosine accepts everything, but the fraction inside does not.
y-5\ne0
? You can never divide by $0$.
y\ne5
? Move $-5$ to the other side, so it becomes $+5$.
! D=\{(x,y):y\ne5\}
? Write the condition as a set: every point except the ones on the line $y=5$.`, { fig: { d: 'x3' } });
xq('x-dom4', 'domain', 'Domain, root of a fraction', r`Find the domain of $f(x,y)=\sqrt{\frac{x+y}{x-y}}$`, r`
\frac{x+y}{x-y}\ge0,\qquad x-y\ne0
? Under the root: $0$ or positive. The denominator: never $0$.
# The fraction is positive when the top and the bottom have the same sign.
# Case 1, both positive:
x+y\ge0\quad\text{and}\quad x-y>0
? Plus over plus is plus. The bottom has $>$ and not $\ge$, because it can never be $0$.
# Case 2, both negative:
x+y\le0\quad\text{and}\quad x-y<0
? Minus over minus is plus too. So this case also works.
! D=\left\{(x,y):\frac{x+y}{x-y}\ge0,\;x\ne y\right\}
? $x+y$ may be $0$ because it is on top. $x-y$ may not.`, { fig: { d: 'x4' } });
xq('x-dom5', 'domain', 'Domain, logarithm', r`Find and sketch the domain of $f(x,y)=\ln(x-y^2)$`, r`
x-y^2>0
? It is inside $\ln$, so it must be positive.
x>y^2
? Move $-y^2$ to the other side, so it becomes $+y^2$.
! D=\{(x,y):x>y^2\}
? Write the condition as a set: all the points that make it true.
# Draw x = y² as a dashed curve and shade the side of (1, 0).`, { fig: { d: 'x5' } });
xq('x-dom6', 'domain', 'Domain, outside a circle', r`Find and sketch the domain of $f(x,y)=\sqrt{x^2+y^2-4}$`, r`
x^2+y^2-4\ge0
? It is under the root, so it must be $0$ or positive.
x^2+y^2\ge4
? Move $-4$ to the other side, so it becomes $+4$.
! D=\{(x,y):x^2+y^2\ge4\}
? Write the condition as a set. It is the circle with radius $2$ and everything outside it.
# Draw a solid circle of radius 2 and shade outside it.
? $4=2^2$, so the radius is $2$.`, { fig: { d: 'x6' } });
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
\pd{f}{x}=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
? This is the definition, and the question asks for it by name. It says: how much did $f$ change when $x$ moved a little, divided by how much $x$ moved.
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+y(x+\Delta x)^2+5-(xy^2+yx^2+5)}{\Delta x}
? Put $x+\Delta x$ in place of every $x$, then subtract $f$.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? Every term without $\Delta x$ cancels. Now you can divide by $\Delta x$.
=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)
? Divide every term by $\Delta x$. One $\Delta x$ cancels from each.
! \pd{f}{x}=y^2+2xy
? $\Delta x$ goes to $0$, so the term that still has it disappears.
\pd{f}{y}=\lim_{\Delta y\to0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}
? The same definition, but now $y$ moves and $x$ stays.
=\lim_{\Delta y\to0}\frac{x(y+\Delta y)^2+(y+\Delta y)x^2+5-(xy^2+yx^2+5)}{\Delta y}
? Put $y+\Delta y$ in place of every $y$, then subtract $f$.
=\lim_{\Delta y\to0}\frac{2xy\,\Delta y+x(\Delta y)^2+x^2\,\Delta y}{\Delta y}
? Open the brackets: $(y+\Delta y)^2=y^2+2y\,\Delta y+(\Delta y)^2$. Every term without $\Delta y$ cancels.
=\lim_{\Delta y\to0}(2xy+x\,\Delta y+x^2)
? Divide every term by $\Delta y$. One $\Delta y$ cancels from each.
! \pd{f}{y}=2xy+x^2
? $\Delta y$ goes to $0$, so the term that still has it disappears.`);
xq('x-def2', 'partial', 'Partial derivative from the definition', r`Using the definition of partial derivative, find $f_x$ for $f(x,y)=xy^2+x^2y+4$`, r`
# Δx is how much x moved. Leave it as a letter.
f_x=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
? This is the definition, and the question asks for it by name. It says: how much did $f$ change when $x$ moved a little, divided by how much $x$ moved.
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+(x+\Delta x)^2y+4-(xy^2+x^2y+4)}{\Delta x}
? Put $x+\Delta x$ in place of every $x$, then subtract $f$.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? Every term without $\Delta x$ cancels. Now you can divide by $\Delta x$.
=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)
? Divide every term by $\Delta x$. One $\Delta x$ cancels from each.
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
? Put (1) and (2) in the left side of Laplace's equation.
! \pds{u}{x}+\pds{u}{y}=0
? They are the same with opposite signs, so they give $0$. That is what the question asked for.
# So u is a solution of Laplace's equation.`);
xq('x-sec', 'second', 'Second partial derivatives', r`Find the second partial derivatives $\pds{z}{x},\;\pds{z}{y},\;\pdm{z}{x}{y}$ for $z(x,y)=\sin(2x+4y)$`, r`
\pd{z}{x}=2\cos(2x+4y)
? The derivative of the inside $2x+4y$ by $x$ is $2$.
\pd{z}{y}=4\cos(2x+4y)
? By $y$ the inside gives $4$.
! \pds{z}{x}=-4\sin(2x+4y)
? Take $\pd{z}{x}=2\cos(2x+4y)$ and differentiate it by $x$ again. $\cos$ gives $-\sin$, and the inside gives $2$: $2\times2=4$.
! \pds{z}{y}=-16\sin(2x+4y)
? Take $\pd{z}{y}=4\cos(2x+4y)$ and differentiate it by $y$ again. $\cos$ gives $-\sin$, and the inside gives $4$: $4\times4=16$.
! \pdm{z}{x}{y}=-8\sin(2x+4y)
? Take $\pd{z}{y}=4\cos(2x+4y)$ and differentiate it by $x$: $4\times2=8$.`);
xq('x-sinxy2', 'second', 'Prove that, with $\\sin xy$', r`If $z=\sin xy$, prove that $\frac1y\pd{z}{x}=\frac1x\pd{z}{y}$ and $z_{xy}-z_{yx}=0$`, r`
z_x=y\cos xy
? $\sin$ gives $\cos$ and the inside stays. Then multiply by the derivative of the inside: $xy$ by $x$ is $y$.
\frac1yz_x=\cos xy\quad\to(1)
? Multiply by $\frac1y$, because the question has it. The $y$ cancels.
z_y=x\cos xy
? The same, but $xy$ by $y$ is $x$.
\frac1xz_y=\cos xy\quad\to(2)
? Multiply by $\frac1x$, because the question has it. The $x$ cancels.
# From (1) and (2):
! \frac1y\pd{z}{x}=\frac1x\pd{z}{y}
? (1) and (2) are the same, so the two sides are equal.
# For the second part:
z_{xy}=\cos xy-xy\sin xy
? Differentiate $z_x=y\cos xy$ by $y$. It has $y$ twice, so use the product rule.
z_{yx}=\cos xy-xy\sin xy
? Differentiate $z_y=x\cos xy$ by $x$, also with the product rule.
! z_{xy}-z_{yx}=0
? The two mixed derivatives are the same, so one minus the other is $0$.`);

/* ---------- chain rule ---------- */
xq('x-ch1', 'chain', 'Chain rule with $s$ and $t$', r`Use the chain rule to find $\pd{z}{t},\;\pd{z}{s}$ where $z(x,y)=\sin^{-1}(x+y)$, $\;x=s+t$, $\;y=s-t$. (The paper writes arcsin.)`, r`
\pd{z}{x}=\pd{z}{y}=\frac{1}{\sqrt{1-(x+y)^2}}
? The rule is $\frac{u'}{\sqrt{1-u^2}}$ with $u=x+y$. The derivative of $u$ is $1$ by $x$ and by $y$.
\pd{x}{t}=1,\qquad\pd{y}{t}=-1,\qquad\pd{x}{s}=1,\qquad\pd{y}{s}=1
? These are the small derivatives at the bottom of the tree. $x=s+t$ gives $1$ and $1$. $y=s-t$ gives $1$ by $s$ and $-1$ by $t$.
\pd{z}{t}=\pd{z}{x}\pd{x}{t}+\pd{z}{y}\pd{y}{t}
? Go down the tree from $z$ to $t$. There are two roads: through $x$ and through $y$. Multiply along each road, then add.
=\frac{1}{\sqrt{1-(x+y)^2}}(1)+\frac{1}{\sqrt{1-(x+y)^2}}(-1)
? Put the derivatives in.
! \pd{z}{t}=0
? The two parts are the same with opposite signs, so they give $0$.
\pd{z}{s}=\pd{z}{x}\pd{x}{s}+\pd{z}{y}\pd{y}{s}
? The same two roads, but now each one ends at $s$.
=\frac{2}{\sqrt{1-(x+y)^2}}
? Both small derivatives by $s$ are $1$, so you add the same thing twice.
x+y=(s+t)+(s-t)=2s
? $t$ cancels. This is also why $\pd{z}{t}=0$.
! \pd{z}{s}=\frac{2}{\sqrt{1-4s^2}}
? $(x+y)^2=(2s)^2=4s^2$. The answer should have only $s$ and $t$.`, { fig: { tree: 'z:x,y:s,t' } });
xq('x-ch2', 'chain', 'Chain rule with $u$ and $v$', r`If $z=u^2-v^2$, $\;u=x\cos y$ and $v=x\sin y$, find $\pd{z}{x}$ and $\pd{z}{y}$`, r`
\pd{z}{u}=2u,\qquad\pd{z}{v}=-2v
? $z=u^2-v^2$. By $u$, $v$ is a number, so you get $2u$. By $v$, $u$ is a number, so you get $-2v$.
\pd{u}{x}=\cos y,\qquad\pd{v}{x}=\sin y
? By $x$, $\cos y$ and $\sin y$ are numbers in front, and $x$ gives $1$.
\pd{u}{y}=-x\sin y,\qquad\pd{v}{y}=x\cos y
? By $y$, $x$ is a number in front. $\cos y$ gives $-\sin y$, and $\sin y$ gives $\cos y$.
\pd{z}{x}=\pd{z}{u}\pd{u}{x}+\pd{z}{v}\pd{v}{x}
? Go down the tree from $z$ to $x$. There are two roads: through $u$ and through $v$. Multiply along each road, then add.
=2u\cos y-2v\sin y
? Put the derivatives in.
=2x\cos^2y-2x\sin^2y
? Put $u=x\cos y$ and $v=x\sin y$ back.
! \pd{z}{x}=2x\cos2y
? $\cos^2y-\sin^2y=\cos2y$.
\pd{z}{y}=\pd{z}{u}\pd{u}{y}+\pd{z}{v}\pd{v}{y}
? The same two roads, but now each one ends at $y$.
=2u(-x\sin y)-2v(x\cos y)
? Put the derivatives in.
=-2x^2\sin y\cos y-2x^2\sin y\cos y
? Put $u=x\cos y$ and $v=x\sin y$ back.
=-4x^2\sin y\cos y
? Both terms are the same, so add them: $-2-2=-4$.
! \pd{z}{y}=-2x^2\sin2y
? $2\sin y\cos y=\sin2y$.
# Shorter way, when the question does not say “use the chain rule”: put u and v in first.
z=x^2\cos^2y-x^2\sin^2y=x^2\cos2y
? $\cos^2y-\sin^2y=\cos2y$. Now differentiate once by $x$ and once by $y$ and you get the same two answers.`, { fig: { tree: 'z:u,v:x,y' } });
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
f_x=3x^2-12y=0
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a maximum or a minimum. $y$ is a number here.
y=\frac{x^2}{4}\quad\to(1)
? Get $y$ alone: $12y=3x^2$, then divide by $12$. We will put it in the other equation.
f_y=-12x+24y^2=0
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
x=2y^2\quad\to(2)
? Get $x$ alone: $12x=24y^2$, then divide by $12$.
# Put (1) in (2):
x=2\left(\frac{x^2}{4}\right)^2=\frac{x^4}{8}
? $\left(\frac{x^2}{4}\right)^2=\frac{x^4}{16}$, and $2\cdot\frac{x^4}{16}=\frac{x^4}{8}$.
x(x^3-8)=0
? Multiply by $8$ and move everything to one side: $x^4-8x=0$. Then take the common $x$ out. Do not divide by $x$, or you lose the point $(0,0)$.
x=0,\;2
? $x^3=8$ gives $x=2$.
\text{Points: }(0,0),\quad(2,1)
? Put each $x$ in (1) to get its $y$.
f_{xx}=6x,\qquad f_{yy}=48y,\qquad f_{xy}=-12
? Differentiate $f_x$ by $x$, then $f_y$ by $y$, then $f_x$ by $y$. We need all three for the test.
# At (0, 0):
\D=(0)(0)-(-12)^2=-144<0
? $\D=f_{xx}f_{yy}-(f_{xy})^2$. Put $x=0$ and $y=0$ in.
! (0,0):\;\text{Saddle point}
? $\D<0$ always means a saddle point.
# At (2, 1):
\D=(12)(48)-(-12)^2=432>0,\qquad f_{xx}=12>0
? $\D>0$ and $f_{xx}>0$, so it is a minimum.
f(2,1)=8-24+8=-8
? Put the point in $f$ itself to get the value: $x^3=8$, $-12xy=-24$, $8y^3=8$.
! (2,1):\;\text{Minimum, value }-8
? $\D>0$ and $f_{xx}>0$ together mean minimum.
# There is no local maximum.`);
xq('x-crit', 'maxmin', 'Critical points', r`Find the critical points of the function $f(x,y)=x^3+y^2-2xy+7x-8y+2$, then determine whether they are local minima, local maxima or saddle points`, r`
f_x=3x^2-2y+7=0\quad\to(1)
? Differentiate by $x$ and put it equal to $0$, because the surface is flat at a critical point. $y$ is a number here.
f_y=2y-2x-8=0
? Differentiate by $y$ and put it equal to $0$. $x$ is a number here.
y=x+4\quad\to(2)
? Divide by $2$, then get $y$ alone. We will put it in the other equation.
# Put (2) in (1):
3x^2-2(x+4)+7=0
? Put $x+4$ in place of $y$, so only $x$ is left.
3x^2-2x-1=0
? Open the bracket: $-2x-8$, and $-8+7=-1$.
(3x+1)(x-1)=0
? Factor it. Check by opening it: $3x^2-3x+x-1=3x^2-2x-1$. You can also use the calculator here.
x=-\frac13,\quad x=1
? When two brackets multiply to $0$, one of them is $0$.
\text{Points: }\left(-\frac13,\frac{11}{3}\right),\quad(1,5)
? Put each $x$ in (2): $-\frac13+4=\frac{11}{3}$ and $1+4=5$.
f_{xx}=6x,\qquad f_{yy}=2,\qquad f_{xy}=-2
? Differentiate $f_x$ by $x$, then $f_y$ by $y$, then $f_x$ by $y$. We need all three for the test.
# At the first point:
\D=(-2)(2)-(-2)^2=-8<0
? $\D=f_{xx}f_{yy}-(f_{xy})^2$. Put $x=-\frac13$: $f_{xx}=6\left(-\frac13\right)=-2$.
! \left(-\frac13,\frac{11}{3}\right):\;\text{Saddle point}
? $\D<0$ always means a saddle point.
# At the second point:
\D=(6)(2)-(-2)^2=8>0,\qquad f_{xx}=6>0
? Put $x=1$: $f_{xx}=6$.
f(1,5)=1+25-10+7-40+2=-15
? Put the point in $f$ itself to get the value.
! (1,5):\;\text{Local minimum, value }-15
? $\D>0$ and $f_{xx}>0$ together mean minimum.`);
xq('x-tay', 'taylor', 'Second order Taylor polynomial', r`Find the second order Taylor polynomial for $f(x,y)=e^{x+y}-\sin(xy)$ at $(0,0)$`, r`
f=e^{x+y}-\sin(xy)\qquad\to\quad f(0,0)=1
? $e^0=1$ and $\sin0=0$.
f_x=e^{x+y}-y\cos(xy)\qquad\to\quad f_x(0,0)=1
? $e^{x+y}$ stays the same. $\sin(xy)$ by $x$ gives $y\cos(xy)$. Then put $x=0$ and $y=0$: $1-0=1$.
f_y=e^{x+y}-x\cos(xy)\qquad\to\quad f_y(0,0)=1
? $e^{x+y}$ stays the same. $\sin(xy)$ by $y$ gives $x\cos(xy)$. Then put $x=0$ and $y=0$: $1-0=1$.
f_{xy}=e^{x+y}-\cos(xy)+xy\sin(xy)\qquad\to\quad f_{xy}(0,0)=0
? $f_x$ has $y\cos(xy)$, and $y$ is in both parts, so use the product rule. The value is $1-1+0$.
f_{xx}=e^{x+y}+y^2\sin(xy)\qquad\to\quad f_{xx}(0,0)=1
? Take $f_x$ and differentiate it by $x$ again. $\cos(xy)$ gives $-y\sin(xy)$, and minus times minus is plus.
f_{yy}=e^{x+y}+x^2\sin(xy)\qquad\to\quad f_{yy}(0,0)=1
? Take $f_y$ and differentiate it by $y$ again. $\cos(xy)$ gives $-x\sin(xy)$, and minus times minus is plus.
! f(x,y)\cong1+x+y+\tfrac12x^2+\tfrac12y^2
? $a=0$ and $b=0$, so $(x-a)$ is $x$ and $(y-b)$ is $y$. $f_{xy}=0$, so the $xy$ term disappears.`);

/* ---------- double and triple integrals ---------- */
xq('x-dbl1', 'double', 'Double integral', r`Evaluate the double integral $\int_1^2\!\int_1^x(2x^2y^{-2}+2y)\,dy\,dx$`, r`
=\int_1^2\left[-\frac{2x^2}{y}+y^2\right]_1^xdx
? $y^{-2}$ gives $\frac{y^{-1}}{-1}=-\frac1y$. $x$ is a number here.
=\int_1^2\left[(-2x+x^2)-(-2x^2+1)\right]dx
? Put $y=x$, then subtract what you get with $y=1$.
=\int_1^2(3x^2-2x-1)\,dx
? Open the brackets and put the same letters together: $x^2+2x^2=3x^2$.
=\left[x^3-x^2-x\right]_1^2
? Integrate by $x$: $3x^2$ gives $x^3$, $-2x$ gives $-x^2$, and $-1$ gives $-x$.
=(8-4-2)-(1-1-1)
? Put $x=2$, then $x=1$, and subtract.
=2-(-1)
? $8-4-2=2$, and $1-1-1=-1$.
! =3
? Minus a minus gives plus: $2+1$.`);
xq('x-vol', 'double', 'Volume of a solid', r`Find the volume of the solid region bounded by the surface $f(x,y)=e^{-x^2}$ and the planes $z=0,\;y=0,\;y=x$ and $x=1$`, r`
# In the xy plane: y goes from 0 to x, and x goes from 0 to 1.
V=\int_0^1\int_0^xe^{-x^2}\,dy\,dx
? The height is $z=e^{-x^2}$, added over the base. Use $dy$ first, because $e^{-x^2}$ cannot be integrated by $x$ alone.
=\int_0^1\left[y\,e^{-x^2}\right]_0^xdx
? There is no $y$ in $e^{-x^2}$, so it is a number here. The integral of $1$ by $y$ is $y$.
=\int_0^1x\,e^{-x^2}\,dx
? Put $y=x$, then $y=0$. Now there is an $x$ next to $e^{-x^2}$, and that is what we need.
=-\frac12\left[e^{-x^2}\right]_0^1
? The derivative of $-x^2$ is $-2x$. We have only $x$, so $-\frac12$ comes out.
=-\frac12\left(e^{-1}-1\right)
? Put $x=1$, then $x=0$. $e^0=1$.
! V=\frac12\left(1-\frac1e\right)\cong0.316\text{ cubic units}
? Take the minus into the bracket, so the two terms change places. $e^{-1}=\frac1e$.`, { fig: { reg: 'x1' } });
xq('x-dbl2', 'double', 'Double integral, letter limits', r`Evaluate $\int_1^2\!\int_y^{y^2}dx\,dy$`, r`
=\int_1^2\left[x\right]_y^{y^2}dy
? The inside is $dx$ alone, so it is the integral of $1$, which is $x$.
=\int_1^2(y^2-y)\,dy
? Put $x=y^2$, then $x=y$, and subtract.
=\left[\frac{y^3}{3}-\frac{y^2}{2}\right]_1^2
? Integrate by $y$: add $1$ to the power and divide by it.
=\left(\frac83-2\right)-\left(\frac13-\frac12\right)
? Put $y=2$, then $y=1$, and subtract.
=\frac23+\frac16
? $\frac83-\frac63=\frac23$. And $\frac13-\frac12=-\frac16$, with a minus in front it becomes plus.
! =\frac56
? $\frac46+\frac16=\frac56$.`);
xq('x-tri1', 'triple', 'Triple integral', r`Evaluate $\int_0^1\!\int_0^{x^2}\!\int_0^{xy}(xy+2z)\,dz\,dy\,dx$`, r`
=\int_0^1\int_0^{x^2}\left[xyz+z^2\right]_0^{xy}dy\,dx
? $x$ and $y$ are numbers while you integrate by $z$.
=\int_0^1\int_0^{x^2}2x^2y^2\,dy\,dx
? Put $z=xy$: $xy\cdot xy+(xy)^2=2x^2y^2$.
=\int_0^1\left[\frac{2x^2y^3}{3}\right]_0^{x^2}dx
? Integrate by $y$: $y^2$ gives $\frac{y^3}{3}$, and $2x^2$ is a number.
=\frac23\int_0^1x^8\,dx
? $(x^2)^3=x^6$, and $x^2\cdot x^6=x^8$.
=\frac23\left[\frac{x^9}{9}\right]_0^1
? Integrate by $x$: $x^8$ gives $\frac{x^9}{9}$.
! =\frac{2}{27}
? Put $x=1$: $\frac23\cdot\frac19=\frac{2}{27}$. Put $x=0$: $0$.`);

/* ---------- separation of variables ---------- */
xq('x-sep1', 'separable', 'Separable, initial value problem', r`Solve the initial value problem $\cos x\,(e^{2y}-y)\dd{y}{x}=e^y\sin2x$, $\;y(0)=0$`, r`
\frac{e^{2y}-y}{e^y}\,dy=\frac{\sin2x}{\cos x}\,dx
? Every $y$ with $dy$ and every $x$ with $dx$. So divide by $e^y$ and by $\cos x$.
(e^y-ye^{-y})\,dy=2\sin x\,dx
? $\sin2x=2\sin x\cos x$, so $\cos x$ cancels.
\int e^y\,dy-\int ye^{-y}\,dy=2\int\sin x\,dx
? Now each side has only its own letter, so integrate both sides. The left side has two terms, so split it.
# The second one by parts:
\int ye^{-y}\,dy=-ye^{-y}-e^{-y}
? $u=y$ and $dv=e^{-y}dy$, so $du=dy$ and $v=-e^{-y}$. Then $uv-\int v\,du$.
e^y+ye^{-y}+e^{-y}=-2\cos x+c
? $e^y$ stays. Minus the integral by parts makes both of its terms plus. $\sin x$ gives $-\cos x$.
# Since y = 0 when x = 0:
1+0+1=-2+c
? Put $y=0$ and $x=0$ in, to find $c$. $e^0=1$, the middle term is $0$, and $\cos0=1$.
c=4
? $2=-2+c$, so $c=4$.
! e^y+ye^{-y}+e^{-y}=4-2\cos x
? Put $c=4$ back. $y$ cannot be left alone here, so the answer stays like this.`);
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
M=e^{2y}-y\cos xy
? $M$ is everything multiplied by $dx$.
N=2xe^{2y}-x\cos xy+2y
? $N$ is everything multiplied by $dy$.
\pd{M}{y}=2e^{2y}-\cos xy+xy\sin xy
? $y\cos xy$ has $y$ twice, so use the product rule: $\cos xy-xy\sin xy$. The minus in front changes both signs.
\pd{N}{x}=2e^{2y}-\cos xy+xy\sin xy
? $y$ is a number here. $2xe^{2y}$ gives $2e^{2y}$, and $2y$ gives $0$.<br>For $x\cos xy$ use the product rule: $(\text{der first})(\text{second})+(\text{der second})(\text{first})=\cos xy-xy\sin xy$. The minus in front changes both signs.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so the formula works.
# Terms of N free from x: 2y
\int(e^{2y}-y\cos xy)\,dx+\int2y\,dy=c
? Use the formula $\int M\,dx+\int N\,dy=c$. In the second integral, take only the terms of $N$ that have no $x$.
! xe^{2y}-\sin xy+y^2=c
? The integral of $y\cos xy$ by $x$ is $y\cdot\frac{\sin xy}{y}=\sin xy$.`);
xq('x-ex2', 'exact', 'Exact or not', r`Determine whether the following differential equation is exact or not exact and find the general solution: $(ye^{2x}+8)\,dx=\left(\frac12e^{2x}-7y\right)dy$`, r`
# First test it exactly as it is printed. Move everything to one side:
(ye^{2x}+8)\,dx-\left(\frac12e^{2x}-7y\right)dy=0
? Move the right side to the left, so its sign changes. The form must be $M\,dx+N\,dy=0$.
M=ye^{2x}+8,\qquad N=-\frac12e^{2x}+7y
? $M$ is everything multiplied by $dx$. $N$ is everything multiplied by $dy$, and the minus outside goes into both terms.
\pd{M}{y}=e^{2x},\qquad\pd{N}{x}=-e^{2x}
? $N$ takes the minus when it moves to the left side.
! \pd{M}{y}\ne\pd{N}{x}\qquad\text{As printed, it is not exact.}
? One is $+e^{2x}$ and the other is $-e^{2x}$, so they are not equal.
# Only the sign is different, so the paper most likely has a printing mistake. With this sign it is exact:
(ye^{2x}+8)\,dx+\left(\frac12e^{2x}-7y\right)dy=0
? Only the sign between the two parts changed.
M=ye^{2x}+8,\qquad N=\frac12e^{2x}-7y
? Now there is no minus outside, so $N$ is the bracket as it is.
\pd{M}{y}=e^{2x},\qquad\pd{N}{x}=e^{2x}
? $M$ by $y$: $ye^{2x}$ gives $e^{2x}$. $N$ by $x$: $\frac12e^{2x}$ gives $\frac12\cdot2e^{2x}=e^{2x}$.
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
? They are equal, so the formula works.
# Terms of N free from x: −7y
\int(ye^{2x}+8)\,dx+\int-7y\,dy=c
? Use the formula $\int M\,dx+\int N\,dy=c$. In the second integral, take only the terms of $N$ that have no $x$.
! \frac12ye^{2x}+8x-\frac72y^2=c
? First integral, with $y$ as a number: $e^{2x}$ gives $\frac12e^{2x}$, and $8$ gives $8x$.<br>Second integral: $-7y$ gives $-\frac72y^2$.
# In an exam: write the test, then ask about the sign.
? The printed one has no simple general solution. This is why it looks like a mistake in the paper.`);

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
