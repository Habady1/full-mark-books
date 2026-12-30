/* Electrical Measurements, lectures 6 to 10. Same format as content1.js. */

/* ================= Lecture 6 ================= */
LESSONS.push({ id: 'ohmmeter', n: 6, t: 'The ohmmeter', pin: 'Ω', body: [
box('The idea', '<p>The ohmmeter must have an internal source of voltage to make the current that moves the pointer. The battery gets weaker with time, so $R_{sh}$ is adjusted before every use.</p>'),
box('Series and shunt ohmmeter', fig('ohm2', 'Series on the left, shunt on the right') + table(['', 'Series ohmmeter', 'Shunt ohmmeter'], [['$R_x=0$', '$I_m=I_{FSD}$', '$I_m=0$'], [r`$R_x=\infty$`, '$I_m=0$', '$I_m=I_{FSD}$'], ['Scale', 'Reverse scale', 'Regular scale'], ['No load', 'No power consumption', 'There is power consumption'], ['Connected to a voltage by mistake', 'May not be damaged', 'May be damaged'], ['Suitable for', '<b>High</b> resistance', '<b>Low</b> resistance']])),
box('Laws of the series ohmmeter', fig('ohms') + r`$$R_{sh}=\frac{I_m R_m R_h}{E-I_m R_h}\qquad R_{se}=R_h-\frac{I_m R_m R_h}{E}$$<p>$R_h$ is the half scale resistance, $E$ is the battery voltage, $I_m$ is the FSD current of the meter.</p><p>If the battery drops by $10\%$, use $E_{new}=0.9E$ in the law of $R_{sh}$.</p>`),
proof('the laws of the series ohmmeter', r`<p>Half scale means $R_x$ equals the resistance of the rest of the circuit. It is called $R_h$:</p>$$R_h=R_{se}+\frac{R_{sh}R_m}{R_{sh}+R_m}\qquad I_h=\frac{E}{2R_h}$$<p>For full scale the battery current is doubled:</p>$$I_{se}=2I_h=\frac{E}{R_h}\qquad I_{sh}=I_{se}-I_m$$<p>The shunt and the meter have the same voltage, $I_{sh}R_{sh}=I_mR_m$:</p>$$R_{sh}=\frac{I_mR_m}{I_{se}-I_m}=\frac{I_mR_mR_h}{E-I_mR_h}$$$$R_{se}=R_h-\frac{R_{sh}R_m}{R_{sh}+R_m}=R_h-\frac{I_mR_mR_h}{E}$$`),
how('Shunt ohmmeter, at half scale', r`$I_m=0.5\,I_{FSD}$ and $V_m=I_mR_m$. This voltage is on everything in parallel.`, r`$I_x=\frac{V_m}{R_h}$, then $I_{sh}=I_x-I_m$ and $R_{sh}=\frac{V_m}{I_{sh}}$.`, r`$I_{se}=I_m+I_{sh}+I_x$, then $R_{se}=\frac{E-V_m}{I_{se}}$.`),
calc(r`<p>Series ohmmeter: the top $I_mR_mR_h$ is the same in both laws. Calculate it once and store it: SHIFT RCL A. Then $R_{sh}=A\div(E-I_mR_h)$ and $R_{se}=R_h-A\div E$.</p>`)
] });
q('l6e1', 'ohmmeter', 'Series ohmmeter, 1000 Ω at half scale', 'Lecture 6, Example 1', r`A $50\Om$ basic movement requiring a full scale current of $1\mA$ is to be used as a series ohmmeter. The internal battery voltage is $3\V$. A half scale deflection marking desired is $1000\Om$. Calculate: 1) the value of $R_{sh}$ and $R_{se}$ 2) the value of $R_{sh}$ to compensate for a $5\%$ drop in the battery voltage.`, { fig: 'ohms', f: [['1) $R_{sh}$ (Ω)', 25], ['1) $R_{se}$ (Ω)', 983.33, .001], ['2) New $R_{sh}$ (Ω)', 27.027]], s: r`
! R_{sh}=\frac{I_mR_mR_h}{E-I_mR_h}=\frac{10^{-3}\times50\times1000}{3-10^{-3}\times1000}=25\Om
! R_{se}=R_h-\frac{I_mR_mR_h}{E}=1000-\frac{10^{-3}\times50\times1000}{3}=983.33\Om
E_{new}=3\times0.95=2.85\V
? A $5\%$ drop leaves $95\%$ of the battery.
! R_{sh}=\frac{10^{-3}\times50\times1000}{2.85-10^{-3}\times1000}=27.027\Om` });
q('seriesohm', 'ohmmeter', 'Series ohmmeter, 2 kΩ at half scale', '', r`A series ohmmeter uses a $20\Om$ basic D’Arsonval movement requiring a full scale current of $5\mA$. The internal battery voltage is $12\V$. A half scale deflection marking desired is $2\kO$. Calculate: a) the value of $R_{sh}$ and $R_{se}$ b) the maximum value of $R_{sh}$ to compensate for a $10\%$ drop in the battery voltage.`, { fig: 'ohms', f: [['a) $R_{sh}$ (Ω)', 100], ['a) $R_{se}$ (Ω)', 1983.33, .001], ['b) $R_{sh}$ (Ω)', 250]], s: r`
! \text{a) }R_{sh}=\frac{I_mR_mR_h}{E-I_mR_h}=\frac{5\times10^{-3}\times20\times2000}{12-5\times10^{-3}\times2000}=\frac{200}{2}=100\Om
? $R_h=2\kO=2000\Om$ is the half scale marking.
! \text{a) }R_{se}=R_h-\frac{I_mR_mR_h}{E}=2000-\frac{200}{12}=1983.33\Om
? The top is the same $200$.
E_{new}=12\times0.9=10.8\V
? A $10\%$ drop leaves $90\%$.
! \text{b) }R_{sh}=\frac{200}{10.8-10}=250\Om` });
q('shuntohm', 'ohmmeter', 'Shunt ohmmeter, 0.5 Ω at the midpoint', 'Lecture 6, Example 2', r`A shunt ohmmeter uses a $10\mA$ basic D’Arsonval movement with an internal resistance of $5\Om$. The battery voltage is $E=3\V$. It is desired to modify the circuit by adding an appropriate resistor $R_{sh}$ across the movement, so that the instrument will indicate $0.5\Om$ at the midpoint on its scale. Calculate: (a) the value of the shunt resistor $R_{sh}$ (b) the value of the current-limiting resistor $R_{se}$.`, { fig: 'ohmp', f: [['(a) $R_{sh}$ (Ω)', .5556], ['(b) $R_{se}$ (Ω)', 29.75, .004]], s: r`
# At half scale deflection:
I_m=0.5\,I_{FSD}=5\mA
? “Midpoint on its scale” means the meter has half of its full current.
V_m=I_m\times R_m=5\mA\times5\Om=25\mV
# The same voltage is on Rₓ:
I_x=\frac{V_m}{R_h}=\frac{25\mV}{0.5\Om}=50\mA
? The meter, $R_{sh}$ and $R_x$ are in parallel. $R_x=0.5\Om$ at the midpoint.
I_{sh}=I_x-I_m=50-5=45\mA
? Half deflection means that the parallel of $R_m$ and $R_{sh}$ is equal to $R_x$, so they take the same current: $I_m+I_{sh}=I_x$.
! \text{(a) }R_{sh}=\frac{V_m}{I_{sh}}=\frac{25\mV}{45\mA}=0.56\Om
I_{se}=I_m+I_{sh}+I_x=5+45+50=100\mA
V_{se}=E-V_m=3-0.025=2.975\V
! \text{(b) }R_{se}=\frac{V_{se}}{I_{se}}=\frac{2.975}{0.1}=29.75\Om` });
q('d-ohm', 'ohmmeter', 'Compare series and shunt ohmmeters', 'Lecture 6', 'Compare between the series ohmmeter and the shunt ohmmeter.', { s: `
< ${table(['Series ohmmeter', 'Shunt ohmmeter'], [['Reverse scale: FSD when $R_x=0$', 'Regular scale: FSD when $R_x=\\infty$'], ['No power consumption if no load', 'There is power consumption if no load'], ['May not be damaged if it is connected across a voltage source', 'May be damaged if it is connected across a voltage source'], ['Suitable for high resistance values', 'Suitable for low resistance values']])}` });

/* ================= Lecture 7 ================= */
LESSONS.push({ id: 'acmeters', n: 7, t: 'AC meters with rectifier', pin: '~', body: [
box('The idea', '<p>The pointer of the PMMC can’t follow AC: at high frequency it only vibrates at zero. So a <b>rectifier</b> changes AC to DC first. The meter then reads the <b>average</b>, but its scale is marked in <b>rms</b>.</p>' + fig('waves')),
box('Laws', table(['', 'Half wave', 'Full wave (bridge)'], [[r`$V_{rms}$`, '$0.707\\,V_m$', '$0.707\\,V_m$'], [r`$V_{avg}$`, '$0.318\\,V_m$', '$0.636\\,V_m$'], [r`$V_{avg}$ from rms`, '$0.45\\,V_{rms}$', '$0.9\\,V_{rms}$'], [r`$V_{rms}$ from avg`, '$2.22\\,V_{avg}$', '$1.11\\,V_{avg}$']]) + r`<p>Voltage drop of one diode $V_F$: <b>silicon $0.7\V$</b>, <b>germanium $0.3\V$</b>. In a bridge two diodes work at a time, so it is $2V_F$.</p>`),
box('AC voltmeter', fig('acv') + r`$$I_{peak}=\frac{I_{FSD}}{0.636}\qquad V_{peak}=\frac{V_{rms}}{0.707}\qquad R_s=\frac{V_{peak}-2V_F}{I_{peak}}-R_m$$`),
box('AC ammeter', fig('aca') + r`$$I_s=\frac{N_p}{N_s}\times I_p\qquad V_{s,peak}=I_{m,peak}(R_m+R_s)+2V_F$$$$I_L=I_s-I_m\;\text{(rms)}\qquad R_L=\frac{V_{s,rms}}{I_L}$$<p>A current transformer is used because the ammeter must have a very low resistance and a drop of not more than about $100\mV$, but the diodes alone take $0.6$ to $1.4\V$.</p>`)
] });
const acv = (vf, d, r1, n) => r`
I_{peak}=\frac{I_{FSD}}{0.636}=\frac{100\uA}{0.636}=157\uA
? The FSD of the PMMC is an average current. The diodes and $R_s$ need the peak: peak $=\frac{\text{average}}{0.636}$.
V_{peak}=\frac{V_{rms}}{0.707}=\frac{100}{0.707}=141.44\V
\text{Rectifier volt drop}=2V_F=2\times${vf}=${d}\V
? The current goes through two diodes of the bridge. One diode is $${vf}\V$ for ${n}.
I_{peak}=\frac{V_{peak}-2V_F}{R_s+R_m}
? Ohm’s law at the peak: the voltage that is left after the diodes, over all the resistance.
! R_s=\frac{141.44-${d}}{157\times10^{-6}}-1000=${r1}\kO`;
q('rectsi', 'acmeters', 'AC voltmeter, silicon diodes', 'Lecture 7, Example 1', r`A PMMC instrument with $FSD=100\uA$ and $R_m=1\kO$ is to be employed as an AC voltmeter with $100\V$ (rms) range. <b>Silicon</b> diodes are used in the bridge rectifier circuit. Calculate the multiplier resistance value required.`, { fig: 'acv', f: [['$R_s$ (kΩ)', 891, .004]], s: acv(.7, 1.4, 891, 'silicon') + `
? The slide writes $891.9\\kO$. It subtracted $10^{-3}$ in place of $1000\\Om$. With $1000\\Om$ the answer is $891\\kO$.` });
q('rectge', 'acmeters', 'AC voltmeter, germanium diodes', '', r`A PMMC instrument with $FSD=100\uA$ and $R_m=1\kO$ is to be employed as an AC voltmeter with $100\V$ (rms) range. <b>Germanium</b> diodes are used in the bridge rectifier circuit. Calculate the multiplier resistance value required.`, { fig: 'acv', f: [['$R_s$ (kΩ)', 896.1, .004]], s: acv(.3, .6, 896.1, 'germanium') });
q('rectamm', 'acmeters', 'Rectifier ammeter with a transformer', 'Lecture 7, Example 2', r`A rectifier ammeter with the circuit shown in the figure is to give FSD for a primary current of $250\mA$. The PMMC meter has $FSD=1\mA$ and $R_m=1700\Om$. The current transformer has $N_s=500$ and $N_p=4$. The diodes each have $V_F=0.7\V$, and the series resistance is $R_s=20\kO$. Calculate the required value of $R_L$.`, { fig: 'aca', f: [['$R_L$ (kΩ)', 28.2, .015]], s: r`
I_{m,peak}=\frac{I_{m,avg}}{0.637}=\frac{1\mA}{0.637}=1.57\mA
I_{m,rms}=1.11\times I_{m,avg}=1.11\times1=1.11\mA
? Two values of the same meter current. The peak is for the voltage of the diodes, the rms is for the currents.
V_{s,peak}=I_{m,peak}(R_m+R_s)+2V_F=1.57\times10^{-3}(1700+20000)+1.4=35.5\V
V_{s,rms}=0.707\times35.5=25.1\V
I_s=\frac{N_p}{N_s}\times I_p=\frac{4}{500}\times250\mA=2\mA
? A current transformer: more turns on the secondary gives less current. $250\mA$ is rms, so $2\mA$ is rms.
I_L=I_s-I_m=2-1.11=0.89\mA
? $R_L$ takes what the meter doesn’t need.
! R_L=\frac{V_{s,rms}}{I_L}=\frac{25.1}{0.89\times10^{-3}}=28.2\kO` });
q('l7ex', 'acmeters', 'Current of the load resistor', 'Lecture 7, worked numbers', r`A rectifier ammeter has $I_{FSD}=100\uA$ (average), $N_s=2000$ and $N_p=5$. If $I_p=100\mA$ (rms), find the current in $R_L$.`, { fig: 'aca', f: [['$I_L$, average (µA)', 125.2]], s: r`
I_s=\frac{N_p}{N_s}\times I_p=\frac{5}{2000}\times100\mA=250\uA\;\text{(rms)}
I_{s,avg}=\frac{250}{1.11}=225.2\uA
! I_L=225.2-100=125.2\uA\;\text{(average)}` });
q('d-trans', 'acmeters', 'Why a rectifier and a current transformer?', 'Lecture 7', 'Why does a PMMC instrument need a rectifier to measure AC? Why is a current transformer used in the AC ammeter?', { s: `
- <b>Rectifier:</b> the damping prevents the pointer from following the changes of the AC, so at high frequency it vibrates at zero. The rectifier converts AC to DC and the meter reads the average value.
- <b>Current transformer:</b> an ammeter must have a very low resistance and a small voltage drop (not more than about 100 mV). The diodes alone drop 0.6 V (germanium) to 1.4 V (silicon). The transformer gives a low terminal resistance and a low voltage drop, and it decreases the current to suit the PMMC.` });

/* ================= Lecture 8 ================= */
LESSONS.push({ id: 'bridges', n: 8, t: 'AC bridges', pin: 'bridge', body: [
box('Balance', fig('bridge') + r`$$Z_1Z_4=Z_2Z_3$$<p>At balance the detector indicates zero. In polar form: $|Z_1||Z_4|=|Z_2||Z_3|$ and $\theta_1+\theta_4=\theta_2+\theta_3$.</p>`),
proof('the balance condition', r`<p>At balance the detector indicates zero, so B and D have the same voltage:</p>$$V_{AB}=V_{AD}\qquad V_{CB}=V_{CD}$$$$I_1Z_1=I_2Z_2\qquad I_1Z_3=I_2Z_4$$<p>Divide the two equations:</p>$$\frac{Z_1}{Z_3}=\frac{Z_2}{Z_4}\;\Rightarrow\;Z_1Z_4=Z_2Z_3$$`),
box('Q and D', r`$$Q=\frac{X_L}{R_L}=\frac{\omega L}{R_L}\qquad D=\omega C R\qquad\omega=2\pi f$$<p>$Q$, quality factor of an <b>inductor</b>: energy stored compared with energy lost. $D$, dissipation factor of a <b>capacitor</b>: energy lost compared with energy stored. High $Q$ and low $D$ are good.</p>`),
box('Maxwell bridge', fig('maxwell') + r`<p>$R_1$ <b>parallel</b> $C_1$. Finds an unknown inductance. Suitable for <b>low $Q$</b>.</p>$$R_x=\frac{R_2R_3}{R_1}\qquad L_x=R_2R_3C_1\qquad Q=\omega R_1C_1$$`),
box('Hay bridge', fig('hay') + r`<p>$R_1$ <b>series</b> $C_1$. Finds an unknown inductance.</p>$$R_x=\frac{\omega^2R_1R_2R_3C_1^2}{1+\omega^2R_1^2C_1^2}\qquad L_x=\frac{R_2R_3C_1}{1+\omega^2R_1^2C_1^2}\qquad Q=\frac{1}{\omega R_1C_1}$$`),
box('Schering bridge', fig('schering') + r`<p>Finds an unknown <b>capacitance</b>.</p>$$R_x=\frac{R_2C_1}{C_3}\qquad C_x=\frac{R_1C_3}{R_2}\qquad D=\omega C_xR_x$$`),
proof('Schering bridge', r`$$Z_x=Z_2Z_3Y_1$$$$R_x-\frac{j}{\omega C_x}=R_2\left(\frac{-j}{\omega C_3}\right)\left(\frac{1}{R_1}+j\omega C_1\right)$$$$R_x-\frac{j}{\omega C_x}=\frac{R_2C_1}{C_3}-\frac{jR_2}{\omega R_1C_3}$$<p>Real = real and j = j:</p>$$R_x=\frac{R_2C_1}{C_3}\qquad C_x=\frac{R_1C_3}{R_2}$$`),
'<p class="src">The proof of Maxwell and Hay is <a href="#go-mhproof">a question below</a>, it came in two finals.</p>',
calc(r`<p>Hay: first calculate $\omega R_1C_1$ and store it in A. The bottom is $1+A^2$, $Q$ is $1\div A$, and $R_x=L_x\times\omega\times A$, because $R_x=\omega^2R_1C_1L_x$.</p><p>Complex numbers on fx-991ES: MODE, 2 (CMPLX). Type $i$ with the ENG key, and the angle sign with SHIFT (−). You can type the whole $\frac{Z_2Z_3}{Z_1}$ in one line.</p>`)
] });
q('l8e1', 'bridges', 'Constants of the arm CD', 'Lecture 8, Example 1', r`The AC bridge of the figure is in balance with the following: arm BC, $R=450\Om$; arm AB, $R=300\Om$ in series with $C=0.265\uF$; arm CD unknown; arm DA, $R=200\Om$ in series with $L=15.9\,\text{mH}$. The oscillator frequency is $1\,\text{kHz}$. Find the constants of CD.`, { fig: 'bridge1', f: [['$|Z_4|$ (Ω)', 150, .01], ['$L$ (mH)', 23.87]], s: r`
AB:\;Z_1=300-\frac{j}{2\pi\times10^3\times0.265\times10^{-6}}=300-j600\Om
? A capacitor is $-\frac{j}{\omega C}$.
BC:\;Z_2=450\Om
DA:\;Z_3=200+j\,2\pi\times10^3\times15.9\times10^{-3}=200+j100\Om
? An inductor is $+j\omega L$.
Z_4=\frac{Z_2Z_3}{Z_1}=\frac{450(200+j100)}{300-j600}=j150\Om
? Only a positive $j$ is left, so the arm is a pure inductor.
! L=\frac{150}{2\pi\times10^3}=23.9\,\text{mH}` });
q('s5q1', 'bridges', 'Fourth arm in polar form', 'Sheet 5, Q1', r`The impedances of an AC bridge are $Z_1=100\angle80^\circ\Om$, $Z_2=250\Om$, $Z_3=400\angle30^\circ\Om$. Find $Z_4$ and its components at a frequency of $100\,\text{Hz}$.`, { f: [['$|Z_4|$ (Ω)', 1000], ['Angle of $Z_4$ (degrees)', -50, .01], ['Resistance (Ω)', 642.8], ['Capacitance (µF)', 2.078]], s: r`
|Z_4|=\frac{|Z_2||Z_3|}{|Z_1|}=\frac{250\times400}{100}=1000\Om
\theta_4=\theta_2+\theta_3-\theta_1=0+30-80=-50^\circ
! Z_4=1000\angle-50^\circ=642.8-j766\Om
? $1000\cos50$ and $1000\sin50$. On the calculator: Pol/Rec, or type it in CMPLX mode.
R=642.8\Om\qquad X_C=766\Om
? The minus sign means it is a capacitor in series with the resistor.
! C=\frac{1}{2\pi fX_C}=\frac{1}{2\pi\times100\times766}=2.08\uF` });
q('s5q2', 'bridges', 'Maxwell bridge', 'Sheet 5, Q2', r`A Maxwell inductance bridge uses a standard capacitor of $C_1=0.1\uF$ and operates at a supply frequency of $100\,\text{Hz}$. Balance is achieved when $R_2=1.26\kO$, $R_1=470\Om$ and $R_3=500\Om$. Calculate the inductance and resistance of the measured inductor, and determine its $Q$ factor.`, { fig: 'maxwell', f: [['$L_x$ (mH)', 63], ['$R_x$ (kΩ)', 1.3404], ['$Q$', .02953, .02]], s: r`
! L_x=R_2R_3C_1=1260\times500\times0.1\times10^{-6}=63\,\text{mH}
! R_x=\frac{R_2R_3}{R_1}=\frac{1260\times500}{470}=1.34\kO
! Q=\omega R_1C_1=2\pi\times100\times470\times0.1\times10^{-6}=0.0295\approx0.03` });
q('mhproof', 'bridges', 'Prove: Maxwell and Hay bridge', '', r`Prove that Maxwell bridge can be used to find the value of an unknown inductance independent of frequency, while Hay bridge depends on the used frequency.`, { s: r`
# Maxwell bridge (R₁ parallel C₁):
< ${fig('maxwell')}
Z_XZ_1=Z_2Z_3\;\Rightarrow\;Z_X=Z_2Z_3Y_1
? $Y_1=\frac{1}{Z_1}$. $R_1$ and $C_1$ are in parallel, so their admittances are added: $\frac{1}{R_1}+j\omega C_1$.
R_X+j\omega L_X=R_2R_3\left(\frac{1}{R_1}+j\omega C_1\right)=\frac{R_2R_3}{R_1}+j\omega R_2R_3C_1
# Real = real and j = j:
! R_X=\frac{R_2R_3}{R_1}\qquad L_X=R_2R_3C_1
? $\omega$ is on both sides of the $j$ part, so it cancels.
- There is no ω in the two equations, so Maxwell bridge is independent of frequency.
# Hay bridge (R₁ series C₁):
< ${fig('hay')}
Z_XZ_1=Z_2Z_3\;\Rightarrow\;(R_X+j\omega L_X)\left(R_1-\frac{j}{\omega C_1}\right)=R_2R_3
R_XR_1+\frac{L_X}{C_1}+j\omega R_1L_X-j\frac{R_X}{\omega C_1}=R_2R_3
? Multiply the brackets. $j\omega L_X\times\frac{-j}{\omega C_1}=+\frac{L_X}{C_1}$ because $-j^2=1$.
\text{Real: }\;R_XR_1+\frac{L_X}{C_1}=R_2R_3\quad\to(1)
j\text{ part: }\;\omega R_1L_X=\frac{R_X}{\omega C_1}\;\Rightarrow\;L_X=\frac{R_X}{\omega^2R_1C_1}\quad\to(2)
? The right side $R_2R_3$ has no $j$, so the $j$ part is zero.
# Put (2) in (1):
R_XR_1+\frac{R_X}{\omega^2R_1C_1^2}=R_2R_3
R_X(\omega^2R_1^2C_1^2+1)=R_2R_3\,\omega^2R_1C_1^2
? Multiply everything by $\omega^2R_1C_1^2$ and take $R_X$ out.
! R_X=\frac{\omega^2R_1R_2R_3C_1^2}{1+\omega^2R_1^2C_1^2}\qquad L_X=\frac{R_2R_3C_1}{1+\omega^2R_1^2C_1^2}
? $L_X$ comes from (2): divide $R_X$ by $\omega^2R_1C_1$.
- ω is in the two equations, so Hay bridge depends on the used frequency.` });
q('hay', 'bridges', 'Hay bridge, then Maxwell with the same coil', 'Sheet 5, Q3 and Q4', r`A Hay bridge operating at a supply frequency of $100\,\text{Hz}$ is balanced when the components are $C_1=0.1\uF$, $R_2=1.26\kO$, $R_1=75\Om$ and $R_3=500\Om$. I. Calculate the inductance and resistance of the measured inductor. II. Determine the $Q$ factor of the coil. III. If the previous $R_x$ and $L_x$ in (I) are measured using the Maxwell inductance bridge, what will be the value of $R_1$ and $R_3$ required to balance?`, { fig: 'hay', f: [['$L_x$ (mH)', 63], ['$R_x$ (Ω)', .1865, .02], ['$Q$', 212.2, .015], ['Maxwell $R_3$ (Ω)', 500], ['Maxwell $R_1$ (MΩ)', 3.377, .02]], s: r`
\omega=2\pi f=2\pi\times100=628.3\,\text{rad/s}
\omega R_1C_1=628.3\times75\times0.1\times10^{-6}=4.71\times10^{-3}
? It is inside every law, so calculate it once. The bottom is $1+(4.71\times10^{-3})^2=1.000022\approx1$.
! \text{I. }L_x=\frac{R_2R_3C_1}{1+\omega^2R_1^2C_1^2}=\frac{1260\times500\times0.1\times10^{-6}}{1.000022}=63\,\text{mH}
! \text{I. }R_x=\frac{\omega^2R_1R_2R_3C_1^2}{1+\omega^2R_1^2C_1^2}=\frac{628.3^2\times75\times1260\times500\times(0.1\times10^{-6})^2}{1.000022}=0.187\Om
! \text{II. }Q=\frac{1}{\omega R_1C_1}=\frac{1}{4.71\times10^{-3}}=212
? You can also write $Q=\frac{\omega L_x}{R_x}$, it gives the same number.
# III. Maxwell bridge with the same C₁ and R₂:
? The question asks for $R_1$ and $R_3$ only, so $C_1=0.1\uF$ and $R_2=1.26\kO$ stay.
! L_x=R_2R_3C_1\;\Rightarrow\;R_3=\frac{L_x}{R_2C_1}=\frac{63\times10^{-3}}{1260\times0.1\times10^{-6}}=500\Om
! R_x=\frac{R_2R_3}{R_1}\;\Rightarrow\;R_1=\frac{R_2R_3}{R_x}=\frac{1260\times500}{0.187}=3.37\,\text{M}\Omega` });
q('l8e2', 'bridges', 'Schering bridge', 'Lecture 8, Example 2', r`An AC bridge has the following constants: arm AB, capacitor of $0.5\uF$ in parallel with $1\kO$ resistance; arm AD, resistance of $2\kO$; arm BC, capacitor of $0.5\uF$; arm CD, unknown capacitor $C_x$ and $R_x$ in series. Frequency $1\,\text{kHz}$. Determine the unknown capacitance and dissipation factor ($D$).`, { fig: 'schering', f: [['$R_x$ (kΩ)', 2], ['$C_x$ (µF)', .25], ['$D$', 3.1416]], s: r`
R_1=1\kO,\quad R_2=2\kO,\quad C_1=0.5\uF,\quad C_3=0.5\uF
? In the figure the letters B and D are the other way around. Follow the parts, not the letters: $C_1$ parallel $R_1$ is arm 1, the $2\kO$ alone is $R_2$, the capacitor alone is $C_3$.
! R_x=\frac{R_2C_1}{C_3}=\frac{2\times10^3\times0.5\times10^{-6}}{0.5\times10^{-6}}=2\kO
! C_x=\frac{R_1C_3}{R_2}=\frac{1\times10^3\times0.5\times10^{-6}}{2\times10^3}=0.25\uF
! D=\omega C_xR_x=2\pi\times10^3\times0.25\times10^{-6}\times2\times10^3=3.14` });
q('d-q', 'bridges', 'Quality factor and dissipation factor', 'Lecture 8', 'What is meant by the quality factor of an inductor and the dissipation factor of a capacitor?', { s: `
- <b>Quality factor (Q):</b> a measure of how ideal the inductor is: how much energy is stored compared to how much is dissipated per cycle. High Q means low losses.
Q=\\frac{X_L}{R_L}=\\frac{\\omega L}{R_L}
- <b>Dissipation factor (D):</b> how much energy the capacitor wastes compared to how much it stores per cycle. Low D means very small losses, close to an ideal capacitor.
D=\\omega CR` });

/* ================= Lecture 9 ================= */
LESSONS.push({ id: 'scope', n: 9, t: 'Oscilloscope', pin: 'sine', body: [
box('To memorise', `<p><b>The oscilloscope has 6 subsystems:</b> cathode-ray tube (CRT), vertical amplifier, horizontal amplifier, sweep generator, trigger circuit, power supplies.</p><p><b>The CRT has 4 parts:</b> evacuated glass tube, electron gun (heater, accelerator), deflecting system (horizontal and vertical), fluorescent screen.</p><p><b>Lissajous pattern:</b> two input signals go to the horizontal and vertical deflection plates and the time base generator is disconnected. The pattern shows the relationship between the two signals.</p>` + fig('crt')),
`<details class="xtra"><summary>Pictures of the slides: front panel and circuits</summary>${fig('panel', 'Front panel. VOLTS/DIV and position for every channel, TIME/DIV, trigger level, X-Y')}${fig('amp', 'Deflection amplifier: attenuator (VOLTS/DIV), then a differential amplifier. Its output goes to the deflecting plates')}${fig('sweep', 'Horizontal sweep generator: ramp generator and Schmitt trigger circuit. It makes the sawtooth, TIME/DIV controls its time')}</details>`,
box('Reading the screen', fig('vf') + r`$$V_{pp}=\text{vertical div}\times\text{VOLTS/DIV}$$$$T=\text{horizontal div of one cycle}\times\text{TIME/DIV}\qquad f=\frac1T$$$$\text{Phase of one div}=\frac{360^\circ}{\text{div of one cycle}}$$`),
box('Drawing the display', r`<p>The signal goes to the <b>vertical</b> plates and a <b>sawtooth</b> goes to the <b>horizontal</b> plates.</p>$$\text{deflection (cm)}=\text{sensitivity (cm/V)}\times\text{voltage}$$$$\text{cycles on the screen}=\frac{f_{vertical}}{f_{sawtooth}}$$<p>Make a table: time, vertical voltage, vertical cm, horizontal voltage, horizontal cm. Then draw the points and join them.</p>`),
box('Lissajous: frequency', fig('lisf') + r`$$\frac{f_v}{f_h}=\frac{\text{peaks on the top}}{\text{peaks on the right side}}$$<p>Peaks on the top = tangents with a <b>horizontal</b> line. Peaks on the right = tangents with a <b>vertical</b> line.</p>`),
box('Lissajous: phase', fig('phase') + r`$$\sin\theta=\frac{Y_1}{Y_2}=\frac{X_1}{X_2}$$<p>$Y_1$ is where the shape cuts the axis, $Y_2$ is its highest point. If the ellipse leans to the left: $\theta=180^\circ-\sin^{-1}\frac{Y_1}{Y_2}$.</p>` + table(['Shape', 'Phase'], [['Line leaning right', '0°, in phase'], ['Ellipse leaning right', 'between 0° and 90° (or 270° and 360°)'], ['Circle', '90°'], ['Ellipse leaning left', 'between 90° and 180° (or 180° and 270°)'], ['Line leaning left', '180°, antiphase']]))
] });
q('l9w', 'scope', 'Read the two waves', 'Lecture 9', r`Find the peak-to-peak voltage, the time period and the frequency of the waves A and B on the screen. VOLTS/DIV $=100\mV$, TIME/DIV $=0.5\,\text{ms}$.`, { fig: 'vf', f: [['A: $V_{pp}$ (mV)', 460], ['A: $f$ (Hz)', 454.5], ['B: $V_{pp}$ (mV)', 200], ['B: $f$ (kHz)', 1.364]], s: r`
! A:\;V_{pp}=4.6\,\text{div}\times100\mV=460\mV
! T=\frac{8.8\,\text{div}\times0.5\,\text{ms}}{2\text{ cycles}}=2.2\,\text{ms}\qquad f=\frac{1}{2.2\,\text{ms}}=455\,\text{Hz}
? Two full cycles of A are in $8.8$ divisions.
! B:\;V_{pp}=2\,\text{div}\times100\mV=200\mV
! T=\frac{8.8\,\text{div}\times0.5\,\text{ms}}{6\text{ cycles}}=0.73\,\text{ms}\qquad f=\frac{1}{0.73\,\text{ms}}=1.36\,\text{kHz}` });
q('l9e1', 'scope', 'Two waves and their phase difference', 'Lecture 9, Example 1', r`Determine the amplitude, frequency and phase difference between the two waveforms on the oscilloscope: VOLTS/DIV $=200\mV$, TIME/DIV $=0.1\,\text{ms}$. Wave A is $6$ divisions high, wave B is $2.4$ divisions high, one cycle is $6$ divisions and the two waves start $1$ division apart.`, { fig: 'vf1', f: [['$V_A$ (V)', 1.2], ['$V_B$ (mV)', 480], ['Frequency (Hz)', 1667], ['Phase difference (degrees)', 60]], s: r`
! V_A=6\,\text{div}\times200\mV=1.2\V
! V_B=2.4\,\text{div}\times200\mV=480\mV
! T=6\,\text{div}\times0.1\,\text{ms}=0.6\,\text{ms}\qquad f=\frac{1}{0.6\,\text{ms}}=1.67\,\text{kHz}
\text{One cycle}=360^\circ=6\,\text{div}\;\Rightarrow\;1\,\text{div}=\frac{360}{6}=60^\circ
! \text{Phase difference}=1\,\text{div}\times60^\circ=60^\circ` });
q('sinew', 'scope', 'Sine wave with a sawtooth', 'Lecture 9, waveform display', r`A sine wave of peak $2\V$ and period $4\,\text{ms}$ is applied to the vertical plates, and a sawtooth from $-2\V$ to $+2\V$ with the same period is applied to the horizontal plates. The sensitivity is $2\,\text{cm/V}$. Make the table of deflections and draw the display.`, { s: r`
< ${table(['Point', '1', '2', '3', '4', '5', '6', '7', '8', '9'], [['$t$ (ms)', 0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4], ['Vertical (V)', 0, 1.4, 2, 1.4, 0, '−1.4', '−2', '−1.4', 0], ['Vertical (cm)', 0, 2.8, 4, 2.8, 0, '−2.8', '−4', '−2.8', 0], ['Horizontal (V)', '−2', '−1.5', '−1', '−0.5', 0, .5, 1, 1.5, 2], ['Horizontal (cm)', '−4', '−3', '−2', '−1', 0, 1, 2, 3, 4]], 'num')}
? $1.4$ is $2\sin45^\circ$. Every cm is the volt times $2$.
< ${fig('wave')}` });
q('tri', 'scope', 'Triangular wave with a sawtooth', 'Lecture 9, Example 2', r`A $500\,\text{Hz}$ triangular wave with peak amplitude of $40\V$ is applied to the vertical deflecting plates of a CRT. A $250\,\text{Hz}$ sawtooth wave with peak amplitude of $50\V$ is applied to the horizontal deflecting plates. The CRT has a vertical deflection sensitivity of $0.1\,\text{cm/V}$ and a horizontal deflection sensitivity of $0.08\,\text{cm/V}$. Assuming that the two inputs are synchronized, determine the waveform displayed on the screen.`, { fig: 'tri', f: [['Cycles on the screen', 2], ['Highest vertical deflection (cm)', 4], ['Horizontal deflection at t = 0.5 ms (cm)', -3]], s: r`
T_v=\frac{1}{500}=2\,\text{ms}\qquad T_h=\frac{1}{250}=4\,\text{ms}
? In one sawtooth ($4\,\text{ms}$) the triangle repeats $2$ times, so two cycles are on the screen.
\text{Vertical peak}=0.1\times40=4\,\text{cm}\qquad\text{Horizontal peak}=0.08\times50=4\,\text{cm}
< ${table(['Point', '1', '2', '3', '4', '5', '6', '7', '8', '9'], [['$t$ (ms)', 0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4], ['Vertical (V)', 0, 40, 0, '−40', 0, 40, 0, '−40', 0], ['Vertical (cm)', 0, 4, 0, '−4', 0, 4, 0, '−4', 0], ['Horizontal (V)', '−50', '−37.5', '−25', '−12.5', 0, 12.5, 25, 37.5, 50], ['Horizontal (cm)', '−4', '−3', '−2', '−1', 0, 1, 2, 3, 4]], 'num')}
? The paper gives the two waves in the figure. Read the volts from it.<br>The triangle goes $0,\,+40,\,0,\,-40$, a step every quarter of its $2\,\text{ms}$, so every $0.5\,\text{ms}$.<br>The sawtooth goes from $-50$ to $+50$ in $8$ equal steps, $\frac{100}{8}=12.5\V$ each.<br>The cm rows are the volt rows times $0.1$ and $0.08$.
# Draw the points and join them:
< ${fig('triout', 'The waveform displayed on the screen')}` });
q('lis10', 'scope', 'Frequency of the ten patterns', '', r`A certain Lissajous patterns are produced by applying a sinewave voltage to vertical and horizontal input terminals of CRO. Calculate the frequency of the signal applied to the vertical amplifier, if the horizontal input is $1\,\text{kHz}$, for the following patterns.`, { fig: 'lisx', f: [['A (kHz)', 1], ['B (kHz)', 2], ['C (kHz)', 1.5], ['D (kHz)', 1.5], ['E (kHz)', 1.2], ['F (kHz)', 1.667], ['G (kHz)', 3], ['H (kHz)', 1.25], ['I (kHz)', 1.667], ['J (kHz)', 1.25]], s: r`
f_v=f_h\times\frac{\text{peaks on the top}}{\text{peaks on the right side}}
< ${table(['Pattern', 'Top', 'Right side', '$f_v$'], [['A', 1, 1, '1 kHz'], ['B', 2, 1, '2 kHz'], ['C', 3, 2, '1.5 kHz'], ['D', 3, 2, '1.5 kHz'], ['E', 6, 5, '1.2 kHz'], ['F', 5, 3, '1.67 kHz'], ['G', 3, 1, '3 kHz'], ['H', 5, 4, '1.25 kHz'], ['I', 5, 3, '1.67 kHz'], ['J', 5, 4, '1.25 kHz']], 'num')}
? Count how many times the curve touches the top line, then how many times it touches the right line. A corner where the curve turns back counts on both sides.<br>Example, D: it touches the top at the left, the middle and the right, so $3$. It touches the right side twice. $1\times\frac32=1.5\,\text{kHz}$.` });
q('lis53', 'scope', 'Five tangents and three tangents', '', r`A certain Lissajous pattern is produced by applying a sinewave voltage to vertical and horizontal input terminals of CRO. The pattern makes five tangents with the vertical and three with the horizontal. Calculate the frequency of the signal applied to the vertical amplifier if the horizontal input is $3\,\text{kHz}$.`, { f: [['$f_v$ (kHz)', 1.8]], s: r`
\frac{f_v}{f_h}=\frac{\text{tangents with the horizontal}}{\text{tangents with the vertical}}=\frac{3}{5}
? They cross over: the tangents with the horizontal line are the peaks on the top, and those belong to $f_v$.
! f_v=\frac{3}{5}\times3\,\text{kHz}=1.8\,\text{kHz}` });
q('l9e3', 'scope', 'Phase angle from the ellipse', 'Lecture 9, Example 3', r`If the distance $y_1$ is $1.8\,\text{cm}$ and $y_2$ is $2.3\,\text{cm}$, what is the phase angle of signal 2 with respect to signal 1?`, { fig: 'phase', f: [['Phase angle (degrees)', 51.5, .01]], s: r`
\sin\theta=\frac{y_1}{y_2}=\frac{1.8}{2.3}=0.7826
! \theta=\sin^{-1}(0.7826)=51.5^\circ
? SHIFT sin on the calculator, and it must be in degrees.` });
q('d-scope', 'scope', 'Parts of the oscilloscope and the CRT', 'Lecture 9', 'What are the major subsystems of the oscilloscope? What are the parts of the CRT?', { fig: 'arch', s: `
- <b>Oscilloscope:</b> 1. Cathode-ray tube (CRT). 2. Vertical amplifier. 3. Horizontal amplifier. 4. Sweep generator. 5. Trigger circuit. 6. Associated power supplies.
- <b>CRT:</b> 1. Evacuated glass tube. 2. Electron gun (heater, accelerator). 3. Deflecting system (horizontal and vertical). 4. Fluorescent screen.` });

/* ================= Lecture 10 ================= */
LESSONS.push({ id: 'sensors', n: 10, t: 'Sensors and transducers', pin: 'temp', body: [
box('To memorise', `<p><b>Transducer:</b> a device that transfers energy from one system to another in the same or in a different form.</p><p><b>Sensor:</b> a device that converts physical characteristics of its environment to electrical signals.</p><p><b>Actuator:</b> a device that converts electrical signals to physical characteristics.</p>${table(['Transducer', 'Energy', 'Examples'], [['Self-generating', 'No external energy', 'Thermocouple, piezoelectric, photovoltaic'], ['Modulating', 'Needs a source of energy', 'Photoconductive cell, thermistor, resistive displacement'], ['Modifying', 'Same form of energy at input and output', 'Elastic beam, diaphragm']])}`),
box('Resistive', fig('rptx') + r`$$V_o=V_t\,\frac{R_2}{R_1+R_2}=V_t\,\frac{x}{\text{full stroke}}$$`),
box('Capacitive', fig('capv') + r`$$C=\frac{kA\varepsilon_0}{d}\qquad\varepsilon_0=8.854\times10^{-12}\,\text{F/m}$$<p>$C$ increases when the area $A$ or the dielectric constant $k$ increases, and decreases when the distance $d$ increases.</p>`),
box('Inductive and LVDT', `<p><b>Self-generating:</b> tachometer. <b>Passive</b> (needs an external source): LVDT, linear variable differential transformer. It has one primary winding between two secondary windings.</p>` + fig('lvdt') + r`$$V_{out}=\text{output at full range}\times\frac{\text{core position}}{\text{full range}}$$`),
box('Temperature', fig('temp') + table(['', 'Advantages', 'Disadvantages'], [['Thermocouple', 'Self-powered, simple, rugged, inexpensive', 'Non-linear, low voltage, reference required, least stable'], ['RTD', 'Most stable, most accurate, wide variety, wide temperature range', 'Expensive, current source required, small ΔR, low absolute resistance, self-heating'], ['Thermistor', 'More linear than the thermocouple, high output, fast, two-wire ohms measurement', 'Non-linear, limited temperature range, fragile, current source required, self-heating']]) + r`$$\text{Thermocouple: }E=c(T_1-T_2)+k(T_1^2-T_2^2)$$$$\text{RTD: }R=R_0(1+\alpha\,\Delta T)$$$$\text{NTC: }\frac1T=\frac1{T_0}+\frac1\beta\ln\frac{R}{R_0}\;\;(T\text{ in kelvin})$$$$\text{PTC: }R=R_0\left[1+\alpha(T-T_0)+\beta(T-T_0)^2\right]$$<p>NTC: the resistance <b>decreases</b> when the temperature increases. PTC: it <b>increases</b>. Kelvin = °C + 273.15.</p>`)
] });
q('classify', 'sensors', 'Classify and compare the transducers', '', r`Classify different types of transducers according to transduction principle and compare between the different categories.`, { s: `
- <b>According to transduction principle:</b> resistive, capacitive and inductive transducers.
< ${table(['', 'Resistive', 'Capacitive', 'Inductive'], [['Input', 'Displacement, pressure', 'An object whose presence is to be detected', 'An object'], ['Output', 'Resistance change', 'A change in capacitance', 'Inductance change'], ['Working principle', 'Resistance changes when certain parameters are changed', 'Capacitance changes when there is some other object in between', 'Self-induction is converted into mutual inductance when another metal is brought near the coil'], ['Application', 'Displacement and pressure measurement', 'Proximity sensors', 'To detect whether the object is metallic or non-metallic']])}
? This is the doctor’s own table in Lecture 10. Learn the three outputs first: resistance, capacitance, inductance. The rest follows from them.` });
q('l10e1', 'sensors', 'Resistive position transducer', 'Lecture 10, Example 1', r`An RPT with a shaft stroke of $5.5$ inches is applied in the circuit. The total resistance of the potentiometer is $4.7\kO$. The applied voltage is $E_T=3\V$. When the wiper is $0.9\,\text{in}$ from B, what is $E_{out}$?`, { fig: 'rptx', f: [['$E_{out}$ (V)', .4909]], s: r`
R_2=\frac{0.9}{5.5}\times4.7\kO=769\Om
? The part of the resistance is the same as the part of the stroke.
! E_{out}=\frac{R_2}{R_1+R_2}\times E_T=\frac{769}{4700}\times3=0.4909\V
? Shorter: $\frac{0.9}{5.5}\times3$. The $4.7\kO$ cancels.` });
q('l10e2', 'sensors', 'Capacitive pressure transducer', 'Lecture 10, Example 2', r`An electrode-diaphragm pressure transducer has plates whose area is $5\times10^{-3}\,\text{m}^2$ and distance between plates is $1\times10^{-3}\,\text{m}$. Calculate its capacitance if it measures air pressure with $k=1$.`, { fig: 'plates', f: [['$C$ (pF)', 44.27]], s: r`
C=\frac{kA\varepsilon_0}{d}=\frac{1\times5\times10^{-3}\times8.854\times10^{-12}}{1\times10^{-3}}
! C=44.27\times10^{-12}\,\text{F}=44.27\,\text{pF}
? The slide writes $44.25$. The calculator gives $44.27$.` });
q('lvdt', 'sensors', 'LVDT', 'Lecture 10, Example 3', r`An AC LVDT has the following data: input $=6.3\V$, output $=5.2\V$, range $\pm0.5\,\text{in}$. Determine: I. Calculate the output voltage vs core position for a core movement going from $+0.45\,\text{in}$ to $-0.30\,\text{in}$. II. The output voltage when the core is $-0.25\,\text{in}$ from the center.`, { fig: 'lvdt', f: [['At +0.45 in (V)', 4.68], ['At −0.30 in (V)', -3.12], ['At −0.25 in (V)', -2.6]], s: r`
0.5\,\text{in}\to5.2\V
? The input $6.3\V$ is not used. The output is proportional to the position, so it is cross multiplication.
! \text{I. At }+0.45:\quad V=\frac{0.45\times5.2}{0.5}=4.68\V
! \text{At }-0.30:\quad V=\frac{-0.30\times5.2}{0.5}=-3.12\V
? The minus means the core is on the other side of the center.
! \text{II. At }-0.25:\quad V=\frac{-0.25\times5.2}{0.5}=-2.6\V` });
q('l10e4', 'sensors', 'Thermocouple', 'Lecture 10, Example 4', r`During an experiment with a copper-constantan thermocouple, it was found that $c=3.75\times10^{-2}\,\text{mV}/^\circ\text{C}$ and $k=4.50\times10^{-5}\,\text{mV}/^\circ\text{C}$. If $T_1=100^\circ\text{C}$ and the cold junction $T_2$ is kept in ice, compute the resultant electromotive force.`, { fig: 'tc', f: [['$E$ (mV)', 4.2]], s: r`
E=c(T_1-T_2)+k(T_1^2-T_2^2)
=3.75\times10^{-2}(100-0)+4.50\times10^{-5}(100^2-0^2)
? “In ice” means $T_2=0^\circ\text{C}$.
! E=3.75+0.45=4.20\mV` });
q('l10e5', 'sensors', 'NTC thermistor', 'Lecture 10, Example 5', r`An NTC thermistor has a nominal resistance $R_0$ of $10\kO$ at a reference temperature of $25^\circ\text{C}$, and a material constant $\beta$ of $3950\,\text{K}$. When placed in a heated environment, its measured resistance $R$ drops to $4.5\kO$. Calculate the temperature of the environment in degrees Celsius.`, { fig: 'ntc', f: [['Temperature (°C)', 44.12, .01]], s: r`
T_0=25+273.15=298.15\,\text{K}
? The law works only in kelvin.
\frac1T=\frac1{T_0}+\frac1\beta\ln\frac{R}{R_0}=\frac{1}{298.15}+\frac{1}{3950}\ln\frac{4.5}{10}
T=317.27\,\text{K}
? Press $x^{-1}$ after the result, because it is $\frac1T$.
! T=317.27-273.15=44.12^\circ\text{C}` });
q('l10e6', 'sensors', 'Platinum resistance thermometer', 'Lecture 10, last example', r`A platinum resistance thermometer has a resistance of $220\Om$ at $20^\circ\text{C}$. Calculate the resistance at $50^\circ\text{C}$. Given that $\alpha_{20}=0.00392$.`, { f: [['$R$ (Ω)', 245.87, .003]], s: r`
R=R_0(1+\alpha\,\Delta T)
=220\left[1+0.00392(50-20)\right]
! R=245.87\Om
? This one has no solution on the slide. It is the same law of the lecture.` });
q('d-sens', 'sensors', 'Transducer, sensor and actuator', 'Lecture 10', 'Define: transducer, sensor, actuator, self-generating transducer, modulating transducer and modifying transducer.', { s: `
- <b>Transducer:</b> device that transfers energy from one system to another in the same or in a different form.
- <b>Sensor:</b> device that converts physical characteristics from its environment to electrical signals, which can be measured or recorded.
- <b>Actuator:</b> device that converts the electrical signals from its system to various physical characteristics for its environment.
- <b>Self-generating:</b> does not require the application of external energy (thermocouples, piezoelectric, photovoltaic).
- <b>Modulating:</b> requires a source of energy (photoconductive cells, thermistors, resistive displacement devices).
- <b>Modifying:</b> the same form of energy at the input and output (elastic beams, diaphragms).` });
q('d-temp', 'sensors', 'Compare the temperature transducers', 'Lecture 10', 'State the advantages and disadvantages of the thermocouple, the RTD and the thermistor.', { fig: 'temp', s: `
- <b>Thermocouple.</b> Advantages: self-powered, simple, rugged, inexpensive. Disadvantages: non-linear, low voltage, reference required, least stable.
- <b>RTD.</b> Advantages: most stable, most accurate, wide variety, wide temperature range. Disadvantages: expensive, current source required, small change in resistance, low absolute resistance, self-heating.
- <b>Thermistor.</b> Advantages: more linear than the thermocouple, high output, fast, two-wire ohms measurement. Disadvantages: non-linear, limited temperature range, fragile, current source required, self-heating.` });
