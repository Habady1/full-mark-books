/* Lessons 1–8. In a solution every line is one math line; "# " starts a line of words, "? " says why the line above is true (only the important ones), "@ circuit state" draws the circuit as it is at that step, "! " is the boxed answer. */
const r = String.raw;
const ex = (id, t, src, q, c, sol) => ({ k: 'ex', id, t, src, q, c, sol });      // worked example, open
const pr = (id, t, src, q, c, sol) => ({ k: 'pr', id, t, src, q, c, sol });      // solve on paper, solution hidden
const LESSONS = [];

LESSONS.push({ id: 'basics', t: 'Quantities and Ohm’s law', src: 'Lecture 1 & 2, Sheet 1', part: 'The basics', body: [
r`<p class="lead">Sheet 1 is mostly words, units and one-line problems. Learn the table, then answer the doctor’s own questions below.</p>
<div class="rule"><h3>Quantities</h3><table class="tb"><thead><tr><th>Quantity</th><th>Unit</th><th>Law</th></tr></thead><tbody>
<tr><td>Charge $Q$</td><td>Coulomb (C)</td><td>$Q=It$</td></tr>
<tr><td>Current $I$</td><td>Ampere (A)</td><td>$I=\frac{Q}{t}$, $i=\frac{dq}{dt}$</td></tr>
<tr><td>Voltage $V$</td><td>Volt (V)</td><td>$V=\frac{E}{Q}$, $v=\frac{dw}{dq}$</td></tr>
<tr><td>Resistance $R$</td><td>Ohm (Ω)</td><td>$R=\frac{V}{I}$</td></tr>
<tr><td>Power $P$</td><td>Watt (W)</td><td>$P=VI$ $=I^2R$ $=\frac{V^2}{R}$</td></tr>
<tr><td>Energy $W$ or $E$</td><td>Joule (J), Wh</td><td>$W=QV=Pt$</td></tr>
<tr><td>Conductance $G$</td><td>Siemens (S)</td><td>$G=\frac{1}{R}$</td></tr>
<tr><td>Resistivity $\rho$</td><td>Ω·m</td><td>$R=\frac{\rho L}{A}$</td></tr></tbody></table>
<h3>Ohm’s law</h3>$$V=IR\qquad I=\frac{V}{R}\qquad R=\frac{V}{I}$$</div>
<div class="rule"><h3>Power sign</h3><p>Look where the current goes in.</p><table class="tb"><tbody><tr><td>Current enters the $+$ terminal</td><td>$p=+vi$</td><td>absorbs power</td></tr><tr><td>Current leaves the $+$ terminal</td><td>$p=-vi$</td><td>supplies power</td></tr></tbody></table><p>In any circuit $\sum p=0$.</p></div>
<div class="rule"><h3>Elements and sources</h3><p><b>Passive</b> elements cannot generate energy: resistor, capacitor, inductor.<br><b>Active</b> elements can: generators, batteries, op-amps.<br><b>Independent source</b> (circle): its value never changes.<br><b>Dependent source</b> (diamond): its value depends on another voltage or current in the circuit. The four types are VCVS, CCVS, VCCS and CCCS.</p></div>
<div class="warn"><b>Careful with prefixes.</b> Change kΩ to Ω and mA to A before you put numbers in. $5\kOm=5000\Om$ and $25\mAm=0.025\Am$.</div>`,
ex('b-q', 'Charge and current', 'Lecture 1 & 2', r`(1) A current of 2 A flows for 5 s. Find the charge. (2) A charge of 20 C passes in 5 s. Find the current.`, '', r`
Q=I\times t=2\times 5
! Q=10\,\text{C}
I=\frac{Q}{t}=\frac{20}{5}
! I=4\Am`),
ex('b-v', 'Voltage from energy', 'Lecture 1 & 2', r`An energy source forces a constant current of 2 A for 10 s through a light bulb. 2.3 kJ is given off. Find the voltage drop across the bulb.`, '', r`
\Delta q=i\,\Delta t=2\times 10=20\,\text{C}
? Voltage is the energy of each coulomb, so find the charge first: current times time.
v=\frac{\Delta w}{\Delta q}=\frac{2.3\times 10^3}{20}
! v=115\Vo`),
ex('b-e', 'Energy of a bulb', 'Lecture 1 & 2', r`How much energy does a 100 W bulb consume in two hours?`, '', r`
w=pt=100\times 2=200\,\text{Wh}
w=100\times 2\times 60\times 60=720000\,\text{J}
? A joule is a watt times a second, so change 2 hours to seconds.
! w=200\,\text{Wh}=720\,\text{kJ}`),
ex('b-c', 'Current, conductance and power', 'Lecture 1 & 2', r`Calculate the current $i$, the conductance $G$ and the power $p$.`, 'l12ex', r`
i=\frac{v}{R}=\frac{30}{5\times 10^3}=6\mAm
G=\frac{1}{R}=\frac{1}{5\times 10^3}=0.2\,\text{mS}
p=vi=30(6\times 10^{-3})=180\,\text{mW}
! i=6\mAm,\quad G=0.2\,\text{mS},\quad p=180\,\text{mW}`),
{ gen: 'ohm', t: 'Quantities and Ohm’s law' }, { gen: 'sign', t: 'Absorbed or supplied power' },
r`<h2>Sheet 1, words and units</h2>`,
{ qz: 'tf', id: 'q-tf', t: 'True or false', src: 'Sheet 1, Part B', list: [
  ['Current is measured in volts.', 0, 'Current is measured in amperes.'], ['Voltage is measured in volts.', 1], ['Resistance is measured in ohms.', 1], ['Power is measured in watts.', 1],
  ['Energy is measured only in watts.', 0, 'Energy is measured in joules or Wh.'], ['An ammeter is connected in series.', 1], ['A voltmeter is connected in series.', 0, 'A voltmeter is connected in parallel.'], ['A voltmeter is connected in parallel.', 1],
  ['An ideal voltmeter has very high resistance.', 1], ['An ideal ammeter has very low resistance.', 1], ['Increasing resistance while keeping voltage constant increases current.', 0, 'It decreases the current.'], ['Increasing resistance while keeping voltage constant decreases current.', 1],
  ['Ohm’s Law can be written as $V=IR$.', 1], ['1 kΩ = 1000 Ω.', 1], ['1 mA = 1000 A.', 0, '1 mA = 0.001 A.'], ['1000 mA = 1 A.', 1], ['Power describes the rate of energy transfer.', 1], ['Energy and power have the same SI unit.', 0, 'Energy is in joules, power is in watts.'],
  ['A short circuit can produce a very large current.', 1], ['Ohm’s Law describes a linear relationship for an ohmic resistor under constant conditions.', 1]] },
{ qz: 'fill', id: 'q-fill', t: 'Complete the following', src: 'Sheet 1, Part A', list: [
  ['The SI unit of electric current is the', 'Ampere (A)'], ['The SI unit of voltage is the', 'Volt (V)'], ['The SI unit of resistance is the', 'Ohm (Ω)'], ['The SI unit of power is the', 'Watt (W)'], ['The SI unit of energy is the', 'Joule (J)'],
  ['Electric current is the rate of flow of', 'charge'], ['The symbol used for electric current is', '$I$'], ['The symbol used for voltage is', '$V$'], ['The symbol used for resistance is', '$R$'], ['The symbol used for power is', '$P$'],
  ['The basic equation for electric current is', r`$I=\frac{Q}{t}$`], ['Ohm’s Law is', '$V=IR$'], ['The current through a resistor can be calculated from', r`$I=\frac{V}{R}$`], ['The resistance of an electrical element can be calculated from', r`$R=\frac{V}{I}$`],
  ['Electrical power is calculated using', '$P=VI$'], ['Electrical energy for constant power is', '$E=Pt$'], ['A voltmeter is connected in ___ with the component.', 'parallel'], ['An ammeter is connected in ___ with the component.', 'series'],
  ['Resistance is measured using an', 'ohmmeter'], ['Before measuring resistance in a circuit, the power supply should normally be', 'switched off (disconnected)']] },
{ qz: 'mc', id: 'q-match', t: 'Match with the unit', src: 'Sheet 1, Part C', list: ['Current', 'Voltage', 'Resistance', 'Power', 'Energy', 'Charge'].map((x, i) => [x, ['Watt', 'Ohm', 'Coulomb', 'Ampere', 'Volt', 'Joule'], [3, 4, 1, 0, 5, 2][i]]) },
{ qz: 'mc', id: 'q-mc', t: 'Choose the correct answer', src: 'Sheet 1, Part D', list: [
  ['Which quantity represents the rate of flow of electric charge?', ['Voltage', 'Current', 'Resistance', 'Power'], 1], ['What is the SI unit of current?', ['V', 'Ω', 'A', 'W'], 2], ['Which instrument is used to measure voltage?', ['Ammeter', 'Voltmeter', 'Ohmmeter', 'Wattmeter'], 1],
  ['A voltmeter should be connected:', ['In series', 'In parallel', 'Across the power supply only', 'In any way'], 1], ['An ammeter should be connected:', ['In series', 'In parallel', 'Across the resistor', 'Across the voltage source'], 0],
  ['Which equation represents Ohm’s Law?', ['P = VI', 'E = Pt', 'V = IR', 'I = Q ÷ t'], 2], ['A resistor has $V=20$ V and $R=10$ Ω. The current is:', ['0.5 A', '2 A', '10 A', '200 A'], 1], ['A resistor carries 2 A through 5 Ω. The voltage is:', ['2.5 V', '7 V', '10 V', '20 V'], 2],
  ['A 100 Ω resistor carries 0.2 A. The voltage is:', ['5 V', '20 V', '50 V', '200 V'], 1], ['A device operates at 12 V and 3 A. Its power is:', ['4 W', '15 W', '36 W', '144 W'], 2]] },
{ qz: 'fill', id: 'q-conv', t: 'Unit conversion', src: 'Sheet 1, Part E', list: [['5 kΩ =', '5000 Ω'], ['2.5 kΩ =', '2500 Ω'], ['500 mA =', '0.5 A'], ['25 mA =', '0.025 A'], ['3.2 V =', '3200 mV'], ['2500 W =', '2.5 kW'], ['4.5 kW =', '4500 W']] },
{ qz: 'fill', id: 'q-lab', t: 'Laboratory questions', src: 'Sheet 1, Part N', list: [
  ['Which instrument should be used to measure current?', 'Ammeter'], ['How should the ammeter be connected?', 'In series with the resistor'], ['Which instrument should be used to measure voltage?', 'Voltmeter'], ['How should the voltmeter be connected?', 'In parallel with the resistor'],
  ['Which instrument is used to measure resistance?', 'Ohmmeter'], ['Should the circuit normally be energized when measuring resistance?', 'No. Switch the supply off first'],
  ['A student wants the current through a resistor. He connects the multimeter directly across the battery terminals while the meter is set to current mode. Is this correct, and what should he do instead?', 'No, it is not correct. In current mode the meter has a very low resistance, so it short circuits the battery and a very large current flows. He should break the circuit and connect the ammeter in series with the resistor.']] },
r`<h2>Sheet 1, problems</h2>`,
pr('s1-1', 'Current from charge', 'Sheet 1, G1', r`A charge of 30 C passes through a conductor in 5 s. Calculate the current.`, '', r`
I=\frac{Q}{t}=\frac{30}{5}
! I=6\Am`),
pr('s1-2', 'Charge from current', 'Sheet 1, G2', r`A current of 4 A flows for 10 s. Calculate the amount of charge transferred.`, '', r`
Q=It=4\times 10
! Q=40\,\text{C}`),
pr('s1-3', 'Voltage from energy', 'Sheet 1, G3', r`A 5 C charge receives 100 J of energy. Calculate the voltage.`, '', r`
V=\frac{E}{Q}=\frac{100}{5}
! V=20\Vo`),
pr('s1-4', 'Current', 'Sheet 1, G4', r`A 12 V source is connected to a 6 Ω resistor. Calculate the current.`, '', r`
I=\frac{V}{R}=\frac{12}{6}
! I=2\Am`),
pr('s1-5', 'Current', 'Sheet 1, G5', r`A 24 V source is connected to an 8 Ω resistor. Calculate the current.`, '', r`
I=\frac{V}{R}=\frac{24}{8}
! I=3\Am`),
pr('s1-6', 'Power', 'Sheet 1, G6', r`A current of 3 A flows through a 10 Ω resistor. Calculate the power.`, '', r`
P=I^2R=(3)^2(10)
? You have $I$ and $R$ but not $V$, so use $I^2R$.
! P=90\Wa`),
pr('s1-7', 'Resistance', 'Sheet 1, G7', r`A resistor has a voltage of 50 V across it and carries a current of 5 A. Calculate the resistance.`, '', r`
R=\frac{V}{I}=\frac{50}{5}
! R=10\Om`),
pr('s1-8', 'Current and power', 'Sheet 1, G8', r`A 20 Ω resistor is connected to a 10 V supply. Calculate the current and the power.`, '', r`
I=\frac{V}{R}=\frac{10}{20}=0.5\Am
P=VI=10\times 0.5=5\Wa
! I=0.5\Am,\quad P=5\Wa`),
pr('s1-9', 'Energy', 'Sheet 1, G9', r`A 100 W lamp operates for 20 s. Calculate the energy consumed.`, '', r`
E=Pt=100\times 20
! E=2000\,\text{J}`),
pr('s1-10', 'Energy in Wh and kWh', 'Sheet 1, G10', r`A 500 W heater operates for 2 h. Calculate the electrical energy in Wh and kWh.`, '', r`
E=Pt=500\times 2=1000\,\text{Wh}
! E=1000\,\text{Wh}=1\,\text{kWh}`),
pr('s1-11', 'Current, power and energy', 'Sheet 1, G11', r`A 12 V battery is connected to a 4 Ω resistor. Calculate the current, the power and the energy consumed in 60 s.`, '', r`
I=\frac{V}{R}=\frac{12}{4}=3\Am
P=VI=12\times 3=36\Wa
E=Pt=36\times 60=2160\,\text{J}
! I=3\Am,\quad P=36\Wa,\quad E=2160\,\text{J}`),
pr('s1-12', 'Heater current', 'Sheet 1, G12', r`An electric heater is rated 220 V, 1500 W. Calculate the current drawn by the heater.`, '', r`
I=\frac{P}{V}=\frac{1500}{220}
? You have $P$ and $V$, so turn $P=VI$ around.
! I=6.82\Am`),
pr('s34-1', 'Solve for v, i and R', 'Sheet 3 & 4, 1', r`Find the missing one: (a) $R=10$ Ω, $i=2$ A. (b) $R=5$ Ω, $v=20$ V. (c) $v=10$ V, $i=5$ A. (d) $i=3$ A, $v=20$ V.`, '', r`
v=iR=2\times 10=20\Vo
i=\frac{v}{R}=\frac{20}{5}=4\Am
R=\frac{v}{i}=\frac{10}{5}=2\Om
R=\frac{v}{i}=\frac{20}{3}=6.67\Om
! \text{(a) }20\Vo\quad\text{(b) }4\Am\quad\text{(c) }2\Om\quad\text{(d) }6.67\Om`),
pr('s34-2', 'Hot and cold resistance', 'Sheet 3 & 4, 2', r`An incandescent light bulb is rated at 75 W and 120 V. Find the “hot” resistance and the “cold” resistance of the bulb.`, '', r`
# Hot resistance, when the bulb is on at its rated values:
P=\frac{V^2}{R}
R_{hot}=\frac{V^2}{P}=\frac{(120)^2}{75}
? $P=\frac{V^2}{R}$ with $R$ and $P$ swapped, because you know $P$ and $V$.
! R_{hot}=192\Om
# Cold resistance: the rating is only for the hot bulb, so it cannot be calculated from 75 W and 120 V. Measure it with an ohmmeter while the bulb is off. It is much smaller than 192 Ω because the resistance of the filament rises with temperature.
! R_{cold}\ll 192\Om`),
] });

LESSONS.push({ id: 'kirchhoff', t: 'Nodes, branches, KCL and KVL', src: 'Lecture 3 & 4, Sheet 3 & 4', part: 'The basics', body: [
r`<p class="lead">Every method after this lesson is KCL or KVL written in an organised way. Get the signs right here.</p>
<div class="rule"><h3>Names</h3><p><b>Branch</b>: one element (a source or a resistor).<br><b>Node</b>: the point where two or more branches connect. A wire is one node, however long it is.<br><b>Loop</b>: any closed path.<br><b>Mesh</b>: a loop with no other loop inside it.</p>$$b=l+n-1\qquad l=b-n+1$$</div>
<div class="rule"><h3>KCL, currents at a node</h3>$$\sum i=0$$<p>Leaving the node $+$, entering the node $-$.</p><h3>KVL, voltages around a loop</h3>$$\sum v=0$$<p>Go clockwise and write the sign you meet <b>first</b> on each element.</p></div>
<div class="how"><h3>How to write a KVL equation</h3><ol><li>Start at a corner and go clockwise.</li><li>You enter a source from its $-$ side: write $-V$. From its $+$ side: write $+V$.</li><li>Resistor with the current in your direction: write $+IR$.</li><li>Close the loop and put $=0$.</li></ol></div>
<div class="warn"><b>A negative answer is not wrong.</b> It means the real current goes opposite to the arrow in the figure. Keep the minus sign.</div>`,
ex('k-1', 'Count branches, nodes and loops', 'Lecture 3 & 4, Example 1', r`How many branches, nodes and loops are there?`, 'l34ex1', r`
# Branches, one for each element: 10 V, 5 Ω, 2 Ω, 3 Ω, 2 A
b=5
# Nodes, each colour is one node:
@ l34ex1 x:n nodes
n=3
? A wire has no element on it, so all its points are the same node.
# Independent loops:
l=b-n+1=5-3+1=3
? This is the rule that connects them: $b=l+n-1$.
! b=5,\quad n=3,\quad l=3`),
ex('k-2', 'KCL around a closed area', 'Lecture 3 & 4, Example 2', r`Determine the current $I$. The whole box is taken as one node.`, 'l34ex2', r`
# Leaving +, entering −:
I+4-(-3)-2=0
? The $-3$ A and the 2 A go in, so both get a minus. $-(-3)$ becomes $+3$.
I+5=0
! I=-5\Am
# The minus sign means the real current goes opposite to the arrow.`),
ex('k-3', 'KVL in one loop', 'Lecture 3 & 4, Example 3', r`Apply KVL and find $I$.`, 'l34ex3', r`
-v_a+v_1+v_b+v_2+v_3=0
? Going clockwise, you meet $v_a$ at its $-$ side and $v_b$ at its $+$ side.
v_1=IR_1,\quad v_2=IR_2,\quad v_3=IR_3
? Ohm’s law on each resistor. The law is $v=iR$.
IR_1+IR_2+IR_3=v_a-v_b
? There is only one loop, so the same $I$ goes through all of them.
! I=\frac{v_a-v_b}{R_1+R_2+R_3}`),
{ gen: 'count', t: 'Count them' }, { gen: 'kvl', t: 'Write the KVL equation' },
r`<h2>Solve these on paper</h2>`,
pr('s34-3a', 'Branches, nodes and loops', 'Sheet 3 & 4, 3', r`How many branches, nodes and loops?`, 's34q3a', r`
# Branches: 12 V, 1 Ω, 8 Ω, 4 Ω, 5 Ω, 2 A
b=6
# Each colour is one node:
@ s34q3a x:n nodes
n=4
l=b-n+1=6-4+1=3
! b=6,\quad n=4,\quad l=3`),
pr('s34-3b', 'With a dependent source', 'Sheet 3 & 4, 3', r`Determine the number of branches, nodes and loops.`, 's34q3b', r`
# Branches: 5 Ω, 5 Ω, 4 Ω, 5 Ω, 5i, 6 Ω, 10 V
b=7
# The point between the 5 Ω and the 5i source is also a node.
@ s34q3b x:n nodes
n=5
l=b-n+1=7-5+1=3
! b=7,\quad n=5,\quad l=3`),
pr('s34-4', 'KCL at four nodes', 'Sheet 3 & 4, 4', r`Use KCL to find the branch currents $I_1$ to $I_4$.`, 's34q4', r`
# Start where only one current is unknown. KCL at b:
@ s34q4 e:B2,B3,B6
I_2+3+7=0
I_2=-10\Am
? All three currents leave b, so all of them are $+$.
# KCL at a:
@ s34q4 e:B1,B2,B5
2-I_1-I_2=0
I_1=2-(-10)=12\Am
? $I_1$ and $I_2$ enter a, so both have a minus. $I_2$ is negative, so minus minus becomes plus.
# KCL at d:
@ s34q4 e:B1,B4,B8
I_4+4-2=0
I_4=-2\Am
# KCL at c:
@ s34q4 e:B3,B4,B7
I_3-7-I_4=0
I_3=7+(-2)=5\Am
! I_1=12\Am,\quad I_2=-10\Am,\quad I_3=5\Am,\quad I_4=-2\Am`),
pr('s34-5', 'KVL in four loops', 'Sheet 3 & 4, 5', r`Use KVL to find the branch voltages $V_1$ to $V_4$.`, 's34q5', r`
# Start with the loop that has one unknown. Bottom right loop:
@ s34q5 e:B5,B6,B8
-V_4+2+5=0
V_4=7\Vo
# Bottom left loop:
@ s34q5 e:B2,B3,B5
4+V_3+V_4=0
V_3=-4-7=-11\Vo
# Top left loop:
@ s34q5 e:B1,B3,B4
-3+V_1-V_3=0
? $V_3$ is $-$ here and was $+$ in the loop below, because you go through it the other way.
V_1=3+(-11)=-8\Vo
# Top right loop:
@ s34q5 e:B4,B6,B7
-V_1-V_2-2=0
V_2=8-2=6\Vo
! V_1=-8\Vo,\quad V_2=6\Vo,\quad V_3=-11\Vo,\quad V_4=7\Vo`),
pr('s34-6', 'One loop with three sources', 'Sheet 3 & 4, 6', r`Find $I$ and $V_{ab}$.`, 's34q6', r`
# KVL clockwise:
-30+3I-10+5I+8=0
? You meet the 30 V and the 10 V at their $-$ side, and the 8 V at its $+$ side.
8I=32
I=4\Am
# KVL in the right part, from a to b:
@ s34q6 e:R2,V3
-V_{ab}+5I+8=0
V_{ab}=5(4)+8=28\Vo
! I=4\Am,\quad V_{ab}=28\Vo`),
{ qz: 'fill', def: 1, id: 'def-kirchhoff', t: 'Definitions', src: 'Lecture 3 & 4', list: [["What is a branch?", "A branch represents a single element such as a voltage source or a resistor."], ["What is a node?", "A node is the point of connection between two or more branches."], ["What is a loop?", "A loop is any closed path in a circuit."], ["What is a mesh?", "A mesh is a single closed loop that does not contain any other paths. There are no loops inside a mesh."], ["State Kirchhoff’s current law (KCL).", "The algebraic sum of currents entering a node is zero."], ["State Kirchhoff’s voltage law (KVL).", "The algebraic sum of all voltages around a closed path (or loop) is zero."]] },
] });

LESSONS.push({ id: 'resistors', t: 'Series, parallel and dividers', src: 'Lecture 3 & 4, Sheet 3 & 4', part: 'The basics', body: [
r`<p class="lead">For $R_{eq}$, start at the side far from the terminals and fold the circuit back one step at a time.</p>
<div class="rule"><h3>Series: same current</h3>$$R_{eq}=R_1+R_2+\dots+R_N$$<h3>Parallel: same two nodes, same voltage</h3>$$\frac{1}{R_{eq}}=\frac{1}{R_1}+\frac{1}{R_2}+\dots+\frac{1}{R_N}$$<p>Two resistors only:</p>$$R_{eq}=\frac{R_1R_2}{R_1+R_2}$$<p>$N$ equal resistors: series $NR$, parallel $\frac{R}{N}$.</p></div>
<div class="rule"><h3>Voltage divider, series</h3>$$v_1=\frac{R_1}{R_1+R_2}v\qquad v_2=\frac{R_2}{R_1+R_2}v$$<h3>Current divider, parallel</h3>$$i_1=\frac{R_2}{R_1+R_2}i\qquad i_2=\frac{R_1}{R_1+R_2}i$$</div>
<div class="warn"><b>Two traps.</b> In the current divider the <b>other</b> resistor goes on top. And a resistor with a plain wire across it is shorted: all the current takes the wire, so take that resistor out.</div>`,
ex('r-4', 'Dividers together', 'Lecture 3 & 4, Example 4', r`Find $i_o$ and $v_o$. Calculate the power dissipated in the 3 Ω resistor.`, 'l34ex4', r`
6\pl 3=\frac{6\times 3}{6+3}=2\Om
? The 6 Ω and the 3 Ω are between the same two nodes, so they are in parallel.
i=\frac{12}{4+2}=2\Am
? The parallel pair is now one 2 Ω in series with the 4 Ω.
# Voltage divider:
v_o=\frac{2}{2+4}(12)=4\Vo
? $v_o$ is the voltage of the 2 Ω that you just made, so 2 goes on top.
# Current divider:
i_o=\frac{6}{6+3}i=\frac{2}{3}(2)=\frac{4}{3}\Am
? In a current divider the other resistor goes on top. $i_o$ is in the 3 Ω, so write the 6.
p_o=v_oi_o=4\left(\frac{4}{3}\right)=5.333\Wa
? $p=vi$, with the voltage and the current of the 3 Ω itself.
! v_o=4\Vo,\quad i_o=\frac{4}{3}\Am,\quad p_o=5.333\Wa`),
ex('r-5', 'Equivalent resistance of a ladder', 'Lecture 3 & 4, Example 5', r`By combining the resistors, find $R_{eq}$.`, 'l34ex5', r`
# Start from the far side. 4 Ω, 5 Ω and 3 Ω are in series:
@ l34ex5 e:R5,R6,R8
4+5+3=12\Om
? The current has only one way through them, so they are in series.
# In parallel with the 4 Ω:
12\pl 4=\frac{12\times 4}{12+4}=3\Om
? Both of them are between the same two nodes, so they are in parallel.
# In series with the 3 Ω:
3+3=6\Om
# In parallel with the 6 Ω:
6\pl 6=\frac{6\times 6}{6+6}=3\Om
# In series with the first 4 Ω and 3 Ω:
@ l34ex5 e:R1,R7
R_{eq}=4+3+3
! R_{eq}=10\Om`),
{ gen: 'req', t: 'Fold the ladder' }, { gen: 'divider', t: 'Dividers' },
r`<h2>Solve these on paper</h2>`,
pr('s34-7', 'Ladder network', 'Sheet 3 & 4, 7', r`Determine $i_1$, $i_2$, $v_1$ and $v_2$ in the ladder network. Calculate the power dissipated in the 2 Ω resistor.`, 's34q7', r`
# Fold from the far side:
@ s34q7 e:R7,R8
2+13=15\Om
? Start at the end, because only there two resistors carry the same current.
15\pl 10=\frac{15\times 10}{15+10}=6\Om
6+4=10\Om
10\pl 15=\frac{10\times 15}{10+15}=6\Om
6+6=12\Om
12\pl 12=6\Om
R_{eq}=8+6=14\Om
i_1=\frac{28}{14}=2\Am
v_1=2\times 6=12\Vo
? $v_1$ is across the whole parallel part, and that part is 6 Ω.
# Go forward with the current divider. Current in the 6 Ω:
@ s34q7 e:R3
i_{6\Omega}=\frac{12}{12+12}(2)=1\Am
? Both paths are 12 Ω, so the current splits in half.
# Current in the 4 Ω:
@ s34q7 e:R5
i_{4\Omega}=\frac{15}{15+10}(1)=0.6\Am
? The other path is the 15 Ω, so 15 goes on top.
i_2=\frac{10}{10+15}(0.6)=0.24\Am
v_2=13\times 0.24=3.12\Vo
P_{2\Omega}=i_2^2R=(0.24)^2(2)=0.1152\Wa
! i_1=2\Am,\quad i_2=0.24\Am
! v_1=12\Vo,\quad v_2=3.12\Vo,\quad P_{2\Omega}=0.1152\Wa`),
pr('s34-8a', 'Equivalent resistance (a)', 'Sheet 3 & 4, 8a', r`Find the equivalent resistance at terminals a-b.`, 's34q8a', r`
# There is a wire across R, so R is shorted.
? All the current takes the wire, because it has no resistance.
! R_{eq}=0`),
pr('s34-8b', 'Equivalent resistance (b)', 'Sheet 3 & 4, 8b', r`Find the equivalent resistance at terminals a-b.`, 's34q8b', r`
# The top two are in parallel, the bottom two are in parallel:
R\pl R=\frac{R\times R}{R+R}=\frac{R}{2}
R_{eq}=\frac{R}{2}+\frac{R}{2}
! R_{eq}=R`),
pr('s34-8c', 'Equivalent resistance (c)', 'Sheet 3 & 4, 8c', r`Find the equivalent resistance at terminals a-b.`, 's34q8c', r`
# From a to b there are two paths. The top path:
@ s34q8c e:R1,R3
R+R=2R
# The bottom path:
@ s34q8c e:R2,R4
R+R=2R
R_{eq}=2R\pl 2R=\frac{2R}{2}
! R_{eq}=R`),
pr('s34-8d', 'Equivalent resistance (d)', 'Sheet 3 & 4, 8d', r`Find the equivalent resistance at terminals a-b.`, 's34q8d', r`
R\pl R=\frac{R}{2}
R+\frac{R}{2}=\frac{3R}{2}
R_{eq}=3R\pl\frac{3R}{2}=\frac{3R\left(\frac{3R}{2}\right)}{3R+\frac{3R}{2}}
? The $3R$ goes straight from a to b, so it is in parallel with all the rest.
! R_{eq}=R`),
pr('s34-8e', 'Equivalent resistance (e)', 'Sheet 3 & 4, 8e', r`Find the equivalent resistance at terminals a-b.`, 's34q8e', r`
\frac{1}{R_{eq}}=\frac{1}{R}+\frac{1}{2R}+\frac{1}{3R}
\frac{1}{R_{eq}}=\frac{6+3+2}{6R}=\frac{11}{6R}
! R_{eq}=\frac{6}{11}R`),
pr('s34-9a', 'Crossed resistors', 'Sheet 3 & 4, 9a', r`Get the value of $R_{ab}$. The two diagonals cross without touching.`, 's34q9a', r`
# Name the two top nodes c and d. From d to b:
@ s34q9a e:R3,R8,R7,R6
1+5=6\Om
\frac{1}{R_{db}}=\frac{1}{6}+\frac{1}{4}+\frac{1}{12}=\frac{2+3+1}{12}=\frac{1}{2}
? All three go from d to b, so they are in parallel.
R_{db}=2\Om
# In series with the 1 Ω between c and d:
1+2=3\Om
# From c to b, the 3 Ω, the 6 Ω and this 3 Ω are in parallel:
@ s34q9a e:R4,R5,R2
\frac{1}{R_{cb}}=\frac{1}{3}+\frac{1}{6}+\frac{1}{3}=\frac{2+1+2}{6}=\frac{5}{6}
R_{cb}=\frac{6}{5}=1.2\Om
? This was $\frac{1}{R}$, so flip it to get $R$.
R_{ab}=10+1.2
? The 10 Ω is alone between a and c, so it is in series.
! R_{ab}=11.2\Om`),
pr('s34-9b', 'Find the nodes first', 'Sheet 3 & 4, 9b', r`Get the value of $R_{ab}$.`, 's34q9b', r`
# The top right corner is the same wire as c. Between c and d there are three resistors in parallel:
@ s34q9b e:R2,R3,R4
\frac{1}{R_{cd}}=\frac{1}{6}+\frac{1}{12}+\frac{1}{4}=\frac{2+1+3}{12}=\frac{1}{2}
? The drawing looks different, but all three have the same two ends, c and d.
R_{cd}=2\Om
# Between d and b there are two in parallel:
@ s34q9b e:R5,R6
R_{db}=4\pl 4=2\Om
R_{cd}+R_{db}=2+2=4\Om
# The other path from c to b:
@ s34q9b e:R7,R8
2+2=4\Om
R_{cb}=4\pl 4=2\Om
R_{ab}=3+2
? The 3 Ω is alone between a and c, so it is in series.
! R_{ab}=5\Om`),
{ qz: 'fill', def: 1, id: 'def-resistors', t: 'Definitions', src: 'Lecture 3 & 4', list: [["When are two elements in series?", "When they are connected sequentially and consequently carry the same current."], ["When are two elements in parallel?", "When they are connected to the same two nodes and consequently have the same voltage across them."]] },
] });

LESSONS.push({ id: 'star', t: 'Star and delta', src: 'Lecture 3 & 4, Sheet 3 & 4', part: 'The basics', body: [
r`<p class="lead">Use it when nothing is in series and nothing is in parallel, like a bridge.</p>
<figure class="cf" data-c="yd"></figure>
<div class="rule"><h3>Delta to star (Δ to Y)</h3>$$R_1=\frac{R_bR_c}{R_a+R_b+R_c}$$$$R_2=\frac{R_cR_a}{R_a+R_b+R_c}$$$$R_3=\frac{R_aR_b}{R_a+R_b+R_c}$$<p>Star resistor at a corner = the two delta resistors that <b>touch that corner</b>, multiplied, over the sum of the three.</p>
<h3>Star to delta (Y to Δ)</h3>$$R_a=\frac{R_1R_2+R_2R_3+R_3R_1}{R_1}$$$$R_b=\frac{R_1R_2+R_2R_3+R_3R_1}{R_2}$$$$R_c=\frac{R_1R_2+R_2R_3+R_3R_1}{R_3}$$<p>Delta resistor = the same top every time, over the star resistor <b>opposite</b> it, the one that does not touch it.</p>
<h3>Three equal resistors</h3>$$R_Y=\frac{R_\Delta}{3}\qquad R_\Delta=3R_Y$$</div>
<div class="how"><h3>How to solve</h3><ol><li>Find three resistors that make a closed triangle and mark its three corners.</li><li>Change it to a star and draw the new circuit. The corners stay, a new point appears in the middle.</li><li>Now use series and parallel.</li></ol></div>`,
{ gen: 'delta', t: 'Star and delta conversion' },
r`<h2>Solve these on paper</h2>`,
pr('s34-10', 'The bridge', 'Sheet 3 & 4, 10', r`Get the value of $R_{AB}$.`, 's34q10', r`
# A, C and D make a closed loop, so they are the delta. The other two resistors are not in it:
@ s34q10 e:R1,R2,R4
# Erase the three and put a new point M. Join M to A, to C and to D. The points A, C and D do not move:
@ q10s
# All three delta resistors are 10 Ω, so the three star resistors are equal:
R_1=R_2=R_3=\frac{10\times 10}{10+10+10}=3.33\Om
? In a bridge nothing is in series or in parallel. Changing one triangle fixes that.
# Now follow the paths. From A to M there is one way. From M to B there are two ways: through C and through D. Draw these two one above the other:
@ q10y
# Each way is in series:
3.33+10=13.33\Om
# The two ways are in parallel:
13.33\pl 13.33=\frac{13.33}{2}=6.67\Om
# In series with the 3.33 Ω between A and M:
R_{AB}=3.33+6.67
! R_{AB}=10\Om`),
pr('s34-11', 'Two deltas', 'Sheet 3 & 4, 11', r`Find $R_{eq}$ and $I$.`, 's34q11', r`
# The top delta has 2 + 1 = 3 Ω, 6 Ω and 12 Ω:
@ s34q11 e:R2,R3,R4,R5
\frac{6\times 3}{6+3+12}=0.857\Om\quad\text{(top corner)}
? Multiply the two sides that touch the corner, then divide by the sum: $6+3+12=21$.
\frac{6\times 12}{21}=3.429\Om\quad\text{(left corner)}
\frac{3\times 12}{21}=1.714\Om\quad\text{(right corner)}
# The bottom delta has 3 + 5 = 8 Ω, 10 Ω and 4 Ω:
@ s34q11 e:R8,R9,R10,R11
\frac{10\times 8}{10+8+4}=3.636\Om\quad\text{(bottom corner)}
\frac{10\times 4}{22}=1.818\Om\quad\text{(left corner)}
\frac{8\times 4}{22}=1.455\Om\quad\text{(right corner)}
# The new circuit:
@ q11y
3.429+8+1.818=13.247\Om
? After the change, each side is one simple path in series.
1.714+2+1.455=5.169\Om
13.247\pl 5.169=\frac{13.247\times 5.169}{13.247+5.169}=3.718\Om
R_{eq}=4+0.857+3.718+3.636=12.21\Om
I=\frac{20}{12.21}
! R_{eq}=12.21\Om,\quad I=1.64\Am`),
] });

/* How Δ works, shown in the nodal and mesh lessons. [[det …]] is drawn by app.js */
const DELTA = r`<div class="rule"><h3>Solving with Δ, step by step</h3>
<p><b>1.</b> Write the equations in the same order: $V_1$, $V_2$, $V_3$, and the plain number on the right.</p>$$\begin{aligned}3V_1-2V_2-V_3&=12\\-4V_1+7V_2-V_3&=0\\2V_1-3V_2+V_3&=0\end{aligned}$$
<p><b>2.</b> $\Delta$ is only the numbers beside the unknowns. One row for each equation. $-V_3$ means $-1$. A missing unknown is $0$.</p>
<p><b>3.</b> Go along the <b>first row</b>. For each number, cover its row and its column. Four numbers stay. Multiply them crosswise: <b>↘ minus ↙</b>.</p>
<p><b>4.</b> The signs in front are always $+\;\;-\;\;+$. So the <b>second one gets a minus</b>, even if its number is already negative.</p>[[det 3,-2,-1;-4,7,-1;2,-3,1]]
<p><b>5.</b> $\Delta_1$: copy $\Delta$, but put the right side ($12,0,0$) in column 1. For $\Delta_2$ in column 2, for $\Delta_3$ in column 3.</p>
<p><b>6.</b> Divide.</p>$$V_1=\frac{\Delta_1}{\Delta}\qquad V_2=\frac{\Delta_2}{\Delta}\qquad V_3=\frac{\Delta_3}{\Delta}$$
<p>Only two unknowns: multiply crosswise once, <b>↘ minus ↙</b>.</p>[[det 4,-1;-7,13]]</div>
<div class="warn"><b>Faster with the calculator.</b> The equation mode gives $V_1,V_2,V_3$ directly. See <a href="#calculator">Calculator</a>.</div>`;
LESSONS.push({ id: 'nodal', t: 'Nodal analysis', src: 'Lecture 5 & 6, Sheet 5 & 6', part: 'Writing equations', body: [
r`<p class="lead">KCL at every node. The unknowns are the node voltages.</p>
<div class="rule"><h3>Every branch leaving the node</h3><table class="tb"><tbody>
<tr><td>Resistor to the ground</td><td>$\frac{V_1}{R}$</td></tr>
<tr><td>Resistor to another node</td><td>$\frac{V_1-V_2}{R}$</td></tr>
<tr><td>Current source entering the node</td><td>$-I_s$</td></tr>
<tr><td>Current source leaving the node</td><td>$+I_s$</td></tr></tbody></table><p>Add them and put $=0$. For $n$ nodes you need $n-1$ equations.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Choose the reference node, $0$ V. It is the ground symbol.</li><li>Name the other nodes $V_1,V_2,\dots$</li><li>Write KCL at each node, all currents leaving.</li><li>A dependent source: write its current or voltage with the node voltages first.</li><li>Remove the fractions and solve.</li></ol></div>
<div class="warn"><b>Your own node goes first.</b> At node 1 write $V_1-V_2$. At node 2 write $V_2-V_1$. The slide mixes this up once, see <a href="#slide-mistakes">slide mistakes</a>.</div>
<div class="how"><h3>Which sign?</h3><ol><li>Stand at one node and look at each part that touches it.</li><li><b>Resistor</b>: say that the current leaves: your node minus the other node, over $R$. An arrow like $i_x$ on a resistor is only a name, do not follow it here.</li><li><b>Current source</b>, circle or diamond: follow its arrow. Out of the node $+$, into the node $-$.</li><li>If a current really goes the other way, it comes out negative. The answer is still right.</li></ol></div>`,
DELTA,
ex('n-1', 'Two nodes', 'Lecture 5 & 6', r`Calculate the node voltages.`, 'l56ex1', r`
# KCL at node 1:
@ l56ex1 n:V_1
-1+\frac{V_1}{2}+\frac{V_1-V_2}{6}=0
? The 1 A enters the node, so it is $-1$. The other two are taken as leaving.
# Multiply everything by 6 to remove the fractions:
-6+3V_1+(V_1-V_2)=0
? $6\times\frac{V_1}{2}=3V_1$ and $6\times\frac{V_1-V_2}{6}=V_1-V_2$.
4V_1-V_2=6\qquad(1)
# KCL at node 2:
@ l56ex1 n:V_2
\frac{V_2-V_1}{6}+\frac{V_2}{7}+4=0
? The current leaves node 2, so $V_2$ goes first.
# Multiply everything by 6 × 7 = 42:
7(V_2-V_1)+6V_2+168=0
? $\frac{42}{6}=7,\quad\frac{42}{7}=6,\quad 42\times 4=168$.
7V_2-7V_1+6V_2=-168
-7V_1+13V_2=-168\qquad(2)
# Solve (1) and (2). Δ is only the numbers beside $V_1$ and $V_2$:
\Delta=\begin{vmatrix}4&-1\\-7&13\end{vmatrix}=52-7=45
# Δ₁: put the right side, 6 and −168, in column 1. Δ₂: put it in column 2.
\Delta_1=\begin{vmatrix}6&-1\\-168&13\end{vmatrix}=78-168=-90
\Delta_2=\begin{vmatrix}4&6\\-7&-168\end{vmatrix}=-672+42=-630
V_1=\frac{-90}{45}=-2\Vo,\qquad V_2=\frac{-630}{45}=-14\Vo
! V_1=-2\Vo,\quad V_2=-14\Vo
? Negative only means that the node is below the ground.`),
{ gen: 'nodal', t: 'Write the node equations' },
r`<h2>Solve these on paper</h2>`,
pr('s56-1', 'Two nodes', 'Sheet 5 & 6, 1', r`Calculate the node voltages.`, 's56q1', r`
# KCL at node 1:
@ s56q1 n:V_1
-5+\frac{V_1}{2}+\frac{V_1-V_2}{4}=0
? The 5 A enters node 1, so it is $-5$.
# Multiply by 4:
-20+2V_1+(V_1-V_2)=0
3V_1-V_2=20\qquad(1)
# KCL at node 2:
@ s56q1 n:V_2
5-10+\frac{V_2-V_1}{4}+\frac{V_2}{6}=0
? The 5 A leaves node 2 and the 10 A enters it.
# Multiply by 12:
-60+3(V_2-V_1)+2V_2=0
? $5-10=-5$, and $12\times(-5)=-60$.
-3V_1+5V_2=60\qquad(2)
# Add (1) and (2):
4V_2=80
V_2=20\Vo
# Put $V_2=20$ in (1):
3V_1=20+20
V_1=\frac{40}{3}=13.33\Vo
! V_1=13.33\Vo,\quad V_2=20\Vo`),
pr('s56-2', 'Three nodes and a dependent source', 'Sheet 5 & 6, 2', r`Determine the voltages at the nodes.`, 's56q2', r`
i_x=\frac{V_1-V_2}{2}
? The dependent source needs $i_x$, so write it with the node voltages first.
# KCL at node 1:
@ s56q2 n:V_1
-3+\frac{V_1-V_2}{2}+\frac{V_1-V_3}{4}=0
? The 3 A enters node 1, so it is $-3$.
# Multiply by 4:
-12+2(V_1-V_2)+(V_1-V_3)=0
2V_1-2V_2+V_1-V_3=12
3V_1-2V_2-V_3=12\qquad(1)
# KCL at node 2:
@ s56q2 n:V_2
\frac{V_2-V_1}{2}+\frac{V_2}{4}+\frac{V_2-V_3}{8}=0
? You stand at node 2, so $V_2$ goes first in every resistor, whatever the arrow of $i_x$ says.
# Multiply by 8:
4(V_2-V_1)+2V_2+(V_2-V_3)=0
4V_2-4V_1+2V_2+V_2-V_3=0
-4V_1+7V_2-V_3=0\qquad(2)
# KCL at node 3:
@ s56q2 n:V_3
\frac{V_3-V_1}{4}+\frac{V_3-V_2}{8}+2i_x=0
\frac{V_3-V_1}{4}+\frac{V_3-V_2}{8}+(V_1-V_2)=0
? $2i_x=2\cdot\frac{V_1-V_2}{2}=V_1-V_2$.
# Multiply by 8:
2(V_3-V_1)+(V_3-V_2)+8(V_1-V_2)=0
2V_3-2V_1+V_3-V_2+8V_1-8V_2=0
6V_1-9V_2+3V_3=0
# Divide by 3:
2V_1-3V_2+V_3=0\qquad(3)
# Solve (1), (2) and (3). One row for each equation, one column for each unknown:
\Delta=\begin{vmatrix}3&-2&-1\\-4&7&-1\\2&-3&1\end{vmatrix}=10
# The right side is 12, 0, 0. Put it in column 1 for $\Delta_1$, column 2 for $\Delta_2$, column 3 for $\Delta_3$:
\Delta_1=\begin{vmatrix}12&-2&-1\\0&7&-1\\0&-3&1\end{vmatrix}=48
\Delta_2=\begin{vmatrix}3&12&-1\\-4&0&-1\\2&0&1\end{vmatrix}=24
\Delta_3=\begin{vmatrix}3&-2&12\\-4&7&0\\2&-3&0\end{vmatrix}=-24
# Divide each one by Δ:
! V_1=\frac{48}{10}=4.8\Vo,\quad V_2=\frac{24}{10}=2.4\Vo,\quad V_3=\frac{-24}{10}=-2.4\Vo`),
{ qz: 'fill', def: 1, id: 'def-nodal', t: 'Definitions', src: 'Lecture 5 & 6', list: [["What is nodal analysis?", "A systematic method for finding the unknown voltages at different nodes in an electrical circuit."], ["What is nodal analysis based on?", "Kirchhoff’s Current Law (KCL), Ohm’s Law, and a reference node whose voltage is defined as zero."], ["A circuit has $n$ essential nodes. How many unknown node voltages are there?", "$n-1$, because one node is the reference."]] },
] });

LESSONS.push({ id: 'supernode', t: 'Supernode', src: 'Lecture 5 & 6, Sheet 5 & 6', part: 'Writing equations', body: [
r`<p class="lead">A voltage source between two nodes that are not the ground. You do not know its current, so take the two nodes as one.</p>
<div class="how"><h3>How to solve</h3><ol><li>Draw a circle around the source and its two nodes. This is the supernode.</li><li>One KCL for everything that leaves the circle. At the first node use $v_1$, at the second use $v_2$.</li><li>One KVL for the source: voltage of the $+$ side minus the $-$ side $=$ source.</li><li>Solve the two equations.</li></ol></div>
<div class="warn"><b>What you leave out.</b> A resistor in parallel with the source is inside the circle, so it is not in the KCL. If the source goes to the <b>ground</b>, it is not a supernode: that node voltage is simply the source.</div>`,
ex('s56-3', 'Supernode', 'Lecture 5 & 6, Sheet 5 & 6, 3', r`For the circuit shown, find the node voltages.`, 's56q3', r`
# KCL at the supernode:
@ s56q3 e:I1,R2,R3,I2,V1
-2+\frac{v_1-0}{2}+\frac{v_2-0}{4}+7=0
? You do not know the current of the 2 V source. Take both nodes as one, so it stays inside.
# Multiply by 4, because 2 and 4 both go into 4:
-8+2v_1+v_2+28=0
2v_1+v_2=-20
v_2=-20-2v_1\qquad(1)
? Only $2v_1$ moved to the other side, so its sign flipped.
# KVL for the 2 V source:
@ s56q3 e:R2,V1,R3
-v_1-2+v_2=0
? Go from the ground up to $v_1$, through the 2 V, then down from $v_2$. You meet the 2 V at its $-$ side, so $-2$.<br>Short way: the $+$ side minus the $-$ side is the source, $v_2-v_1=2$.
v_2=v_1+2\qquad(2)
? One KCL is not enough for two unknowns. The source gives the second equation.
# From (1) and (2):
v_1+2=-20-2v_1
v_1+2v_1=-20-2
3v_1=-22
v_1=-7.333\Vo
v_2=-7.333+2=-5.333\Vo
! v_1=-7.333\Vo,\quad v_2=-5.333\Vo
# The 10 Ω makes no difference, because it is across the supernode.`),
{ gen: 'supern', t: 'Write the supernode equations' },
r`<h2>Solve these on paper</h2>`,
pr('s56-4', 'Find v and i', 'Sheet 5 & 6, 4', r`Find $v$ and $i$.`, 's56q4', r`
# KVL for the 6 V source:
-v-6+v_2=0
? The $+$ of the 6 V is at $v_2$. So $v_2$ is higher than $v$ by 6: $v_2-v=6$.
v_2=v+6\qquad(1)
? The 6 V source fixes the difference between the two nodes.
# KCL at the supernode:
@ s56q4 e:R1,R2,V2,R3,R4
\frac{v-14}{4}+\frac{v}{3}+\frac{v_2}{2}+\frac{v_2}{6}=0
? The 4 Ω is between $v$ and the 14 V source, so its current is the difference over 4.
# Multiply by 12, because 4, 3, 2 and 6 all go into 12:
3(v-14)+4v+6v_2+2v_2=0
3v-42+4v+8v_2=0
7v+8v_2=42\qquad(2)
# Put (1) in (2):
7v+8(v+6)=42
7v+8v+48=42
15v=-6
? $42-48=-6$.
v=-0.4\Vo
v_2=-0.4+6=5.6\Vo
i=\frac{v_2}{2}=\frac{5.6}{2}=2.8\Am
? $i$ is in the 2 Ω, which goes from $v_2$ to the ground. Ohm: its voltage over its resistance.
! v=-0.4\Vo,\quad i=2.8\Am`),
pr('s56-5', 'Two supernodes', 'Sheet 5 & 6, 5', r`Find the node voltages.`, 's56q5', r`
# KVL for the 20 V source:
v_1-v_2=20
? The $+$ of the 20 V is at $v_1$, so it is $v_1$ minus $v_2$.
v_2=v_1-20
# KVL for the dependent source, with $v_x=v_1-v_4$:
v_3-v_4=3v_x=3(v_1-v_4)
? The source gives $3v_x$ with its $+$ at $v_3$. $v_x$ is the voltage of the 3 Ω, from $v_1$ to $v_4$.
v_3-v_4=3v_1-3v_4
3v_1-v_3-2v_4=0\qquad(1)
# KCL at the supernode of 1 and 2:
@ s56q5 e:R3,R1,V1,I1,R2
-10+\frac{v_1}{2}+\frac{v_1-v_4}{3}+\frac{v_2-v_3}{6}=0
? The 10 A enters, so $-10$. The 2 Ω goes to the ground. The 3 Ω goes from $v_1$ to $v_4$, and the 6 Ω from $v_2$ to $v_3$. Your node goes first.
# Multiply by 6, because 2, 3 and 6 all go into 6:
-60+3v_1+2(v_1-v_4)+(v_2-v_3)=0
5v_1+v_2-v_3-2v_4=60
6v_1-v_3-2v_4=80\qquad(2)
? Put $v_2=v_1-20$, so one unknown goes away.
# KCL at the supernode of 3 and 4:
@ s56q5 e:R2,E1,R4,R5,R1
\frac{v_3-v_2}{6}+\frac{v_3}{4}+\frac{v_4}{1}+\frac{v_4-v_1}{3}=0
? Now you stand at 3 and 4, so $v_3$ and $v_4$ go first. The same 6 Ω was $v_2-v_3$ before.
# Multiply by 12, because 6, 4, 1 and 3 all go into 12:
2(v_3-v_2)+3v_3+12v_4+4(v_4-v_1)=0
-4v_1-2v_2+5v_3+16v_4=0
# Put $v_2=v_1-20$:
-4v_1-2v_1+40+5v_3+16v_4=0
-6v_1+5v_3+16v_4=-40\qquad(3)
# Subtract (1) from (2):
3v_1=80
? $v_3$ and $v_4$ have the same numbers in both equations, so both cancel.
v_1=26.67\Vo
v_2=26.67-20=6.67\Vo
# Put $v_1$ in (1) and (3):
v_3+2v_4=80
5v_3+16v_4=120
v_3=80-2v_4
5(80-2v_4)+16v_4=120
400-10v_4+16v_4=120
6v_4=-280
v_4=-46.67\Vo
v_3=80-2(-46.67)=173.33\Vo
! v_1=26.67\Vo,\quad v_2=6.67\Vo
! v_3=173.33\Vo,\quad v_4=-46.67\Vo`),
] });

LESSONS.push({ id: 'mesh', t: 'Mesh analysis', src: 'Lecture 7 & 8, Sheet 7 & 8', part: 'Writing equations', body: [
r`<p class="lead">KVL around every mesh. The unknowns are the mesh currents.</p>
<div class="rule"><h3>In mesh 1, going clockwise</h3><table class="tb"><tbody>
<tr><td>Resistor only in mesh 1</td><td>$RI_1$</td></tr>
<tr><td>Resistor shared with mesh 2</td><td>$R(I_1-I_2)$</td></tr>
<tr><td>Source, you meet $-$ first</td><td>$-V$</td></tr>
<tr><td>Source, you meet $+$ first</td><td>$+V$</td></tr></tbody></table></div>
<div class="how"><h3>How to solve</h3><ol><li>Give every mesh a clockwise current $I_1,I_2,\dots$</li><li>Write KVL in each mesh. Your own current goes first.</li><li>A current source on the outer edge gives its mesh current directly.</li><li>Put the equations in order and solve with $\Delta$.</li></ol></div>
<div class="rule"><h3>Direct method, all currents clockwise</h3>$$\begin{bmatrix}R_{11}&R_{12}\\R_{21}&R_{22}\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}=\begin{bmatrix}V_1\\V_2\end{bmatrix}$$<p>$R_{11}$: all resistors in mesh 1, added.<br>$R_{12}=R_{21}$: the resistor between mesh 1 and mesh 2, with a <b>minus</b>. Nothing between them: $0$.<br>$V_1$: the sources of mesh 1. Go clockwise: you come out of its $+$, write $+$. You come out of its $-$, write $-$. This is the opposite of KVL, because here the sources are on the right of the $=$.</p></div>`,
DELTA.replace(/V_/g, 'I_'),
ex('m-1', 'Three meshes and a dependent source', 'Lecture 7 & 8', r`Use mesh analysis to find $I_o$.`, 'l78ex1', r`
# Mesh 1:
@ l78ex1 m:i_1
-24+10(i_1-i_2)+12(i_1-i_3)=0
? The 10 Ω and the 12 Ω carry two mesh currents, so use the difference. Your own current goes first.
-24+10i_1-10i_2+12i_1-12i_3=0
22i_1-10i_2-12i_3=24
# Divide by 2 to get smaller numbers:
11i_1-5i_2-6i_3=12\qquad(1)
# Mesh 2:
@ l78ex1 m:i_2
24i_2+4(i_2-i_3)+10(i_2-i_1)=0
24i_2+4i_2-4i_3+10i_2-10i_1=0
-10i_1+38i_2-4i_3=0
# Divide by 2:
-5i_1+19i_2-2i_3=0\qquad(2)
# Mesh 3:
@ l78ex1 m:i_3
4I_o+12(i_3-i_1)+4(i_3-i_2)=0
# At node A, $I_o=i_1-i_2$:
4(i_1-i_2)+12(i_3-i_1)+4(i_3-i_2)=0
? $I_o$ is not a mesh current, so change it to mesh currents.
4i_1-4i_2+12i_3-12i_1+4i_3-4i_2=0
-8i_1-8i_2+16i_3=0
# Divide by 8:
-i_1-i_2+2i_3=0\qquad(3)
# Solve with determinants. One row for each equation, one column for each unknown:
\Delta=\begin{vmatrix}11&-5&-6\\-5&19&-2\\-1&-1&2\end{vmatrix}=192
# The right side is 12, 0, 0. Put it in column 1 for $\Delta_1$, column 2 for $\Delta_2$, column 3 for $\Delta_3$:
\Delta_1=\begin{vmatrix}12&-5&-6\\0&19&-2\\0&-1&2\end{vmatrix}=432
\Delta_2=\begin{vmatrix}11&12&-6\\-5&0&-2\\-1&0&2\end{vmatrix}=144
\Delta_3=\begin{vmatrix}11&-5&12\\-5&19&0\\-1&-1&0\end{vmatrix}=288
i_1=\frac{432}{192}=2.25\Am,\quad i_2=\frac{144}{192}=0.75\Am,\quad i_3=\frac{288}{192}=1.5\Am
I_o=i_1-i_2=2.25-0.75
! I_o=1.5\Am`),
{ gen: 'mesh', t: 'Write the mesh equations' },
r`<h2>Solve these on paper</h2>`,
pr('s78-1', 'Two meshes', 'Sheet 7 & 8, 1', r`Write the mesh equations and solve for the currents $I_1$ and $I_2$.`, 's78q1', r`
# Mesh 1:
@ s78q1 m:I_1
-10+4I_1+6(I_1-I_2)+2=0
? You meet the 10 V at its $-$ side and the 2 V at its $+$ side.
-10+4I_1+6I_1-6I_2+2=0
10I_1-6I_2=8\qquad(1)
# Mesh 2:
@ s78q1 m:I_2
-2+6(I_2-I_1)+2I_2+7I_2-20=0
? Mesh 2 goes through the same 2 V the other way, so its sign changes.
-2+6I_2-6I_1+2I_2+7I_2-20=0
-6I_1+15I_2=22\qquad(2)
# Solve:
\Delta=\begin{vmatrix}10&-6\\-6&15\end{vmatrix}=150-36=114
\Delta_1=\begin{vmatrix}8&-6\\22&15\end{vmatrix}=120+132=252
\Delta_2=\begin{vmatrix}10&8\\-6&22\end{vmatrix}=220+48=268
! I_1=\frac{252}{114}=2.21\Am,\quad I_2=\frac{268}{114}=2.35\Am`),
pr('s78-2', 'Three meshes', 'Sheet 7 & 8, 2', r`Find the mesh currents.`, 's78q2', r`
# Mesh 1:
@ s78q2 m:I_1
-20+6I_1+10(I_1-I_3)+4(I_1-I_2)-10=0
? You meet both the 20 V and the 10 V at their $-$ side, so both have a minus.
-20+6I_1+10I_1-10I_3+4I_1-4I_2-10=0
20I_1-4I_2-10I_3=30\qquad(1)
# Mesh 2:
@ s78q2 m:I_2
10+4(I_2-I_1)+11(I_2-I_3)+8+3I_2=0
? Mesh 2 goes through the 10 V the other way, so here it is $+10$.
10+4I_2-4I_1+11I_2-11I_3+8+3I_2=0
-4I_1+18I_2-11I_3=-18\qquad(2)
# Mesh 3:
@ s78q2 m:I_3
9I_3-12-8+11(I_3-I_2)+10(I_3-I_1)=0
? You meet the 12 V and the 8 V at their $-$ side, so both have a minus. The 9 Ω is only in mesh 3. The 11 Ω is shared with mesh 2 and the 10 Ω with mesh 1.
9I_3-12-8+11I_3-11I_2+10I_3-10I_1=0
-10I_1-11I_2+30I_3=20\qquad(3)
# Solve:
\Delta=\begin{vmatrix}20&-4&-10\\-4&18&-11\\-10&-11&30\end{vmatrix}=5220
\Delta_1=\begin{vmatrix}30&-4&-10\\-18&18&-11\\20&-11&30\end{vmatrix}=12910
\Delta_2=\begin{vmatrix}20&30&-10\\-4&-18&-11\\-10&20&30\end{vmatrix}=3100
\Delta_3=\begin{vmatrix}20&-4&30\\-4&18&-18\\-10&-11&20\end{vmatrix}=8920
! I_1=\frac{12910}{5220}=2.473\Am,\quad I_2=\frac{3100}{5220}=0.594\Am,\quad I_3=\frac{8920}{5220}=1.709\Am`),
pr('s78-3', 'Direct method', 'Sheet 7 & 8, 3', r`Use the direct method to write the mesh equations.`, 's78q3', r`
# The two small numbers are two mesh numbers. The same number twice, $R_{11}$: all the resistors that $I_1$ passes through, added.
R_{11}=20+10=30
R_{22}=10+30+10=50
R_{33}=10+12+8=30
# Two different numbers, $R_{12}$: the resistor <b>between</b> mesh 1 and mesh 2, with a minus. Both $I_1$ and $I_2$ pass through this 10 Ω:
@ s78q3 e:R2
R_{12}=R_{21}=-10
? $R_{21}$ is the same resistor seen from mesh 2, so it is always equal to $R_{12}$.<br>The minus: $I_1$ goes down in it and $I_2$ goes up. In KVL it is $10(I_1-I_2)=10I_1-10I_2$, and the number beside $I_2$ is $-10$.
# Between mesh 2 and mesh 3 is the other 10 Ω:
@ s78q3 e:R4
R_{23}=R_{32}=-10
# Mesh 1 and mesh 3 do not touch, so there is no resistor between them:
R_{13}=R_{31}=0
# Now the sources. Go clockwise and look at the sign where you <b>come out</b> of the source. Come out of $+$: write $+$. Come out of $-$: write $-$.
? In KVL you write the sign you meet <b>first</b>, and the sources are on the left. Here they are moved to the right of the $=$, so every sign flips. That is why you look at the sign where you come out.
# Mesh 1. Up through the 20 V, you come out of its $+$. Down through the 10 V, you come out of its $-$:
@ s78q3 m:I_1
V_1=+20-10=10
? The same with KVL: $-20+20I_1+10(I_1-I_2)+10=0$, so $30I_1-10I_2=20-10$.
# Mesh 2. Up through the 10 V, you come out of its $+$. Down through the 15 V, its $+$ is at the bottom, so you come out of $+$:
@ s78q3 m:I_2
V_2=+10+15=25
? The same with KVL: $-10+10(I_2-I_1)+30I_2$ $-15+10(I_2-I_3)=0$, so<br>$-10I_1+50I_2-10I_3$ $=10+15$.
# Mesh 3. Up through the 15 V, you come out of its $-$. Down through the 30 V, its $+$ is at the bottom, so you come out of $+$:
@ s78q3 m:I_3
V_3=-15+30=15
? The same with KVL: $10(I_3-I_2)+15$ $+12I_3+8I_3-30=0$, so<br>$-10I_2+30I_3=-15+30$.
# Put them in the table. $R_{12}$ goes in row 1, column 2. $R_{21}$ goes in row 2, column 1:
! \begin{bmatrix}30&-10&0\\-10&50&-10\\0&-10&30\end{bmatrix}\begin{bmatrix}I_1\\I_2\\I_3\end{bmatrix}=\begin{bmatrix}10\\25\\15\end{bmatrix}
# If the currents are also needed:
\Delta=\begin{vmatrix}30&-10&0\\-10&50&-10\\0&-10&30\end{vmatrix}=39000
\Delta_1=\begin{vmatrix}10&-10&0\\25&50&-10\\15&-10&30\end{vmatrix}=23000
\Delta_2=\begin{vmatrix}30&10&0\\-10&25&-10\\0&15&30\end{vmatrix}=30000
\Delta_3=\begin{vmatrix}30&-10&10\\-10&50&25\\0&-10&15\end{vmatrix}=29500
I_1=\frac{23000}{39000}=0.590\Am,\quad I_2=\frac{30000}{39000}=0.769\Am,\quad I_3=\frac{29500}{39000}=0.756\Am`),
pr('s78-4', 'A current source on the edge', 'Sheet 7 & 8, 4', r`Find the three mesh currents.`, 's78q4', r`
# The 4 A source is only in mesh 2 and points against $I_2$:
@ s78q4 m:I_2
I_2=-4\Am
? Only $I_2$ goes through this source, so the source gives it. Mesh 2 needs no KVL.
# Mesh 1:
@ s78q4 m:I_1
-10+10I_1+5(I_1-I_2)=0
? You meet the 10 V at its $-$ side. The 10 Ω is only in mesh 1. The 5 Ω is shared with mesh 2.
10I_1+5I_1-5I_2=10
15I_1-5(-4)=10
? Put $I_2=-4$. Minus times minus is plus: $-5(-4)=+20$, then 20 moves to the right.
15I_1=10-20=-10
I_1=\frac{-10}{15}=-0.667\Am
# Mesh 3:
@ s78q4 m:I_3
2I_3-20+20(I_3-I_2)=0
? You meet the 20 V at its $-$ side. The 2 Ω is only in mesh 3. The 20 Ω is shared with mesh 2.
2I_3+20I_3-20I_2=20
22I_3-20(-4)=20
22I_3=20-80=-60
I_3=\frac{-60}{22}=-2.727\Am
! I_1=-0.667\Am,\quad I_2=-4\Am,\quad I_3=-2.727\Am`),
{ qz: 'fill', def: 1, id: 'def-mesh', t: 'Definitions', src: 'Lecture 7 & 8', list: [["What is mesh analysis?", "A systematic method for calculating unknown currents in a planar electrical circuit. It is based on Kirchhoff’s Voltage Law (KVL)."], ["What is the difference between a loop and a mesh?", "A loop is a closed path that starts and ends at the same node. A mesh is a loop that contains no other loop inside it."], ["What is a mesh current?", "An assumed current assigned to a mesh. We usually choose all mesh currents clockwise to simplify the equations."]] },
] });

LESSONS.push({ id: 'supermesh', t: 'Supermesh', src: 'Lecture 7 & 8, Sheet 7 & 8', part: 'Writing equations', body: [
r`<p class="lead">A current source shared by two meshes. You do not know its voltage, so go around it.</p>
<div class="how"><h3>How to solve</h3><ol><li>Cover the shared branch, the current source and anything in series with it.</li><li>One KVL around the outside of the two meshes. Use each mesh’s own current.</li><li>One KCL for the source: the current in its direction minus the other $=$ source.</li><li>Solve.</li></ol></div>
<div class="warn"><b>Which one minus which?</b> The mesh current that goes <b>with</b> the source arrow in that branch comes first. On an upward source between a left mesh and a right mesh, the right clockwise current goes up in it: $i_2-i_1=I_s$.</div>`,
ex('sm-1', 'Supermesh', 'Lecture 7 & 8', r`Find $i_1$ and $i_2$ using mesh analysis.`, 'l78ex2', r`
# KVL around the supermesh, the 2 Ω and the 6 A are left out:
@ l78ex2 e:V1,R1,R3,R4
-20+6i_1+10i_2+4i_2=0
? You do not know the voltage of a current source, so go around it.
6i_1+14i_2=20\qquad(1)
# KCL for the 6 A source:
@ l78ex2 e:I1,R2
i_2=i_1+6\qquad(2)
? $i_2$ goes with the arrow of the source, so it comes first: $i_2-i_1=6$.
# Put (2) in (1):
6i_1+14(i_1+6)=20
6i_1+14i_1+84=20
20i_1=-64
? $6+14=20$, and $20-84=-64$.
i_1=-3.2\Am
i_2=-3.2+6=2.8\Am
! i_1=-3.2\Am,\quad i_2=2.8\Am`),
{ gen: 'superm', t: 'Write the supermesh equations' },
r`<h2>Solve these on paper</h2>`,
pr('s78-5', 'Supermesh and one mesh', 'Sheet 7 & 8, 5', r`Find the current $I_x$ using mesh analysis.`, 's78q5', r`
# KCL for the 1 A source:
@ s78q5 e:I1
I_2=I_1+1\qquad(1)
? $I_2$ goes with the arrow of the source, so $I_2-I_1=1$.
# KVL around the supermesh of 1 and 2:
@ s78q5 e:V1,R1,R2
-25+10I_1+20(I_2-I_3)=0
? Go around the outside of 1 and 2. The 10 Ω has $I_1$. The 20 Ω is between meshes 2 and 3, so it has $I_2-I_3$.
# Put $I_2=I_1+1$, so only $I_1$ and $I_3$ are left:
-25+10I_1+20(I_1+1)-20I_3=0
-25+10I_1+20I_1+20-20I_3=0
30I_1-20I_3=5\qquad(2)
# Mesh 3:
@ s78q5 m:I_3
20(I_3-I_2)+20I_3+50=0
? The first 20 Ω is shared with mesh 2, the second is only in mesh 3. You meet the 50 V at its $+$ side.
20I_3-20(I_1+1)+20I_3+50=0
? Again $I_2=I_1+1$.
20I_3-20I_1-20+20I_3+50=0
-20I_1+40I_3=-30\qquad(3)
# Solve (2) and (3). The unknowns are $I_1$ and $I_3$, so column 1 is $I_1$ and column 2 is $I_3$. For $\Delta_3$ put the right side, 5 and −30, in column 2:
\Delta=\begin{vmatrix}30&-20\\-20&40\end{vmatrix}=1200-400=800
\Delta_3=\begin{vmatrix}30&5\\-20&-30\end{vmatrix}=-900+100=-800
I_x=I_3=\frac{-800}{800}
! I_x=-1\Am`),
pr('s78-6', 'Find a current between two meshes', 'Sheet 7 & 8, 6', r`Find the current $i_o$ using mesh analysis.`, 's78q6', r`
# KCL for the 3 A source:
@ s78q6 e:I1
I_3=I_2+3\qquad(1)
? The 3 A arrow goes up. $I_3$ goes up in that branch and $I_2$ goes down, so $I_3$ comes first: $I_3-I_2=3$.
# Mesh 1:
@ s78q6 m:I_1
2I_1+6+4(I_1-I_3)+1(I_1-I_2)=0
? You meet the 6 V at its $+$ side. The 4 Ω is shared with mesh 3 and the 1 Ω with mesh 2.
2I_1+6+4I_1-4I_3+I_1-I_2=0
7I_1-I_2-4I_3=-6
# Put $I_3=I_2+3$ from (1):
7I_1-I_2-4(I_2+3)=-6
7I_1-I_2-4I_2-12=-6
7I_1-5I_2=6\qquad(2)
# KVL around the supermesh of 2 and 3:
@ s78q6 e:R4,R2,R3,V2
5I_2+1(I_2-I_1)+4(I_3-I_1)+12=0
? Go around the outside of 2 and 3. In the 1 Ω your current is $I_2$, in the 4 Ω it is $I_3$. Both are shared with mesh 1, so minus $I_1$. You meet the 12 V at its $+$ side.
5I_2+I_2-I_1+4I_3-4I_1+12=0
-5I_1+6I_2+4I_3=-12
# Put $I_3=I_2+3$ again:
-5I_1+6I_2+4I_2+12=-12
-5I_1+10I_2=-24\qquad(3)
# Solve (2) and (3):
\Delta=\begin{vmatrix}7&-5\\-5&10\end{vmatrix}=70-25=45
\Delta_1=\begin{vmatrix}6&-5\\-24&10\end{vmatrix}=60-120=-60
\Delta_2=\begin{vmatrix}7&6\\-5&-24\end{vmatrix}=-168+30=-138
I_1=\frac{-60}{45}=-1.333\Am,\quad I_2=\frac{-138}{45}=-3.067\Am
i_o=I_2-I_1=-3.067-(-1.333)
? $i_o$ goes the same way as $I_2$ in the 1 Ω, so $I_2$ comes first.
! i_o=-1.733\Am`),
{ qz: 'fill', def: 1, id: 'def-supermesh', t: 'Definitions', src: 'Lecture 7 & 8', list: [["What is a supermesh?", "It combines two adjacent meshes into one larger loop by excluding the shared branch containing the current source."], ["Why can’t we write KVL through the current source?", "Because the voltage across an ideal current source is unknown."], ["Which laws does a supermesh need?", "Both KVL and KCL."]] },
] });
