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
! D=\{(x,y):x\le y^2\}
# Draw x = y² as a solid curve and shade the side of (−1, 0).
? Solid, because $\ge$ includes the curve.<br>Test $(-1,0)$: $0-(-1)=1\ge0$, so this side works.`, { fig: { d: 'x1' } });
xq('x-dom2', 'domain', 'Domain, logarithm over a fraction', r`Find and sketch the domain of $f(x,y)=\frac{\ln(x+y+1)}{y-x}$`, r`
# Logarithm:
x+y+1>0
? $\ln$ accepts only positive numbers.
x+y>-1
# Denominator:
y-x\ne0
? You can never divide by $0$.
y\ne x
! D=\{(x,y):x+y>-1,\;y\ne x\}
# Both lines are dashed. Shade the side of (0, 1).
? Dashed, because $>$ and $\ne$ do not include the line.<br>Test $(0,1)$: $0+1>-1$, so this side works.`, { fig: { d: 'x2' } });
xq('x-dom3', 'domain', 'Domain, cosine of a fraction', r`Find the domain of $f(x,y)=\cos\left(\frac{x}{y-5}\right)$`, r`
# Cosine accepts everything, but the fraction inside does not.
y-5\ne0
? You can never divide by $0$.
y\ne5
! D=\{(x,y):y\ne5\}`, { fig: { d: 'x3' } });
xq('x-dom4', 'domain', 'Domain, root of a fraction', r`Find the domain of $f(x,y)=\sqrt{\frac{x+y}{x-y}}$`, r`
\frac{x+y}{x-y}\ge0,\qquad x-y\ne0
? Under the root: $0$ or positive. The denominator: never $0$.
# The fraction is positive when the top and the bottom have the same sign.
# Case 1, both positive:
x+y\ge0\quad\text{and}\quad x-y>0
# Case 2, both negative:
x+y\le0\quad\text{and}\quad x-y<0
! D=\left\{(x,y):\frac{x+y}{x-y}\ge0,\;x\ne y\right\}
? $x+y$ may be $0$ because it is on top. $x-y$ may not.`, { fig: { d: 'x4' } });
xq('x-dom5', 'domain', 'Domain, logarithm', r`Find and sketch the domain of $f(x,y)=\ln(x-y^2)$`, r`
x-y^2>0
? It is inside $\ln$, so it must be positive.
x>y^2
! D=\{(x,y):x>y^2\}
# Draw x = y² as a dashed curve and shade the side of (1, 0).`, { fig: { d: 'x5' } });
xq('x-dom6', 'domain', 'Domain, outside a circle', r`Find and sketch the domain of $f(x,y)=\sqrt{x^2+y^2-4}$`, r`
x^2+y^2-4\ge0
? It is under the root, so it must be $0$ or positive.
x^2+y^2\ge4
! D=\{(x,y):x^2+y^2\ge4\}
# Draw a solid circle of radius 2 and shade outside it.
? $4=2^2$, so the radius is $2$.`, { fig: { d: 'x6' } });
xq('x-dom7', 'domain', 'Domain, inside a circle', r`Find and sketch the domain of $f(x,y)=\sqrt{9-x^2-y^2}$`, r`
9-x^2-y^2\ge0
? It is under the root, so it must be $0$ or positive.
-x^2-y^2\ge-9
x^2+y^2\le9
? Multiply both sides by $-1$. This flips $\ge$ to $\le$.
! D=\{(x,y):x^2+y^2\le9\}
# Draw a solid circle of radius 3 and shade inside it.`, { fig: { d: 'x7' } });
xq('x-dom8', 'domain', 'Domain, inside an ellipse', r`Find the domain of $F(x,y)=\ln(9-x^2-9y^2)$`, r`
9-x^2-9y^2>0
? It is inside $\ln$, so it must be positive.
x^2+9y^2<9
\frac{x^2}{9}+y^2<1
? Divide by $9$. This is an ellipse: $3$ on the $x$ axis and $1$ on the $y$ axis.
! D=\left\{(x,y):\frac{x^2}{9}+y^2<1\right\}`, { fig: { d: 'x8' } });
xq('x-lim1', 'limits', 'Limit that does not exist', r`Show that $\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ does not exist`, r`
# Let y = mx:
\lim_{x\to0}\frac{x^2-(mx)^2}{x^2+(mx)^2}
? $y=mx$ is a line through $(0,0)$. Each $m$ is another direction.
=\lim_{x\to0}\frac{x^2(1-m^2)}{x^2(1+m^2)}
=\frac{1-m^2}{1+m^2}
# The value changes with m.
? $m=0$ gives $1$, but $m=1$ gives $0$. A limit must be one number.
! \text{The limit does not exist}`);
xq('x-lim2', 'limits', 'Limit with roots', r`Evaluate $\lim_{(x,y)\to(0,0)}\frac{x^2-xy}{\sqrt x-\sqrt y}$, $\;x\ne y$`, r`
=\lim_{(x,y)\to(0,0)}\frac{x(x-y)}{\sqrt x-\sqrt y}
? The point gives $\frac00$, so factor. Take $x$ out.
=\lim_{(x,y)\to(0,0)}\frac{x(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)}{\sqrt x-\sqrt y}
? $x-y=(\sqrt x)^2-(\sqrt y)^2$, a difference of squares.
=\lim_{(x,y)\to(0,0)}x(\sqrt x+\sqrt y)
=0(0+0)
! =0`);
xq('x-lim3', 'limits', 'Limit, factor and cancel', r`Evaluate $\lim_{(x,y)\to(1,1)}\frac{2x^2-xy-y^2}{x^2-y^2}$`, r`
=\lim_{(x,y)\to(1,1)}\frac{(2x+y)(x-y)}{(x+y)(x-y)}
? The point gives $\frac00$, so factor.<br>Check the top: $2x^2-2xy+xy-y^2=2x^2-xy-y^2$.
=\lim_{(x,y)\to(1,1)}\frac{2x+y}{x+y}
=\frac{2+1}{1+1}
! =\frac32`);

/* ---------- partial derivatives ---------- */
xq('x-def1', 'partial', 'Partial derivatives from the definition', r`Using the basic definition of partial derivative, find $\pd{f}{x}$ and $\pd{f}{y}$ for $f(x,y)=xy^2+yx^2+5$`, r`
\pd{f}{x}=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+y(x+\Delta x)^2+5-(xy^2+yx^2+5)}{\Delta x}
? Put $x+\Delta x$ in place of every $x$, then subtract $f$.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? Every term without $\Delta x$ cancels. Now you can divide by $\Delta x$.
=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)
! \pd{f}{x}=y^2+2xy
\pd{f}{y}=\lim_{\Delta y\to0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}
=\lim_{\Delta y\to0}\frac{x(y+\Delta y)^2+(y+\Delta y)x^2+5-(xy^2+yx^2+5)}{\Delta y}
=\lim_{\Delta y\to0}\frac{2xy\,\Delta y+x(\Delta y)^2+x^2\,\Delta y}{\Delta y}
=\lim_{\Delta y\to0}(2xy+x\,\Delta y+x^2)
! \pd{f}{y}=2xy+x^2`);
xq('x-def2', 'partial', 'Partial derivative from the definition', r`Using the definition of partial derivative, find $f_x$ for $f(x,y)=xy^2+x^2y+4$`, r`
f_x=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}
=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+(x+\Delta x)^2y+4-(xy^2+x^2y+4)}{\Delta x}
? Put $x+\Delta x$ in place of every $x$, then subtract $f$.
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
? Every term without $\Delta x$ cancels. Now you can divide by $\Delta x$.
=\lim_{\Delta x\to0}(y^2+2xy+y\,\Delta x)
! f_x=y^2+2xy`);
xq('x-def3', 'second', 'Mixed derivative from the definition', r`Using the definition of partial derivative, find $f_{xy}$ for $f(x,y)=xy^2+x^2y+4$`, r`
# First find f_x:
f_x=\lim_{\Delta x\to0}\frac{(x+\Delta x)y^2+(x+\Delta x)^2y+4-(xy^2+x^2y+4)}{\Delta x}
=\lim_{\Delta x\to0}\frac{y^2\,\Delta x+2xy\,\Delta x+y(\Delta x)^2}{\Delta x}
f_x=y^2+2xy
? Divide by $\Delta x$, then $\Delta x$ goes to $0$.
# Now use the definition again on f_x, with y:
f_{xy}=\lim_{\Delta y\to0}\frac{(y+\Delta y)^2+2x(y+\Delta y)-(y^2+2xy)}{\Delta y}
? $f_{xy}$ means $f_x$ differentiated by $y$. So put $y+\Delta y$ in $f_x$.
=\lim_{\Delta y\to0}\frac{2y\,\Delta y+(\Delta y)^2+2x\,\Delta y}{\Delta y}
=\lim_{\Delta y\to0}(2y+\Delta y+2x)
! f_{xy}=2y+2x`);
xq('x-def4', 'second', 'Mixed derivative from the definition', r`Using the definition of partial derivative, find $f_{xy}$ for $f(x,y)=x^2y^2+3$`, r`
# First find f_x:
f_x=\lim_{\Delta x\to0}\frac{(x+\Delta x)^2y^2+3-(x^2y^2+3)}{\Delta x}
=\lim_{\Delta x\to0}\frac{2x\,\Delta x\,y^2+(\Delta x)^2y^2}{\Delta x}
f_x=2xy^2
? Divide by $\Delta x$, then $\Delta x$ goes to $0$.
# Now use the definition again on f_x, with y:
f_{xy}=\lim_{\Delta y\to0}\frac{2x(y+\Delta y)^2-2xy^2}{\Delta y}
? $f_{xy}$ means $f_x$ differentiated by $y$. So put $y+\Delta y$ in $f_x$.
=\lim_{\Delta y\to0}\frac{4xy\,\Delta y+2x(\Delta y)^2}{\Delta y}
=\lim_{\Delta y\to0}(4xy+2x\,\Delta y)
! f_{xy}=4xy`);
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
\pds{u}{x}=e^x\sin y\quad\to(1)
? $e^x$ does not change when you differentiate it, and $\sin y$ is a number here.
\pd{u}{y}=e^x\cos y
\pds{u}{y}=-e^x\sin y\quad\to(2)
? $\sin y$ gives $\cos y$, then $\cos y$ gives $-\sin y$.
# Add (1) and (2):
\pds{u}{x}+\pds{u}{y}=e^x\sin y-e^x\sin y
! \pds{u}{x}+\pds{u}{y}=0
# So u is a solution of Laplace's equation.`);
xq('x-sec', 'second', 'Second partial derivatives', r`Find the second partial derivatives $\pds{z}{x},\;\pds{z}{y},\;\pdm{z}{x}{y}$ for $z(x,y)=\sin(2x+4y)$`, r`
\pd{z}{x}=2\cos(2x+4y)
? The derivative of the inside $2x+4y$ by $x$ is $2$.
\pd{z}{y}=4\cos(2x+4y)
? By $y$ the inside gives $4$.
! \pds{z}{x}=-4\sin(2x+4y)
! \pds{z}{y}=-16\sin(2x+4y)
! \pdm{z}{x}{y}=-8\sin(2x+4y)
? Take $\pd{z}{y}=4\cos(2x+4y)$ and differentiate it by $x$: $4\times2=8$.`);
xq('x-sinxy', 'partial', 'Show that, with $\\sin xy$', r`If $z=\sin xy$, show that $\frac1y\pd{z}{x}=\frac1x\pd{z}{y}$`, r`
\pd{z}{x}=y\cos xy
? $y$ is a number here. The inside $xy$ by $x$ gives $y$.
\frac1y\pd{z}{x}=\cos xy\quad\to(1)
\pd{z}{y}=x\cos xy
\frac1x\pd{z}{y}=\cos xy\quad\to(2)
# From (1) and (2):
! \frac1y\pd{z}{x}=\frac1x\pd{z}{y}`);
xq('x-sinxy2', 'second', 'Prove that, with $\\sin xy$', r`If $z=\sin xy$, prove that $\frac1y\pd{z}{x}=\frac1x\pd{z}{y}$ and $z_{xy}-z_{yx}=0$`, r`
z_x=y\cos xy
\frac1yz_x=\cos xy\quad\to(1)
z_y=x\cos xy
\frac1xz_y=\cos xy\quad\to(2)
# From (1) and (2):
! \frac1y\pd{z}{x}=\frac1x\pd{z}{y}
# For the second part:
z_{xy}=\cos xy-xy\sin xy
? Differentiate $z_x=y\cos xy$ by $y$. It has $y$ twice, so use the product rule.
z_{yx}=\cos xy-xy\sin xy
? Differentiate $z_y=x\cos xy$ by $x$, also with the product rule.
! z_{xy}-z_{yx}=0`);
xq('x-wave', 'second', 'Show that it is a solution', r`Show that the function $U(x,y)=\sin(ay)\cos(x)$ is a solution to $\pds{U}{y}-a^2\pds{U}{x}=0$`, r`
\pd{U}{y}=a\cos(ay)\cos x
\pds{U}{y}=-a^2\sin(ay)\cos x\quad\to(1)
? Every derivative by $y$ brings out one $a$.
\pd{U}{x}=-\sin(ay)\sin x
\pds{U}{x}=-\sin(ay)\cos x\quad\to(2)
# Put (1) and (2) in the equation:
\pds{U}{y}-a^2\pds{U}{x}=-a^2\sin(ay)\cos x+a^2\sin(ay)\cos x
! \pds{U}{y}-a^2\pds{U}{x}=0`);

/* ---------- chain rule ---------- */
xq('x-ch1', 'chain', 'Chain rule with $s$ and $t$', r`Use the chain rule to find $\pd{z}{t},\;\pd{z}{s}$ where $z(x,y)=\sin^{-1}(x+y)$, $\;x=s+t$, $\;y=s-t$. (The paper writes arcsin.)`, r`
\pd{z}{x}=\pd{z}{y}=\frac{1}{\sqrt{1-(x+y)^2}}
? The rule is $\frac{u'}{\sqrt{1-u^2}}$ with $u=x+y$. The derivative of $u$ is $1$ by $x$ and by $y$.
\pd{x}{t}=1,\qquad\pd{y}{t}=-1,\qquad\pd{x}{s}=1,\qquad\pd{y}{s}=1
\pd{z}{t}=\pd{z}{x}\pd{x}{t}+\pd{z}{y}\pd{y}{t}
=\frac{1}{\sqrt{1-(x+y)^2}}(1)+\frac{1}{\sqrt{1-(x+y)^2}}(-1)
! \pd{z}{t}=0
\pd{z}{s}=\pd{z}{x}\pd{x}{s}+\pd{z}{y}\pd{y}{s}
=\frac{2}{\sqrt{1-(x+y)^2}}
x+y=(s+t)+(s-t)=2s
? $t$ cancels. This is also why $\pd{z}{t}=0$.
! \pd{z}{s}=\frac{2}{\sqrt{1-4s^2}}`, { fig: { tree: 'z:x,y:s,t' } });
xq('x-ch2', 'chain', 'Chain rule with $u$ and $v$', r`If $z=u^2-v^2$, $\;u=x\cos y$ and $v=x\sin y$, find $\pd{z}{x}$ and $\pd{z}{y}$`, r`
\pd{z}{u}=2u,\qquad\pd{z}{v}=-2v
\pd{u}{x}=\cos y,\qquad\pd{v}{x}=\sin y
\pd{u}{y}=-x\sin y,\qquad\pd{v}{y}=x\cos y
\pd{z}{x}=\pd{z}{u}\pd{u}{x}+\pd{z}{v}\pd{v}{x}
=2u\cos y-2v\sin y
=2x\cos^2y-2x\sin^2y
? Put $u=x\cos y$ and $v=x\sin y$ back.
! \pd{z}{x}=2x\cos2y
? $\cos^2y-\sin^2y=\cos2y$.
\pd{z}{y}=\pd{z}{u}\pd{u}{y}+\pd{z}{v}\pd{v}{y}
=2u(-x\sin y)-2v(x\cos y)
=-2x^2\sin y\cos y-2x^2\sin y\cos y
=-4x^2\sin y\cos y
! \pd{z}{y}=-2x^2\sin2y
? $2\sin y\cos y=\sin2y$.`, { fig: { tree: 'z:u,v:x,y' } });
xq('x-ch3', 'chain', 'Chain rule at a point', r`Find $\pd{z}{u}$ and $\pd{z}{v}$ if $z=4e^x\ln y$, $\;x=\ln(u\cos v)$, $\;y=u\sin v$ at $(u,v)=\left(2,\frac\pi4\right)$`, r`
# First the values of x and y at the point:
e^x=u\cos v=2\cdot\frac{1}{\sqrt2}=\sqrt2
? $x=\ln(u\cos v)$, so $e^x=u\cos v$. You do not need $x$ itself.
y=u\sin v=2\cdot\frac{1}{\sqrt2}=\sqrt2
\pd{z}{x}=4e^x\ln y=4\sqrt2\,\ln\sqrt2=2\sqrt2\,\ln2
? $\ln\sqrt2=\frac12\ln2$.
\pd{z}{y}=\frac{4e^x}{y}=\frac{4\sqrt2}{\sqrt2}=4
\pd{x}{u}=\frac{\cos v}{u\cos v}=\frac1u=\frac12
\pd{y}{u}=\sin v=\frac{1}{\sqrt2}
\pd{x}{v}=\frac{-u\sin v}{u\cos v}=-\tan v=-1
\pd{y}{v}=u\cos v=\sqrt2
\pd{z}{u}=\pd{z}{x}\pd{x}{u}+\pd{z}{y}\pd{y}{u}
=2\sqrt2\,\ln2\cdot\frac12+4\cdot\frac{1}{\sqrt2}
! \pd{z}{u}=\sqrt2\,\ln2+2\sqrt2\cong3.81
? $\frac{4}{\sqrt2}=2\sqrt2$.
\pd{z}{v}=\pd{z}{x}\pd{x}{v}+\pd{z}{y}\pd{y}{v}
=2\sqrt2\,\ln2\,(-1)+4\sqrt2
! \pd{z}{v}=4\sqrt2-2\sqrt2\,\ln2\cong3.70`, { fig: { tree: 'z:x,y:u,v' } });
xq('x-ch4', 'chain', 'Chain rule with three letters', r`Let $w=x^2y+y^2z^3$, where $x=r\cos s$, $\;y=r\sin s$ and $z=re^s$. Find the value of $\pd{w}{s}$ when $r=1$ and $s=0$`, r`
# First the values of x, y and z:
x=1\cos0=1,\qquad y=1\sin0=0,\qquad z=1e^0=1
\pd{w}{x}=2xy=0
\pd{w}{y}=x^2+2yz^3=1
\pd{w}{z}=3y^2z^2=0
? Put $x=1$, $y=0$, $z=1$ in each one.
\pd{x}{s}=-r\sin s=0
\pd{y}{s}=r\cos s=1
\pd{z}{s}=re^s=1
\pd{w}{s}=\pd{w}{x}\pd{x}{s}+\pd{w}{y}\pd{y}{s}+\pd{w}{z}\pd{z}{s}
=(0)(0)+(1)(1)+(0)(1)
! \pd{w}{s}=1`, { fig: { tree: 'w:x,y,z:r,s' } });
xq('x-W', 'chain', 'Function of two brackets', r`If $W=f(x^2-y^2,\;y^2-x^2)$ and $f$ is differentiable, show that $W$ satisfies the equation $y\pd{W}{x}+x\pd{W}{y}=0$`, r`
# Let:
r=x^2-y^2,\qquad s=y^2-x^2
W=f(r,s)
? You do not know $f$, so give each bracket a name and use the chain rule.
\pd{r}{x}=2x,\qquad\pd{s}{x}=-2x
\pd{r}{y}=-2y,\qquad\pd{s}{y}=2y
\pd{W}{x}=2x\pd{W}{r}-2x\pd{W}{s}
y\pd{W}{x}=2xy\pd{W}{r}-2xy\pd{W}{s}\quad\to(1)
\pd{W}{y}=-2y\pd{W}{r}+2y\pd{W}{s}
x\pd{W}{y}=-2xy\pd{W}{r}+2xy\pd{W}{s}\quad\to(2)
# Add (1) and (2):
! y\pd{W}{x}+x\pd{W}{y}=0`, { fig: { tree: 'W:r,s:x,y' } });
xq('x-tot1', 'chain', 'Total derivative', r`If $F(x,y)=x^2+y^2$, $\;x=e^t$, $\;y=e^{-t}$, find $\dd{F}{t}$ at $t=0$`, r`
\dd{F}{t}=\pd{F}{x}\dd{x}{t}+\pd{F}{y}\dd{y}{t}
=2x\,e^t+2y\,(-e^{-t})
# At t = 0:
x=e^0=1,\qquad y=e^0=1
\dd{F}{t}=2(1)(1)-2(1)(1)
! \dd{F}{t}=0`, { fig: { tree: 'F:x,y:t' } });
xq('x-tot2', 'chain', 'Total derivative, three letters', r`By using the chain rule, find $\dd{w}{t}$ where $w=\ln(x^2+y^2+z^2)$, $\;x=\cos t$, $\;y=\sin t$, $\;z=4\sqrt t$, at $t=3$`, r`
\dd{w}{t}=\pd{w}{x}\dd{x}{t}+\pd{w}{y}\dd{y}{t}+\pd{w}{z}\dd{z}{t}
=\frac{2x(-\sin t)+2y(\cos t)+2z\left(\frac{2}{\sqrt t}\right)}{x^2+y^2+z^2}
? The derivative of $\ln$ is the derivative of the inside over the inside. And $4\sqrt t$ gives $\frac{4}{2\sqrt t}=\frac{2}{\sqrt t}$.
2x(-\sin t)+2y\cos t=-2\cos t\sin t+2\sin t\cos t=0
2z\cdot\frac{2}{\sqrt t}=8\sqrt t\cdot\frac{2}{\sqrt t}=16
x^2+y^2+z^2=\cos^2t+\sin^2t+16t=1+16t
\dd{w}{t}=\frac{16}{1+16t}
# At t = 3:
! \dd{w}{t}=\frac{16}{49}`, { fig: { tree: 'w:x,y,z:t' } });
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
y=\frac{x^2}{4}\quad\to(1)
f_y=-12x+24y^2=0
x=2y^2\quad\to(2)
# Put (1) in (2):
x=2\left(\frac{x^2}{4}\right)^2=\frac{x^4}{8}
x(x^3-8)=0
x=0,\;2
? $x^3=8$ gives $x=2$.
\text{Points: }(0,0),\quad(2,1)
? Put each $x$ in (1) to get its $y$.
f_{xx}=6x,\qquad f_{yy}=48y,\qquad f_{xy}=-12
# At (0, 0):
\D=(0)(0)-(-12)^2=-144<0
! (0,0):\;\text{Saddle point}
# At (2, 1):
\D=(12)(48)-(-12)^2=432>0,\qquad f_{xx}=12>0
? $\D>0$ and $f_{xx}>0$, so it is a minimum.
f(2,1)=8-24+8=-8
! (2,1):\;\text{Minimum, value }-8
# There is no local maximum.`);
xq('x-crit', 'maxmin', 'Critical points', r`Find the critical points of the function $f(x,y)=x^3+y^2-2xy+7x-8y+2$, then determine whether they are local minima, local maxima or saddle points`, r`
f_x=3x^2-2y+7=0\quad\to(1)
f_y=2y-2x-8=0
y=x+4\quad\to(2)
# Put (2) in (1):
3x^2-2(x+4)+7=0
3x^2-2x-1=0
(3x+1)(x-1)=0
x=-\frac13,\quad x=1
\text{Points: }\left(-\frac13,\frac{11}{3}\right),\quad(1,5)
? Put each $x$ in (2): $-\frac13+4=\frac{11}{3}$ and $1+4=5$.
f_{xx}=6x,\qquad f_{yy}=2,\qquad f_{xy}=-2
# At the first point:
\D=(-2)(2)-(-2)^2=-8<0
! \left(-\frac13,\frac{11}{3}\right):\;\text{Saddle point}
# At the second point:
\D=(6)(2)-(-2)^2=8>0,\qquad f_{xx}=6>0
f(1,5)=1+25-10+7-40+2=-15
! (1,5):\;\text{Local minimum, value }-15`);
xq('x-ext1', 'maxmin', 'Relative extrema', r`Find the relative extrema of $g(x,y)=4x^2+9y^2+8x-36y+24$ and determine if they are local maximum, local minimum or saddle point`, r`
g_x=8x+8=0
x=-1
g_y=18y-36=0
y=2
\text{Point: }(-1,2)
g_{xx}=8,\qquad g_{yy}=18,\qquad g_{xy}=0
\D=(8)(18)-0^2=144>0,\qquad g_{xx}=8>0
? $\D>0$ and $g_{xx}>0$, so it is a minimum.
g(-1,2)=4+36-8-72+24=-16
! (-1,2):\;\text{Local minimum, value }-16`);
xq('x-ext2', 'maxmin', 'Relative extrema', r`Find the relative extrema of $f(x,y)=x^2+xy+2y^2-5x-6y$ and determine if they are local maximum, local minimum or saddle point`, r`
f_x=2x+y-5=0
y=5-2x\quad\to(1)
f_y=x+4y-6=0\quad\to(2)
# Put (1) in (2):
x+4(5-2x)-6=0
-7x+14=0
x=2,\qquad y=1
f_{xx}=2,\qquad f_{yy}=4,\qquad f_{xy}=1
\D=(2)(4)-(1)^2=7>0,\qquad f_{xx}=2>0
? $\D>0$ and $f_{xx}>0$, so it is a minimum.
f(2,1)=4+2+2-10-6=-8
! (2,1):\;\text{Local minimum, value }-8`);
xq('x-tay', 'taylor', 'Second order Taylor polynomial', r`Find the second order Taylor polynomial for $f(x,y)=e^{x+y}-\sin(xy)$ at $(0,0)$`, r`
f=e^{x+y}-\sin(xy)\qquad\to\quad f(0,0)=1
? $e^0=1$ and $\sin0=0$.
f_x=e^{x+y}-y\cos(xy)\qquad\to\quad f_x(0,0)=1
f_y=e^{x+y}-x\cos(xy)\qquad\to\quad f_y(0,0)=1
f_{xy}=e^{x+y}-\cos(xy)+xy\sin(xy)\qquad\to\quad f_{xy}(0,0)=0
? $f_x$ has $y\cos(xy)$, and $y$ is in both parts, so use the product rule. The value is $1-1+0$.
f_{xx}=e^{x+y}+y^2\sin(xy)\qquad\to\quad f_{xx}(0,0)=1
f_{yy}=e^{x+y}+x^2\sin(xy)\qquad\to\quad f_{yy}(0,0)=1
! f(x,y)\cong1+x+y+\tfrac12x^2+\tfrac12y^2
? $a=0$ and $b=0$, so $(x-a)$ is $x$ and $(y-b)$ is $y$. $f_{xy}=0$, so the $xy$ term disappears.`);

/* ---------- double and triple integrals ---------- */
xq('x-dbl1', 'double', 'Double integral', r`Evaluate the double integral $\int_1^2\!\int_1^x(2x^2y^{-2}+2y)\,dy\,dx$`, r`
=\int_1^2\left[-\frac{2x^2}{y}+y^2\right]_1^xdx
? $y^{-2}$ gives $\frac{y^{-1}}{-1}=-\frac1y$. $x$ is a number here.
=\int_1^2\left[(-2x+x^2)-(-2x^2+1)\right]dx
? Put $y=x$, then subtract what you get with $y=1$.
=\int_1^2(3x^2-2x-1)\,dx
=\left[x^3-x^2-x\right]_1^2
=(8-4-2)-(1-1-1)
=2-(-1)
! =3`);
xq('x-vol', 'double', 'Volume of a solid', r`Find the volume of the solid region bounded by the surface $f(x,y)=e^{-x^2}$ and the planes $z=0,\;y=0,\;y=x$ and $x=1$`, r`
# In the xy plane: y goes from 0 to x, and x goes from 0 to 1.
V=\int_0^1\int_0^xe^{-x^2}\,dy\,dx
? The height is $z=e^{-x^2}$, added over the base. Use $dy$ first, because $e^{-x^2}$ cannot be integrated by $x$ alone.
=\int_0^1\left[y\,e^{-x^2}\right]_0^xdx
=\int_0^1x\,e^{-x^2}\,dx
=-\frac12\left[e^{-x^2}\right]_0^1
? The derivative of $-x^2$ is $-2x$. We have only $x$, so $-\frac12$ comes out.
=-\frac12\left(e^{-1}-1\right)
! V=\frac12\left(1-\frac1e\right)\cong0.316\text{ cubic units}`, { fig: { reg: 'x1' } });
xq('x-dbl2', 'double', 'Double integral, letter limits', r`Evaluate $\int_1^2\!\int_y^{y^2}dx\,dy$`, r`
=\int_1^2\left[x\right]_y^{y^2}dy
? The inside is $dx$ alone, so it is the integral of $1$, which is $x$.
=\int_1^2(y^2-y)\,dy
=\left[\frac{y^3}{3}-\frac{y^2}{2}\right]_1^2
=\left(\frac83-2\right)-\left(\frac13-\frac12\right)
=\frac23+\frac16
! =\frac56`);
xq('x-area1', 'double', 'Area between two curves', r`Find the area of the region $R$ bounded by $y=1-x^2$ and $y=x^2-3$`, r`
# Where the curves meet:
1-x^2=x^2-3
2x^2=4
x=\pm\sqrt2
A=\int_{-\sqrt2}^{\sqrt2}\int_{x^2-3}^{1-x^2}dy\,dx
? $y$ goes from the lower curve up to the upper curve.
=\int_{-\sqrt2}^{\sqrt2}(4-2x^2)\,dx
? $(1-x^2)-(x^2-3)=4-2x^2$.
=\left[4x-\frac{2x^3}{3}\right]_{-\sqrt2}^{\sqrt2}
=2\left(4\sqrt2-\frac{4\sqrt2}{3}\right)
? $(\sqrt2)^3=2\sqrt2$. The two sides are equal, so take one side and multiply by $2$.
! A=\frac{16\sqrt2}{3}\cong7.54\text{ square units}`, { need: 'area', fig: { reg: 'x2' } });
xq('x-area2', 'double', 'Area above a line', r`Find the area of the region that lies below the parabola $y=6x-x^2$, above the $x$ axis and above the line $2y+5x=15$`, r`
# The line:
y=\frac{15-5x}{2}
# Where the line meets the parabola:
6x-x^2=\frac{15-5x}{2}
2x^2-17x+15=0
(2x-15)(x-1)=0
x=1
? $x=\frac{15}{2}$ is under the $x$ axis, so it is not used.
# The line meets the x axis at x = 3, and the parabola at x = 6.
? Line: $15-5x=0$ gives $x=3$. Parabola: $6x-x^2=0$ gives $x=6$.
A=\int_1^3\int_{\frac{15-5x}{2}}^{6x-x^2}dy\,dx+\int_3^6\int_0^{6x-x^2}dy\,dx
? From $1$ to $3$ the bottom is the line. From $3$ to $6$ the bottom is the $x$ axis.
=\int_1^3\left(\frac{17x}{2}-x^2-\frac{15}{2}\right)dx+\int_3^6(6x-x^2)\,dx
=\left[\frac{17x^2}{4}-\frac{x^3}{3}-\frac{15x}{2}\right]_1^3+\left[3x^2-\frac{x^3}{3}\right]_3^6
=\frac{31}{3}+18
! A=\frac{85}{3}\cong28.33\text{ square units}`, { need: 'area', fig: { reg: 'x3' } });
xq('x-tri1', 'triple', 'Triple integral', r`Evaluate $\int_0^1\!\int_0^{x^2}\!\int_0^{xy}(xy+2z)\,dz\,dy\,dx$`, r`
=\int_0^1\int_0^{x^2}\left[xyz+z^2\right]_0^{xy}dy\,dx
? $x$ and $y$ are numbers while you integrate by $z$.
=\int_0^1\int_0^{x^2}2x^2y^2\,dy\,dx
? Put $z=xy$: $xy\cdot xy+(xy)^2=2x^2y^2$.
=\int_0^1\left[\frac{2x^2y^3}{3}\right]_0^{x^2}dx
=\frac23\int_0^1x^8\,dx
? $(x^2)^3=x^6$, and $x^2\cdot x^6=x^8$.
=\frac23\left[\frac{x^9}{9}\right]_0^1
! =\frac{2}{27}`);
xq('x-tri2', 'triple', 'Triple integral', r`Evaluate $\int_0^1\!\int_0^{z^2}\!\int_0^3y\cos(z^5)\,dx\,dy\,dz$`, r`
=\int_0^1\int_0^{z^2}y\cos(z^5)\left[x\right]_0^3dy\,dz
? The inside is $dx$, and there is no $x$ in the function.
=3\int_0^1\int_0^{z^2}y\cos(z^5)\,dy\,dz
=3\int_0^1\cos(z^5)\left[\frac{y^2}{2}\right]_0^{z^2}dz
=\frac32\int_0^1z^4\cos(z^5)\,dz
? $(z^2)^2=z^4$. This is what makes the last integral possible.
=\frac32\cdot\frac15\left[\sin(z^5)\right]_0^1
? The derivative of $z^5$ is $5z^4$, so divide by $5$.
! =\frac{3}{10}\sin1\cong0.252`);
xq('x-ell', 'double', 'Volume of an ellipsoid', r`Find the volume of the ellipsoid given by $4x^2+4y^2+z^2=16$`, r`
z=\pm\sqrt{16-4x^2-4y^2}
# At z = 0 the base is a circle:
x^2+y^2=4
V=2\iint\sqrt{16-4x^2-4y^2}\,dA
? The upper half and the lower half are equal, so take one and multiply by $2$.
# Polar, because the base is a circle:
x^2+y^2=r^2,\qquad dA=r\,dr\,d\theta
V=2\int_0^{2\pi}\int_0^2\sqrt{16-4r^2}\;r\,dr\,d\theta
=2\int_0^{2\pi}\left[-\frac{1}{12}(16-4r^2)^{\frac32}\right]_0^2d\theta
? The derivative of $16-4r^2$ is $-8r$, so you get $-\frac18\cdot\frac23=-\frac{1}{12}$.
=2\int_0^{2\pi}\frac{64}{12}\,d\theta
? $16^{\frac32}=64$.
=2\cdot\frac{16}{3}\cdot2\pi
! V=\frac{64\pi}{3}\cong67.02\text{ cubic units}
? Check with $\frac43\pi abc$: $a=2$, $b=2$, $c=4$ gives the same.`, { need: 'area' });

/* ---------- separation of variables ---------- */
xq('x-sep1', 'separable', 'Separable, initial value problem', r`Solve the initial value problem $\cos x\,(e^{2y}-y)\dd{y}{x}=e^y\sin2x$, $\;y(0)=0$`, r`
\frac{e^{2y}-y}{e^y}\,dy=\frac{\sin2x}{\cos x}\,dx
? Every $y$ with $dy$ and every $x$ with $dx$. So divide by $e^y$ and by $\cos x$.
(e^y-ye^{-y})\,dy=2\sin x\,dx
? $\sin2x=2\sin x\cos x$, so $\cos x$ cancels.
\int e^y\,dy-\int ye^{-y}\,dy=2\int\sin x\,dx
# The second one by parts:
\int ye^{-y}\,dy=-ye^{-y}-e^{-y}
? $u=y$ and $dv=e^{-y}dy$, so $du=dy$ and $v=-e^{-y}$. Then $uv-\int v\,du$.
e^y+ye^{-y}+e^{-y}=-2\cos x+c
# Since y = 0 when x = 0:
1+0+1=-2+c
c=4
! e^y+ye^{-y}+e^{-y}=4-2\cos x`);
xq('x-sep2', 'separable', 'Separable', r`Solve $2y\,dy=(x^2+1)\,dx$`, r`
\int2y\,dy=\int(x^2+1)\,dx
? The letters are already separated, so integrate both sides.
! y^2=\frac{x^3}{3}+x+c`);
xq('x-sep3', 'separable', 'Separable, with a condition', r`Solve $y'=\frac{3x^2+4x-4}{2y-4}$, $\;y(1)=3$`, r`
(2y-4)\,dy=(3x^2+4x-4)\,dx
? $y'=\dd{y}{x}$. Multiply by $2y-4$ and by $dx$.
\int(2y-4)\,dy=\int(3x^2+4x-4)\,dx
y^2-4y=x^3+2x^2-4x+c
# Since y = 3 when x = 1:
9-12=1+2-4+c
c=-2
! y^2-4y=x^3+2x^2-4x-2`);
xq('x-sep4', 'separable', 'Separable', r`Solve $(x^2+1)\,dy=xy\,dx$`, r`
\frac{dy}{y}=\frac{x}{x^2+1}\,dx
? Divide by $y$ and by $x^2+1$.
\int\frac{dy}{y}=\frac12\int\frac{2x}{x^2+1}\,dx
? The derivative of $x^2+1$ is $2x$, so make $2x$ on top and put $\frac12$ outside.
\ln y=\frac12\ln(x^2+1)+\ln c
? Write the constant as $\ln c$. Then everything goes in one $\ln$.
! y=c\sqrt{x^2+1}`);
xq('x-sep5', 'separable', 'Separable', r`Solve $(1+x)\,dy-y\,dx=0$`, r`
(1+x)\,dy=y\,dx
\frac{dy}{y}=\frac{dx}{1+x}
\int\frac{dy}{y}=\int\frac{dx}{1+x}
\ln y=\ln(1+x)+\ln c
? Write the constant as $\ln c$. Then everything goes in one $\ln$.
! y=c(1+x)`);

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
xq('x-hom3', 'separable', 'Homogeneous, with a condition', r`Solve $2(x+2y)\,dx+(y-x)\,dy=0$, $\;y(1)=0$`, r`
\dd{y}{x}=\frac{2x+4y}{x-y}
? Move the $dx$ part to the other side and divide by $y-x$. The minus turns $y-x$ into $x-y$.
# Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=\frac{2+4v}{1-v}
x\dd{v}{x}=\frac{2+4v-v+v^2}{1-v}=\frac{v^2+3v+2}{1-v}
\frac{1-v}{(v+1)(v+2)}\,dv=\frac{dx}{x}
\left(\frac{2}{v+1}-\frac{3}{v+2}\right)dv=\frac{dx}{x}
? Partial fractions of $\frac{1-v}{(v+1)(v+2)}$.<br>$v=-1$ gives $\frac{2}{1}=2$.<br>$v=-2$ gives $\frac{3}{-1}=-3$.
2\ln(v+1)-3\ln(v+2)=\ln x+c
# Since y = 0 when x = 1, v = 0:
0-3\ln2=0+c
c=-\ln8
\frac{(v+1)^2}{(v+2)^3}=\frac x8
# Now go back from v to y:
v=\frac yx
\frac{(x+y)^2\,x}{(2x+y)^3}=\frac x8
? $(v+1)^2=\frac{(x+y)^2}{x^2}$ and $(v+2)^3=\frac{(2x+y)^3}{x^3}$.
! (2x+y)^3=8(x+y)^2`, H);
xq('x-hom4', 'separable', 'Homogeneous, with a condition', r`Solve $2xy\dd{y}{x}=x^2+y^2$, $\;y(1)=0$`, r`
\dd{y}{x}=\frac{x^2+y^2}{2xy}
# Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=\frac{1+v^2}{2v}
x\dd{v}{x}=\frac{1+v^2-2v^2}{2v}=\frac{1-v^2}{2v}
\frac{2v}{1-v^2}\,dv=\frac{dx}{x}
-\ln(1-v^2)=\ln x+c
? The derivative of $1-v^2$ is $-2v$, so a minus comes out.
# Since y = 0 when x = 1, v = 0:
-\ln1=\ln1+c
c=0
\frac{1}{1-v^2}=x
? $-\ln(1-v^2)=\ln\frac{1}{1-v^2}$. Then remove $\ln$ from both sides.
x\left(1-\frac{y^2}{x^2}\right)=1
! y^2=x^2-x`, H);
xq('x-hom5', 'separable', 'Homogeneous', r`Solve $(3xy-y^2)\,dx+x(x-y)\,dy=0$`, r`
\dd{y}{x}=\frac{y^2-3xy}{x^2-xy}
# Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=\frac{v^2-3v}{1-v}
x\dd{v}{x}=\frac{v^2-3v-v+v^2}{1-v}=\frac{2v^2-4v}{1-v}
\frac{1-v}{v^2-2v}\,dv=\frac{2\,dx}{x}
-\frac12\ln(v^2-2v)=2\ln x+c_1
? The derivative of $v^2-2v$ is $-2(1-v)$. So $-\frac12$ comes out.
\ln(v^2-2v)+4\ln x=-2c_1
x^4(v^2-2v)=c
? Two $\ln$ that are added become one $\ln$ of a product. $e^{-2c_1}$ is still a constant, so call it $c$.
# Now go back from v to y:
v=\frac yx
! x^2y^2-2x^3y=c`, H);
xq('x-hom6', 'separable', 'Homogeneous', r`Solve $(y^2+xy)\,dx+x^2\,dy=0$`, r`
\dd{y}{x}=-\frac{y^2+xy}{x^2}
# Let:
y=vx,\qquad\dd{y}{x}=v+x\dd{v}{x}
v+x\dd{v}{x}=-v^2-v
x\dd{v}{x}=-(v^2+2v)
\frac{dv}{v(v+2)}=-\frac{dx}{x}
\frac12\left(\frac1v-\frac{1}{v+2}\right)dv=-\frac{dx}{x}
? Partial fractions of $\frac{1}{v(v+2)}$.<br>$v=0$ gives $\frac12$.<br>$v=-2$ gives $-\frac12$.
\ln v-\ln(v+2)=-2\ln x+\ln c
\frac{v}{v+2}=\frac{c}{x^2}
# Now go back from v to y:
v=\frac yx
\frac{y}{y+2x}=\frac{c}{x^2}
! x^2y=c\,(y+2x)`, H);

/* ---------- exact ---------- */
xq('x-ex1', 'exact', 'Exact or not', r`Determine whether the following differential equation is exact or not exact and find the general solution: $(e^{2y}-y\cos xy)\,dx+(2xe^{2y}-x\cos xy+2y)\,dy=0$`, r`
M=e^{2y}-y\cos xy
N=2xe^{2y}-x\cos xy+2y
\pd{M}{y}=2e^{2y}-\cos xy+xy\sin xy
? $y\cos xy$ has $y$ twice, so use the product rule: $\cos xy-xy\sin xy$. The minus in front changes both signs.
\pd{N}{x}=2e^{2y}-\cos xy+xy\sin xy
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
# Terms of N free from x: 2y
\int(e^{2y}-y\cos xy)\,dx+\int2y\,dy=c
! xe^{2y}-\sin xy+y^2=c
? The integral of $y\cos xy$ by $x$ is $y\cdot\frac{\sin xy}{y}=\sin xy$.`);
xq('x-ex2', 'exact', 'Exact or not', r`Determine whether the following differential equation is exact or not exact and find the general solution: $(ye^{2x}+8)\,dx=\left(\frac12e^{2x}-7y\right)dy$`, r`
# First test it exactly as it is printed. Move everything to one side:
(ye^{2x}+8)\,dx-\left(\frac12e^{2x}-7y\right)dy=0
M=ye^{2x}+8,\qquad N=-\frac12e^{2x}+7y
\pd{M}{y}=e^{2x},\qquad\pd{N}{x}=-e^{2x}
? $N$ takes the minus when it moves to the left side.
! \pd{M}{y}\ne\pd{N}{x}\qquad\text{As printed, it is not exact.}
# Only the sign is different, so the paper most likely has a printing mistake. With this sign it is exact:
(ye^{2x}+8)\,dx+\left(\frac12e^{2x}-7y\right)dy=0
M=ye^{2x}+8,\qquad N=\frac12e^{2x}-7y
\pd{M}{y}=e^{2x},\qquad\pd{N}{x}=e^{2x}
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
# Terms of N free from x: −7y
\int(ye^{2x}+8)\,dx+\int-7y\,dy=c
! \frac12ye^{2x}+8x-\frac72y^2=c
# In an exam: write the test, then ask about the sign.
? The printed one has no simple general solution. This is why it looks like a mistake in the paper.`);
xq('x-ex3', 'exact', 'Exact', r`Solve $(2xy-\sin x)\,dx+(x^2-\cos y)\,dy=0$`, r`
M=2xy-\sin x
N=x^2-\cos y
\pd{M}{y}=2x,\qquad\pd{N}{x}=2x
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
# Terms of N free from x: −cos y
\int(2xy-\sin x)\,dx+\int-\cos y\,dy=c
! x^2y+\cos x-\sin y=c
? The integral of $-\sin x$ is $+\cos x$.`);
xq('x-ex4', 'exact', 'Exact, with a condition', r`Solve $(xy^2-\sin x\cos x)\,dx+(yx^2-y)\,dy=0$, $\;y(0)=3$`, r`
M=xy^2-\sin x\cos x
N=yx^2-y
\pd{M}{y}=2xy,\qquad\pd{N}{x}=2xy
\pd{M}{y}=\pd{N}{x}\qquad\text{The equation is exact.}
# Terms of N free from x: −y
\int(xy^2-\sin x\cos x)\,dx+\int-y\,dy=c
\frac{x^2y^2}{2}-\frac{\sin^2x}{2}-\frac{y^2}{2}=c
? $\cos x$ is the derivative of $\sin x$, so $\int\sin x\cos x\,dx=\frac{\sin^2x}{2}$.
# Since y = 3 when x = 0:
0-0-\frac92=c
! x^2y^2-\sin^2x-y^2=-9
? Multiply everything by $2$.`);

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
xq('x-lin4', 'separable', 'Linear', r`Solve $y'+3x^2y=6x^2$`, r`
P=3x^2,\qquad Q=6x^2
? Compare with $\dd{y}{x}+Py=Q$.
\mu=e^{\int3x^2\,dx}=e^{x^3}
y\,e^{x^3}=\int6x^2e^{x^3}\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$.
y\,e^{x^3}=2e^{x^3}+c
? The derivative of $x^3$ is $3x^2$, and $6x^2$ is $2$ times it.
! y=2+c\,e^{-x^3}`, L);
xq('x-lin5', 'separable', 'Linear', r`Solve $\dd{y}{x}+3y=3x^2e^{-3x}$`, r`
P=3,\qquad Q=3x^2e^{-3x}
? Compare with $\dd{y}{x}+Py=Q$.
\mu=e^{\int3\,dx}=e^{3x}
y\,e^{3x}=\int e^{3x}\cdot3x^2e^{-3x}\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$.
y\,e^{3x}=\int3x^2\,dx+c=x^3+c
! y=(x^3+c)\,e^{-3x}`, L);
xq('x-lin6', 'separable', 'Linear', r`Solve $y'-2y+x^2-2e^{2x}\sin x\cos x=0$`, r`
y'-2y=e^{2x}\sin2x-x^2
? $2\sin x\cos x=\sin2x$.
P=-2,\qquad Q=e^{2x}\sin2x-x^2
\mu=e^{\int-2\,dx}=e^{-2x}
y\,e^{-2x}=\int\sin2x\,dx-\int x^2e^{-2x}\,dx+c
? The rule is $y\,\mu=\int\mu\,Q\,dx+c$. In the first part $e^{-2x}$ cancels $e^{2x}$.
\int\sin2x\,dx=-\frac12\cos2x
\int x^2e^{-2x}\,dx=-e^{-2x}\left(\frac{x^2}{2}+\frac x2+\frac14\right)
? By parts two times.
y\,e^{-2x}=-\frac12\cos2x+e^{-2x}\left(\frac{x^2}{2}+\frac x2+\frac14\right)+c
! y=-\frac12e^{2x}\cos2x+\frac{x^2}{2}+\frac x2+\frac14+c\,e^{2x}`, L);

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
xq('x-2nd4', 'linear', 'Second order, with conditions', r`Solve $y''-6y'+8y=0$, $\;y(0)=1$, $\;y'(0)=3$`, r`
m^2-6m+8=0
(m-2)(m-4)=0
m=2,\;4
y=c_1e^{2x}+c_2e^{4x}
# Since y(0) = 1:
1=c_1+c_2\quad\to(1)
y'=2c_1e^{2x}+4c_2e^{4x}
# Since y'(0) = 3:
3=2c_1+4c_2\quad\to(2)
# (2) minus 2 times (1):
1=2c_2
c_2=\frac12,\qquad c_1=\frac12
! y=\frac12e^{2x}+\frac12e^{4x}`);
xq('x-2nd5', 'linear', 'Second order, equal roots', r`Solve $\frac{d^2y}{dx^2}-10\dd{y}{x}+25y=0$`, r`
m^2-10m+25=0
(m-5)^2=0
m=5,\;5
! y=(c_1+c_2x)\,e^{5x}
? The root comes twice, so the second one gets an $x$.`);
xq('x-2nd6', 'linear', 'Second order, complex roots', r`Solve $y''-4y'+13y=0$`, r`
m^2-4m+13=0
m=\frac{4\pm\sqrt{16-52}}{2}
? It does not factor, so use $m=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$.
m=\frac{4\pm6i}{2}=2\pm3i
? $\sqrt{-36}=6i$. So $a=2$ and $b=3$.${CX}
! y=e^{2x}(c_1\cos3x+c_2\sin3x)`);
xq('x-2nd7', 'linear', 'Second order, with conditions', r`Solve the initial value problem $y''+3y'-10y=0$, $\;y(0)=4$, $\;y'(0)=-2$`, r`
m^2+3m-10=0
(m-2)(m+5)=0
m=2,\;-5
y=c_1e^{2x}+c_2e^{-5x}
# Since y(0) = 4:
4=c_1+c_2\quad\to(1)
y'=2c_1e^{2x}-5c_2e^{-5x}
# Since y'(0) = −2:
-2=2c_1-5c_2\quad\to(2)
# 5 times (1), plus (2):
18=7c_1
c_1=\frac{18}{7},\qquad c_2=\frac{10}{7}
! y=\frac{18}{7}e^{2x}+\frac{10}{7}e^{-5x}`);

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
xq('x-uc2', 'linear', 'Undetermined coefficients, cosine', r`Solve $y''+2y'+y=3\cos2x$ by using the undetermined coefficients method`, r`
m^2+2m+1=0
(m+1)^2=0
y_c=(c_1+c_2x)\,e^{-x}
# The right side is a cosine, so let:
y_p=A\cos2x+B\sin2x
? Always write both, because differentiating $\cos$ gives $\sin$.
y_p'=-2A\sin2x+2B\cos2x
y_p''=-4A\cos2x-4B\sin2x
# Put them in the equation and compare:
\cos2x:\quad-4A+4B+A=3\;\Rightarrow\;-3A+4B=3\quad\to(1)
\sin2x:\quad-4B-4A+B=0\;\Rightarrow\;B=-\frac43A\quad\to(2)
# Put (2) in (1):
-\frac{25}{3}A=3
A=-\frac{9}{25},\qquad B=\frac{12}{25}
! y=(c_1+c_2x)\,e^{-x}-\frac{9}{25}\cos2x+\frac{12}{25}\sin2x`, UC);
xq('x-uc3', 'linear', 'Undetermined coefficients, sine', r`Find the general solution, by using the undetermined coefficients method, for $y''+y=\sin(2x)$`, r`
m^2+1=0
m=\pm i
y_c=c_1\cos x+c_2\sin x
# Let:
y_p=A\cos2x+B\sin2x
y_p''=-4A\cos2x-4B\sin2x
-3A\cos2x-3B\sin2x=\sin2x
? Add $y_p''$ and $y_p$: $-4A+A=-3A$, and the same for $B$.
A=0,\qquad B=-\frac13
! y=c_1\cos x+c_2\sin x-\frac13\sin2x`, UC);
xq('x-uc4', 'linear', 'Undetermined coefficients, third degree', r`Using the method of undetermined coefficients, find the general solution of $y''+y'-2y=5-4x^3$`, r`
m^2+m-2=0
(m-1)(m+2)=0
y_c=c_1e^x+c_2e^{-2x}
# The right side is a third degree polynomial, so let:
y_p=Ax^3+Bx^2+Cx+D
? Write all the powers, also the ones that are not in the question.
y_p'=3Ax^2+2Bx+C,\qquad y_p''=6Ax+2B
# Put them in the equation and compare:
x^3:\quad-2A=-4\;\Rightarrow\;A=2
x^2:\quad3A-2B=0\;\Rightarrow\;B=3
x:\quad6A+2B-2C=0\;\Rightarrow\;C=9
\text{number:}\quad2B+C-2D=5\;\Rightarrow\;D=5
! y=c_1e^x+c_2e^{-2x}+2x^3+3x^2+9x+5`, UC);
xq('x-uc5', 'linear', 'Undetermined coefficients', r`Solve the nonhomogeneous equation (method of undetermined coefficients): $y''-2y'-3y=1-x^2$`, r`
m^2-2m-3=0
(m-3)(m+1)=0
y_c=c_1e^{3x}+c_2e^{-x}
# Let:
y_p=Ax^2+Bx+C
y_p'=2Ax+B,\qquad y_p''=2A
# Put them in the equation and compare:
x^2:\quad-3A=-1\;\Rightarrow\;A=\frac13
x:\quad-4A-3B=0\;\Rightarrow\;B=-\frac49
\text{number:}\quad2A-2B-3C=1\;\Rightarrow\;C=\frac{5}{27}
? $\frac23+\frac89-3C=1$, so $3C=\frac59$.
! y=c_1e^{3x}+c_2e^{-x}+\frac13x^2-\frac49x+\frac{5}{27}`, UC);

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
xq('x-vp2', 'linear', 'Variation of parameters, exponential', r`Solve $y''-3y'+2y=e^{3x}$ by using the variation of parameters method`, r`
m^2-3m+2=0
(m-1)(m-2)=0
y_c=c_1e^x+c_2e^{2x}
y_1=e^x,\qquad y_2=e^{2x},\qquad g=e^{3x}
W=\begin{vmatrix}e^x&e^{2x}\\e^x&2e^{2x}\end{vmatrix}=2e^{3x}-e^{3x}=e^{3x}
? The second row is the derivative of the first row.
u_1=-\int\frac{y_2\,g}{W}\,dx=-\int e^{2x}\,dx=-\frac12e^{2x}
u_2=\int\frac{y_1\,g}{W}\,dx=\int e^x\,dx=e^x
y_p=u_1y_1+u_2y_2
=-\frac12e^{3x}+e^{3x}
=\frac12e^{3x}
! y=c_1e^x+c_2e^{2x}+\frac12e^{3x}`, VP);
xq('x-vp3', 'linear', 'Variation of parameters', r`Find the general solution, by using the variation of parameters method, for $y''+y'-6y=36x$`, r`
m^2+m-6=0
(m-2)(m+3)=0
y_c=c_1e^{2x}+c_2e^{-3x}
y_1=e^{2x},\qquad y_2=e^{-3x},\qquad g=36x
W=\begin{vmatrix}e^{2x}&e^{-3x}\\2e^{2x}&-3e^{-3x}\end{vmatrix}=-3e^{-x}-2e^{-x}=-5e^{-x}
? The second row is the derivative of the first row.
u_1=-\int\frac{y_2\,g}{W}\,dx=\frac{36}{5}\int xe^{-2x}\,dx=\frac{36}{5}\left(-\frac x2-\frac14\right)e^{-2x}
? $\frac{e^{-3x}}{e^{-x}}=e^{-2x}$. Then by parts.
u_2=\int\frac{y_1\,g}{W}\,dx=-\frac{36}{5}\int xe^{3x}\,dx=-\frac{36}{5}\left(\frac x3-\frac19\right)e^{3x}
y_p=u_1y_1+u_2y_2
=\frac{36}{5}\left(-\frac x2-\frac14-\frac x3+\frac19\right)
=-6x-1
? $-\frac x2-\frac x3=-\frac{5x}{6}$ and $-\frac14+\frac19=-\frac{5}{36}$.
! y=c_1e^{2x}+c_2e^{-3x}-6x-1`, VP);
xq('x-vp4', 'linear', 'Variation of parameters', r`Using the method of variation of parameters, find the general solution of $y''+y'=x$`, r`
m^2+m=0
m(m+1)=0
m=0,\;-1
y_c=c_1+c_2e^{-x}
? $e^{0x}=1$, so the first one is only $c_1$.
y_1=1,\qquad y_2=e^{-x},\qquad g=x
W=\begin{vmatrix}1&e^{-x}\\0&-e^{-x}\end{vmatrix}=-e^{-x}
u_1=-\int\frac{y_2\,g}{W}\,dx=\int x\,dx=\frac{x^2}{2}
u_2=\int\frac{y_1\,g}{W}\,dx=-\int xe^x\,dx=-(xe^x-e^x)
? By parts.
y_p=u_1y_1+u_2y_2=\frac{x^2}{2}-x+1
! y=c_1+c_2e^{-x}+\frac{x^2}{2}-x
? The $1$ is a constant, so it goes inside $c_1$.`, VP);
xq('x-vp5', 'linear', 'Variation of parameters, $xe^x$', r`Solve the nonhomogeneous equation (method of variation of parameters): $y''+y'-2y=xe^x$`, r`
m^2+m-2=0
(m-1)(m+2)=0
y_c=c_1e^x+c_2e^{-2x}
y_1=e^x,\qquad y_2=e^{-2x},\qquad g=xe^x
W=\begin{vmatrix}e^x&e^{-2x}\\e^x&-2e^{-2x}\end{vmatrix}=-2e^{-x}-e^{-x}=-3e^{-x}
? The second row is the derivative of the first row.
u_1=-\int\frac{y_2\,g}{W}\,dx=\frac13\int x\,dx=\frac{x^2}{6}
? $\frac{e^{-2x}\cdot xe^x}{e^{-x}}=x$.
u_2=\int\frac{y_1\,g}{W}\,dx=-\frac13\int xe^{3x}\,dx=-\frac13\left(\frac x3-\frac19\right)e^{3x}
? By parts.
y_p=u_1y_1+u_2y_2=\left(\frac{x^2}{6}-\frac x9+\frac{1}{27}\right)e^x
! y=c_1e^x+c_2e^{-2x}+\left(\frac{x^2}{6}-\frac x9\right)e^x
? $\frac{1}{27}e^x$ is a number times $e^x$, so it goes inside $c_1e^x$.`, VP);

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
xq('x-eul', 'separable', 'Exact value and Euler’s method', r`Find the exact value of $y(0.8)$ if $y'-3y=6$, $\;y(0)=3$, and use Euler’s method to find an approximate value of $y(0.8)$ (using $h=0.2$)`, r`
# Exact value:
\frac{dy}{3y+6}=dx
? $y'=3y+6$. Put every $y$ with $dy$.
\frac13\ln(3y+6)=x+c_1
3y+6=c\,e^{3x}
# Since y = 3 when x = 0:
c=15
y=5e^{3x}-2
y(0.8)=5e^{2.4}-2
! y(0.8)\cong53.12
# Euler's method:
y_{n+1}=y_n+h\,f(x_n,y_n)=y_n+0.2(3y_n+6)
? $f$ is $y'$, so $f=3y+6$.
y_0=3
y(0.2)=3+0.2(15)=6
y(0.4)=6+0.2(24)=10.8
y(0.6)=10.8+0.2(38.4)=18.48
y(0.8)=18.48+0.2(61.44)=30.768
! y(0.8)\cong30.77\text{ by Euler}
? Euler is far from the exact value here, because $h=0.2$ is big and $y$ grows fast.`, { need: 'num' });
xq('x-tode', 'separable', 'Taylor series method', r`Find $y(0.2)$ for $y'=x^2y-1$, $\;y(0)=1$ with $h=0.1$, using the Taylor series method of order two`, r`
y_{n+1}=y_n+h\,y_n'+\frac{h^2}{2}y_n''
y'=x^2y-1
y''=2xy+x^2y'
? Differentiate $x^2y$ with the product rule. $y$ depends on $x$, so it gives $y'$.
# At x = 0, y = 1:
y'=0-1=-1,\qquad y''=0
y(0.1)=1+0.1(-1)+0=0.9
# At x = 0.1, y = 0.9:
y'=(0.01)(0.9)-1=-0.991
y''=2(0.1)(0.9)+(0.01)(-0.991)=0.17009
y(0.2)=0.9+0.1(-0.991)+\frac{0.01}{2}(0.17009)
! y(0.2)\cong0.80175`, { need: 'num' });
xq('x-rk1', 'separable', 'Runge-Kutta, two steps', r`Solve the initial value problem $y'=-2xy^2$, $\;y(0)=1$ with $h=0.2$, to compute $y(0.4)$ using the fourth order Runge-Kutta method`, r`
f(x,y)=-2xy^2
# First step: x = 0, y = 1
k_1=0.2\,f(0,\,1)=0
k_2=0.2\,f(0.1,\,1)=-0.04
? $x+\frac h2=0.1$ and $y+\frac{k_1}{2}=1$.
k_3=0.2\,f(0.1,\,0.98)=-0.038416
? $y+\frac{k_2}{2}=1-0.02=0.98$.
k_4=0.2\,f(0.2,\,0.961584)=-0.073972
? $y+k_3=1-0.038416$.
y(0.2)=1+\frac16(k_1+2k_2+2k_3+k_4)=0.961533
# Second step: x = 0.2, y = 0.961533
k_1=0.2\,f(0.2,\,0.961533)=-0.073964
k_2=0.2\,f(0.3,\,0.924551)=-0.102575
k_3=0.2\,f(0.3,\,0.910245)=-0.099426
k_4=0.2\,f(0.4,\,0.862107)=-0.118917
y(0.4)=0.961533+\frac16(k_1+2k_2+2k_3+k_4)
! y(0.4)\cong0.86205`, { need: 'num' });
xq('x-rk2', 'separable', 'Runge-Kutta, one step', r`Find $y(1.2)$ for the initial value problem $\dd{y}{x}=1+\frac yx$, $\;y(1)=1$ with $h=0.2$, using the Runge-Kutta method of fourth order`, r`
f(x,y)=1+\frac yx
# One step: x = 1, y = 1
k_1=0.2\,f(1,\,1)=0.4
k_2=0.2\,f(1.1,\,1.2)=0.418182
? $x+\frac h2=1.1$ and $y+\frac{k_1}{2}=1.2$.
k_3=0.2\,f(1.1,\,1.209091)=0.419835
? $y+\frac{k_2}{2}=1+0.209091$.
k_4=0.2\,f(1.2,\,1.419835)=0.436639
? $y+k_3=1+0.419835$.
y(1.2)=1+\frac16(k_1+2k_2+2k_3+k_4)
! y(1.2)\cong1.41878`, { need: 'num' });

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
    ['Question 2, 20 marks', 1, ['(a)', 'x-def2'], ['(b) 1', 'x-ch2'], ['(b) 2', 'x-sinxy2'], ['(c) 1', 'x-dbl2'], ['(c) 2', 'x-tri1'], ['(d) 1', 'x-uc1', 2], ['(d) 2', 'x-vp1', 2], ['(d) 3', 'x-ps', 2]]] },
  { id: 'jan23', t: 'January 2023', by: 'Dr Lamyaa Essam El Din', d: '3 hours', f: 'math3-jan-2023', n: 2, q: [
    ['Question 1', 1, ['a)', 's1-5'], ['b)', 'x-lim2'], ['c)', 'x-wave'], ['d)', 'x-tot1'], ['e)', 'x-ext1']],
    ['Question 2', 1, ['a)', 'x-sep3'], ['b)', 'x-hom3'], ['c)', 'x-lin4'], ['d)', 'x-ex3']],
    ['Question 3', 1, ['a)', 'x-2nd4'], ['b)', 'x-uc2'], ['c)', 'x-vp2']],
    ['Question 4', 2, ['a)', 'x-tode'], ['b)', 'x-rk1']]] },
  { id: 'jan22', t: 'First term 2021-2022', by: 'Dr Lamyaa Essam El Din', d: 'Civil, 90 marks, 3 hours', f: 'math3-term1-2022', n: 2, q: [
    ['Question 1, 30 marks', 1, ['a)', 'x-dom8'], ['b)', 'x-lim3'], ['c)', 'x-sinxy'], ['d)', 'x-tot2'], ['e)', 'x-ext2']],
    ['Question 2, 35 marks', 1, ['2.1 a)', 'x-sep4'], ['2.1 b)', 'x-hom4'], ['2.1 c)', 'x-hom5'], ['2.1 d)', 'x-lin5'], ['2.2', 'x-area1'], ['2.3', 'x-tri2']],
    ['Question 3, 25 marks', 2, ['a)', 'x-2nd5'], ['b)', 'x-2nd6'], ['c)', 'x-uc3'], ['d)', 'x-vp3'], ['e)', 'x-rk2']]] },
  { id: 'jan21', t: 'First term 2020-2021', by: 'Dr Hussein Elmasry', d: '90 marks, 3 hours', f: 'math3-term1-2021', n: 2, q: [
    ['Question 1, 45 marks', 1, ['a (1)', 'x-dom1'], ['a (2)', 'x-dom2'], ['b (a)', 's2-8'], ['b (b)', 's2-11'], ['c (1)', 'x-def4'], ['c (2)', 'x-W'], ['d', 'x-crit'], ['e', 'x-ch3']],
    ['Question 2, 45 marks', 1, ['a (1)', 'x-hom6'], ['a (2)', 'x-ex4'], ['b', 'x-eul'], ['c (1)', 'x-area2'], ['c (2)', 'x-tri1', 2], ['d', 'x-uc4', 2], ['e', 'x-vp4', 2]]] },
  { id: 'jan20', t: 'First term 2019-2020', by: 'Dr Hussein Elmasry', d: '90 marks, 3 hours', f: 'math3-term1-2020', n: 2, q: [
    ['Question 1, 27 marks', 1, ['(1)', 's1-7'], ['(2) a', 's2-5'], ['(2) b', 's2-7'], ['(3)', 'x-def4'], ['(4)', 'x-W'], ['(5)', 'x-crit']],
    ['Question 2, 27 marks', 1, ['(1)', 'x-hom6'], ['(2)', 'x-ex4'], ['(3)', 'x-lin6']],
    ['Question 3, 18 marks', 2, ['(1)', 'x-area2'], ['(2)', 'x-tri1'], ['(3)', 'x-ell']],
    ['Question 4, 18 marks', 2, ['(1)', 'x-uc4'], ['(2)', 'x-vp4']]] },
  { id: 'sum20', t: 'Summer 2020', by: 'Dr Hussein Elmasry', d: '90 marks, 3 hours', f: 'math3-summer-2020', n: 2, q: [
    ['Question 1, 35 marks', 1, ['(1) a', 'x-dom1'], ['(1) b', 'x-dom7'], ['(1) c', 'x-dom2'], ['(2) a', 's2-11'], ['(2) b', 's2-8'], ['(3)', 'x-def3'], ['(4) a', 'x-ch4'], ['(4) b', 'x-sinxy'], ['(5)', 'x-crit']],
    ['Question 2, 55 marks', 2, ['(1)', 'x-sep5'], ['(2)', 'x-hom1'], ['(3)', 'x-ex1'], ['(4)', 'x-lin3'], ['(5)', 'x-2nd7'], ['(6)', 'x-uc5'], ['(7)', 'x-vp5']]] }
];

/* Methods that the exams use and your lecture files do not explain. */
const METHODS = [
['homo', 'Homogeneous equations', r`<p>Every term has the same degree, or the right side has only $\frac yx$.</p>
<ol><li>Write $\dd{y}{x}=\cdots$</li><li>Let $y=vx$. Then $\dd{y}{x}=v+x\dd{v}{x}$.</li><li>$x$ cancels on the right side.</li><li>Move $v$ to the right side.</li><li>Now it is separable: every $v$ with $dv$, every $x$ with $dx$.</li><li>Integrate, then put $v=\frac yx$ back.</li></ol>`],
['lin', 'Linear equations, first order', r`$$\dd{y}{x}+P\,y=Q$$<p>$P$ and $Q$ have only $x$ or numbers.</p>
<ol><li>Divide until $\dd{y}{x}$ is alone.</li><li>Read $P$ (with its sign) and $Q$.</li><li>Find $\mu=e^{\int P\,dx}$.</li><li>Write $y\,\mu=\int\mu\,Q\,dx+c$.</li><li>Divide by $\mu$.</li></ol><p>Remember: $e^{n\ln x}=x^n$.</p>`],
['rates', 'Rate of change with time', r`<ol><li>Write what is given and what is asked, as derivatives by $t$.</li><li>Write the formula that joins the letters, like $V=\frac13\pi r^2h$.</li><li>Use the shape to keep only one letter.</li><li>Differentiate both sides by $t$.</li><li>Put the numbers in <b>after</b> you differentiate.</li></ol>`],
['area', 'Area and volume with a double integral', r`$$A=\iint dy\,dx\qquad V=\iint z\,dy\,dx$$<ol><li>Find where the curves meet. These are the limits of $x$.</li><li>$y$ goes from the lower curve to the upper curve.</li><li>If the lower curve changes, cut the region in two.</li><li>For a circle use polar: $x^2+y^2=r^2$ and $dA=r\,dr\,d\theta$.</li></ol>`],
['uc', 'Undetermined coefficients', r`$$y=y_c+y_p$$<ol><li>Find $y_c$ from the roots, with the right side $=0$.</li><li>Choose $y_p$ from the right side:</li></ol>
<table class="tb"><thead><tr><th>Right side</th><th>Let $y_p=$</th></tr></thead><tbody><tr><td>polynomial, degree 2</td><td>$Ax^2+Bx+C$</td></tr><tr><td>$e^{kx}$</td><td>$Ae^{kx}$</td></tr><tr><td>$\sin kx$ or $\cos kx$</td><td>$A\cos kx+B\sin kx$</td></tr></tbody></table>
<ol start="3"><li>Put $y_p$ in the equation and compare the two sides to find $A,B,C$.</li><li>If $y_p$ is already in $y_c$, multiply it by $x$.</li></ol>`],
['vp', 'Variation of parameters', r`<ol><li>Find $y_c=c_1y_1+c_2y_2$ from the roots.</li><li>$g$ is the right side, when $y''$ stands alone.</li><li>Find $W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}$</li></ol>
$$u_1=-\int\frac{y_2\,g}{W}\,dx\qquad u_2=\int\frac{y_1\,g}{W}\,dx$$$$y_p=u_1y_1+u_2y_2$$`],
['ps', 'Power series', r`<ol><li>Let $y=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4$.</li><li>$a_0=y(0)$ and $a_1=y'(0)$.</li><li>Put $y,y',y''$ in the equation.</li><li>The total of every power of $x$ must be $0$. This gives $a_2$, then $a_3$, then $a_4$.</li></ol>`],
['num', 'Numerical methods', r`<p>You have $y'=f(x,y)$ and a step $h$.</p><p><b>Euler</b></p>$$y_{n+1}=y_n+h\,f(x_n,y_n)$$<p><b>Taylor, order two</b></p>$$y_{n+1}=y_n+h\,y_n'+\frac{h^2}{2}y_n''$$<p><b>Runge-Kutta, order four</b></p>
$$\begin{aligned}k_1&=h\,f(x,\;y)\\k_2&=h\,f\left(x+\tfrac h2,\;y+\tfrac{k_1}{2}\right)\\k_3&=h\,f\left(x+\tfrac h2,\;y+\tfrac{k_2}{2}\right)\\k_4&=h\,f(x+h,\;y+k_3)\end{aligned}$$$$y_{n+1}=y_n+\frac16(k_1+2k_2+2k_3+k_4)$$`]
];
