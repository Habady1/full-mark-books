/* Lessons 9–15, the method table, formulas and slide mistakes. */
LESSONS.push({ id: 'superposition', t: 'Superposition', src: 'Lecture 9, Sheet 9', part: 'Theorems', body: [
r`<p class="lead">One source at a time, then add. The work is in redrawing the circuit, so draw a new one for each source.</p>
<div class="rule"><h3>Turning a source off</h3><table class="tb"><tbody><tr><td>Voltage source</td><td>short circuit (a wire)</td></tr><tr><td>Current source</td><td>open circuit (remove it)</td></tr><tr><td>Dependent source</td><td><b>stays</b>, never turn it off</td></tr></tbody></table>$$I=I_1+I_2\qquad V=V_1+V_2$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Keep one independent source, turn the others off and redraw.</li><li>Find the part of the answer from this source, with its sign.</li><li>Repeat for every independent source.</li><li>Add the parts with their signs.</li></ol></div>
<div class="warn"><b>Power does not add.</b> $P\ne P_1+P_2$. Find the total current or voltage first, then $P=I^2R$. Superposition works only for linear circuits.</div>`,
ex('s9-2', 'One voltage and one current source', 'Lecture 9, Sheet 9, 2', r`Use the superposition theorem to find $v$.`, 's9q2', r`
# The 6 V source alone, the 3 A is open:
@ s9q2 off:I1
v_1=\frac{4}{4+8}(6)=2\Vo
? The open source has no current, so the 8 Ω and the 4 Ω are in series.<br>Voltage divider: $v$ is on the 4 Ω, so 4 goes on top.
# The 3 A source alone, the 6 V is a short:
@ s9q2 off:V1
i_3=\frac{8}{4+8}(3)=2\Am
? The 6 V is now a wire, so the 8 Ω and the 4 Ω are in parallel.<br>Current divider: the other resistor, 8, goes on top.
v_2=4i_3=4(2)=8\Vo
# Total:
v=v_1+v_2=2+8
! v=10\Vo`),
ex('p-2', 'Two voltage sources that oppose', 'Lecture 9, Example 2', r`$V_1=12$ V and $V_2=6$ V oppose each other in one loop. Calculate the current.`, 'l9two', r`
# The 12 V source alone:
@ l9two off:V2
I_1=\frac{12}{2+4+6}=1\Am
? The 6 V is now a wire, so it is one loop. The current is the voltage over all the resistors.
# The 6 V source alone, its current goes the other way:
@ l9two off:V1
I_2=\frac{6}{2+4+6}=0.5\Am
? The 12 V is now a wire. The two sources push opposite ways, so this current is against $I_1$.
# Take the direction of $I_1$ as positive:
I=I_1-I_2=1-0.5
! I=0.5\Am`),
ex('p-3', 'The dependent source stays', 'Lecture 9', r`Use superposition to find $v_x$.`, 'l9vx', r`
# The 10 V source alone, the 2 A is open. KCL at the top node:
@ l9vx off:I1
\frac{v_1-10}{20}+\frac{v_1}{4}-0.1v_1=0
? The dependent source stays on, because $v_1$ still controls it.
# Multiply by 20 to remove the fractions:
v_1-10+5v_1-2v_1=0
4v_1=10
v_1=2.5\Vo
# The 2 A source alone, the 10 V is a short:
@ l9vx off:V1
\frac{v_2}{20}-2+\frac{v_2}{4}-0.1v_2=0
? The 10 V is a wire, so the 20 Ω goes to the ground: $\frac{v_2}{20}$. The 2 A enters the node, so $-2$. The dependent source enters too, so $-0.1v_2$.
# Multiply by 20:
v_2-40+5v_2-2v_2=0
4v_2=40
v_2=10\Vo
# Total:
v_x=v_1+v_2=2.5+10
! v_x=12.5\Vo`),
{ gen: 'superp', t: 'Superposition' },
r`<h2>Solve these on paper</h2>`,
pr('p-abc', 'Two sources with kΩ', 'Lecture 9, circuits A, B and C', r`Find $v_o$ with superposition. The slide draws the circuits and gives no answer.`, 'l9abc', r`
# The 20 V source alone:
@ l9abc off:V2
v_{o1}=\frac{10}{6+10+4}(20)=10\Vo
? The 10 V is now a wire, so all the resistors are in series.<br>$v_o$ is on the 10 kΩ, so 10 goes on top.
# The 10 V source alone, its current goes the other way:
@ l9abc off:V1
v_{o2}=-\frac{10}{6+10+4}(10)=-5\Vo
? The 20 V is a wire now. The current goes through the 10 kΩ from the $-$ side of $v_o$ to its $+$ side, so this part is negative.
# Total:
v_o=v_{o1}+v_{o2}=10-5
! v_o=5\Vo`),
pr('s9-1', 'Find a current', 'Sheet 9, 1', r`Use the superposition theorem to find $I_x$.`, 's9q1', r`
# The 30 V source alone, the −6 A is open:
@ s9q1 off:I1
10\pl(5+5)=\frac{10\times 10}{10+10}=5\Om
V_A=\frac{5}{5+10}(30)=10\Vo
? Voltage divider: the 5 Ω you just made is in series with the 10 Ω of the source.
I_x'=\frac{10}{5+5}=1\Am
? The path of $I_x$ is 5 Ω + 5 Ω, and $V_A$ is across all of it.
# The −6 A source alone, the 30 V is a short. −6 A up is the same as 6 A down, so 6 A leaves node B:
@ s9q1 off:V1
10\pl 10=5\Om
? The 30 V is a wire now, so both 10 Ω go from A to the bottom.
I_x''=\frac{5}{5+(5+5)}(6)=2\Am
? The 6 A comes to B by two ways. One is the 5 Ω from the bottom. The other is the path of $I_x$: 5 Ω and the 5 Ω you just made, 10 Ω in all.<br>Current divider: the <b>other</b> way, 5, goes on top.
# Total:
I_x=I_x'+I_x''=1+2
! I_x=3\Am`),
pr('s9-3', 'With a dependent source', 'Sheet 9, 3', r`Use the superposition theorem to find $i_o$ and $v_o$.`, 's9q3', r`
# The 6 A source alone, the 30 V is a short:
@ s9q3 off:V1
# KCL at B:
-i_o-4i_o+\frac{v_B}{20}=0
? The dependent source stays on, and its $4i_o$ enters B.
v_B=100i_o
? From the line above: $\frac{v_B}{20}=5i_o$.
v_A=v_B+10i_o=110i_o
? $i_o$ goes from A to B, so A is higher by the voltage of the 10 Ω.
# KCL at A:
-6+\frac{110i_o}{40}+i_o=0
? The 6 A enters A, so $-6$. The 40 Ω goes to the ground, so $\frac{v_A}{40}$. $i_o$ leaves A.
2.75i_o+i_o=6
3.75i_o=6
i_o'=1.6\Am,\quad v_o'=10(1.6)=16\Vo
# The 30 V source alone, the 6 A is open:
@ s9q3 off:I1
# KCL at A:
\frac{v_A}{40}+i_o=0
? The 6 A is open, so only the 40 Ω and $i_o$ are at A.
v_A=-40i_o
v_B=v_A-10i_o=-50i_o
? $-40i_o-10i_o=-50i_o$.
# KCL at B:
-i_o-4i_o+\frac{v_B+30}{20}=0
? The $+$ of the 30 V is at the ground, so its top is $-30$ V. Then $v_B-(-30)=v_B+30$.
# Multiply by 20 and put $v_B=-50i_o$:
-20i_o-80i_o-50i_o+30=0
150i_o=30
i_o''=0.2\Am,\quad v_o''=10(0.2)=2\Vo
# Total:
i_o=1.6+0.2=1.8\Am
v_o=16+2=18\Vo
! i_o=1.8\Am,\quad v_o=18\Vo`),
pr('s9-4', 'Three sources', 'Sheet 9, 4', r`Use the superposition theorem to find $v_o$.`, 's9q4', r`
# The 20 V source alone:
@ s9q4 off:I1,I2
6\pl(4+2)=3\Om
? The 4 Ω and the 2 Ω are in series, and together they are in parallel with the 6 Ω.
v_{o1}=\frac{3}{3+3}(20)=10\Vo
? Voltage divider between this 3 Ω and the 3 Ω of the source.
# The 2 A source alone. It takes 2 A out of node B:
@ s9q4 off:V1,I2
\frac{1}{R}=\frac{1}{3}+\frac{1}{6}+\frac{1}{4+2}=\frac{2+1+1}{6}=\frac{2}{3}
? The 20 V is a wire, so node A is the ground. All three ways go from B to the ground, so they are in parallel.
R=\frac{3}{2}=1.5\Om
v_{o2}=-2(1.5)=-3\Vo
? The arrow of the source points left, so it takes 2 A out of B. That 2 A must come back to B through the resistors.
# Where the minus comes from: follow the green arrows. The current goes UP in the 3 Ω, so it enters the $-$ side of $v_o$ and leaves the $+$ side:
@ s9q4 off:V1,I2 e:R4 flow
? 1 A comes up through the 3 Ω, 0.5 A through the 6 Ω and 0.5 A through the 4 Ω and 2 Ω. Together 2 A. Check: $v_{o2}=-1(3)=-3$ V.
# The 1 A source alone:
@ s9q4 off:V1,I1
6\pl 3=2\Om
? The 20 V is a wire, so the 6 Ω also goes from B to the ground, like the 3 Ω.
# The path to the right is 2 + 2 = 4 Ω and the path to the left is 4 Ω:
i=\frac{4}{4+4}(1)=0.5\Am
? The two paths are equal, so the current splits in half.
v_{o3}=0.5(2)=1\Vo
? The 0.5 A enters B and goes through the 2 Ω, which is $6\pl 3$. Ohm: $V=IR$.
# Here the current goes DOWN in the 3 Ω. It enters the $+$ side of $v_o$, so this part is positive:
@ s9q4 off:V1,I1 e:R4 flow
# Total:
v_o=v_{o1}+v_{o2}+v_{o3}=10-3+1
! v_o=8\Vo`),
{ qz: 'fill', def: 1, id: 'def-superposition', t: 'Definitions', src: 'Lecture 9', list: [["State the superposition theorem.", "In any linear bilateral network containing two or more independent sources, the current through or voltage across any element is equal to the algebraic sum of the currents or voltages produced by each independent source acting alone."], ["How do you turn off an ideal voltage source, and why?", "Replace it with a short circuit, because its internal resistance is zero."], ["How do you turn off an ideal current source, and why?", "Replace it with an open circuit, because it has infinite internal resistance."], ["Why do dependent sources stay active?", "Because their values depend on another voltage or current in the circuit."], ["Why can’t power be calculated directly using superposition?", "Because power is a nonlinear function of voltage and current. First calculate the total voltage or current, then the power."]] },
] });

LESSONS.push({ id: 'source', t: 'Source transformation', src: 'Lecture 10, Sheet 10', part: 'Theorems', body: [
r`<p class="lead">Swap a voltage source in series with $R$ for a current source in parallel with the same $R$, until one loop or one pair of nodes is left.</p>
<div class="rule"><h3>The swap</h3>$$V_s=R\,I_s\qquad I_s=\frac{V_s}{R}$$<p>The resistor keeps its value.<br>The arrow of the current source points to the $+$ side of the voltage source.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Do not touch the element you are asked about.</li><li>Start far from it. Swap, then combine what becomes series or parallel.</li><li>Series voltage sources add. Parallel current sources add. Watch the directions.</li><li>Redraw after every swap.</li></ol></div>
<div class="warn"><b>You cannot swap</b> a voltage source with no series resistor ($R=0$) or a current source with no parallel resistor ($R=\infty$). Dependent sources can be swapped, but keep the quantity that controls them.</div>`,
ex('s10-1', 'Down to one pair of nodes', 'Lecture 10, Sheet 10, 1', r`Use source transformation to find $v_o$.`, 's10q1', r`
# 3 A with 4 Ω becomes a voltage source, and 12 V with 3 Ω becomes a current source:
V=4\times 3=12\Vo,\qquad I=\frac{12}{3}=4\Am
? The swap is only $V=IR$ or $I=\frac{V}{R}$. The resistor keeps its value.
@ s10q1a
# 4 Ω and 2 Ω in series, then swap back:
4+2=6\Om,\qquad I=\frac{12}{6}=2\Am
? After the swap the 4 Ω and the 2 Ω carry the same current, so they are in series.
@ s10q1b
# Combine the parallel resistors and the sources:
6\pl 3=\frac{6\times 3}{6+3}=2\Om,\qquad I=4-2=2\Am
? The two current sources point opposite ways, so subtract them.
@ s10q1c
# Current divider:
i=\frac{2}{2+8}(2)=0.4\Am
? The other resistor, 2, goes on top.
v_o=8i=8(0.4)
! v_o=3.2\Vo`),
ex('s10-3', 'Down to one loop', 'Lecture 10, Sheet 10, 3', r`Find $i_o$ using source transformation.`, 's10q3', r`
# 4 A with 3 Ω, and 2 A with 5 Ω:
V=3\times 4=12\Vo,\qquad V=5\times 2=10\Vo
@ s10q3a
# In series: the resistors add and the sources add:
3+2+5=10\Om,\qquad 12+10=22\Vo
? Both sources push the same way, so they add.
@ s10q3b
# Swap 22 V with 10 Ω:
I=\frac{22}{10}=2.2\Am
? As a current source, its 10 Ω is in parallel with the other 10 Ω. Now they can join.
@ s10q3c
# 10 Ω parallel with 10 Ω, then swap back:
10\pl 10=5\Om,\qquad V=5\times 2.2=11\Vo
@ s10q3d
# KVL:
-12+9i_o+11=0
? The 4 Ω and the 5 Ω are in series: $4+5=9$. Clockwise, you meet the 12 V at its $-$ side and the 11 V at its $+$ side.
9i_o=12-11=1
i_o=\frac{1}{9}=0.1111\Am
! i_o=111.11\mAm`),
{ gen: 'convert', t: 'Swap and simplify' },
r`<h2>Solve these on paper</h2>`,
pr('s10-2', 'Two swaps', 'Sheet 10, 2', r`Find $i_o$ using source transformation.`, 's10q2', r`
# On the left, 6 Ω and 3 Ω are in parallel with the 5 A:
6\pl 3=2\Om
V=2\times 5=10\Vo
# In series with the 5 V, and the 1 Ω and 4 Ω are in series:
10+5=15\Vo,\qquad 1+4=5\Om
? Both voltages push the same way, so they add.
@ s10q2a
# Swap 15 V with 2 Ω and add the 3 A:
I=\frac{15}{2}+3=10.5\Am
? Both currents enter the top node, so they add.
@ s10q2b
# KCL at the top node:
\frac{v}{2}+\frac{v}{7}+\frac{v}{5}=10.5
? What leaves through the three resistors equals what enters from the source. All three have the same voltage $v$.
0.5v+0.143v+0.2v=10.5
0.843v=10.5
v=\frac{10.5}{0.843}=12.46\Vo
i_o=\frac{12.46}{7}
! i_o=1.78\Am`),
pr('l10-x', 'Exercise with 39 Ω', 'Lecture 10, exercise', r`Convert the current source to a voltage source, then find $I_1$ and $V_{ab}$.`, 'l10ex', r`
# 2 A with 6.8 Ω, the arrow points to the right so the + is on the right:
E=IR=2\times 6.8=13.6\Vo
@ l10exa
# KVL clockwise:
-12+10I_1+6.8I_1-13.6+39I_1=0
? One loop, so $I_1$ is in every resistor. You meet both sources at their $-$ side.
55.8I_1=25.6
? $10+6.8+39=55.8$ and $12+13.6=25.6$.
I_1=0.45878\Am
V_{ab}=39I_1=39(0.45878)
! I_1=458.78\mAm\text{ clockwise},\quad V_{ab}=17.89\Vo`),
{ qz: 'fill', def: 1, id: 'def-source', t: 'Definitions', src: 'Lecture 10', list: [["What is source transformation?", "Replacing a voltage source in series with a resistor by an equivalent current source in parallel with the same resistor, or the opposite, without changing the behavior of the circuit at its terminals."]] },
] });

LESSONS.push({ id: 'thevenin', t: 'Thevenin’s theorem', src: 'Lecture 11 & 12, Sheet 11 & 12', part: 'Theorems', body: [
r`<p class="lead">Any linear circuit seen from two terminals is one voltage source $V_{Th}$ in series with one resistor $R_{Th}$.</p>
<figure class="cf" data-c="the"><figcaption>The Thevenin equivalent with its load.</figcaption></figure>
<div class="rule"><h3>The two values</h3><p>$V_{Th}$ = the open-circuit voltage at a-b.<br>$R_{Th}$ = the resistance seen from a-b with the independent sources off.</p><h3>The load</h3>$$I_L=\frac{V_{Th}}{R_{Th}+R_L}$$$$V_L=I_LR_L=\frac{R_L}{R_{Th}+R_L}V_{Th}$$$$P_L=I_L^2R_L$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Take $R_L$ out and mark a and b. It is the load, not a part of the equivalent.</li><li>$R_{Th}$: voltage sources short, current sources open. Look in from a-b.</li><li>$V_{Th}$: put the sources back, a-b open. Use mesh or nodal.</li><li>Draw the equivalent, put $R_L$ back and find the load current.</li></ol></div>
<div class="rule"><h3>If it looks different in the exam</h3><p>$R_L$ drawn between a and b: take it out first.<br>a and b drawn with nothing between them: $R_L$ is already out, so start with $R_{Th}$.<br>No a and b, only a resistor to find the current in: that resistor is $R_L$. Take it out and call its two ends a and b.</p><p>The steps after that are the same.</p></div>
<div class="warn"><b>With a-b open</b>, a resistor that only goes to terminal a has no current and no voltage drop. If there is a <b>dependent source</b>, leave it on and use a test source, see <a href="#norton">Norton</a>.</div>`,
ex('s11-1', 'Thevenin equivalent and two loads', 'Lecture 11 & 12, Sheet 11 & 12, 1', r`Find the Thevenin equivalent circuit to the left of the terminals a-b. Then find the current through $R_L=6$ Ω and $16$ Ω.`, 's1112q1 x:rl', r`
# $R_L$ is only the load that you connect at a-b. First take it out and leave a-b open:
@ s1112q1
# Now solve only what is left. $R_L$ stays the same, so you put it back at the end.
# Find $R_{Th}$. 32 V short, 2 A open:
@ s1112q1 off:V1,I1
R_{Th}=4\pl 12+1=\frac{4\times 12}{4+12}+1=4\Om
? Looking in from a, you pass the 1 Ω, then the 4 Ω and the 12 Ω in parallel.
# Find $V_{Th}$ with mesh analysis:
@ s1112q1 x:m
-32+4i_1+12(i_1-i_2)=0
? You meet the 32 V at its $-$ side. The 4 Ω is only in mesh 1. The 12 Ω is shared with mesh 2.
i_2=-2\Am
? The 2 A source is on the edge of mesh 2 and points against $i_2$.
-32+4i_1+12i_1-12i_2=0
16i_1=32+12i_2=32+12(-2)=8
i_1=0.5\Am
# Now walk from b to a: along the bottom wire, up the 12 Ω, then through the 1 Ω to a:
@ s1112q1 e:R2,R3
V_{Th}=V_{12\Omega}+V_{1\Omega}
? A wire has no voltage, so only the two resistors on the way count.
V_{1\Omega}=1(0)=0
? a is open, so the current has nowhere to go and the 1 Ω has no current. So a has the same voltage as the top of the 12 Ω, and b is its bottom.
V_{12\Omega}=12(i_1-i_2)
? $V=IR$. In the 12 Ω, $i_1$ goes down and $i_2$ goes up, so its current is $i_1-i_2$.
V_{Th}=12(i_1-i_2)+0=12(0.5-(-2))=12(2.5)=30\Vo
# The equivalent circuit with the load:
@ the
I_L=\frac{V_{Th}}{R_{Th}+R_L}=\frac{30}{4+R_L}
# When $R_L=6$ Ω:
I_L=\frac{30}{4+6}=3\Am
# When $R_L=16$ Ω:
I_L=\frac{30}{4+16}=1.5\Am
! V_{Th}=30\Vo,\quad R_{Th}=4\Om
! I_L=3\Am\;(6\Om),\quad I_L=1.5\Am\;(16\Om)`),
{ ...pr('own-1', 'The current source in the place of the resistor', 'Extra, not in your files', r`The same shape, but the current source took the place of the resistor in the middle. Find the Thevenin equivalent at a-b, then the current through $R_L=5$ Ω.`, 'own1 x:rl', r`
# $R_L$ is only the load that you connect at a-b. First take it out and leave a-b open:
@ own1
# Now solve only what is left. $R_L$ stays the same, so you put it back at the end.
# Find $R_{Th}$. 45 V short, 3 A open:
@ own1 off:V1,I1
R_{Th}=3\pl 6+2=\frac{3\times 6}{3+6}+2=4\Om
# Find $V_{Th}$. The 3 A is now between mesh 1 and mesh 2, so it is a supermesh:
@ own1 x:m e:V1,R1,R2
-45+3i_1+6i_2=0
? You do not know the voltage of a current source, so go around it: 45 V, 3 Ω, then 6 Ω.
# KCL for the 3 A source:
@ own1 x:m e:I1
i_2-i_1=3
? The arrow goes up. In that branch $i_2$ goes up and $i_1$ goes down, so $i_2$ comes first.
i_2=i_1+3
# Put it in the first equation:
-45+3i_1+6(i_1+3)=0
9i_1=45-18=27
i_1=3\Am,\qquad i_2=3+3=6\Am
# Walk from b to a: up the 6 Ω, then through the 2 Ω:
@ own1 x:m e:R2,R3
V_{Th}=6i_2+2(0)=6(6)=36\Vo
? The 6 Ω is now only in mesh 2, so its current is $i_2$ alone, not $i_1-i_2$. a is open, so the 2 Ω has no current.
# Put the load back on the equivalent circuit:
@ own1e
I_L=\frac{V_{Th}}{R_{Th}+R_L}=\frac{36}{4+5}=4\Am
! R_{Th}=4\Om,\quad V_{Th}=36\Vo,\quad I_L=4\Am`), own: 1 },
{ ...pr('own-2', 'The current source along the top', 'Extra, not in your files', r`Now the current source took the place of the first resistor. Find the Thevenin equivalent at a-b, then the current through $R_L=6$ Ω.`, 'own2 x:rl', r`
# $R_L$ is only the load that you connect at a-b. First take it out and leave a-b open:
@ own2
# Now solve only what is left. $R_L$ stays the same, so you put it back at the end.
# Find $R_{Th}$. 12 V short, 3 A open:
@ own2 off:V1,I1
R_{Th}=6\pl 3+4=\frac{6\times 3}{6+3}+4=6\Om
? The open current source cuts the left side away.
# Find $V_{Th}$. The 3 A is only in mesh 1:
@ own2 x:m e:I1
i_1=3\Am
? It points the same way as $i_1$. It fixes the current, so the 12 V changes nothing here.
# KVL in mesh 2:
@ own2 x:m e:R1,R2
6(i_2-i_1)+3i_2=0
9i_2=6i_1=6(3)=18
i_2=2\Am
# Walk from b to a: up the 3 Ω, then through the 4 Ω:
@ own2 x:m e:R2,R3
V_{Th}=3i_2+4(0)=3(2)=6\Vo
? a is open, so the 4 Ω has no current.
# Put the load back on the equivalent circuit:
@ own2e
I_L=\frac{V_{Th}}{R_{Th}+R_L}=\frac{6}{6+6}=0.5\Am
! R_{Th}=6\Om,\quad V_{Th}=6\Vo,\quad I_L=0.5\Am`), own: 1 },
{ gen: 'thev', t: 'Thevenin equivalent' },
{ qz: 'fill', def: 1, id: 'def-thevenin', t: 'Definitions', src: 'Lecture 11 & 12', list: [["State Thevenin’s theorem.", "Any linear, bilateral two-terminal network can be replaced, as viewed from its two terminals, by an equivalent ideal voltage source $V_{Th}$ connected in series with an equivalent resistance $R_{Th}$."], ["What is the Thevenin voltage?", "The open-circuit voltage measured between the two load terminals."], ["What is the Thevenin resistance?", "The equivalent resistance seen looking into the load terminals after deactivating all independent sources."]] },
] });

LESSONS.push({ id: 'norton', t: 'Norton’s theorem', src: 'Lecture 11 & 12, Sheet 11 & 12', part: 'Theorems', body: [
r`<p class="lead">The same idea with a current source $I_N$ in parallel with $R_N$.</p>
<div class="rule"><h3>The two values</h3>$$I_N=I_{SC}\qquad R_N=R_{Th}$$<p>$I_{SC}$ is the current in a wire from a to b.</p><h3>Between Thevenin and Norton</h3>$$I_N=\frac{V_{Th}}{R_{Th}}\qquad V_{Th}=I_NR_N$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Remove the load.</li><li>$R_N$: sources off, look in from a-b, the same as $R_{Th}$.</li><li>$I_N$: sources on, put a wire from a to b and find its current.</li><li>Draw $I_N$ in parallel with $R_N$.</li></ol></div>
<div class="warn"><b>The wire kills its neighbour.</b> A resistor directly across a-b is shorted when you find $I_N$, so it has no current.</div>`,
ex('s11-2', 'Norton equivalent', 'Lecture 11 & 12, Sheet 11 & 12, 2', r`Find the Norton equivalent circuit at terminals a-b.`, 's1112q2', r`
# Find $R_N$. 2 A open, 12 V short:
@ s1112q2 off:I1,V1
R_N=5\pl(8+4+8)=5\pl 20=\frac{20\times 5}{25}=4\Om
? The 8, 4 and 8 Ω are one path in series, and the 5 Ω is across it.
# Find $I_N$. Short a-b, the 5 Ω is ignored:
@ s1112q2 x:sc,m
i_1=2\Am
? The 2 A source is on the outer edge of mesh 1 and points the same way as $i_1$, so it gives $i_1$.
8i_2+4(i_2-i_1)+8i_2-12=0
? The two 8 Ω are only in mesh 2. The 4 Ω is shared with mesh 1. You go up through the 12 V, so you meet its $-$ first.
20i_2-4i_1-12=0
? The wire takes all the current, so the 5 Ω has none.
20i_2=12+4(2)=20
i_2=1\Am=I_{SC}=I_N
? $i_2$ is the only current in the wire from a to b, and the current in that wire is $I_N$.
# The equivalent circuit:
@ nor
! I_N=1\Am,\quad R_N=4\Om`),
ex('no-t', r`$R_N$ with a dependent source`, 'Lecture 11 & 12', r`Find $R_N$ at a-b. The independent sources are already off and a test source $v_o=1$ V is connected.`, 'lnor', r`
# The 4 Ω is short-circuited by the wire next to it:
i_x=0
2i_x=0
? The dependent source is $2i_x$, so it gives nothing.
# The 5 Ω has the whole 1 V:
@ lnor e:R2,V1
i_o=\frac{1}{5}=0.2\Am
R_N=\frac{v_o}{i_o}=\frac{1}{0.2}
? Ohm’s law with the test source: the 1 V over the current that it gives.
! R_N=5\Om`),
{ gen: 'norton', t: 'Norton equivalent' },
r`<h2>Solve these on paper</h2>`,
pr('s11-3', 'A source across the top', 'Sheet 11 & 12, 3', r`Find the Norton equivalent with respect to the terminals a, b.`, 's1112q3', r`
# Find $R_N$. 60 V short, 4 A open:
@ s1112q3 off:V1,I1
R_N=8+10\pl 40=8+\frac{10\times 40}{10+40}=16\Om
? Looking in from a, you pass the 8 Ω, then the 10 Ω and the 40 Ω in parallel.
# Find $I_N$. Put a wire from a to b and use KCL at the middle node V. All three currents leave it:
@ s1112q3 x:sc,v
\frac{V-60}{10}+\frac{V}{40}+\frac{V}{8}=0
? The wire makes a the same as b, 0 V, so the 8 Ω has $\frac{V}{8}$.
# Multiply by 40, because 10, 40 and 8 all go into 40:
4(V-60)+V+5V=0
4V-240+V+5V=0
10V=240
V=24\Vo
i_{8\Omega}=\frac{24}{8}=3\Am
? The 8 Ω has V $=24$ on one side and a $=0$ on the other. Ohm: $\frac{24-0}{8}$.
# KCL at a:
I_N=i_{8\Omega}+4=3+4
? Both currents enter a, and the wire takes them both.
! I_N=7\Am,\quad R_N=16\Om`),
{ qz: 'fill', def: 1, id: 'def-norton', t: 'Definitions', src: 'Lecture 11 & 12', list: [["State Norton’s theorem.", "Any linear bilateral two-terminal network can be replaced by an equivalent current source $I_N$ connected in parallel with an equivalent resistance $R_N$."], ["What is the Norton current?", "The current that flows through a short circuit connected across the output terminals of the network."]] },
] });

LESSONS.push({ id: 'maxpower', t: 'Maximum power transfer', src: 'Lecture 11 & 12, Sheet 11 & 12', part: 'Theorems', body: [
r`<p class="lead">Which load takes the most power? The one equal to $R_{Th}$.</p>
<div class="rule"><h3>Maximum power</h3>$$R_L=R_{Th}$$$$I_L=\frac{V_{Th}}{2R_{Th}}\qquad P_{max}=\frac{V_{Th}^2}{4R_{Th}}$$</div>
<section class="gen" data-curve><div class="t"><h2>Move the load</h2><p class="src">Sheet 11 & 12, question 4</p></div></section>`,
ex('mp-d', r`Why $R_L=R_{Th}$`, 'Lecture 11 & 12', r`Prove that the power is maximum when $R_L=R_{Th}$.`, '', r`
P_L=I_L^2R_L=\left(\frac{V_{Th}}{R_{Th}+R_L}\right)^2R_L
? $P=I^2R$. The current is $V_{Th}$ over the two resistors in series, $R_{Th}+R_L$.
# For the maximum:
\frac{dP_L}{dR_L}=0
? At the top of a curve the slope is 0.
V_{Th}^2\left[\frac{(R_{Th}+R_L)^2-2R_L(R_{Th}+R_L)}{(R_{Th}+R_L)^4}\right]=0
R_{Th}+R_L-2R_L=0
? A fraction is 0 when its top is 0. Then divide by $R_{Th}+R_L$.
R_L=R_{Th}
P_{max}=\left(\frac{V_{Th}}{2R_{Th}}\right)^2R_{Th}
? Put $R_{Th}$ in place of $R_L$ in the first line. $R_{Th}+R_{Th}=2R_{Th}$.
! P_{max}=\frac{V_{Th}^2}{4R_{Th}}`),
ex('s11-4', r`Find $R_L$ and the maximum power`, 'Lecture 11 & 12, Sheet 11 & 12, 4', r`Find the value of $R_L$ for maximum power transfer. Find the maximum power.`, 's1112q4 x:rl', r`
# $R_L$ is only the load that you connect at a-b. First take it out and leave a-b open:
@ s1112q4
# Now solve only what is left. $R_L$ stays the same, and it comes back at the end.
# Find $R_{Th}$. 12 V short, 2 A open:
@ s1112q4 off:V1,I1
R_{Th}=2+3+6\pl 12=5+\frac{6\times 12}{18}=9\Om
? Looking in from a, you pass the 2 Ω and the 3 Ω, then the 6 Ω and the 12 Ω in parallel.
# Find $V_{Th}$ with a-b open:
@ s1112q4 x:m
-12+6i_1+12(i_1-i_2)=0
? You meet the 12 V at its $-$ side. The 6 Ω is only in mesh 1. The 12 Ω is shared with mesh 2.
-12+18i_1-12i_2=0
i_2=-2\Am
? The 2 A source is on the edge of mesh 2 and points against $i_2$.
18i_1=12+12(-2)=-12
i_1=-\frac{2}{3}\Am
# KVL around the outer loop to a-b:
@ s1112q4 e:V1,R1,R3,R4
-12+6i_1+3i_2+2(0)+V_{Th}=0
? The 6 Ω has $i_1$ and the 3 Ω has $i_2$. a-b is open, so the 2 Ω has no current. You go down from a to b, so you meet the $+$ of $V_{Th}$.
-12+6\left(-\frac{2}{3}\right)+3(-2)+V_{Th}=0
V_{Th}=12+4+6=22\Vo
# Maximum power:
R_L=R_{Th}=9\Om
P_{max}=\frac{V_{Th}^2}{4R_L}=\frac{(22)^2}{4\times 9}
! R_L=9\Om,\quad P_{max}=13.44\Wa`),
{ gen: 'maxp', t: 'Maximum power' },
{ qz: 'fill', def: 1, id: 'def-maxpower', t: 'Definitions', src: 'Lecture 11 & 12', list: [["State the maximum power transfer theorem.", "In a linear DC circuit, maximum power is transferred from the source network to the load when the load resistance equals the Thevenin equivalent resistance of the source network."]] },
] });

LESSONS.push({ id: 'opamp', t: 'Op-amps: inverting, summing, non-inverting', src: 'Lecture 13 & 14, Sheet 13 & 14', part: 'Op-amps', body: [
r`<p class="lead">Find which input the signal goes to and you know the formula.</p>
<div class="rule"><h3>Ideal op-amp</h3>$$V_o=A_{OL}(V_+-V_-)$$<table class="tb"><tbody><tr><td>Open-loop gain $A_{OL}$</td><td>$\infty$</td></tr><tr><td>Input resistance $R_{in}$</td><td>$\infty$</td></tr><tr><td>Output resistance $R_{out}$</td><td>$0$</td></tr><tr><td>Bandwidth</td><td>$\infty$</td></tr><tr><td>Input offset voltage</td><td>$0$</td></tr></tbody></table>
<h3>Two golden rules, with negative feedback</h3>$$I_+=I_-=0\qquad V_+=V_-$$</div>
<div class="rule"><h3>Inverting: signal to the − input</h3>$$V_o=-\frac{R_f}{R_{in}}V_{in}$$<h3>Summing: many signals to the − input</h3>$$V_o=-\left(\frac{R_f}{R_1}V_1+\frac{R_f}{R_2}V_2+\frac{R_f}{R_3}V_3\right)$$<p>All resistors equal: $V_o=-(V_1+V_2+V_3)$.</p><h3>Non-inverting: signal to the + input</h3>$$V_o=\left(1+\frac{R_f}{R_1}\right)V_{in}$$</div>
<table class="tb"><thead><tr><th></th><th>Inverting</th><th>Non-inverting</th></tr></thead><tbody><tr><th>Signal goes to</th><td>$-$ input</td><td>$+$ input</td></tr><tr><th>Gain</th><td>$-\frac{R_f}{R_{in}}$</td><td>$1+\frac{R_f}{R_1}$</td></tr><tr><th>Phase</th><td>180° (sign flips)</td><td>0° (same sign)</td></tr></tbody></table>
<div class="how"><h3>If you forget the formula</h3><ol><li>Write $V_-=V_+$. If the $+$ input is on the ground, $V_-=0$. This is the <b>virtual ground</b>.</li><li>Write KCL at the $-$ input. No current enters the op-amp.</li><li>Solve for $V_o$.</li></ol></div>
<div class="warn"><b>Output current.</b> $i_o$ from the op-amp feeds the load <b>and</b> the feedback resistor. Add both.</div>`,
ex('o-1', 'Inverting', 'Lecture 13 & 14, Example 1', r`The circuit has $v_i=0.5$ V. Calculate the output voltage $v_o$ and the current in the 10 kΩ resistor.`, 'op1:V1=0.5V', r`
v_o=-\frac{R_f}{R_{in}}v_i=-\frac{25}{10}(0.5)
? $v_i$ goes to the $-$ input, so this is inverting.<br>$R_f=25$ kΩ joins the output to the input. $R_{in}=10$ kΩ is at $v_i$.
v_o=-1.25\Vo
# The − input is a virtual ground, 0 V:
i=\frac{v_i-0}{10\times 10^3}=\frac{0.5}{10\times 10^3}=0.00005\Am
? The $+$ input is on the ground and $V_-=V_+$, so all of the 0.5 V is across the 10 kΩ.<br>Multiply by $10^6$ to get µA: $50\,\mu\text{A}$.
! v_o=-1.25\Vo,\quad i=50\,\mu\text{A}`),
ex('o-3', 'Two sources, one at each input', 'Lecture 13 & 14, Example 3', r`Calculate the output voltage $v_o$.`, 'op3', r`
# Superposition. The 6 V alone, the circuit is inverting:
@ op3 off:V2
v_{o1}=-\frac{10}{4}(6)=-15\Vo
? The 4 V is now a wire, so the $+$ input is on the ground.
# The 4 V alone, the circuit is non-inverting:
@ op3 off:V1
v_{o2}=\left(1+\frac{10}{4}\right)(4)=14\Vo
? The 6 V is now a wire, so the only signal is at the $+$ input.
v_o=v_{o1}+v_{o2}=-15+14
! v_o=-1\Vo`),
{ gen: 'op', t: 'Recognise and solve' },
r`<h2>Solve these on paper</h2>`,
pr('s13-1', 'Inverting', 'Sheet 13 & 14, 1', r`If $v_i=2$ V, calculate: (a) the output voltage $v_o$ and (b) the current in the 10 kΩ resistor.`, 'op1', r`
v_o=-\frac{R_f}{R_{in}}v_i=-\frac{25}{10}(2)=-5\Vo
? $v_i$ goes to the $-$ input, so use the inverting formula.
i=\frac{v_i-0}{10\times 10^3}=\frac{2}{10\times 10^3}=0.2\mAm
? $V_-=V_+=0$, so all of the 2 V is across the 10 kΩ. Volts over kΩ gives mA directly: $\frac{2}{10}=0.2$ mA.
! v_o=-5\Vo,\quad i=0.2\mAm`),
pr('s13-2', 'Summing with a load', 'Lecture 13 & 14, Example 2, Sheet 13 & 14, 2', r`Calculate $v_o$ and $i_o$.`, 'op2', r`
# Summing amplifier with two inputs:
v_o=-\left[\frac{10}{5}(2)+\frac{10}{2.5}(1)\right]=-(4+4)
? Each input has its own ratio, $R_f$ over its own resistor. Both go to the $-$ input, so the minus is outside.
v_o=-8\Vo
# $i_o$ goes into the 10 kΩ and the 2 kΩ. Point a is at 0 V:
@ op2 e:R3,R4
i_o=\frac{v_o-0}{10}+\frac{v_o-0}{2}\quad\text{(mA)}
? The op-amp feeds both resistors, so add the two currents. Volts over kΩ gives mA.
i_o=-0.8-4=-4.8\mAm
? $\frac{-8}{10}=-0.8$ and $\frac{-8}{2}=-4$. The minus means the current really goes into the op-amp.
! v_o=-8\Vo,\quad i_o=-4.8\mAm
# The slide prints −3.8 V and −1.425 mA. Those do not fit the values drawn in the circuit.`),
pr('s13-6', 'Summing with three inputs', 'Sheet 13 & 14, 6', r`Calculate $v_o$ if $v_1=0$ V, $v_2=1$ V and $v_3=1$ V.`, 'op6', r`
v_o=-\left[\frac{10}{10}v_1+\frac{10}{20}v_2+\frac{10}{40}v_3\right]
? Each input has its own ratio, $R_f$ over its own resistor. All go to the $-$ input, so the minus is outside.
v_o=-\left[1(0)+0.5(1)+0.25(1)\right]
! v_o=-0.75\Vo`),
{ qz: 'fill', def: 1, id: 'def-opamp', t: 'Definitions', src: 'Lecture 13 & 14', list: [["What is an operational amplifier?", "An electronic device used to amplify the difference between two input voltages."], ["What are the five characteristics of an ideal op-amp?", "Infinite open-loop voltage gain, infinite input resistance, zero output resistance, infinite bandwidth and zero input offset voltage."], ["What are the two golden rules?", "No current enters the input terminals, and the voltage at the inverting input is approximately equal to the voltage at the non-inverting input. They need negative feedback."], ["What is a virtual ground?", "A point whose voltage is zero, but it is not physically connected to ground."], ["What is a summing amplifier?", "An op-amp circuit that adds two or more input voltages."]] },
] });

LESSONS.push({ id: 'opamp2', t: 'Op-amps: difference and cascaded', src: 'Lecture 13 & 14, Sheet 13 & 14', part: 'Op-amps', body: [
r`<div class="rule"><h3>Difference amplifier</h3>$$v_o=\left(1+\frac{R_2}{R_1}\right)\left(\frac{R_4}{R_3+R_4}\right)v_2-\frac{R_2}{R_1}v_1$$<p>When $\frac{R_2}{R_1}=\frac{R_4}{R_3}$:</p>$$v_o=\frac{R_2}{R_1}(v_2-v_1)$$</div>
<figure class="cf" data-c="opd:R1=1Ω,R2=1Ω,R3=1Ω,R4=1Ω:names"><figcaption>$v_1$ goes to the $-$ input through $R_1$. $v_2$ goes to the $+$ input through $R_3$ and $R_4$.</figcaption></figure>
<div class="rule"><h3>Cascaded amplifiers</h3><p>The output of one stage is the input of the next one.</p>$$A=A_1A_2A_3$$</div>
<div class="how"><h3>How to solve a cascade</h3><ol><li>Name the output of each stage a, b, …</li><li>Say the type of each stage: inverting, non-inverting or summing.</li><li>Solve the first stage, then use its output in the next one.</li></ol></div>`,
{ gen: 'op2', t: 'Difference and cascaded' },
r`<h2>Solve these on paper</h2>`,
pr('s13-4', 'Two non-inverting stages', 'Lecture 13 & 14, Example 5, Sheet 13 & 14, 4', r`Find $v_o$ and $i_o$.`, 'op4', r`
# First stage, non-inverting:
@ op4 e:V1,O1,R1,R2
v_a=\left(1+\frac{12}{3}\right)(20)=100\mVo
? The signal goes to the $+$ input, so use $1+\frac{R_f}{R_1}$ and the sign stays.<br>$R_f$ is the resistor from the output back to the $-$ input: 12 kΩ. $R_1$ goes from the $-$ input to the ground: 3 kΩ.
# Second stage, non-inverting:
@ op4 e:O2,R3,R4
v_o=\left(1+\frac{10}{4}\right)v_a=(1+2.5)(100)=350\mVo
? The output of the first stage, 100 mV, is the input of the second. Here $R_f=10$ kΩ and $R_1=4$ kΩ.
# $i_o$ is the current in the 10 kΩ, and $v_b=v_a=100$ mV:
i_o=\frac{v_o-v_b}{10\times 10^3}=\frac{(350-100)\times 10^{-3}}{10\times 10^3}
? $v_b$ is the $-$ input of the second op-amp. $V_-=V_+$, so it equals $v_a$.<br>250 mV over 10 kΩ is 25 µA, because mV over kΩ gives µA.
! v_o=350\mVo,\quad i_o=25\,\mu\text{A}`),
pr('s13-5', 'Two inverters and a summer', 'Sheet 13 & 14, 5', r`If $v_1=1$ V and $v_2=2$ V, find $v_o$.`, 'op5', r`
# Stage A, inverting:
@ op5 e:S1,R1,R2,O1
v_a=-\frac{6}{2}v_1=-3(1)=-3\Vo
? The signal goes to the $-$ input, so the sign flips. $R_f=6$ kΩ goes back from the output, and 2 kΩ is at $v_1$.
# Stage B, inverting:
@ op5 e:S2,R4,R5,O2
v_b=-\frac{8}{4}v_2=-2(2)=-4\Vo
? The same as stage A: $R_f=8$ kΩ and 4 kΩ is at $v_2$.
# Stage C, summing:
@ op5 e:R3,R6,R7,O3
v_o=-\left[\frac{10}{5}v_a+\frac{10}{15}v_b\right]
? The outputs of A and B are the two inputs of stage C. Each one gets $R_f$ over its own resistor.
v_o=-\left[2(-3)+\frac{2}{3}(-4)\right]=6+2.667
? Minus times minus is plus, so the answer is positive.
! v_o=8.667\Vo`),
pr('s13-3', 'Design an amplifier', 'Lecture 13 & 14, Example 4, Sheet 13 & 14, 3', r`Design an op amp circuit with inputs $v_1$ and $v_2$ such that $v_o=-5v_1+3v_2$.`, '', r`
# Difference amplifier:
v_o=\left(1+\frac{R_2}{R_1}\right)\left(\frac{R_4}{R_3+R_4}\right)v_2-\frac{R_2}{R_1}v_1
# Compare the $v_1$ terms:
\frac{R_2}{R_1}=5
R_2=5R_1
? $v_1$ must be multiplied by $-5$, so this ratio must be 5.
# Compare the $v_2$ terms:
(1+5)\left(\frac{R_4}{R_3+R_4}\right)=3
\frac{R_4}{R_3+R_4}=\frac{1}{2}
R_3=R_4
? The fraction is $\frac{1}{2}$ only when the two are equal.
# Choose $R_1=10$ kΩ and $R_3=20$ kΩ, any values with these ratios are right:
! R_1=10\kOm,\quad R_2=50\kOm,\quad R_3=R_4=20\kOm
@ opd`),
{ qz: 'fill', def: 1, id: 'def-opamp2', t: 'Definitions', src: 'Lecture 13 & 14', list: [["What is a difference amplifier?", "A circuit that amplifies the difference between two input voltages."], ["What is a cascaded amplifier, and what is it for?", "Two or more amplifier stages connected one after another, to obtain a higher overall voltage gain."]] },
] });

/* Which method? [circuit, question, options, right option, reason] */
const METHODS = [
  ['s56q1', 'Find the node voltages.', 'Nodal analysis', 'The two sources are current sources and there is a ground. Two nodes, two equations.'],
  ['s78q2', 'Find the currents.', 'Mesh analysis', 'Only voltage sources and three clear meshes.'],
  ['s56q4', 'Find $v$ and $i$.', 'Supernode', 'The 6 V source is between two nodes and neither one is the ground.'],
  ['l78ex2', 'Find $i_1$ and $i_2$.', 'Supermesh', 'The 6 A source is shared by the two meshes.'],
  ['s34q10', 'Get $R_{AB}$.', 'Star-delta', 'Nothing is in series and nothing is in parallel.'],
  ['s34q7', 'Find $i_1$.', 'Series and parallel', 'One source and a ladder. Fold it from the far side.'],
  ['s1112q1', 'Find the current for $R_L=6$ Ω and for $R_L=16$ Ω.', 'Thevenin', 'The load changes and the rest stays, so replace the rest once.'],
  ['s10q3', 'Find $i_o$.', 'Source transformation', 'Each current source has a resistor in parallel, so everything can fold into one loop.'],
  ['s78q4', 'Find the mesh currents.', 'Mesh analysis', 'The 4 A source is on the outer edge, so it gives $I_2$ directly. It is not a supermesh.'],
  ['s1112q4', 'Which $R_L$ takes the most power?', 'Thevenin', '$R_L=R_{Th}$, so you need $R_{Th}$ and $V_{Th}$ first.'],
];

const FORMULAS = [
  ['basics', 'Quantities and Ohm’s law', r`$$I=\frac{Q}{t}\qquad V=\frac{E}{Q}\qquad V=IR$$$$P=VI=I^2R=\frac{V^2}{R}\qquad W=Pt=QV$$$$G=\frac{1}{R}\qquad R=\frac{\rho L}{A}$$<p>Current enters $+$: $p=+vi$, absorbs. Current leaves $+$: $p=-vi$, supplies.</p>`],
  ['kirchhoff', 'KCL and KVL', r`$$b=l+n-1\qquad\sum i=0\qquad\sum v=0$$<p>KCL: leaving $+$, entering $-$. KVL: clockwise, write the sign you meet first.</p>`],
  ['resistors', 'Series, parallel, dividers', r`$$R_{eq}=R_1+R_2\qquad R_{eq}=\frac{R_1R_2}{R_1+R_2}$$$$v_1=\frac{R_1}{R_1+R_2}v\qquad i_1=\frac{R_2}{R_1+R_2}i$$`],
  ['star', 'Star and delta', r`$$R_1=\frac{R_bR_c}{R_a+R_b+R_c}$$$$R_a=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}$$<p>Equal resistors: $R_Y=\frac{R_\Delta}{3}$.</p>`],
  ['nodal', 'Nodal and supernode', r`$$\frac{V_1}{R}+\frac{V_1-V_2}{R}\pm I_s=0$$<p>Source entering $-$, leaving $+$. Voltage source between two nodes: supernode, one KCL for both and one KVL for the source.</p>`],
  ['mesh', 'Mesh and supermesh', r`$$-V+RI_1+R(I_1-I_2)=0$$<p>Current source between two meshes: supermesh, one KVL around the outside and one KCL for the source.</p>$$I_1=\frac{\Delta_1}{\Delta}\qquad I_2=\frac{\Delta_2}{\Delta}\qquad I_3=\frac{\Delta_3}{\Delta}$$`],
  ['superposition', 'Superposition', r`$$I=I_1+I_2\qquad P\ne P_1+P_2$$<p>Voltage source off = short. Current source off = open. Dependent sources stay.</p>`],
  ['source', 'Source transformation', r`$$V_s=RI_s\qquad I_s=\frac{V_s}{R}$$<p>The arrow points to the $+$ side.</p>`],
  ['thevenin', 'Thevenin and Norton', r`$$V_{Th}=V_{OC}\qquad I_N=I_{SC}\qquad R_{Th}=R_N=\frac{V_{Th}}{I_N}$$$$I_L=\frac{V_{Th}}{R_{Th}+R_L}$$`],
  ['maxpower', 'Maximum power', r`$$R_L=R_{Th}\qquad P_{max}=\frac{V_{Th}^2}{4R_{Th}}$$`],
  ['opamp', 'Op-amps', r`$$I_+=I_-=0\qquad V_+=V_-$$<p>Inverting, summing, non-inverting:</p>$$V_o=-\frac{R_f}{R_{in}}V_{in}\qquad V_o=\left(1+\frac{R_f}{R_1}\right)V_{in}$$$$V_o=-\left(\frac{R_f}{R_1}V_1+\frac{R_f}{R_2}V_2+\frac{R_f}{R_3}V_3\right)$$<p>Difference, with matched resistors:</p>$$V_o=\frac{R_2}{R_1}(V_2-V_1)$$`],
];

const FIXES = [
  ['opamp', 'Lecture 13 & 14, Example 2', r`$v_o=-3.8$ V and $i_o=-1.425$ mA`, r`$v_o=-8$ V and $i_o=-4.8$ mA for the circuit as drawn (2 V with 5 kΩ, 1 V with 2.5 kΩ, 10 kΩ feedback, 2 kΩ load). The same circuit is Sheet 13 & 14, question 2.`],
  ['nodal', 'Lecture 5 & 6, node 2', r`$\frac{V_1-V_2}{6}+\frac{V_2}{7}+4=0$`, r`$\frac{V_2-V_1}{6}+\frac{V_2}{7}+4=0$. At node 2, $V_2$ goes first. The slide’s final answers, $-2$ V and $-14$ V, are right.`],
  ['resistors', 'Lecture 3 & 4, equal parallel resistors', r`$\frac{1}{R_{eq}}=\frac{R}{N}$`, r`$R_{eq}=\frac{R}{N}$`],
  ['supermesh', 'Lecture 7 & 8, supermesh', r`$-6-i_1+i_2$ with nothing after it`, r`$-6-i_1+i_2=0$, so $i_2=i_1+6$`],
  ['thevenin', 'Lecture 11 & 12, list of symbols', r`$Z_{th}$: the load resistance`, r`$R_L$: the load resistance`],
  ['basics', 'Lecture 1 & 2, circuit elements', r`Under passive elements: “An active element can NOT generate energy”`, r`A <b>passive</b> element cannot generate energy. The heading “Examples of passive elements” over generators, batteries and op-amps should say active.`],
  ['source', 'Sheet 10, question 1', r`“Use source transformation to find in the circuit”`, r`Find $v_o$. The symbol is missing from the question.`],
];

/* The main lessons, one for each lecture of the doctor. g = the sign on its tile, in = its parts. */
const MAIN = [
  { id: 'c1', g: '\\Omega', t: 'Basic quantities and Ohm’s law', src: 'Lecture 1 & 2, Sheet 1', in: { basics: '' } },
  { id: 'c2', g: '\\Sigma i', t: 'KCL, KVL and resistors', src: 'Lecture 3 & 4, Sheet 3 & 4', in: { kirchhoff: 'KCL and KVL', resistors: 'Series, parallel, dividers', star: 'Star and delta' } },
  { id: 'c3', g: 'V_1', t: 'Nodal analysis', src: 'Lecture 5 & 6, Sheet 5 & 6', in: { nodal: 'Nodal', supernode: 'Supernode' } },
  { id: 'c4', g: 'I_1', t: 'Mesh analysis', src: 'Lecture 7 & 8, Sheet 7 & 8', in: { mesh: 'Mesh', supermesh: 'Supermesh' } },
  { id: 'c5', g: '+', t: 'Superposition', src: 'Lecture 9, Sheet 9', in: { superposition: '' } },
  { id: 'c6', g: '\\rightleftarrows', t: 'Source transformation', src: 'Lecture 10, Sheet 10', in: { source: '' } },
  { id: 'c7', g: 'R_{Th}', t: 'Thevenin, Norton, maximum power', src: 'Lecture 11 & 12, Sheet 11 & 12', in: { thevenin: 'Thevenin', norton: 'Norton', maxpower: 'Maximum power' } },
  { id: 'c8', g: '\\triangleright', t: 'Op-amps', src: 'Lecture 13 & 14, Sheet 13 & 14', in: { opamp: 'Inverting, summing, non-inverting', opamp2: 'Difference and cascaded' } },
];

/* Calculator page. These tips are not in the lecture files. */
const CALC = r`<h1>Calculator</h1><p class="lead">Write the equations and $\Delta$ on paper. Let the calculator do the multiplying.</p>
<p class="src">These tips are not in your files. The keys are for Casio.</p>
<div class="rule"><h3>Solve 2 or 3 equations at once</h3><p>This gives $V_1,V_2,V_3$ or $I_1,I_2,I_3$ with no determinants.</p>
<table class="tb"><tbody><tr><td><b>fx-991ES PLUS<br>fx-570ES PLUS</b></td><td>MODE → 5 (EQN) → <b>1</b> for 2 unknowns, <b>2</b> for 3 unknowns</td></tr><tr><td><b>fx-991EX</b></td><td>MENU → Equation/Func → Simul Equation → <b>2</b> or <b>3</b></td></tr></tbody></table>
<p>The names change a little between models. A small calculator such as the fx-82 does not have this mode.</p></div>
<div class="how"><h3>Example, Sheet 5 & 6, question 2</h3><ol><li>Put the equations in order, with the plain number on the right:</li></ol>$$\begin{aligned}3V_1-2V_2-V_3&=12\\-4V_1+7V_2-V_3&=0\\2V_1-3V_2+V_3&=0\end{aligned}$$<ol style="counter-reset:h 1"><li>Type each row and press <b>=</b> after every number:</li></ol><p class="keys2">3 <b>=</b> −2 <b>=</b> −1 <b>=</b> 12 <b>=</b><br>−4 <b>=</b> 7 <b>=</b> −1 <b>=</b> 0 <b>=</b><br>2 <b>=</b> −3 <b>=</b> 1 <b>=</b> 0 <b>=</b></p><ol style="counter-reset:h 2"><li>Press <b>=</b> again. $X=4.8$ is $V_1$, then $Y=2.4$ is $V_2$, then $Z=-2.4$ is $V_3$.</li></ol></div>
<div class="rule"><h3>You do not have to remove the fractions</h3><p>Collect the numbers beside each unknown and type them as fractions.</p>$$-1+\frac{V_1}{2}+\frac{V_1-V_2}{6}=0$$<p>Beside $V_1$: $\frac12+\frac16$. Beside $V_2$: $-\frac16$. On the right: $1$.</p><p class="keys2">1÷2+1÷6 <b>=</b> −1÷6 <b>=</b> 1 <b>=</b></p></div>
<div class="rule"><h3>Parallel resistors in one line</h3><p>Use the $x^{-1}$ key. For 6, 12 and 4 Ω in parallel:</p><p class="keys2">(6 <b>x⁻¹</b> + 12 <b>x⁻¹</b> + 4 <b>x⁻¹</b>) <b>x⁻¹</b> <b>=</b> 2</p></div>
<div class="rule"><h3>Fraction or decimal</h3><p>Press <b>S⇔D</b> to change $\frac{40}{3}$ to $13.33$.</p></div>
<div class="warn"><b>For the marks:</b> still write the equations, $\Delta$, $\Delta_1,\Delta_2,\Delta_3$ and the division. Then check that $\frac{\Delta_1}{\Delta}$ gives the number on the calculator.</div>`;
