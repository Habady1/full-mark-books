/* What every symbol means. One group per lesson, shown inside the lesson and all together on the Symbols page.
   [symbol, how to say it, what it means] */
const SYMBOLS = [
['signs', 'Signs used everywhere', [
[r`$\Rightarrow$`, 'so', r`The next line follows from this one.`],
[r`$\therefore$`, 'therefore', r`Same meaning as $\Rightarrow$.`],
[r`$\to(1)$`, 'equation 1', r`A name for this line, so you can use it later.`],
[r`$\ne$`, 'not equal', r`$x\ne2$ means every number except $2$.`],
[r`$\cong$`, 'approximately equal', r`A rounded number. $\sqrt{35}\cong5.92$`],
[r`$\pm$`, 'plus or minus', r`Two answers. $x=\pm3$ means $x=3$ or $x=-3$.`],
[r`$\ln$`, 'natural log', r`The log with base $e$. Your slides also write it $\log$ or $\log_e$.`],
[r`$e$`, 'e', r`A fixed number, $e\cong2.718$. $\;\ln e=1$`],
[r`$\pi$`, 'pi', r`A fixed number, $\pi\cong3.14$. As an angle, $\pi=180^\circ$.`],
[r`$\sin^{-1}x$`, 'inverse sin', r`The angle whose $\sin$ is $x$. It is <b>not</b> $\frac{1}{\sin x}$. Same for $\cos^{-1}$ and $\tan^{-1}$.`],
[r`L.H.S, R.H.S`, 'left hand side, right hand side', r`The part before the $=$ and the part after it.`]]],
['domain', 'Domain', [
[r`$f(x,y)$`, 'f of x and y', r`A function that needs two numbers. $f(x,y)=x+2y$ gives $f(3,1)=3+2=5$.`],
[r`$z$`, 'z', r`The answer of the function: $z=f(x,y)$.`],
[r`$D$`, 'the domain', r`All the points $(x,y)$ you are allowed to put in.`],
[r`$\{(x,y):\;\}$`, 'all points where', r`Read “:” as “where”. $\{(x,y):y>x\}$ is all the points where $y$ is bigger than $x$.`],
[r`$\R^2$`, 'R two', r`Every point in the plane. Nothing is forbidden.`],
[r`$>\;\;<$`, 'bigger, smaller', r`The boundary is not included. Draw it dashed.`],
[r`$\ge\;\;\le$`, 'bigger or equal, smaller or equal', r`The boundary is included. Draw it solid.`]]],
['limits', 'Limits', [
[r`$\lim$`, 'limit', r`The number the function gets close to.`],
[r`$(x,y)\to(1,2)$`, 'goes to', r`$x$ gets close to $1$ and $y$ gets close to $2$.`],
[r`$\frac00$`, 'zero over zero', r`Not an answer yet. Simplify, then put the point in again.`],
[r`$y=mx$`, 'a line through the origin', r`$m$ is the slope. A different $m$ is a different path to $(0,0)$.`]]],
['partial', 'Partial derivatives', [
[r`$\dd{y}{x}$`, 'd y by d x', r`The normal derivative. There is only one letter, $x$.`],
[r`$\partial$`, 'curly d', r`Same idea as $d$, but the function has two or more letters.`],
[r`$\pd{z}{x}$`, 'partial z by x', r`Differentiate by $x$. Treat $y$ as a number.`],
[r`$f_x$`, 'f x', r`A shorter way to write $\pd{f}{x}$. If $f=x^2y$, then $f_x=2xy$.`],
[r`$f_y$`, 'f y', r`Differentiate by $y$. Treat $x$ as a number. If $f=x^2y$, then $f_y=x^2$.`],
[r`$\Delta x$`, 'delta x', r`A small step in $x$. From $2$ to $2.1$, $\Delta x=0.1$. It is <b>one symbol</b>, not $\Delta$ times $x$. The printed slide writes it $\delta x$, the doctor writes $\Delta x$ by hand.`],
[r`$f(x+\Delta x,y)$`, 'f after the step', r`Put $x+\Delta x$ in place of every $x$. Leave $y$ alone.`],
[r`$\displaystyle\lim_{\Delta x\to0}$`, 'limit as delta x goes to 0', r`Make the step smaller and smaller. At the end, put $\Delta x=0$.`]]],
['second', 'Second derivatives', [
[r`$f_{xx}=\pds{f}{x}$`, 'f x x', r`Differentiate by $x$, then by $x$ again. If $f=x^2y$, then $f_{xx}=2y$.`],
[r`$f_{yy}=\pds{f}{y}$`, 'f y y', r`Differentiate by $y$, then by $y$ again.`],
[r`$f_{xy}=\pdm{f}{x}{y}$`, 'f x y', r`Once by each letter. The order does not matter here: $f_{xy}=f_{yx}$. If $f=x^2y$, both are $2x$.`]]],
['chain', 'Chain rule', [
[r`$u,v$ or $r,s,t$`, 'the middle letters', r`Short names for the brackets. In $f(y-z,\;z-x,\;x-y)$, call them $r,s,t$.`],
[r`$\pd{z}{u}\pd{u}{x}$`, 'one branch of the tree', r`Go from $z$ down to $u$, then from $u$ down to $x$, and multiply.`],
[r`$\dd{z}{t}$`, 'd z by d t', r`Straight $d$, because in the end $z$ depends on $t$ only. The slide writes it $\pd{z}{t}$, same thing.`],
[r`$du,\;dx,\;dy$`, 'd u, d x, d y', r`Very small changes in $u$, $x$ and $y$.`]]],
['jacobian', 'Jacobian', [
[r`$J$`, 'the Jacobian', r`The number or expression you get from the determinant.`],
[r`$\frac{\partial(u,v)}{\partial(x,y)}$`, 'Jacobian of u, v by x, y', r`Another way to write $J$. It is <b>not</b> a normal fraction. Top letters are the rows, bottom letters are the columns.`],
[r`$\J{u,v}{x,y}$`, 'J of u, v by x, y', r`Exactly the same thing again.`],
[r`$\begin{vmatrix}a&b\\c&d\end{vmatrix}$`, 'determinant', r`$ad-bc$`],
[r`$J'$`, 'J dash', r`The Jacobian the other way round. It is not a derivative. $J\,J'=1$`]]],
['depend', 'Dependence', [
[r`$J=0$`, 'dependent', r`$u$ and $v$ are related. You can write one using the other.`],
[r`$J\ne0$`, 'independent', r`There is no relation between them.`]]],
['maxmin', 'Max and min', [
[r`$\D$`, 'D test', r`$f_{xx}f_{yy}-(f_{xy})^2$. Its sign tells you the type of the point. The section writes it $D_f$.`],
[r`$l,m,n$`, 'l, m, n', r`The printed slides use them for $l=f_{xx},\;m=f_{xy},\;n=f_{yy}$. So $ln-m^2$ is $\D$. Here $ln$ is $l$ times $n$, <b>not</b> a log.`],
[r`$f_x=0,\;f_y=0$`, 'stationary point', r`The surface is flat there. It can be a max, a min or a saddle.`]]],
['taylor', 'Taylor', [
[r`$(a,b)$`, 'the point', r`You expand around it. “In powers of $(x-1)$ and $(y+2)$” means $a=1,\;b=-2$.`],
[r`$f_x(a,b)$`, 'f x at a, b', r`Find $f_x$ first, then put $x=a$ and $y=b$. It is a number.`],
[r`$2!\;\;3!$`, 'factorial', r`$2!=2\times1=2\qquad3!=3\times2\times1=6$`],
[r`$\cdots$`, 'and so on', r`There are more terms, but you stop here.`]]],
['double', 'Double integrals', [
[r`$\int f\,dx$`, 'integral by x', r`The opposite of the derivative. $dx$ tells you $x$ is the letter, everything else is a number.`],
[r`$\int_a^b$`, 'from a to b', r`$a$ is the bottom limit, $b$ is the top limit.`],
[r`$\Big[\;F\;\Big]_a^b$`, 'F from a to b', r`Put $b$ in $F$, then put $a$ in $F$, and subtract. $\left[x^2\right]_1^3=9-1=8$`],
[r`$\iint f\,dy\,dx$`, 'double integral', r`Two integrals. Do the inside letter first, here $y$, then $x$.`],
[r`$R$`, 'the region', r`The area in the plane you integrate over.`]]],
['triple', 'Triple integrals', [
[r`$\iiint f\,dz\,dy\,dx$`, 'triple integral', r`Three integrals, from inside to outside: $z$, then $y$, then $x$.`],
[r`$dV$`, 'd V', r`Short for $dx\,dy\,dz$.`],
[r`$r,\;\theta,\;\phi$`, 'r, theta, phi', r`Just other letters, like $x,y,z$. $\theta$ and $\phi$ are angles.`]]],
['separable', 'Differential equations', [
[r`$\dd{y}{x}$ or $y'$`, 'd y by d x, y dash', r`The derivative of $y$. In these questions you look for $y$ itself.`],
[r`$\frac{d^2y}{dx^2}$ or $y''$`, 'second derivative', r`Differentiate twice. It is not a square. $\left(\dd{y}{x}\right)^2$ is a square.`],
[r`$c$`, 'the constant', r`An unknown number that comes with every integral. Find it only if they give you a condition.`]]],
['exact', 'Exact equations', [
[r`$M$`, 'M', r`Everything multiplied by $dx$.`],
[r`$N$`, 'N', r`Everything multiplied by $dy$, with its sign.`],
[r`$\pd{M}{y}=\pd{N}{x}$`, 'the exact test', r`$M$ goes with $dx$ but you differentiate it by $y$. $N$ is the opposite.`]]],
['linear', 'Constant coefficients', [
[r`$D$`, 'D operator', r`Means “differentiate”. $Dy=\dd{y}{x}$ and $D^2y=\frac{d^2y}{dx^2}$.`],
[r`$f(D)\,y=0$`, 'the equation written with D', r`$y''-3y'+2y=0$ becomes $(D^2-3D+2)\,y=0$.`],
[r`$m$`, 'm', r`A normal unknown number. You put it in place of $D$.`],
[r`A.E`, 'auxiliary equation', r`The equation in $m$: $\;m^2-3m+2=0$`],
[r`$m_1,m_2$`, 'the roots', r`The solutions of the A.E. Here $m_1=1,\;m_2=2$.`],
[r`$c_1,c_2$`, 'the constants', r`Unknown numbers, one for each root.`],
[r`$y_c$ or C.F`, 'complementary function', r`The answer you build from the roots. Here $y_c=c_1e^{x}+c_2e^{2x}$.`]]],
['exam', 'Only in the old exams', [
[r`$\mu$`, 'mu, the integrating factor', r`What you multiply the whole equation by, so that you can integrate it.`],
[r`$y_p$`, 'particular solution', r`The part of the answer that comes from the right hand side. The full answer is $y=y_c+y_p$.`],
[r`$W$`, 'Wronskian', r`A determinant of $y_1,y_2$ and their derivatives: $\;W=y_1y_2'-y_2y_1'$`]], 'Your lecture files do not have these.']];

const symRows = g => `<table class="tb sym"><tbody>${g[2].map(s => `<tr><td>${s[0]}</td><td><b>${s[1]}</b>${s[2]}</td></tr>`).join('')}</tbody></table>`;
/* inside a lesson: only its own symbols. In an exam: all of them */
const symBox = id => { const G = SYMBOLS.filter(g => id ? g[0] === id : 1); return G.length ? `<details class="xtra syms"><summary>What do the symbols mean?</summary>${G.map(g => (id ? '' : `<h3>${g[1]}</h3>${g[3] ? `<p class="src">${g[3]}</p>` : ''}`) + symRows(g)).join('')}${id ? `<p><a href="#symbols">All the symbols</a></p>` : ''}</details>` : ''; };
const symPage = () => `<p>What each one is called and what it means.</p>
<div class="rule"><h3>One letter, different meanings</h3><p>$D$ in a domain: the points you are allowed to use.</p><p>$\\D$ in max and min: the number that tells you the type of the point.</p><p>$D$ in differential equations: “differentiate”.</p></div>`
  + SYMBOLS.map(g => `<h2>${g[1]}</h2>${g[3] ? `<p class="src">${g[3]}</p>` : ''}${symRows(g)}`).join('');
