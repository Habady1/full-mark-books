/* Electrical Measurements, lectures 1 to 5. One lesson for each lecture of Dr Mohamed Mounir.
   LESSONS: { id, t, src, pin, body: [boxes] }. $...$ is a formula. BANK: every question once, q(id, lesson, name, where it is from, question, { fig, f: [[label, answer, tolerance]], s: solution }).
   Lines of a solution: "# " words, "- " a written point, "! " the answer, "? " why (closed until it is asked for), "<" html, and the rest are formulas. */
const r = String.raw, LESSONS = [], BANK = {};
const q = (id, les, t, src, text, o) => { BANK[id] = { id, les, t, src, q: text, ...o }; };
const box = (t, h) => `<section class="rule"><h3>${t}</h3>${h}</section>`, how = (t, ...L) => `<section class="how"><h3>${t}</h3><ol>${L.map(x => `<li>${x}</li>`).join('')}</ol></section>`, fig = (n, c = '') => `<figure class="ph"><img src="fig/${n}.webp" alt="${c || 'Drawing from the lecture'}" loading="lazy">${c ? `<figcaption>${c}</figcaption>` : ''}</figure>`;
const proof = (t, h) => `<details class="xtra"><summary>Where it comes from: ${t}</summary>${h}</details>`;   // the doctor's proof, closed
const calc = h => `<section class="tip"><h3>On the calculator</h3>${h}</section>`, table = (H, R, c = '') => `<div class="scr"><table class="tb ${c}"><thead><tr>${H.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${R.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ================= Lecture 1 ================= */
LESSONS.push({ id: 'errors', n: 1, t: 'Measurement and errors', pin: '100%', body: [
box('To memorise', `<p><b>Measurement:</b> the process of comparing an unknown quantity with an accepted standard quantity.</p><p><b>3 basic functions of instruments:</b> indicating, recording, controlling.</p><p><b>4 standards</b>, from the most accurate to the lowest:</p>${table(['Standard', 'What it is'], [['International', 'Defined by international agreements, kept in Paris. Used for comparison with primary standards.'], ['Primary (national)', 'Kept in national laboratories. They calibrate the secondary standards.'], ['Secondary', 'The reference standards of laboratories in the industry.'], ['Working', 'The main tools of a laboratory: standard resistor, capacitor, inductor.']])}`),
box('Types of error', table(['Error', 'It comes from', 'Example'], [['Gross', 'The person using the instrument', 'Incorrect reading, recording or use'], ['Systematic', 'Instrument, environment or observer', 'Friction and bad calibration, heat and humidity, parallax'], ['Random', 'Many small effects together', 'Can only be analysed statistically']])),
box('Laws', r`$$e=Y_n-X_n\qquad\%\,\text{error}=\frac{e}{Y_n}\times100$$$$A=1-\left|\frac{Y_n-X_n}{Y_n}\right|\qquad a=A\times100\%$$$$\text{Precision}=1-\left|\frac{X_n-\overline{X}_n}{\overline{X}_n}\right|$$<p>$Y_n$ is the expected value, $X_n$ is the measured value, $\overline{X}_n$ is the average of the readings.</p><p><b>Accuracy</b> compares with the expected value. <b>Precision</b> is a measure of consistency, or repeatability, of measurements, so it compares with the average.</p>`)
] });
q('l1e1', 'errors', 'The four errors', 'Lecture 1, Example 1', r`The expected value of the voltage across a resistor is $5.0\V$. However, measurement yields a value of $4.9\V$. Calculate: a) Absolute error b) Percent error c) Relative accuracy d) Percent accuracy`, { f: [['a) Absolute error (V)', .1], ['b) Percent error (%)', 2], ['c) Relative accuracy', .98, .004], ['d) Percent accuracy (%)', 98, .004]], s: r`
! e=Y_n-X_n=5-4.9=0.1\V
? Expected minus measured. $5$ is the expected value and $4.9$ is what the meter showed.
! \%\,\text{error}=\frac{e}{Y_n}\times100=\frac{0.1}{5}\times100=2\%
? Divide by the expected value, not by the measured one.
! A=1-\left|\frac{Y_n-X_n}{Y_n}\right|=1-\frac{0.1}{5}=0.98
! a=A\times100\%=98\%` });
q('s1q5', 'errors', 'Current through a resistor', 'Sheet 1, Q5', r`The current through a resistor is $1.5\A$ but measurement yields a value of $1.46\A$. Compute the: (i) Absolute error (ii) Percentage of error (iii) Relative accuracy (iv) Percentage of accuracy`, { f: [['(i) Absolute error (A)', .04], ['(ii) Percentage of error (%)', 2.667], ['(iii) Relative accuracy', .9733, .003], ['(iv) Percentage of accuracy (%)', 97.33, .003]], s: r`
! e=Y_n-X_n=1.5-1.46=0.04\A
! \%\,\text{error}=\frac{0.04}{1.5}\times100=2.67\%
! A=1-\frac{0.04}{1.5}=0.9733
! a=0.9733\times100\%=97.33\%` });
q('l1e2', 'errors', 'Precision of one reading', 'Lecture 1, Example 2', r`If the average of a set of voltage readings is $30.15\V$, calculate the precision of one of the readings that was equal to $29.9\V$.`, { f: [['Precision', .9917, .002]], s: r`
\text{Precision}=1-\left|\frac{X_n-\overline{X}_n}{\overline{X}_n}\right|=1-\left|\frac{29.9-30.15}{30.15}\right|
? The bars mean the minus is dropped, so it is $\frac{0.25}{30.15}=0.0083$.
! \text{Precision}=0.9917=99.17\%` });
q('six', 'errors', 'Six students, one oscilloscope', 'Sheet 1, Q8', r`Six students using one oscilloscope measured the output voltage of an amplifier: (i) $20.20\V$ (ii) $19.90\V$ (iii) $20.05\V$ (iv) $20.05\V$ (v) $19.85\V$ (vi) $20.00\V$. Calculate the precision of the fourth measurement. Which of the above measurements is the most precise?`, { f: [['Average (V)', 20.008, .0004], ['Precision of the fourth', .9979, .0006], ['Most precise is number (1 to 6)', 6, 0]], s: r`
\overline{X}=\frac{20.20+19.90+20.05+20.05+19.85+20.00}{6}=20.008\V
! \text{Precision of the 4th}=1-\left|\frac{20.05-20.008}{20.008}\right|=0.998=99.8\%
# The most precise is the closest one to the average:
|20.00-20.008|=0.008\quad\text{is the smallest difference}
? Precision is $1-\frac{\text{difference}}{\text{average}}$. The smallest difference gives the biggest precision, so you don't calculate all six.
! \text{Most precise: the sixth, }20.00\V\;(99.96\%)` });
q('s1q7', 'errors', 'Worst-case precision', 'Sheet 1, Q7', r`A meter gives these needle displacements, in degrees, for the same input current of $10\uA$: $20.10,\;20.00,\;20.20,\;19.80,\;19.70,\;20.00,\;20.30,\;20.10$. Determine the worst-case precision of the readings.`, { f: [['Average (degrees)', 20.025, .0005], ['Worst-case precision', .9838, .001]], s: r`
\overline{X}=\frac{160.2}{8}=20.025
? $160.2$ is the sum of the eight readings.
# Worst case is the farthest reading from the average, 19.70:
? $20.025-19.70=0.325$, and for the biggest reading $20.30-20.025=0.275$. The bigger difference is the worst one.
! \text{Precision}=1-\left|\frac{19.70-20.025}{20.025}\right|=0.984=98.4\%` });
q('d-terms', 'errors', 'Definitions', 'Sheet 1, Q1', 'Define the following terms: (i) Error (ii) Accuracy (iii) Limiting error', { s: `
- <b>Error:</b> the deviation of a reading or set of readings from the expected value of the measured variable.
- <b>Accuracy:</b> the degree of exactness of a measurement compared to the expected value.
- <b>Limiting error:</b> the limit within which the instrument is guaranteed to be accurate. It is given as a percentage of the full-scale reading.` });
q('d-fun', 'errors', 'Functions and standards', 'Sheet 1, Q2 and Q3', 'What are the three basic functions of measurement instruments? State the four levels of measurement standards.', { s: `
- <b>Functions:</b> 1. Indicating. 2. Recording. 3. Controlling.
- <b>Standards:</b> 1. International. 2. Primary. 3. Secondary. 4. Working.` });
q('d-types', 'errors', 'Types of error', 'Sheet 1, Q4', 'What is the meaning of measurement error and what are the different types of error?', { s: `
- <b>Error</b> is the deviation of a reading from the expected value of the measured variable.
- <b>1. Gross error:</b> the fault of the person using the instrument, such as incorrect reading or recording.
- <b>2. Random error:</b> the accumulation of a large number of small effects. It can only be analysed statistically.
- <b>3. Systematic error:</b> due to problems with the instrument (instrument error), the environment (environmental error) or the observer (observational error, such as parallax).` });

/* ================= Lecture 2 ================= */
LESSONS.push({ id: 'stats', n: 2, t: 'Statistics and limiting error', pin: '±1%', body: [
box('Laws', r`$$\overline{x}=\frac{x_1+x_2+\dots+x_n}{n}\qquad d_n=x_n-\overline{x}$$$$D=\frac{|d_1|+|d_2|+\dots+|d_n|}{n}\qquad S=\sqrt{\frac{d_1^2+d_2^2+\dots+d_n^2}{n-1}}$$$$V=S^2$$<p>$\overline{x}$ mean, $d$ deviation, $D$ average deviation, $S$ standard deviation, $V$ variance.</p><p>Divide by $n-1$ in $S$ when there are fewer than 30 readings, so in every exam question. The sum of the deviations is always $0$: use it to check your work.</p>`),
box('Limiting error', r`$$\Delta=\text{accuracy}\times\text{full scale}\qquad\%\,\text{limiting error}=\frac{\Delta}{\text{reading}}\times100$$<p>$\Delta$ is the same everywhere on the scale, so a small reading has a bigger percentage error.</p><p><b>Power:</b> the percentages are added.</p>$$P=VI:\;\%P=\%V+\%I\qquad P=I^2R:\;\%P=2\,\%I+\%R$$`),
proof('%P = %V + %I', r`$$P+\Delta P=(V+\Delta V)(I+\Delta I)=VI+V\Delta I+I\Delta V+\Delta V\Delta I$$<p>$\Delta V\Delta I$ is very small, so remove it:</p>$$\Delta P\approx V\Delta I+I\Delta V$$<p>Divide both sides by $P=VI$:</p>$$\frac{\Delta P}{P}=\frac{\Delta I}{I}+\frac{\Delta V}{V}$$`),
calc(r`<p>On fx-991ES: MODE, 3 (STAT), 1 (1‑VAR). Type each reading then =. Press AC. Then SHIFT 1, 4 (Var): $\overline{x}$ is the mean and $sx$ is $S$ with $n-1$. Don't use $\sigma x$, it divides by $n$.</p><p>Write the steps on the paper anyway, the calculator is to check them.</p>`)
] });
q('five', 'stats', 'Five digital voltmeters', 'Lecture 2, Example 1', r`The accuracy of five digital voltmeters is checked by using each of them to measure a standard $1.00\V$. The readings are: $v_1=1.001\V$, $v_2=1.003\V$, $v_3=0.999\V$, $v_4=0.998\V$, $v_5=1.000\V$. Calculate: a) the average measured voltage $\overline{v}$ b) the deviation of each value $d_n$ c) the average deviation $D$ d) the standard deviation $S$`, { f: [[r`a) $\overline{v}$ (V)`, 1.0002, .00003], [r`c) $D$ (V)`, .00144], [r`d) $S$ (V)`, .001924]], s: r`
! \overline{v}=\frac{1.001+1.003+0.999+0.998+1.000}{5}=1.0002\V
d_1=v_1-\overline{v}=1.001-1.0002=+0.0008\V
? Each reading minus the mean. Keep the sign.
d_2=1.003-1.0002=+0.0028\V
d_3=0.999-1.0002=-0.0012\V
d_4=0.998-1.0002=-0.0022\V
d_5=1.000-1.0002=-0.0002\V
? Check: $0.0008+0.0028-0.0012-0.0022-0.0002=0$.
! D=\frac{0.0008+0.0028+0.0012+0.0022+0.0002}{5}=0.00144\V
? All of them are positive here, because $D$ uses the absolute values.
S=\sqrt{\frac{0.0008^2+0.0028^2+0.0012^2+0.0022^2+0.0002^2}{5-1}}
? $5-1$ because there are fewer than 30 readings.
! S=0.00192\V` });
q('s1q9', 'stats', 'Mean, deviations, D and S', 'Sheet 1, Q9 to Q11', r`For the data $x_1=50.1,\;x_2=49.7,\;x_3=49.6,\;x_4=50.2$ compute: (a) the arithmetic mean (b) the deviation of each value (c) the algebraic sum of the deviations. Then calculate the average deviation and the standard deviation.`, { f: [['(a) Mean', 49.9, .0004], ['(c) Sum of the deviations', 0, 0], ['Average deviation', .25], ['Standard deviation', .2944]], s: r`
! \overline{x}=\frac{50.1+49.7+49.6+50.2}{4}=49.9
d_1=+0.2,\quad d_2=-0.2,\quad d_3=-0.3,\quad d_4=+0.3
! d_{tot}=0.2-0.2-0.3+0.3=0
! D=\frac{0.2+0.2+0.3+0.3}{4}=0.25
! S=\sqrt{\frac{0.2^2+0.2^2+0.3^2+0.3^2}{4-1}}=0.294` });
q('s1q12', 'stats', 'Six observers', 'Sheet 1, Q12', r`Current measurements taken by six observers: $12.8,\;12.2,\;12.5,\;13.1,\;12.9,\;12.4\A$. Calculate the: (a) arithmetic mean (b) deviation from mean (c) average deviation (d) standard deviation`, { f: [['(a) Mean (A)', 12.65, .0004], ['(c) Average deviation (A)', .2833], ['(d) Standard deviation (A)', .3391]], s: r`
! \overline{x}=\frac{12.8+12.2+12.5+13.1+12.9+12.4}{6}=12.65\A
d=+0.15,\;-0.45,\;-0.15,\;+0.45,\;+0.25,\;-0.25
! D=\frac{0.15+0.45+0.15+0.45+0.25+0.25}{6}=0.283\A
! S=\sqrt{\frac{0.15^2+0.45^2+0.15^2+0.45^2+0.25^2+0.25^2}{6-1}}=0.339\A` });
q('lim120', 'stats', 'Limiting error at 120 V', 'Lecture 2, Example 2. Sheet 1, Q13', r`A $300\V$ voltmeter is specified to be accurate within $\pm2\%$ of full scale. Calculate the limiting error when the instrument is used to measure a $120\V$ source.`, { f: [['Limiting error (%)', 5]], s: r`
\text{Limiting error at full scale}=\frac{2}{100}\times300=\pm6\V
? The percentage is always of the full scale, $300$, not of the reading.
! \text{Limiting error at }120\V=\frac{6}{120}\times100=\pm5\%
? The same $6\V$ is now compared with a smaller number, so the percentage grows from $2\%$ to $5\%$.` });
q('lim290', 'stats', 'Limiting error at 290 V and 100 V', '', r`A $300\V$ voltmeter is specified to be accurate within $\pm0.01\%$ of full scale. Calculate the limiting error when the instrument is used to measure (a) a $290\V$ source (b) a $100\V$ source.`, { f: [['(a) At 290 V (%)', .010345], ['(b) At 100 V (%)', .03]], s: r`
\text{Limiting error at full scale}=\frac{0.01}{100}\times300=\pm0.03\V
? It is $0.01\%$, so divide by $100$ first: $0.0001\times300$.
! \text{(a) At }290\V:\quad\frac{0.03}{290}\times100=\pm0.0103\%
! \text{(b) At }100\V:\quad\frac{0.03}{100}\times100=\pm0.03\%` });
q('s1q14', 'stats', 'Ammeter at 70 mA', 'Sheet 1, Q14', r`An ammeter reads $70\mA$ on its $100\mA$ range. Determine the limiting error if the ammeter is guaranteed to be accurate within $\pm1\%$ of its full-scale reading.`, { f: [['Limiting error (%)', 1.4286]], s: r`
\Delta I=\frac{1}{100}\times100=\pm1\mA
! \text{Limiting error}=\frac{1}{70}\times100=\pm1.43\%` });
q('s1q6', 'stats', 'Voltmeter at 175 V', 'Sheet 1, Q6', r`A voltmeter is accurate to $2\%$ of its full-scale reading. (a) If it reads $175\V$ on the $300\V$ range, what is the absolute error of the reading? (b) What is the percentage of error of the reading in part a?`, { f: [['(a) Absolute error (V)', 6], ['(b) Percentage of error (%)', 3.4286]], s: r`
! \text{(a) Absolute error}=\frac{2}{100}\times300=\pm6\V
! \text{(b) }\%\,\text{error}=\frac{6}{175}\times100=3.43\%` });
q('power', 'stats', 'Limiting error of power', 'Lecture 2, Example 3. Sheet 1, Q15', r`A voltmeter and an ammeter are used to determine the power dissipated in a resistor. Both are guaranteed to be accurate within $\pm1\%$ at full scale. If the voltmeter reads $80\V$ on its $150\V$ range and the ammeter reads $70\mA$ on its $100\mA$ range, determine the limiting error for the power calculation.`, { f: [['Limiting error of V (%)', 1.875], ['Limiting error of I (%)', 1.4286], ['Limiting error of P (%)', 3.304]], s: r`
\Delta V=0.01\times150=\pm1.5\V\qquad\%V=\frac{1.5}{80}\times100=1.875\%
\Delta I=0.01\times100=\pm1\mA\qquad\%I=\frac{1}{70}\times100=1.43\%
? $1\%$ of the full scale $150$, then over the reading $80$. The ammeter is the same: $100$, then $70$.
\%P=\%V+\%I=1.875+1.43=3.305\%
? $P=VI$. When two readings are multiplied, their percentage errors are added.
P=VI=80\times0.07=5.6\W
\Delta P=0.03305\times5.6=0.185\W
! P=5.6\pm0.19\W\quad(\pm3.305\%)` });
q('p820', 'stats', 'Power in the 820 Ω resistor', '', r`An $820\Om$ resistance with an accuracy of $\pm5\%$ carries a current of $10\mA$. The current was measured by an analog ammeter on a $50\mA$ range with an accuracy of $\pm2\%$ of full scale. Calculate the power dissipated in the resistor, and determine the accuracy of the result.`, { f: [['Power (mW)', 82], ['Limiting error of I (%)', 10], ['Accuracy of the result (± %)', 25]], s: r`
P=I^2R=(10\times10^{-3})^2\times820=82\,\text{mW}
\Delta I=0.02\times50=\pm1\mA\qquad\%I=\frac{1}{10}\times100=\pm10\%
? $2\%$ is of the $50\mA$ range, but the reading is only $10\mA$.
\%P=2\times\%I+\%R=2\times10+5=\pm25\%
? $I^2$ is $I\times I$, so its error is added two times. Then add the $5\%$ of the resistor.
! P=82\,\text{mW}\pm25\%` });

/* ================= Lecture 3 ================= */
LESSONS.push({ id: 'pmmc', n: 3, t: 'PMMC instruments', pin: 'dial', body: [
fig('pmmc', 'The PMMC, also called D’Arsonval meter or galvanometer'),
box('How it works', '<p>The current makes a magnetic field in the coil. It pushes against the field of the permanent magnet and makes a <b>torque</b>, so the coil and its pointer turn.</p>' + table(['Force', 'What it does'], [['1. Deflection force', 'Moves the pointer from zero, in proportion to the current'], ['2. Controlling force', 'The spiral springs. Balances the deflection force and returns the pointer to zero'], ['3. Damping force', 'Minimises the oscillation of the pointer']])),
box('Laws', r`$$T_D=B\,I\,L\,N\,D\qquad T_C=K\,\theta$$$$\text{At balance: }\;B\,I\,L\,N\,D=K\,\theta$$<p>$B$ flux density in Wb/m² (tesla), $I$ current, $L$ and $D$ length and width of the coil in <b>metres</b>, $N$ number of turns, $K$ spring constant, $\theta$ deflection.</p><p>$L\times D$ is the area of the coil. With friction: $T_D=T_C+T_f$.</p>`),
proof('T = BILND', r`<p>Force on one side of a one-turn coil, then the two sides and $N$ turns:</p>$$F=BIL\qquad F_D=2BILN$$<p>The force acts at a radius $r$, and $2r=D$:</p>$$T_D=2BILN\,r=BILN(2r)=BILND$$`),
how('How to solve', r`Write everything in A and m: $\text{mA}\to10^{-3}$, $\text{cm}\to10^{-2}$, $\text{mm}\to10^{-3}$.`, r`Look at the unit of $K$. If it is Nm/<b>rad</b>, change $\theta$ to rad: $\theta\times\frac{\pi}{180}$. If it is Nm/<b>deg</b>, leave $\theta$ in degrees.`, r`Write $BILND=K\theta$ and find the unknown.`)
] });
q('l3e1', 'pmmc', 'Number of turns for 150°', 'Lecture 3, Example 1', r`The coil of a PMMC instrument is wound on a non-magnetic former whose height and width are both $2\,\text{cm}$. It moves in a constant field of $0.12\,\text{Wb/m}^2$. The control spring constant is $30\times10^{-6}\,\text{Nm/rad}$. Calculate the number of turns that must be wound on the coil to produce a deflection of $150^\circ$ with a current of $10\mA$.`, { f: [[r`$N$ (turns)`, 163.6, .012]], s: r`
\theta=150\times\frac{\pi}{180}=\frac{5\pi}{6}=2.618\,\text{rad}
? $K$ is per radian, so the angle must be in radians.
NBLDI=K\theta
? At balance the torque of the coil equals the torque of the spring.
N=\frac{K\theta}{BLDI}=\frac{30\times10^{-6}\times2.618}{0.12\times0.02\times0.02\times10\times10^{-3}}
! N=164\text{ turns}` });
q('j25q2', 'pmmc', 'Number of turns from the area', '', r`The coil of a PMMC instrument is wound on a non-magnetic former whose area is $4\,\text{cm}^2$. It moves in a constant field of $0.12\,\text{Wb/m}^2$. The control spring constant is $30\times10^{-6}\,\text{Nm/rad}$. Calculate the number of turns that must be wound on the coil to produce a deflection of $2.618\,\text{rad}$ with a current of $10\mA$.`, { f: [[r`$N$ (turns)`, 163.6, .012]], s: r`
A=L\times D=4\,\text{cm}^2=4\times10^{-4}\,\text{m}^2
? $1\,\text{cm}^2=10^{-4}\,\text{m}^2$. The area is already $L\times D$.
NBIA=K\theta
N=\frac{K\theta}{BIA}=\frac{30\times10^{-6}\times2.618}{0.12\times10\times10^{-3}\times4\times10^{-4}}
! N=164\text{ turns}` });
q('l3e2', 'pmmc', 'With friction torque', 'Lecture 3, Example 2', r`A PMMC instrument has a rectangular coil: height $2.4\,\text{cm}$, width $1.6\,\text{cm}$, flux density $0.18\,\text{Wb/m}^2$, control spring constant $40\times10^{-6}\,\text{Nm/rad}$, friction torque $1.5\times10^{-6}\,\text{Nm}$. A deflection of $135^\circ$ must be produced when a current of $12\mA$ flows. a) Calculate the number of turns required. b) Calculate the current required to deflect $90^\circ$. c) If the flux density decreases by $10\%$, calculate the new deflection angle for the same current.`, { f: [['a) N (turns)', 115.4, .012], ['b) Current (mA)', 8], ['c) New angle (degrees)', 121.5]], s: r`
T_D=T_C+T_f
? The coil must beat the spring and also the friction.
BILND=K\theta+T_f
0.18\times12\times10^{-3}\times0.024\times N\times0.016=40\times10^{-6}\times135\times\frac{\pi}{180}+1.5\times10^{-6}
N=\frac{94.25\times10^{-6}+1.5\times10^{-6}}{0.18\times12\times10^{-3}\times0.024\times0.016}
? $94.25\times10^{-6}$ is $40\times10^{-6}\times135\times\frac{\pi}{180}$.
! \text{a) }N=115\text{ turns}
\text{b) }I\propto\theta:\quad I_2=\frac{I_1\,\theta_2}{\theta_1}=\frac{12\times90}{135}
? Everything else stays the same, so the angle and the current change together.
! I_2=8\mA
\text{c) }B\propto\theta:\quad\theta_2=0.9\,\theta_1=0.9\times135
? A $10\%$ decrease leaves $90\%$, so multiply by $0.9$.
! \theta_2=121.5^\circ` });
q('s2q1', 'pmmc', 'Torque of the coil', 'Sheet 2, Q1', r`A PMMC instrument with a $100$-turn coil has a magnetic flux density in its air gaps of $B=0.2\,\text{T}$. The coil dimensions are $D=1\,\text{cm}$ and $l=1.5\,\text{cm}$. Calculate the torque on the coil for a current of $1\mA$.`, { f: [[r`$T_D$ (µNm)`, 3]], s: r`
T_D=BILND=0.2\times10^{-3}\times0.015\times100\times0.01
! T_D=3\times10^{-6}\,\text{Nm}` });
q('s2q2', 'pmmc', 'Number of turns for 90°', 'Sheet 2, Q2', r`A PMMC instrument has a coil of dimensions $15\,\text{mm}\times12\,\text{mm}$. The flux density in the air gap is $1.8\times10^{-3}\,\text{Wb/m}^2$ and the spring constant is $0.14\times10^{-6}\,\text{Nm/rad}$. Determine the number of turns required to produce an angular deflection of $90$ degrees when a current of $5\mA$ is flowing through the coil.`, { f: [[r`$N$ (turns)`, 135.7, .012]], s: r`
\theta=90\times\frac{\pi}{180}=\frac{\pi}{2}\,\text{rad}
N=\frac{K\theta}{BILD}=\frac{0.14\times10^{-6}\times\frac{\pi}{2}}{1.8\times10^{-3}\times5\times10^{-3}\times0.015\times0.012}
! N=136\text{ turns}` });
q('s2q3', 'pmmc', 'Torque, then the deflection', 'Sheet 2, Q3', r`A moving coil instrument has: number of turns $=100$, width of coil $=20\,\text{mm}$, depth of coil $=30\,\text{mm}$, flux density in the gap $=0.1\,\text{Wb/m}^2$. Calculate the deflecting torque when carrying a current of $10\mA$. Also calculate the deflection if the control spring constant is $2\times10^{-6}\,\text{Nm/degree}$.`, { f: [[r`$T_D$ (µNm)`, 60], [r`$\theta$ (degrees)`, 30]], s: r`
! T_D=BILND=0.1\times10\times10^{-3}\times0.03\times100\times0.02=60\times10^{-6}\,\text{Nm}
T_D=K\theta\;\Rightarrow\;\theta=\frac{60\times10^{-6}}{2\times10^{-6}}
? $K$ is per degree here, so the answer comes in degrees. No $\pi$.
! \theta=30^\circ` });
q('coil', 'pmmc', 'Flux density and wire diameter', 'Sheet 2, Q4', r`A moving coil voltmeter with a resistance of $20\Om$ gives a full scale deflection of $120^\circ$ when a potential difference of $100\mV$ is applied across it. The moving coil has dimensions of $30\,\text{mm}\times25\,\text{mm}$ and is wound with $100$ turns. The control spring constant is $0.375\times10^{-6}\,\text{Nm/deg}$. Find the flux density in the air gap. Find also the diameter of the copper wire of the coil winding if $30$ percent of the instrument resistance is due to the coil winding. The specific resistance for copper is $\rho=1.7\times10^{-8}\Om\text{m}$.`, { f: [['Flux density (Wb/m²)', .12], ['Diameter of the wire (mm)', .1992, .025]], s: r`
I=\frac{V}{R}=\frac{100\times10^{-3}}{20}=5\mA
? The current is not given. The voltage and the resistance of the meter give it.
T_C=K\theta=0.375\times10^{-6}\times120=45\times10^{-6}\,\text{Nm}
? $K$ is per degree, so $120$ stays in degrees.
BILND=K\theta\;\Rightarrow\;B=\frac{45\times10^{-6}}{5\times10^{-3}\times0.03\times100\times0.025}
! B=0.12\,\text{Wb/m}^2
# Now the wire:
R_{coil}=0.3\times20=6\Om
? Only $30\%$ of the $20\Om$ is the coil.
L=N\times2(l+d)=100\times2\times(0.03+0.025)=11\,\text{m}
? One turn goes around the rectangle: two long sides and two short sides. There are $100$ turns.
R=\frac{\rho L}{a}\;\Rightarrow\;a=\frac{\rho L}{R}=\frac{1.7\times10^{-8}\times11}{6}=3.117\times10^{-8}\,\text{m}^2
a=\frac{\pi}{4}d^2\;\Rightarrow\;d=\sqrt{\frac{4a}{\pi}}=1.99\times10^{-4}\,\text{m}
? The wire is round, so its area is $\frac{\pi}{4}d^2$.
! d\approx0.2\,\text{mm}` });
q('n24q3', 'pmmc', 'Torque and full scale current', '', r`The coil of a PMMC instrument with $100$ turns is wound on a non-magnetic former whose height and width are both $2\,\text{cm}$. It moves in a constant field of $0.12\,\text{Wb/m}^2$. Calculate the torque on the coil for a current of $10\mA$. Then, estimate the full scale deflection current if the control spring exerts a torque of $48\times10^{-9}\,\text{Nm}$ when the deflection is on the full scale.`, { f: [[r`$T_D$ (µNm)`, 48], ['Full scale current (µA)', 10]], s: r`
T_D=BILND=0.12\times10\times10^{-3}\times0.02\times100\times0.02
! T_D=48\times10^{-6}\,\text{Nm}
# At full scale the two torques are equal:
BI_{FSD}LND=T_C=48\times10^{-9}
? The spring torque is given directly, so there is no $K\theta$ here.
I_{FSD}=\frac{48\times10^{-9}}{0.12\times0.02\times100\times0.02}
! I_{FSD}=10\times10^{-6}\A=10\uA` });
q('d-pmmc', 'pmmc', 'Forces and parts of the PMMC', 'Lecture 3', 'What are the three forces operating in the PMMC instrument? List its main parts.', { fig: 'forces', s: `
- <b>1. Deflection force:</b> moves the pointer from zero in proportion to the current.
- <b>2. Controlling force:</b> returns the pointer to zero when the current is disconnected, and balances the deflection force.
- <b>3. Damping force:</b> minimises the oscillation of the pointer.
- <b>Parts:</b> permanent horse-shoe magnet, soft iron core, pivoted coil, jewel bearings, pointer, scale, spiral springs and balancing weight.` });
q('d-pros', 'pmmc', 'Advantages and disadvantages', 'Lecture 3', 'State the advantages and disadvantages of the PMMC instrument.', { s: `
- <b>Advantages:</b> consumes low power, uniformly divided scale, no hysteresis error, cheap and reliable.
- <b>Disadvantages:</b> can measure DC only, some errors due to aging of the control spring and the permanent magnet.` });
q('d-vary', 'pmmc', 'PMMC as an ammeter, voltmeter or ohmmeter', 'Lecture 3', 'How is the PMMC converted into a DC ammeter, a DC voltmeter and an ohmmeter?', { s: `
- <b>DC ammeter:</b> by using a shunt resistor (low resistance in parallel).
- <b>DC voltmeter:</b> by using a series multiplier resistor (high resistance in series).
- <b>Ohmmeter:</b> by using a battery and a series resistor.` });

/* ================= Lecture 4 ================= */
LESSONS.push({ id: 'ammeter', n: 4, t: 'DC ammeter', pin: 'A', body: [
box('The idea', '<p>Put a <b>low</b> resistance in <b>parallel</b> with the meter. It is called the shunt. The meter takes its small current $I_m$ and the rest goes through the shunt.</p>' + fig('amm1')),
box('Laws', r`$$n=\frac{I}{I_m}\qquad R_{sh}=\frac{1}{n-1}\,R_m$$<p>$I$ is the range you want, $I_m$ is the FSD current of the meter, $R_m$ is the resistance of the meter. More than one range: do the same law for every range.</p>`),
box('Ayrton shunt', fig('ayrton') + r`$$n=\frac{I_1}{I_m}\qquad R_{sh}=\frac{1}{n-1}R_m$$$$R_c=I_m(R_{sh}+R_m)\left[\frac{1}{I_3}\right]$$$$R_b=I_m(R_{sh}+R_m)\left[\frac{1}{I_2}-\frac{1}{I_3}\right]$$$$R_a=R_{sh}-(R_b+R_c)$$<p>$I_1$ is the <b>smallest</b> range and $I_3$ is the <b>biggest</b>. It is used because the meter is never in the circuit without a shunt.</p>`),
proof('the laws of the Ayrton shunt', r`<p>$R_{sh}=R_a+R_b+R_c$. The two parallel sides have the same voltage.</p><p>At point c, range $I_3$:</p>$$R_c(I_3-I_m)=I_m(R_a+R_b+R_m)$$$$I_3R_c=I_m(R_a+R_b+R_c+R_m)=I_m(R_{sh}+R_m)$$$$R_c=(R_{sh}+R_m)\frac{I_m}{I_3}$$<p>At point b, range $I_2$, the same way:</p>$$R_b+R_c=(R_{sh}+R_m)\frac{I_m}{I_2}$$<p>Take $R_c$ away from it:</p>$$R_b=I_m(R_{sh}+R_m)\left[\frac{1}{I_2}-\frac{1}{I_3}\right]\qquad R_a=R_{sh}-(R_b+R_c)$$`),
box('Insertion error', r`$$I_e=\frac{E}{R_1}\qquad I_m=\frac{E}{R_1+R_m}\qquad\text{Insertion error}=\frac{I_e-I_m}{I_e}\times100\%$$<p>The ammeter adds its resistance to the circuit, so it always reads less than the real current.</p>`),
calc(r`<p>Ayrton: first calculate $I_m(R_{sh}+R_m)$ and store it: SHIFT RCL A. Then $R_c$ is $A\div I_3$ and $R_b$ is $A\times\left(\frac{1}{I_2}-\frac{1}{I_3}\right)$.</p>`)
] });
q('l4e1', 'ammeter', 'One range, 100 mA', 'Lecture 4, Example 1. Sheet 3, Q1', r`A $1\mA$ meter movement with an internal resistance of $100\Om$ is to be converted into a $0-100\mA$ ammeter. Calculate the value of shunt resistance required.`, { f: [[r`$R_{sh}$ (Ω)`, 1.0101]], s: r`
n=\frac{I}{I_m}=\frac{100}{1}=100
? How many times the new range is bigger than the meter current.
! R_{sh}=\frac{1}{n-1}R_m=\frac{1}{100-1}\times100=1.01\Om` });
q('l4e2', 'ammeter', 'Three ranges', 'Lecture 4, Example 2', r`Design a multi-range DC ammeter with a basic meter having a resistance of $75\Om$ and full scale deflection for the current of $2\mA$. The required ranges are $0-10\mA$, $0-50\mA$ and $0-100\mA$.`, { fig: 'amm4', f: [[r`$R_{sh1}$ for 10 mA (Ω)`, 18.75], [r`$R_{sh2}$ for 50 mA (Ω)`, 3.125], [r`$R_{sh3}$ for 100 mA (Ω)`, 1.5306]], s: r`
! n_1=\frac{10}{2}=5\qquad R_{sh1}=\frac{1}{5-1}\times75=18.75\Om
! n_2=\frac{50}{2}=25\qquad R_{sh2}=\frac{1}{25-1}\times75=3.125\Om
? The same law, only the range changes.
! n_3=\frac{100}{2}=50\qquad R_{sh3}=\frac{1}{50-1}\times75=1.53\Om` });
q('j25q3', 'ammeter', 'One range, 4 mA', '', r`Design a DC ammeter with a basic meter having a resistance of $75\Om$ and full scale deflection for the current of $2\mA$. The required range is $0-4\mA$.`, { f: [[r`$R_{sh}$ (Ω)`, 75]], s: r`
n=\frac{I}{I_m}=\frac{4}{2}=2
! R_{sh}=\frac{1}{n-1}R_m=\frac{1}{2-1}\times75=75\Om
? The current is split into two equal halves, so the shunt is equal to the meter.` });
q('ayrton', 'ammeter', 'Ayrton shunt, 10 mA, 100 mA and 1 A', 'Lecture 4, Example 3', r`Calculate the value for shunt resistors ($R_a$, $R_b$ and $R_c$) for Ayrton shunt to provide an ammeter with current ranges of $10\mA$, $100\mA$ and $1\A$. A basic meter with an internal resistance of $1\kO$ and a full scale deflection current of $100\uA$ is to be used.`, { fig: 'ayrton', f: [[r`$R_{sh}$ (Ω)`, 10.101], [r`$R_c$ (Ω)`, .10101], [r`$R_b$ (Ω)`, .90909], [r`$R_a$ (Ω)`, 9.0909]], s: r`
n=\frac{I_1}{I_m}=\frac{10\mA}{100\uA}=100
? $I_1$ is the smallest range. In the same unit: $\frac{10\times10^{-3}}{100\times10^{-6}}=100$.
R_{sh}=\frac{1}{n-1}R_m=\frac{1000}{99}=10.101\Om
? This is all three together, $R_a+R_b+R_c$.
! R_c=I_m(R_{sh}+R_m)\frac{1}{I_3}=100\times10^{-6}\times1010.101\times\frac{1}{1}=0.101\Om
! R_b=I_m(R_{sh}+R_m)\left[\frac{1}{I_2}-\frac{1}{I_3}\right]=0.10101\times\left[\frac{1}{0.1}-\frac{1}{1}\right]=0.909\Om
? $0.10101$ is the same $I_m(R_{sh}+R_m)$. $I_2=100\mA=0.1\A$.
! R_a=R_{sh}-(R_b+R_c)=10.101-(0.909+0.101)=9.091\Om` });
q('s3q7', 'ammeter', 'Ayrton shunt, 1 A, 5 A and 10 A', 'Sheet 3, Q7', r`Design an Ayrton shunt to provide an ammeter with current ranges of $1\A$, $5\A$ and $10\A$. A basic meter with an internal resistance of $50\Om$ and a full scale deflection current of $1\mA$ is to be used.`, { fig: 'ayrton', f: [[r`$R_{sh}$ (Ω)`, .05005], [r`$R_c$ (Ω)`, .005005], [r`$R_b$ (Ω)`, .005005], [r`$R_a$ (Ω)`, .04004]], s: r`
n=\frac{I_1}{I_m}=\frac{1}{10^{-3}}=1000
R_{sh}=\frac{1}{1000-1}\times50=0.05005\Om
! R_c=I_m(R_{sh}+R_m)\frac{1}{I_3}=10^{-3}\times50.05\times\frac{1}{10}=0.005005\Om
! R_b=10^{-3}\times50.05\times\left[\frac{1}{5}-\frac{1}{10}\right]=0.005005\Om
! R_a=0.05005-(0.005005+0.005005)=0.04004\Om` });
q('s3q8', 'ammeter', 'Ayrton shunt, find the ranges', 'Sheet 3, Q8', r`A PMMC instrument has a three-resistor Ayrton shunt connected across it to make an ammeter. The resistance values are $R_1=0.05\Om$, $R_2=0.45\Om$ and $R_3=4.5\Om$. The meter has $R_m=1\kO$ and $FSD=50\uA$. Calculate the three ranges of the ammeter.`, { f: [['Smallest range (mA)', 10.05], ['Middle range (mA)', 100.5], ['Biggest range (A)', 1.005]], s: r`
R_{sh}=0.05+0.45+4.5=5\Om
I_m(R_{sh}+R_m)=50\times10^{-6}\times1005=0.05025\V
# Range = this value ÷ the resistance used as the shunt:
? It is the law of $R_c$ turned around: $R_c=\frac{I_m(R_{sh}+R_m)}{I_3}$, so $I=\frac{I_m(R_{sh}+R_m)}{R}$.
! R_1+R_2+R_3=5\Om:\quad I=\frac{0.05025}{5}=10.05\mA
! R_1+R_2=0.5\Om:\quad I=\frac{0.05025}{0.5}=100.5\mA
! R_1=0.05\Om:\quad I=\frac{0.05025}{0.05}=1.005\A` });
q('s3q2', 'ammeter', 'Multiplying power', 'Sheet 3, Q2', r`Find the multiplying power of a shunt of $200\Om$ resistance used with a galvanometer of $1000\Om$ resistance. Determine the value of shunt resistance to give a multiplying power of $50$.`, { f: [[r`$n$`, 6], [r`$R_{sh}$ for $n=50$ (Ω)`, 20.408]], s: r`
R_{sh}=\frac{R_m}{n-1}\;\Rightarrow\;n=1+\frac{R_m}{R_{sh}}=1+\frac{1000}{200}
? “Multiplying power” is the same $n$.
! n=6
! R_{sh}=\frac{1000}{50-1}=20.41\Om` });
q('s3q5', 'ammeter', '100 mA and 1 A', 'Sheet 3, Q5', r`A PMMC instrument has FSD of $100\uA$ and a coil resistance of $1\kO$. Calculate the required shunt resistance value to convert the instrument into an ammeter with (a) $FSD=100\mA$ and (b) $FSD=1\A$.`, { f: [[r`(a) $R_{sh}$ (Ω)`, 1.001], [r`(b) $R_{sh}$ (Ω)`, .10001]], s: r`
# The sheet prints FSD = 100 A by mistake. It is 100 µA.
! \text{(a) }n=\frac{100\times10^{-3}}{100\times10^{-6}}=1000\qquad R_{sh}=\frac{1000}{999}=1.001\Om
! \text{(b) }n=\frac{1}{100\times10^{-6}}=10000\qquad R_{sh}=\frac{1000}{9999}=0.1\Om` });
q('s3q6', 'ammeter', 'Four ranges', 'Sheet 3, Q6', r`Design a multi-range DC milliammeter using a basic movement with an internal resistance $R_m=50\Om$ and a full scale deflection current $I_m=1\mA$. The ranges required are $0-10\mA$, $0-50\mA$, $0-100\mA$ and $0-500\mA$.`, { fig: 'amm4', f: [['For 10 mA (Ω)', 5.5556], ['For 50 mA (Ω)', 1.0204], ['For 100 mA (Ω)', .50505], ['For 500 mA (Ω)', .1002]], s: r`
! n_1=10:\quad R_{sh1}=\frac{50}{10-1}=5.56\Om
! n_2=50:\quad R_{sh2}=\frac{50}{50-1}=1.02\Om
! n_3=100:\quad R_{sh3}=\frac{50}{100-1}=0.505\Om
! n_4=500:\quad R_{sh4}=\frac{50}{500-1}=0.1\Om` });
q('s3q3', 'ammeter', 'Faulty shunt', 'Sheet 3, Q3', r`A simple shunted ammeter using a basic meter movement with an internal resistance of $1800\Om$ and a full scale deflection current of $100\uA$ is connected in a circuit and gives a reading of $3.5\mA$ on its $5\mA$ scale. This reading is checked with a recently calibrated DC ammeter which gives a reading of $4.1\mA$. The first ammeter has a faulty shunt on its $5\mA$ range. Calculate: (a) the actual value of the faulty shunt (b) the correct shunt for the $5\mA$ range.`, { f: [['(a) Faulty shunt (Ω)', 31.266], ['(b) Correct shunt (Ω)', 36.735]], s: r`
I_m=\frac{3.5}{5}\times100\uA=70\uA
? The pointer is at $3.5$ out of $5$, so the meter has $\frac{3.5}{5}$ of its full current.
I_{sh}=4.1-0.07=4.03\mA
? The real current is $4.1\mA$. What the meter doesn't take goes in the shunt.
! \text{(a) }R_{sh}=\frac{I_mR_m}{I_{sh}}=\frac{70\times10^{-6}\times1800}{4.03\times10^{-3}}=31.27\Om
\text{(b) }n=\frac{5\mA}{100\uA}=50
! R_{sh}=\frac{1800}{50-1}=36.73\Om` });
q('s3q4', 'ammeter', 'Fixed shunt of 0.02 Ω', 'Sheet 3, Q4', r`A moving coil ammeter has a fixed shunt of $0.02\Om$. With a coil resistance of $R=1000\Om$ and a potential difference of $500\mV$ across it, full scale deflection is obtained: (a) To what shunted current does this correspond? (b) Calculate the value of $R$ to give full scale deflection when the shunted current $I$ is (i) $10\A$, (ii) $75\A$. (c) With what value of $R$ is $40\%$ deflection obtained with $I=100\A$?`, { f: [['(a) Shunted current (A)', 25], ['(b) (i) R (Ω)', 400], ['(b) (ii) R (Ω)', 3000], ['(c) R (Ω)', 10000]], s: r`
I_m=\frac{500\times10^{-3}}{1000}=0.5\mA\text{ at full scale}
! \text{(a) }I_{sh}=\frac{V}{R_{sh}}=\frac{0.5}{0.02}=25\A
# (b) The meter still needs 0.5 mA for full scale:
! \text{(i) }V=10\times0.02=0.2\V\qquad R=\frac{0.2}{0.5\times10^{-3}}=400\Om
? The shunt and the meter are in parallel, so they have the same voltage.
! \text{(ii) }V=75\times0.02=1.5\V\qquad R=\frac{1.5}{0.5\times10^{-3}}=3000\Om
\text{(c) }I_m=0.4\times0.5=0.2\mA\qquad V=100\times0.02=2\V
! R=\frac{2}{0.2\times10^{-3}}=10000\Om` });
q('l4e4', 'ammeter', 'Insertion error', 'Lecture 4, Example 4', r`Determine the insertion error due to using an ammeter, if $E=100\V$, $R_1=100\Om$ and $R_m=100\Om$.`, { f: [['Insertion error (%)', 50]], s: r`
I_e=\frac{E}{R_1}=\frac{100}{100}=1\A
? The expected current, without the ammeter.
I_m=\frac{E}{R_m+R_1}=\frac{100}{100+100}=0.5\A
? The ammeter is in series, so its $100\Om$ is added to $R_1$.
! \text{Insertion error}=\frac{I_e-I_m}{I_e}\times100=\frac{1-0.5}{1}\times100=50\%` });
q('s3q9', 'ammeter', 'Insertion error in a circuit', 'Sheet 3, Q9', r`A current meter having an internal resistance of $88\Om$ is used to measure the current through $R_c$ in the figure. Determine the percentage of error due to the ammeter insertion. Given that $R_a=R_b=R_c=1\kO$.`, { fig: 's3q9', f: [['Percentage of error (%)', 5.542]], s: r`
# The circuit seen by Rc (Thevenin):
R_{th}=R_a\parallel R_b=\frac{1000\times1000}{2000}=500\Om\qquad V_{th}=5\times\frac{1000}{2000}=2.5\V
? Remove $R_c$ and make the battery a wire: $R_a$ and $R_b$ are in parallel. $V_{th}$ is the voltage across $R_b$.
I_e=\frac{V_{th}}{R_{th}+R_c}=\frac{2.5}{1500}=1.667\mA
I_m=\frac{V_{th}}{R_{th}+R_c+R_m}=\frac{2.5}{1588}=1.574\mA
? The ammeter is in series with $R_c$, so its $88\Om$ is added.
! \text{Insertion error}=\frac{1.667-1.574}{1.667}\times100=5.54\%` });

/* ================= Lecture 5 ================= */
LESSONS.push({ id: 'voltmeter', n: 5, t: 'DC voltmeter', pin: 'V', body: [
box('The idea', '<p>Put a <b>high</b> resistance in <b>series</b> with the meter. It is called the multiplier, $R_s$.</p>' + fig('volt1')),
box('Laws', r`$$v_m=I_m R_m\qquad m=\frac{V}{v_m}\qquad R_s=(m-1)R_m$$<p>The same thing in one line: $R_s=\frac{V}{I_m}-R_m$.</p>$$S=\frac{1}{I_m}\;(\Omega/\text{V})\qquad R_v=S\times V$$<p>$S$ is the sensitivity and $R_v$ is the resistance of the whole voltmeter.</p>`),
box('More than one range', r`<p><b>Individual multipliers:</b> every range has its own resistor.</p>` + fig('volti') + r`$$R_{s1}=(m_1-1)R_m,\quad R_{s2}=(m_2-1)R_m,\quad\dots$$<p><b>Potential divider arrangement:</b> the resistors are in series and each range adds one more.</p>` + fig('voltd') + r`$$R_1=(m_1-1)R_m,\quad R_2=(m_2-m_1)R_m$$$$R_3=(m_3-m_2)R_m,\quad R_4=(m_4-m_3)R_m$$<p>The first resistor is the same in both.</p>`),
box('Loading effect', r`<p>The voltmeter is in parallel with the resistor, so it makes the resistance smaller and reads less than the true voltage. A <b>higher sensitivity</b> gives a smaller error.</p>$$\%\,\text{error}=\frac{\text{indicated voltage}-\text{true voltage}}{\text{true voltage}}\times100$$`)
] });
const four = (Im, vm, m, a, b) => r`
v_m=I_mR_m=${Im}\times10^{-3}\times100=${vm}\V
m_1=\frac{10}{${vm}}=${m[0]},\quad m_2=\frac{50}{${vm}}=${m[1]},\quad m_3=\frac{250}{${vm}}=${m[2]},\quad m_4=\frac{500}{${vm}}=${m[3]}
? Every range divided by the voltage of the meter at full scale, $${vm}\V$.
# a) Individual multipliers:
! R_{s1}=(m_1-1)R_m=${m[0] - 1}\times100=${a[0]}\kO
! R_{s2}=(m_2-1)R_m=${m[1] - 1}\times100=${a[1]}\kO
! R_{s3}=(m_3-1)R_m=${m[2] - 1}\times100=${a[2]}\kO
! R_{s4}=(m_4-1)R_m=${m[3] - 1}\times100=${a[3]}\kO
# b) Potential divider arrangement:
! R_1=(m_1-1)R_m=${m[0] - 1}\times100=${b[0]}\kO
! R_2=(m_2-m_1)R_m=(${m[1]}-${m[0]})\times100=${b[1]}\kO
? The first resistor is already there, so $R_2$ is only the difference.
! R_3=(m_3-m_2)R_m=(${m[2]}-${m[1]})\times100=${b[2]}\kO
! R_4=(m_4-m_3)R_m=(${m[3]}-${m[2]})\times100=${b[3]}\kO`, F4 = (a, b) => [...a.map((v, i) => [`a) $R_{s${i + 1}}$ (kΩ)`, v, .004]), ...b.map((v, i) => [`b) $R_${i + 1}$ (kΩ)`, v, .004])];
q('l5e1', 'voltmeter', 'Shunt and series resistance', 'Lecture 5, Example 1', r`A moving coil instrument gives a full scale deflection of $10\mA$ when the potential difference across its terminals is $100\mV$. Calculate a) the shunt resistance for a full scale deflection corresponding to $100\A$ b) the series resistance for full scale reading with $1000\V$.`, { f: [[r`a) $R_{sh}$ (mΩ)`, 1.0001], [r`b) $R_s$ (kΩ)`, 99.99, .003]], s: r`
R_m=\frac{v_m}{I_m}=\frac{100\times10^{-3}}{10\times10^{-3}}=10\Om
\text{a) }n=\frac{I}{I_m}=\frac{100}{10\times10^{-3}}=10000
! R_{sh}=\frac{1}{n-1}R_m=\frac{1}{9999}\times10=1.0001\,\text{m}\Omega
\text{b) }m=\frac{V}{v_m}=\frac{1000}{100\times10^{-3}}=10000
! R_s=(m-1)R_m=9999\times10=99.99\kO` });
q('mult1', 'voltmeter', 'Four ranges, 1 mA meter', 'Lecture 5, Example 2. Sheet 4, Q8', r`A basic D’Arsonval movement with internal resistance $R_m=100\Om$ and full scale current $I_{FSD}=1\mA$ is to be converted into a multi-range DC voltmeter with ranges of $0-10\V$, $0-50\V$, $0-250\V$ and $0-500\V$. Design it using a) individual multipliers b) potential divider arrangement.`, { f: F4([9.9, 49.9, 249.9, 499.9], [9.9, 40, 200, 250]), s: four(1, .1, [100, 500, 2500, 5000], [9.9, 49.9, 249.9, 499.9], [9.9, 40, 200, 250]) + r`
? The slide prints $24.99\kO$ for $R_{s3}$, it must be $249.9\kO$.<br>In Sheet 4 the figure is numbered from the other side: $R_4=9.9\kO$ is next to the meter, then $R_3=40\kO$, $R_2=200\kO$ and $R_1=250\kO$.` });
q('mult5', 'voltmeter', 'Four ranges, 5 mA meter', '', r`A basic D’Arsonval movement with internal resistance $100\Om$ and full scale current $5\mA$ is to be converted into a multi-range DC voltmeter with ranges of $0-10\V$, $0-50\V$, $0-250\V$ and $0-500\V$. Design it using a) individual multipliers b) potential divider arrangement.`, { f: F4([1.9, 9.9, 49.9, 99.9], [1.9, 8, 40, 50]), s: four(5, .5, [20, 100, 500, 1000], [1.9, 9.9, 49.9, 99.9], [1.9, 8, 40, 50]) });
q('s4q1', 'voltmeter', '50 V voltmeter at 0.8, 0.5 and 0.2 of FSD', 'Sheet 4, Q1', r`A PMMC instrument with FSD of $100\uA$ and a coil resistance of $1\kO$ is to be converted into a voltmeter. Determine the required multiplier resistance if the voltmeter is to measure $50\V$ at full scale. Also calculate the applied voltage when the instrument indicates $0.8$, $0.5$ and $0.2$ of FSD.`, { f: [[r`$R_s$ (kΩ)`, 499, .003], ['At 0.8 (V)', 40], ['At 0.5 (V)', 25], ['At 0.2 (V)', 10]], s: r`
v_m=100\times10^{-6}\times1000=0.1\V\qquad m=\frac{50}{0.1}=500
! R_s=(m-1)R_m=499\times1\kO=499\kO
# The scale is uniform, so the voltage is the same part of 50 V:
? The deflection is proportional to the current, and the current is proportional to the voltage.
! 0.8\times50=40\V,\qquad0.5\times50=25\V,\qquad0.2\times50=10\V` });
q('s4q2', 'voltmeter', '50 V range, 200 µA meter', 'Sheet 4, Q2', r`Calculate the value of multiplier resistance on the $50\V$ range of a DC voltmeter that uses a $200\uA$ meter movement with an internal resistance of $100\Om$.`, { f: [[r`$R_s$ (kΩ)`, 249.9, .003]], s: r`
v_m=200\times10^{-6}\times100=0.02\V\qquad m=\frac{50}{0.02}=2500
? $v_m=I_mR_m$ is the voltage the meter takes alone at full scale. The $50\V$ range is $2500$ times bigger.
! R_s=(m-1)R_m=2499\times100=249.9\kO` });
q('s4q3', 'voltmeter', '10 V range, 50 µA meter', 'Sheet 4, Q3', r`A basic D’Arsonval movement with a full deflection of $50\uA$ and internal resistance of $500\Om$ is used as a voltmeter. Determine the value of the multiplier resistance needed to measure a voltage range of $0-10\V$.`, { f: [[r`$R_s$ (kΩ)`, 199.5, .003]], s: r`
v_m=50\times10^{-6}\times500=0.025\V\qquad m=\frac{10}{0.025}=400
! R_s=(m-1)R_m=399\times500=199.5\kO` });
q('s4q4', 'voltmeter', 'Find the applied voltage', 'Sheet 4, Q4', r`A PMMC with FSD of $50\uA$ and a coil resistance of $500\Om$. If we add $R_s=250\kO$, calculate the applied voltage to make the instrument indicate full scale deflection, $0.8$ of FSD, $0.5$ of FSD and $0.2$ of FSD.`, { f: [['Full scale (V)', 12.525], ['0.8 of FSD (V)', 10.02], ['0.5 of FSD (V)', 6.2625], ['0.2 of FSD (V)', 2.505]], s: r`
! V=I_m(R_s+R_m)=50\times10^{-6}\times(250000+500)=12.525\V
? Here the resistor is known, so use $V=I_m(R_s+R_m)$ directly.
! 0.8V=10.02\V,\qquad0.5V=6.26\V,\qquad0.2V=2.505\V` });
q('s4q5', 'voltmeter', 'Which meter is more sensitive?', 'Sheet 4, Q5', r`Which meter has a greater sensitivity: meter A having a range of $0-10\V$ and a multiplier resistance of $18\kO$, or meter B with a range of $0-300\V$ and a multiplier resistance of $298\kO$? Both meter movements have a resistance of $2\kO$.`, { f: [[r`$S_A$ (kΩ/V)`, 2], [r`$S_B$ (kΩ/V)`, 1]], s: r`
S=\frac{R_s+R_m}{V}
? The whole resistance of the voltmeter is $R_v=S\times V$, so $S=\frac{R_v}{V}$.
! S_A=\frac{18+2}{10}=2\kO/\text{V}\qquad S_B=\frac{298+2}{300}=1\kO/\text{V}
! \text{Meter A has a greater sensitivity}` });
q('s4q6', 'voltmeter', 'Milliammeter as a voltmeter and an ammeter', 'Sheet 4, Q6', r`A milliammeter of $2.5\Om$ resistance reads up to $100\mA$. Calculate the resistance which is necessary to enable it to be used as: a) a voltmeter reading up to $10\V$ b) an ammeter reading up to $10\A$.`, { f: [[r`a) $R_s$ (Ω)`, 97.5], [r`b) $R_{sh}$ (Ω)`, .025253]], s: r`
v_m=0.1\times2.5=0.25\V\qquad m=\frac{10}{0.25}=40
! \text{a) }R_s=(m-1)R_m=39\times2.5=97.5\Om\text{ in series}
n=\frac{10}{0.1}=100
! \text{b) }R_{sh}=\frac{1}{n-1}R_m=\frac{2.5}{99}=0.02525\Om\text{ in parallel}` });
q('s4q7', 'voltmeter', 'Ranges 5, 10 and 50 V', 'Sheet 4, Q7', r`Calculate the value of multiplier resistance for the multiple range DC voltmeter circuit shown in the figure: $I_{FSD}=50\uA$, $R_m=1\kO$, ranges $5\V$, $10\V$ and $50\V$.`, { fig: 's4q7', f: [[r`$R_{s1}$ for 5 V (kΩ)`, 99, .004], [r`$R_{s2}$ for 10 V (kΩ)`, 199, .004], [r`$R_{s3}$ for 50 V (kΩ)`, 999, .003]], s: r`
v_m=50\times10^{-6}\times1000=0.05\V
! m_1=\frac{5}{0.05}=100\qquad R_{s1}=99\times1\kO=99\kO
! m_2=\frac{10}{0.05}=200\qquad R_{s2}=199\times1\kO=199\kO
! m_3=\frac{50}{0.05}=1000\qquad R_{s3}=999\times1\kO=999\kO` });
q('s4q9', 'voltmeter', 'Ranges 10, 50 and 100 V, both circuits', 'Sheet 4, Q9', r`A PMMC instrument with $FSD=50\uA$ and $R_m=1700\Om$ is to be employed as a voltmeter with ranges of $10\V$, $50\V$ and $100\V$. Calculate the required values of multiplier resistors for the circuits of the figure (a) and (b).`, { fig: 's4q9', f: [[r`(a) $R_1$ (kΩ)`, 198.3, .003], [r`(a) $R_2$ (kΩ)`, 998.3, .001], [r`(a) $R_3$ (kΩ)`, 1998.3, .001], [r`(b) $R_1$ (kΩ)`, 198.3, .003], [r`(b) $R_2$ (kΩ)`, 800, .001], [r`(b) $R_3$ (kΩ)`, 1000, .001]], s: r`
# With R = V ÷ Iₘ − Rₘ it is faster here:
? $m$ gives numbers with fractions in this question. $R_s=\frac{V}{I_m}-R_m$ is the same law and it is in the lecture.
\frac{10}{50\uA}=200\kO,\qquad\frac{50}{50\uA}=1000\kO,\qquad\frac{100}{50\uA}=2000\kO
# (a) Take Rₘ = 1.7 kΩ away from each one:
! R_1=198.3\kO,\qquad R_2=998.3\kO,\qquad R_3=1998.3\kO
# (b) Series resistors, the differences:
! R_1=198.3\kO,\qquad R_2=1000-200=800\kO,\qquad R_3=2000-1000=1000\kO` });
q('loading', 'voltmeter', 'Two voltmeters on the 50 kΩ resistor', 'Lecture 5, Example 3. Sheet 4, Q10', r`It is desired to measure the voltage across the $50\kO$ resistor in the circuit shown. Two voltmeters are available: voltmeter A with a sensitivity of $1000\Om/\text{V}$ and voltmeter B with a sensitivity of $20{,}000\Om/\text{V}$. Both meters have a $0-50\V$ range. Calculate: (a) the reading of each voltmeter (b) the error in each reading expressed as a percentage of the true value.`, { fig: 'load3', f: [['Reading of A (V)', 30], ['Reading of B (V)', 48.39], ['Error of A (%)', 40, .02, 1], ['Error of B (%)', 3.226, .03, 1]], s: r`
\text{True voltage}=\frac{50}{100+50}\times150=50\V
? Voltage divider, without any voltmeter.<br>The question on the paper prints $50\Om$. The figure says $50\kO$, and that is the right one.
# Voltmeter A:
R_v=S\times V=1000\times50=50\kO
? The range is $50\V$, so its resistance is $1000$ ohm for every volt.
50\parallel50=\frac{50\times50}{50+50}=25\kO
? The voltmeter is in parallel with the $50\kO$ resistor.
! \text{(a) Reading A}=\frac{25}{100+25}\times150=30\V
# Voltmeter B:
R_v=20000\times50=1000\kO
\frac{1000\times50}{1000+50}=47.6\kO
! \text{(a) Reading B}=\frac{47.6}{100+47.6}\times150=48.37\V
# The errors:
! \text{(b) Error A}=\frac{30-50}{50}\times100=-40\%
! \text{(b) Error B}=\frac{48.37-50}{50}\times100=-3.26\%
? The minus means it reads less than the true value. The doctor writes them as $40\%$ and $3.26\%$.<br>The slide says $47.6\V$ in one place, it is $48.37\V$.` });
