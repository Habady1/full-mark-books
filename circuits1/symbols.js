/* What every symbol means. One group per lesson, shown inside the lesson and all together on the Symbols page.
   [symbol, how to say it, what it means]. A symbol that starts with @ is a drawing, written like the circuits. */
const SVGB = p => `<svg class="ck" viewBox="0 0 110 50" style="--w:2.2" aria-hidden="true">${p}</svg>`;
const SYMBOLS = [
['draw basics', 'The drawing', [
['@R1 0,0 2.2,0 6Ω', 'resistor', r`It resists the current. The number is its resistance.`],
['@V1 0,0 2.2,0 12V', 'voltage source', r`Gives a fixed voltage. The $+$ side is the higher side.`],
[SVGB('<path d="M4,25H48M48,8V42M60,16V34M60,25H106"/>'), 'battery', r`Also a voltage source. The long line is the $+$ side.`],
['@I1 0,0 2.2,0 2A', 'current source', r`Gives a fixed current. It goes where the arrow points.`],
['@E1 0,0 2.2,0 4 lab=4i_o', 'dependent voltage source', r`A diamond. Its voltage depends on something else in the circuit. Here it is $4$ times $i_o$.`],
['@G1 0,0 2.2,0 5 lab=5i_o', 'dependent current source', r`A diamond with an arrow. Its current depends on something else in the circuit.`],
['@W 0,0 1.1,0 2.2,0\nW 1.1,0 1.1,.4\nGND 1.1,.4', 'ground, reference node', r`The voltage here is $0$ V. You measure the other nodes from it.`],
['@W 0,0 1.1,0\nW 1.1,0 2.2,0\nW 1.1,0 1.1,.7', 'connection', r`The dot means the wires are joined.`],
['@T a 0,0 l\nT b 1.4,0 r', 'terminals', r`Two open ends, a and b. Something can be connected between them.`],
['@R1 0,0 2.2,0 6Ω pm=v', 'voltage across the resistor', r`$v$ is from the $+$ side to the $-$ side.`],
['@R1 0,0 2.2,0 6Ω i=i', 'current', r`The small arrow is the direction you choose. If the answer is negative, the real current goes the other way.`],
['@M i_1 .5,.5 R1', 'mesh current', r`A current that goes around the whole mesh, in the direction of the arrow.`],
[SVGB('<path d="M4,28H28l4,-10 8,20 8,-20 8,20 8,-20 8,20 4,-10H106M36,46L72,8"/><path class="hd" d="M77,3L73,14L66,7Z"/>'), 'variable resistor', r`You can change its value. The lecture draws $R_L$ this way.`]]],
['basics', 'Quantities', [
[r`$Q$ or $q$`, 'charge', r`How much electricity passed. Unit: coulomb, C.`],
[r`$I$ or $i$`, 'current', r`How much charge passes every second. Unit: ampere, A.`],
[r`$V$ or $v$`, 'voltage', r`The energy given to each coulomb. Unit: volt, V.`],
[r`$R$`, 'resistance', r`How hard it is for the current to pass. Unit: ohm, $\Omega$.`],
[r`$P$ or $p$`, 'power', r`The energy used every second. Unit: watt, W.`],
[r`$W,\;w$ or $E$`, 'energy', r`Power times time. Unit: joule, J, or Wh.`],
[r`$t$`, 'time', r`In seconds.`],
[r`$G$`, 'conductance', r`The opposite of resistance, $G=\frac{1}{R}$. Unit: siemens, S.`],
[r`$\rho$`, 'rho, resistivity', r`How much the material itself resists. In $R=\frac{\rho L}{A}$, $L$ is the length of the wire and $A$ is the area of its cross section.`],
[r`$I$ and $i$`, 'capital and small letters', r`The capital is for a constant value, the small one is for a value that can change with time. In your problems you use them the same way.`],
[r`$\Delta q$`, 'delta q', r`How much $q$ changed. If it was $5$ C and became $25$ C, then $\Delta q=20$ C. It is <b>one name</b>, not $\Delta$ times $q$.`],
[r`$\frac{dq}{dt}$`, 'd q by d t', r`The derivative: how fast the charge changes.`]]],
['basics', 'Small letters before the unit', [
[r`$\text{k}$`, 'kilo', r`$\times10^3$. $\;5\kOm=5000\Om$`],
[r`$\text{M}$`, 'mega', r`$\times10^6$. $\;2\,\text{M}\Omega=2\,000\,000\Om$`],
[r`$\text{m}$`, 'milli', r`$\times10^{-3}$. $\;25\mAm=0.025\Am$`],
[r`$\mu$`, 'micro', r`$\times10^{-6}$. $\;50\,\mu\text{A}=0.00005\Am$`]]],
['kirchhoff', 'KCL and KVL', [
[r`$\sum$`, 'sum', r`Add all of them, with their signs.`],
[r`KCL`, 'Kirchhoff’s current law', r`$\sum i=0$ at a node. What goes in comes out.`],
[r`KVL`, 'Kirchhoff’s voltage law', r`$\sum v=0$ around a closed loop.`],
[r`$b,\;l,\;n$`, 'branches, loops, nodes', r`How many of each: $b=l+n-1$.`],
[r`$v_{ab}$`, 'v a b', r`The voltage of a minus the voltage of b: $v_{ab}=v_a-v_b$. If $v_a=8$ and $v_b=3$, then $v_{ab}=5\Vo$ and $v_{ba}=-5\Vo$.`]]],
['resistors', 'Series, parallel, dividers', [
[r`$R_{eq}$`, 'equivalent resistance', r`One resistor that can replace all of them.`],
[r`$6\pl3$`, '6 parallel 3', r`$\frac{6\times3}{6+3}=2\Om$. It is <b>not</b> a division.`],
[r`$R_{ab}$`, 'resistance between a and b', r`The $R_{eq}$ you see when you look in from a and b.`],
[r`$R_1+\dots+R_N$`, 'and so on', r`Continue until the last one. $N$ is how many there are.`],
[r`$v_o,\;i_o$`, 'v out, i out', r`Usually the voltage or current they ask you to find. Look for it on the drawing.`]]],
['star', 'Star and delta', [
[r`$\Delta$`, 'delta', r`Three resistors in a triangle.`],
[r`$Y$`, 'star, wye', r`Three resistors that meet at one point in the middle.`],
[r`$R_a,R_b,R_c$`, 'delta resistors', r`The three sides of the triangle.`],
[r`$R_1,R_2,R_3$`, 'star resistors', r`The three arms of the star.`],
[r`$R_\Delta,\;R_Y$`, 'R delta, R star', r`Used when the three resistors are equal: $R_\Delta=3R_Y$.`]]],
['nodal', 'Nodal', [
[r`$V_1,\;V_2$`, 'node voltages', r`The voltage of node 1 and node 2, measured from the ground.`],
[r`$\frac{V_1-V_2}{R}$`, 'current from node 1 to node 2', r`Ohm’s law. The resistor is between the two nodes, so its voltage is $V_1-V_2$.`],
[r`$\frac{V_1}{R}$`, 'current from node 1 to the ground', r`The same thing, but the other side is $0$ V.`]]],
['supernode', 'Supernode', [
[r`$v_1,\;v_2$`, 'the two sides', r`The voltages of the two nodes that the source connects.`],
[r`$v_2-v_1=2$`, 'the equation of the source', r`A 2 V source with its $+$ at node 2. It is always the $+$ side minus the $-$ side.`]]],
['mesh', 'Mesh', [
[r`$I_1,\;I_2$`, 'mesh currents', r`The current that goes around mesh 1 and around mesh 2.`],
[r`$R(I_1-I_2)$`, 'shared resistor', r`Two mesh currents pass through it in opposite directions, so you subtract.`],
[r`$R_{11}$`, 'R one one', r`All the resistors in mesh 1, added. It is not “eleven”.`],
[r`$R_{12}$`, 'R one two', r`The resistor shared by mesh 1 and mesh 2, with a minus.`]]],
['nodal mesh supermesh', 'Solving with determinants', [
[r`$\begin{vmatrix}a&b\\c&d\end{vmatrix}$`, 'determinant', r`$ad-bc$`],
[r`$\Delta$`, 'delta', r`The determinant of the numbers beside the unknowns.`],
[r`$\Delta_1$`, 'delta one', r`The same determinant, but the right side replaces column 1. Then $I_1=\frac{\Delta_1}{\Delta}$.`]]],
['supermesh', 'Supermesh', [
[r`$i_2-i_1=6$`, 'the equation of the source', r`A 6 A source between two meshes. The mesh current that goes with its arrow, minus the other one.`]]],
['superposition', 'Superposition', [
[r`$I_1,\;I_2$`, 'the parts', r`$I_1$ is the answer from source 1 alone, $I_2$ from source 2 alone. Here they are <b>not</b> mesh currents.`],
[r`$I=I_1+I_2$`, 'the total', r`Add the parts with their signs.`],
[r`$V_s=0$`, 'voltage source off', r`Short circuit: replace it with a wire.`],
[r`$I_s=0$`, 'current source off', r`Open circuit: remove it.`]]],
['source', 'Source transformation', [
[r`$V_s$`, 'V source', r`The value of the voltage source. The $s$ is for source.`],
[r`$I_s$`, 'I source', r`The value of the current source.`],
[r`$R_s$`, 'R source', r`The resistor that goes with the source. It keeps its value after the swap.`]]],
['thevenin norton maxpower', 'The load', [
[r`$\text{a-b}$`, 'the terminals', r`The two points where the load is connected. It is <b>not</b> a minus b.`],
[r`$R_L$`, 'load resistance', r`The resistor you remove first and put back at the end.`],
[r`$I_L,\;V_L,\;P_L$`, 'of the load', r`The current, voltage and power of $R_L$.`]]],
['thevenin maxpower', 'Thevenin', [
[r`$V_{Th}$`, 'V Thevenin', r`The voltage between a and b after you remove the load.`],
[r`$V_{OC}$`, 'open circuit voltage', r`The same thing: $V_{Th}=V_{OC}$.`],
[r`$R_{Th}$`, 'R Thevenin', r`The resistance you see from a and b with the independent sources off.`]]],
['norton', 'Norton', [
[r`$I_N$`, 'I Norton', r`The current in a wire from a to b.`],
[r`$I_{SC}$`, 'short circuit current', r`The same thing: $I_N=I_{SC}$.`],
[r`$R_N$`, 'R Norton', r`The same as $R_{Th}$.`]]],
['maxpower', 'Maximum power', [
[r`$P_{max}$`, 'maximum power', r`The most power the load can take. You get it when $R_L=R_{Th}$.`]]],
['opamp', 'Op-amps', [
['@O1 1,1\nW .3,.5 1,.5\nW .3,1.5 1,1.5\nW 2.8,1 3.4,1', 'op-amp', r`Two inputs on the left, $-$ and $+$. One output on the right.`],
[r`$V_-$`, 'inverting input', r`The voltage at the $-$ input. The sign is only its name, the voltage can be positive.`],
[r`$V_+$`, 'non-inverting input', r`The voltage at the $+$ input.`],
[r`$I_-,\;I_+$`, 'input currents', r`The currents into the two inputs. Both are $0$.`],
[r`$V_{in}$ or $v_i$`, 'input voltage', r`The signal you put in.`],
[r`$V_o$ or $V_{out}$`, 'output voltage', r`The signal that comes out.`],
[r`$R_f$`, 'feedback resistor', r`The resistor from the output back to the $-$ input.`],
[r`$R_{in}$ or $R_1$`, 'input resistor', r`The resistor between the signal and the $-$ input. In non-inverting, it goes from the $-$ input to the ground.`],
[r`$A_{OL}$`, 'open loop gain', r`The gain of the op-amp alone, with no feedback. Ideal: $\infty$.`],
[r`$\infty$`, 'infinity', r`Bigger than any number.`]]],
['opamp2', 'Difference and cascaded', [
[r`$v_1,\;v_2$`, 'the two signals', r`$v_1$ goes to the $-$ side, $v_2$ goes to the $+$ side.`],
[r`$A$`, 'gain', r`Output over input, $A=\frac{v_o}{v_i}$. A gain of $5$ makes the signal $5$ times bigger. It is not ampere here.`],
[r`$A_1,\;A_2$`, 'gain of each stage', r`Multiply them to get the total gain.`],
[r`$v_a,\;v_b$`, 'voltages in the middle', r`The voltages at points a and b on the drawing.`]]]];

const SYM = STUDY.symbols(SYMBOLS, s => s[0] === '@' ? draw(parseC(s.slice(1))) : s, `<div class="rule"><h3>One letter, different meanings</h3>
<p><b>Δ:</b> $\\Delta q$ is a change. $\\Delta$ alone in equations is the determinant. In a drawing it is a triangle of resistors.</p>
<p><b>W:</b> in a formula it is energy. After a number it is watt: 5 W.</p>
<p><b>V:</b> in a formula it is the voltage. After a number it is volt: 5 V.</p>
<p><b>A:</b> after a number it is ampere. In $\\frac{\\rho L}{A}$ it is the area. In op-amps it is the gain.</p></div>`);
