/* The six real exams of Dr Mohamed Mounir, the predicted exam, the sheets, and the quick quiz.
   q: [[question number, marks, [ids in BANK]]]. The label "From exam" on every question is made from this list. */
const EXAMS = [
  { id: 'dec25', kind: 'Final', t: 'Final, 29 December 2025', s: 'Final Dec 2025', pages: 4, d: '40 marks, 3 hours', q: [['1', 8, ['coil']], ['2', 8, ['shuntohm']], ['3', 8, ['rectamm']], ['5', 8, ['lis10', 'tri']], ['6', 8, ['mhproof', 'hay']]] },
  { id: 'aug25', kind: 'Final', t: 'Final, 5 August 2025', s: 'Final Aug 2025', pages: 3, d: '40 marks, 3 hours', q: [['1', 8, ['ayrton']], ['2', 8, ['seriesohm']], ['3', 8, ['rectge']], ['4', 4, ['lim290']], ['5', 4, ['tri']], ['6', 8, ['hay']]] },
  { id: 'jan25', kind: 'Final', t: 'Final, 9 January 2025', s: 'Final Jan 2025', pages: 4, d: '40 marks, 3 hours', q: [['1', 4, ['mult5']], ['2', 4, ['seriesohm']], ['3', 8, ['rectsi']], ['4', 8, ['classify', 'lvdt']], ['5', 8, ['tri', 'lis53']], ['6', 8, ['mhproof', 'hay']]] },
  { id: 'nov25', kind: 'Midterm', t: 'Midterm, 13 November 2025', s: 'Midterm Nov 2025', pages: 2, d: '15 marks, 1 hour', q: [['1', 3, ['six']], ['2', 3, ['five']], ['3', 3, ['coil']], ['4', 3, ['ayrton']], ['5', 3, ['mult1']]], note: { coil: r`In this midterm he asked only for the flux density. Stop at $B=0.12\,\text{Wb/m}^2$.` } },
  { id: 'jul25', kind: 'Midterm', t: 'Midterm, 22 July 2025', s: 'Midterm Jul 2025', pages: 2, d: '15 marks, 1 hour', q: [['1', 2, ['lim290']], ['2', 5, ['j25q2']], ['3', 3, ['j25q3']], ['4', 5, ['loading']]] },
  { id: 'nov24', kind: 'Midterm', t: 'Midterm, 21 November 2024', s: 'Midterm Nov 2024', pages: 2, d: '15 marks, 1 hour', q: [['1', 2, ['p820']], ['2', 3, ['five']], ['3', 3, ['n24q3']], ['4', 4, ['mult5']], ['5', 3, ['seriesohm']]] }
];
const PRED = { id: 'predicted', t: 'Predicted final', d: '40 marks, 3 hours', q: [['1', 4, ['ayrton']], ['2', 4, ['seriesohm']], ['3', 8, ['rectsi']], ['4', 8, ['classify', 'lvdt']], ['5', 8, ['tri', 'lis53']], ['6', 8, ['mhproof', 'hay']]],
  swap: ['coil', 'mult5', 'shuntohm', 'rectge', 'rectamm', 'lis10'] };
const SHEETS = [
  ['Sheet 1', 'Errors and statistics', ['d-terms', 'd-fun', 'd-types', 's1q5', 's1q6', 's1q7', 'six', 's1q9', 's1q12', 'lim120', 's1q14', 'power']],
  ['Sheet 2', 'PMMC', ['s2q1', 's2q2', 's2q3', 'coil']],
  ['Sheet 3', 'DC ammeter', ['l4e1', 's3q2', 's3q3', 's3q4', 's3q5', 's3q6', 's3q7', 's3q8', 's3q9']],
  ['Sheet 4', 'DC voltmeter', ['s4q1', 's4q2', 's4q3', 's4q4', 's4q5', 's4q6', 's4q7', 'mult1', 's4q9', 'loading']],
  ['Sheet 5', 'AC bridges', ['s5q1', 's5q2', 'hay']]
];
/* quick quiz: [lesson, question, [answers, the first one is right]] */
const QUIZ = [
  ['errors', 'Which error comes from the person using the instrument?', ['Gross error', 'Random error', 'Systematic error']],
  ['errors', 'Which error can only be analysed statistically?', ['Random error', 'Gross error', 'Environmental error']],
  ['errors', 'Parallax is an example of an…', ['Observational error', 'Instrument error', 'Environmental error']],
  ['errors', 'Which standard is the most accurate?', ['International', 'Primary', 'Working']],
  ['errors', 'Precision compares the reading with the…', ['Average of the readings', 'Expected value', 'Full scale']],
  ['errors', 'The three basic functions of instruments are…', ['Indicating, recording, controlling', 'Measuring, adding, printing', 'Indicating, damping, controlling']],
  ['stats', 'With fewer than 30 readings, the standard deviation divides by…', ['$n-1$', '$n$', '$n+1$']],
  ['stats', 'The sum of all the deviations from the mean is…', ['Zero', 'One', 'The average deviation']],
  ['stats', 'An accuracy of ±2% on the 300 V range means an error of…', ['±6 V at every reading', '±2 V at every reading', '±2% of every reading']],
  ['stats', r`For $P=I^2R$ the limiting error is…`, [r`$2\,\%I+\%R$`, r`$\%I+\%R$`, r`$\%I-\%R$`]],
  ['pmmc', 'Which force returns the pointer to zero?', ['Controlling force', 'Deflection force', 'Damping force']],
  ['pmmc', 'Which force minimises the oscillation of the pointer?', ['Damping force', 'Controlling force', 'Deflection force']],
  ['pmmc', 'The PMMC instrument measures…', ['DC only', 'AC only', 'DC and AC']],
  ['pmmc', r`$K$ is given in Nm/rad and $\theta=120^\circ$. You must…`, ['Change 120° to radians', 'Leave it in degrees', 'Divide it by 360']],
  ['ammeter', 'To make an ammeter, add a…', ['Low resistance in parallel', 'High resistance in series', 'Battery in series']],
  ['ammeter', r`$n=50$ and $R_m=98\Om$. $R_{sh}$ is…`, [r`$2\Om$`, r`$1.96\Om$`, r`$4900\Om$`]],
  ['ammeter', r`In the Ayrton shunt, $n=\frac{I_1}{I_m}$ uses the…`, ['Smallest range', 'Biggest range', 'Middle range']],
  ['ammeter', 'Because of the insertion effect, the ammeter reads…', ['Less than the real current', 'More than the real current', 'Exactly the real current']],
  ['voltmeter', 'To make a voltmeter, add a…', ['High resistance in series', 'Low resistance in parallel', 'High resistance in parallel']],
  ['voltmeter', r`The sensitivity of a voltmeter with $I_{FSD}=50\uA$ is…`, [r`$20\kO/\text{V}$`, r`$50\kO/\text{V}$`, r`$2\kO/\text{V}$`]],
  ['voltmeter', 'Which voltmeter has the smaller loading effect?', ['The one with the higher sensitivity', 'The one with the lower sensitivity', 'Both are the same']],
  ['voltmeter', r`In the potential divider arrangement $R_2$ is…`, ['$(m_2-m_1)R_m$', '$(m_2-1)R_m$', '$(m_1-1)R_m$']],
  ['ohmmeter', 'Which ohmmeter has a reverse scale?', ['Series ohmmeter', 'Shunt ohmmeter', 'Both of them']],
  ['ohmmeter', 'The shunt ohmmeter is suitable for…', ['Low resistance values', 'High resistance values', 'Inductance']],
  ['ohmmeter', 'In a series ohmmeter, FSD happens when $R_x$ is…', ['Zero', 'Infinity', 'Half scale']],
  ['acmeters', 'The PMMC with a rectifier deflects in proportion to the…', ['Average value', 'rms value', 'Peak value']],
  ['acmeters', 'For a full wave, $V_{avg}$ is…', [r`$0.636\,V_m$`, r`$0.318\,V_m$`, r`$0.707\,V_m$`]],
  ['acmeters', 'The total diode drop of a bridge with germanium diodes is…', [r`$0.6\V$`, r`$0.3\V$`, r`$1.4\V$`]],
  ['acmeters', r`$N_s=500$, $N_p=4$ and $I_p=250\mA$. $I_s$ is…`, [r`$2\mA$`, r`$31.25\A$`, r`$0.5\mA$`]],
  ['bridges', 'The balance condition of the AC bridge is…', ['$Z_1Z_4=Z_2Z_3$', '$Z_1Z_2=Z_3Z_4$', '$Z_1Z_3=Z_2Z_4$']],
  ['bridges', 'Which bridge does not depend on the frequency?', ['Maxwell', 'Hay', 'Both depend on it']],
  ['bridges', 'Which bridge measures an unknown capacitance?', ['Schering', 'Hay', 'Maxwell']],
  ['bridges', 'In the Hay bridge, $R_1$ and $C_1$ are connected in…', ['Series', 'Parallel', 'Opposite arms']],
  ['bridges', 'A good capacitor has a…', ['Low dissipation factor', 'High dissipation factor', 'Low quality factor and high resistance']],
  ['scope', 'To display a wave with time, the horizontal plates get a…', ['Sawtooth wave', 'Square wave', 'DC voltage']],
  ['scope', 'A 500 Hz wave with a 250 Hz sawtooth shows…', ['2 cycles', '1 cycle', 'Half a cycle']],
  ['scope', 'Two equal sine waves with a phase of 90° make a…', ['Circle', 'Straight line', 'Figure of 8']],
  ['scope', '4 peaks on the top and 1 on the right side, $f_h=1$ kHz. $f_v$ is…', ['4 kHz', '0.25 kHz', '5 kHz']],
  ['sensors', 'Which one is a self-generating transducer?', ['Thermocouple', 'Thermistor', 'LVDT']],
  ['sensors', 'When the distance between the plates increases, the capacitance…', ['Decreases', 'Increases', 'Stays the same']],
  ['sensors', 'When the temperature increases, the resistance of an NTC thermistor…', ['Decreases', 'Increases', 'Stays the same']],
  ['sensors', 'Which temperature transducer is the most stable and accurate?', ['RTD', 'Thermocouple', 'Thermistor']],
  ['sensors', 'The LVDT is a…', ['Passive inductive transducer', 'Self-generating transducer', 'Capacitive transducer']]
];
