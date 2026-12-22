/* Lecture 1, Lecture 2, Sheet 1 and Sheet 2: Introduction, Agents and PEAS, Environments, Learning and data. */
{
/* small block diagrams: bx = a box with words (| starts a new line), ln = a line through points with an arrow head, tx = words */
const tx = (x, y, t, a = 'middle', c = 'ink') => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:var(--${c})">${t}</text>`;
const bx = (x, y, w, h, t, f = 'blue2') => { const L = t.split('|'); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" style="fill:var(--${f});stroke:var(--blue);stroke-width:1.5"/>` + L.map((s, i) => tx(x + w / 2, y + h / 2 + 4.5 + (i - (L.length - 1) / 2) * 16, s)).join(''); };
const ln = (p, head = 1) => { const [a, b] = p.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (b[0] - a[0]) / l, v = (b[1] - a[1]) / l; return `<path d="M${p.map(q => q.join(',')).join('L')}" style="fill:none;stroke:var(--soft);stroke-width:1.8"/>` + (head ? `<path d="M${b[0]},${b[1]}L${b[0] - u * 9 - v * 4.5},${b[1] - v * 9 + u * 4.5}L${b[0] - u * 9 + v * 4.5},${b[1] - v * 9 - u * 4.5}Z" style="fill:var(--soft)"/>` : ''); };
const dia = (w, h, alt, ...s) => `<svg viewBox="-3 -3 ${w + 6} ${h + 6}" role="img" aria-label="${alt}" style="display:block;width:100%;max-width:${Math.round(w * 1.35)}px;height:auto;margin:0 auto;font:600 13px var(--font)">${s.join('')}</svg>`;

const AGENT = dia(330, 150, 'The agent senses the environment through sensors and acts on it through actuators',
  bx(0, 0, 92, 150, 'Environment'), bx(205, 0, 125, 150, '', 'pale'), tx(267, 18, 'Agent', 'middle', 'blue'), bx(218, 28, 99, 28, 'Sensors'), bx(247, 71, 41, 26, '?'), bx(218, 112, 99, 28, 'Actuators'),
  ln([[92, 42], [218, 42]]), tx(149, 33, 'percepts'), ln([[218, 126], [92, 126]]), tx(149, 117, 'actions'), ln([[267, 56], [267, 71]]), ln([[267, 97], [267, 112]]));
const LOOP = dia(330, 200, 'The five steps: sense, reason, act, get feedback, learn',
  bx(76, 68, 76, 64, 'AI|“Agent”'), bx(252, 0, 78, 200, 'Environ-|ment'),
  ln([[252, 25], [114, 25], [114, 68]]), tx(184, 17, '1: Sense'), ln([[152, 82], [252, 82]]), tx(202, 74, '3: Act'), ln([[152, 104], [166, 104], [166, 122], [152, 122]]), tx(172, 118, '2: Reason', 'start'),
  ln([[252, 178], [114, 178], [114, 132]]), tx(184, 194, '4: Get Feedback'), ln([[76, 90], [58, 90], [58, 112], [76, 112]]), tx(53, 106, '5: Learn', 'end'));
const NEST = dia(330, 150, 'Deep learning is inside machine learning, which is inside artificial intelligence',
  ...[[165, 163, 74, 'pale'], [112, 104, 54, 'blue2'], [66, 50, 32, 'paper']].map(([x, a, b, f]) => `<ellipse cx="${x}" cy="75" rx="${a}" ry="${b}" style="fill:var(--${f});stroke:var(--blue);stroke-width:1.8"/>`),
  tx(66, 72, 'Deep'), tx(66, 88, 'Learning'), tx(166, 72, 'Machine'), tx(166, 88, 'Learning'), tx(268, 72, 'Artificial'), tx(268, 88, 'Intelligence'));
const SUP = dia(330, 272, 'Block diagram of a supervised learning model',
  bx(0, 0, 98, 66, 'Training Text,|Documents,|Images'), bx(122, 8, 72, 50, 'Feature|Vectors'), bx(226, 6, 104, 106, 'Machine|Learning|Algorithm'), bx(0, 80, 98, 30, 'Labels', 'hi'),
  ln([[98, 33], [122, 33]]), ln([[194, 33], [226, 33]]), ln([[98, 95], [226, 95]]), ln([[278, 112], [278, 146]]),
  bx(0, 138, 98, 66, 'New Text,|Document,|Image'), bx(122, 146, 72, 50, 'Feature|Vector'), bx(226, 146, 104, 50, 'Predictive|Model'), ln([[98, 171], [122, 171]]), ln([[194, 171], [226, 171]]), ln([[278, 196], [278, 230]]), bx(226, 230, 104, 42, 'Expected|Label', 'hi'));
const MAP = dia(330, 238, 'Map of machine learning: supervised, unsupervised and reinforcement learning',
  ln([[165, 34], [165, 52]], 0), ln([[52, 76], [52, 52], [278, 52], [278, 76]], 0), ln([[165, 52], [165, 76]], 0),
  ...[[0, 'Classification', 'Regression'], [113, 'Clustering', 'Dimensionality|Reduction']].map(([x, a, b]) => ln([[x + 5, 114], [x + 5, 218], [x + 14, 218]], 0) + ln([[x + 5, 158], [x + 14, 158]], 0) + `<g style="font-size:11px">${bx(x + 14, 138, 90, 40, a, 'paper')}${bx(x + 14, 198, 90, 40, b, 'paper')}</g>`),
  bx(90, 0, 150, 34, 'Machine Learning', 'hi'), bx(0, 76, 104, 42, 'Supervised|Learning'), bx(113, 76, 104, 42, 'Unsupervised|Learning'), bx(226, 76, 104, 42, 'Reinforcement|Learning'));

/* ------------------------------------------------------------------ Lecture 1 */
LESSONS.push({ id: 'intro', t: 'Introduction to AI', src: 'Lecture 1', body: [
r`<p class="lead">This lecture is words only. Learn the four approaches, the three kinds of agent, the date 1956 and the applications.</p>
<div class="rule"><h3>What is AI?</h3><p><b>Artificial Intelligence</b> is the science of making machines that:</p>
<table class="tb"><thead><tr><th></th><th>Like people</th><th>Rationally</th></tr></thead><tbody>
<tr><td><b>Think</b></td><td>Think like people.<br>Cognitive Modelling approach</td><td>Think rationally.<br>Laws of Thought approach</td></tr>
<tr><td><b>Act</b></td><td>Act like people.<br>Turing Test approach</td><td>Act rationally.<br>Rational Agent approach</td></tr></tbody></table>
<p>This course uses the last one: <b>act rationally</b>. The doctor says a better title for the course is Computational Rationality.</p></div>
<div class="rule"><h3>Which definition belongs to which approach?</h3><table class="tb"><thead><tr><th>Approach</th><th>Definition in the slides</th></tr></thead><tbody>
<tr><td>Think like humans</td><td>“The exciting new effort to make computers think … machines with minds, in the full and literal sense.”</td></tr>
<tr><td>Act like humans</td><td>“The study of how to make computers do things at which, at the moment, people are better.”</td></tr>
<tr><td>Think rationally</td><td>“The study of mental faculties through the use of computational models.”</td></tr>
<tr><td>Act rationally</td><td>“Computational intelligence is the study of the design of intelligent agents.”</td></tr></tbody></table>
<p class="src">Lecture 1, slide 9 and Lecture 2, slide 7</p></div>
<div class="rule"><h3>Rational decisions</h3><ul>
<li><b>Rational</b> means reaching the goals you set before, as much as possible.</li>
<li>Only the decision matters, not the thinking behind it.</li>
<li>Goals are written as the <b>utility</b> of the outcomes.</li>
<li>Being rational = <b>maximizing your expected utility</b>.</li></ul></div>
<div class="rule"><h3>Agents</h3><table class="tb"><tbody>
<tr><td><b>Agent</b></td><td>An entity that perceives and acts.</td></tr>
<tr><td><b>Rational agent</b></td><td>Selects the actions that maximize its expected utility.</td></tr>
<tr><td><b>Reflex agent</b></td><td>Does not think about what happens after its action. It looks only at the current state.</td></tr>
<tr><td><b>Planning agent</b></td><td>Has a model of the world. It simulates the actions, sees their results, then selects the best one.</td></tr></tbody></table>
<p>Agent + Environment = a world.</p></div>
<div class="rule"><h3>Short history</h3><table class="tb"><thead><tr><th>Year</th><th>What happened</th></tr></thead><tbody>
<tr><td>1956</td><td>Official birth of AI, at Dartmouth</td></tr>
<tr><td>1970 to 1990</td><td>Knowledge-based approaches</td></tr>
<tr><td>1969 to 1979</td><td>First knowledge-based systems</td></tr>
<tr><td>1980 to 1988</td><td>Expert systems industry booms</td></tr>
<tr><td>1988 to 1993</td><td>Expert systems industry busts: “AI Winter”</td></tr>
<tr><td>1990 to now</td><td>Statistical approaches: probability, uncertainty, learning systems. “AI Spring”?</td></tr>
<tr><td>1996</td><td>Kasparov defeats Deep Blue at chess</td></tr>
<tr><td>1997</td><td>Deep Blue defeats Kasparov at chess</td></tr></tbody></table></div>
<div class="rule"><h3>Applications of AI</h3><table class="tb"><thead><tr><th>Area</th><th>Examples in the lecture</th></tr></thead><tbody>
<tr><td>Software systems</td><td>Web search engines, speech recognition, voice command</td></tr>
<tr><td>Medicine</td><td>Medical diagnosis, patient monitoring and alerting, medical imaging, robotic surgeries</td></tr>
<tr><td>Bioinformatics</td><td>Genomics and proteomics, sequence analysis, prediction of gene regions on DNA</td></tr>
<tr><td>Transportation</td><td>Autonomous vehicles, pedestrian detection, traffic monitoring, route optimization</td></tr>
<tr><td>Game playing</td><td>Backgammon (TD-backgammon), chess (Deep Blue), bridge, poker</td></tr>
<tr><td>Natural language</td><td>Classification of articles, email spam detection, dictation, IBM Watson</td></tr>
<tr><td>Robots</td><td>Robotic toys (Aibo), vacuum cleaners, humanoid robot (ASIMO), military robots</td></tr>
<tr><td>Other</td><td>Handwriting, face detection, object tracking, music and drawing</td></tr></tbody></table></div>
<div class="rule"><h3>Areas of AI</h3><p><b>Basic areas:</b></p><ul><li>Knowledge representation</li><li>Automatic problem solving, heuristic search</li></ul>
<p><b>Specific areas:</b></p><ul><li>Automatic planning</li><li>Natural language processing</li><li>Automatic reasoning</li><li>Knowledge based systems</li><li>Perception</li><li>Machine learning</li><li>Intelligent agents</li></ul></div>
<div class="rule"><h3>Foundations of AI</h3><table class="tb"><thead><tr><th>Science</th><th>One question it asks</th></tr></thead><tbody>
<tr><td>Philosophy</td><td>Can formal rules be used to draw valid conclusions?</td></tr>
<tr><td>Mathematics</td><td>What can be computed?</td></tr>
<tr><td>Neuroscience</td><td>How do brains process information?</td></tr>
<tr><td>Psychology</td><td>How do humans and animals think and act?</td></tr>
<tr><td>Economics</td><td>How should we make decisions so as to maximize payoff?</td></tr>
<tr><td>Computer Engineering</td><td>How can we build an efficient computer?</td></tr>
<tr><td>Control Theory and Cybernetics</td><td>How can artefacts operate under their own control?</td></tr>
<tr><td>Linguistics</td><td>How does language relate to thought?</td></tr></tbody></table></div>
<div class="rule"><h3>What about the brain?</h3><ul><li>Brains are very good at rational decisions, but not perfect.</li><li>Brains are not as modular as software, so they are hard to reverse engineer.</li><li>“Brains are to intelligence as wings are to flight.”</li><li>Lesson from the brain: memory (data) and simulation (computation) are the key to decision making.</li></ul></div>
<div class="warn"><b>Careful.</b> Thinking rationally is about the <b>thinking</b> being correct. Acting rationally is about the <b>action</b> being the best one. This is question 5 of the lecture.</div>
<h2>Exercises of Lecture 1</h2>`,
pr('l1-q1', 'Define Artificial Intelligence', 'Lecture 1, slide 33, Q1', r`Define Artificial Intelligence.`, r`
! Artificial Intelligence is the science of making machines that think like people, act like people, think rationally, or act rationally.
? This is the sentence of slide 8. The four parts of it are the four approaches of the next question.`),
pr('l1-q2', 'The four approaches', 'Lecture 1, slide 33, Q2', r`What are the four main approaches to defining AI?`, r`
|| Approach:5 | Its name:6
| Thinking like humans | Cognitive Modelling approach
? It asks how the human mind works. This is cognitive science and neuroscience.
| Acting like humans | Turing Test approach
? It does not ask how the machine thinks. The machine only has to act like a person. This is from Alan Turing.
| Thinking rationally | Laws of Thought approach
? It asks for the correct way of thinking, without mistakes. This started with Aristotle.
| Acting rationally | Rational Agent approach
? It asks for the action with the best expected result. This is the one used in this course.
! Two words (think, act) with two ways (like humans, rationally) give the four approaches.`),
pr('l1-q3', 'The birth of AI', 'Lecture 1, slide 33, Q3', r`When and where was AI officially born?`, r`
! In 1956, at the Dartmouth Workshop.
? The slide shows the proposal of this workshop, by John McCarthy and Claude Shannon. They asked to work on it together for one summer.`),
pr('l1-q4', 'Three applications', 'Lecture 1, slide 33, Q4', r`Give three examples of applications of AI in daily life.`, r`
1. Web search engines (software systems).
2. Medical diagnosis (medicine).
3. Autonomous vehicles (transportation).
! Search engines, medical diagnosis, autonomous vehicles.
? Any three from the applications table are right. Take them from different areas, so the answer looks complete.`),
pr('l1-q5', 'Thinking or acting rationally', 'Lecture 1, slide 33, Q5', r`What is the difference between thinking rationally and acting rationally in AI?`, r`
|| Thinking rationally:1 | Acting rationally:1
| Looks at the <b>thought process</b>. | Looks at the <b>action</b> (the decision).
| Follow the correct laws of thought, so there are no mistakes. | Select the action that maximizes the expected utility.
| Laws of Thought approach. | Rational Agent approach.
| Hard to do: it is difficult to write down how to think, especially with uncertainty. | It still works with uncertainty, because it uses the <b>expected</b> result.
! Thinking rationally = the correct way to think. Acting rationally = do the action with the best expected result, whatever the thinking was.
? The notes of slide 8 say it: in the end it is not about how you think, it is about how you act.`),
{ qz: 'tf', id: 'l1-tf', t: 'True or false', src: 'Lecture 1, slide 33', list: [
  [r`(Q2, and Q3 is the same sentence) Applications of AI include machine translation, medical diagnosis, and autonomous vehicles.`, 1]] },
r`<p class="src">Q1 of this true or false part is not a sentence that can be true or false. It is the same as question 5 above.</p>
<h2>Questions inside the slides</h2>`,
pr('l1-reflex', 'Is a reflex agent rational?', 'Lecture 1, slide 15', r`Does a reflex agent act rationally?`, r`
It can be rational, but not always.
? Slide 11 says that rational looks only at the decision, not at the thinking behind it. So an agent that does not plan can still choose the best action.
Example: the vacuum agent sees dirt and sucks. This is the best action, with no planning.
It is not rational when the first good looking action gives a bad result later.
! Yes, it can. A reflex agent acts rationally when the action it selects is also the best one.
? The slide gives no model answer. This answer is reasoned from slides 11 and 15.`),
pr('l1-can', 'What can AI do?', 'Lecture 1, slide 19', r`Quiz: which of the following can be done at present? (15 tasks: chess, Go, tennis, robots, driving, shopping, theorems, surgery, translation, stories.)`, r`
The slide gives no answers. These are general answers that are not in your files, and they can change with the years.
|| Task:5 | Now?:3
| Play a decent game of chess | Yes
| Win against any human at chess | Yes
? This one is in the lecture: Deep Blue defeated Kasparov in 1997.
| Win against the best humans at Go | Yes
| Play a decent game of tennis | Yes, a simple game
| Grab a particular cup and put it on a shelf | Yes
| Unload any dishwasher in any home | No
? “Any home” is a new and unknown place each time. This is much harder than one known place.
| Drive safely along the highway | Yes
| Drive safely along Egyptian Media Production City | Not sure
? A highway has clear lanes. A crowded street has people and cars that are hard to predict.
| Buy a week's worth of groceries on the web | Yes
| Buy a week's worth of groceries at Berkeley Bowl | No
? On the web it is only typing. Berkeley Bowl is a real shop, so a robot must walk, find and carry the food.
| Discover and prove a new mathematical theorem | Partly
| Perform a surgical operation | With a doctor, not alone
| Unload a known dishwasher with a person | Yes
| Translate spoken Chinese into spoken English in real time | Yes
| Write an intentionally funny story | Partly
! Easy for AI: clear rules or a known place (chess, web, highway). Hard for AI: new places and people (any home, busy streets).`),
{ qz: 'fill', id: 'd-intro', def: 1, t: 'Definitions', src: 'Lecture 1', list: [
  [r`What is <b>intelligence</b>?`, r`The capacity to learn and solve problems.<br>The longer definition of slide 7: the result of acquiring, storing in memory, retrieving, combining, comparing and using new information and conceptual skills.`],
  [r`Which three abilities make intelligence?`, r`The ability to solve novel (new) problems, act rationally, and act like humans.`],
  [r`What is <b>Artificial Intelligence</b>?`, r`The science of making machines that think like people, act like people, think rationally, or act rationally.`],
  [r`What does <b>rational</b> mean?`, r`Maximally achieving pre-defined goals. Being rational means maximizing your expected utility.`],
  [r`What is an <b>agent</b>?`, r`An entity that perceives and acts.`],
  [r`What is a <b>rational agent</b>?`, r`An entity that has goals or preferences, and tries to perform the actions that give the best expected outcome for these goals.`],
  [r`What is a <b>reflex agent</b>?`, r`An agent that does not think about the consequences of its actions. It selects an action based only on the current state of the world.`],
  [r`What is a <b>planning agent</b>?`, r`An agent that has a model of the world. It uses the model to simulate actions, sees their consequences, and selects the best one.`],
  [r`What is a <b>world</b>?`, r`Agent + Environment.`],
  [r`What was the <b>AI Winter</b>?`, r`1988 to 1993, when the expert systems industry busts (falls down).`]] }
] });
FORMULAS.push(['intro', 'Introduction to AI', r`<p><b>AI</b> = the science of making machines that think like people, act like people, think rationally, act rationally.</p>
<p><b>Names:</b> Cognitive Modelling (think like people), Turing Test (act like people), Laws of Thought (think rationally), Rational Agent (act rationally).</p>
<p><b>Rational</b> = maximize the expected utility. <b>Reflex agent</b>: current state only. <b>Planning agent</b>: model of the world, simulates, selects the best.</p>
<p><b>Born:</b> 1956, Dartmouth. <b>Deep Blue</b> defeats Kasparov: 1997. <b>AI Winter:</b> 1988 to 1993.</p>`]);
FIXES.push(['intro', 'Lecture 1, slide 33', r`The true or false part: Q1 is “What is the difference between …?”, and Q3 is the same sentence as Q2.`, r`Q1 is not a true or false sentence, it is question 5 again. Q2 and Q3 are one question: true.`]);

/* ------------------------------------------------------------------ Lecture 2: agents and PEAS, Sheet 1 */
LESSONS.push({ id: 'peas', t: 'Agents and PEAS', src: 'Lecture 2, Sheet 1', body: [
r`<p class="lead">An agent sees with sensors and acts with actuators. Before you build one, you describe its task with four letters: PEAS.</p>
<div class="rule"><h3>What is an agent?</h3><p>An <b>agent</b> is anything that perceives its environment through <b>sensors</b> and acts upon that environment through <b>actuators</b>.</p>
<figure>${AGENT}<figcaption><b>Percepts</b> go in to the agent. <b>Actions</b> go out. The “?” is the part that chooses the action.</figcaption></figure></div>
<div class="rule"><h3>Rational agent</h3><p>For each possible percept sequence, a rational agent selects the action that is expected to <b>maximize its performance measure</b>. It uses the percepts and its built-in knowledge.</p>
<p><b>Performance measure</b> (utility function): an objective criterion for the success of the agent's behaviour.</p></div>
<div class="rule"><h3>PEAS</h3><table class="tb"><thead><tr><th>Letter</th><th>Ask yourself</th></tr></thead><tbody>
<tr><td><b>P</b>erformance measure</td><td>What do we maximize or minimize?</td></tr>
<tr><td><b>E</b>nvironment</td><td>What is around the agent?</td></tr>
<tr><td><b>A</b>ctuators</td><td>What does it use to act and change the state?</td></tr>
<tr><td><b>S</b>ensors</td><td>What gives it information about the world?</td></tr></tbody></table></div>
<div class="rule"><h3>Goal-based or cost-based?</h3><table class="tb"><thead><tr><th>Goal-based agent</th><th>Cost-based agent</th></tr></thead><tbody>
<tr><td>The actions depend on the <b>goal</b>.</td><td>The goal is to <b>minimize the cost of wrong decisions</b> in the long term.</td></tr>
<tr><td>Robot that moves from room 112 to room 179.</td><td>Spam filter.</td></tr></tbody></table></div>
<div class="how"><h3>How to solve</h3><ol>
<li><b>PEAS:</b> draw a table with 4 rows, P, E, A, S. Write 3 or more things in each row.</li>
<li><b>Goal or cost:</b> ask “are all mistakes equally bad?”. If one mistake is much worse than another, say cost-based and name the two mistakes.</li>
<li><b>Always give the reason.</b> The question says “why” or “justify”.</li></ol></div>
<div class="warn"><b>Careful.</b> Do not mix sensors and actuators. A camera <b>takes in</b> (sensor). A brake or a horn <b>does</b> something (actuator).</div>
<h2>Examples of the lecture</h2>`,
ex('p-vac', 'Vacuum agent', 'Lecture 2, slide 16', r`Two rooms, A and B. The percept is [location, status]. The actions are Left, Right, Suck, NoOp.<br><b>function</b> Vacuum_Agent([location, status]) returns an action<br><i>if</i> status = Dirty <i>then</i> return Suck<br><i>else if</i> location = A <i>then</i> return Right<br><i>else if</i> location = B <i>then</i> return Left<br>Start in A, both rooms dirty. Which actions does it do?`, r`
% vac:A,dA,dB;Start;[A, Dirty] > vac:A,dB;Suck;[A, Clean]
% vac:B,dB;Right;[B, Dirty] > vac:B;Suck;[B, Clean]
|| Percept:4 | Action:3
| [A, Dirty] | Suck
? The first line asks about the status. Dirty, so Suck. It does not ask about the room.
| [A, Clean] | Right
? Not dirty, so go to the second line: location = A gives Right.
| [B, Dirty] | Suck
| [B, Clean] | Left
? Not dirty and not in A, so the third line: location = B gives Left.
! Suck, Right, Suck. Now both rooms are clean. The next action is Left.
? The function never returns NoOp, so this agent keeps moving Left and Right when all is clean. It is a reflex agent: it looks only at the current percept.`),
ex('p-spam', 'PEAS of a spam filter', 'Lecture 2, slide 20', r`Write the PEAS of a spam filter.`, r`
|| PEAS:5 | Spam filter:7
| Perfor&shy;mance measure | Minimizing false positives, false negatives
? These are the two kinds of mistake. False positive: a wanted email is marked as spam. False negative: a spam email is marked as wanted.
| Environ&shy;ment | A user's email account, email server
| Actuators | Mark as spam, delete, etc.
? These are the things the filter does to an email.
| Sensors | Incoming messages, other information about user's account
? The filter has no camera. What it “sees” is the text that comes in.
! P: false positives and negatives. E: email account and server. A: mark as spam, delete. S: incoming messages.`),
ex('p-matrix', 'Two spam filters', 'Lecture 2, slide 22', r`Two agents filter the same 1,000 emails. Agent 1 makes 12 errors. Agent 2 makes 38 errors. Is Agent 2 worse?`, r`
<b>Agent 1</b>
|| Spam filter decides:4 | Correct class: wanted:4 | Correct class: spam:4
| wanted | 189 | 1
? 189 and 799 are right, because the decision and the correct class are the same. 1 and 11 are errors.
| spam | 11 | 799
Errors of Agent 1: 11 + 1 = 12
<b>Agent 2</b>
|| Spam filter decides:4 | Correct class: wanted:4 | Correct class: spam:4
| wanted | 200 | 38
| spam | 0 | 762
Errors of Agent 2: 0 + 38 = 38
|| Error:5 | Agent 1:3 | Agent 2:3
| Wanted email deleted | 11 | 0
? This error is severe. The filter deletes spam, so the user loses an important email.
| Spam in the inbox | 1 | 38
? This error is small. The user deletes the email by hand.
! No. Agent 2 makes more errors, but Agent 1 loses 11 important emails. The two errors have different severity, so each error must be weighted with its cost factor.
? Try it with cost factors (these numbers are not in your files): 10 for a lost email and 1 for a spam email. Agent 1 costs 11 × 10 + 1 × 1 = 111. Agent 2 costs 0 × 10 + 38 × 1 = 38. So Agent 2 is better.`),
r`<h2>Sheet 1 and the exercises</h2>`,
pr('s1-1', 'Goal-based and cost-based agents', 'Sheet 1, Q1 and Lecture 2, slide 23', r`Explain the difference between Goal-based Agent and Cost-based Agent with one example each.`, r`
|| Goal-based agent:1 | Cost-based agent:1
| Its actions depend on the goal. | Its goal is to minimize the cost of wrong decisions in the long term.
| It asks: did I reach the goal? | It asks: how much did my mistakes cost?
? All mistakes are the same for a goal-based agent. A cost-based agent gives each kind of mistake its own cost factor.
| Example: a mobile robot that moves from room 112 to room 179. | Example: a spam filter.
? If the goal is room 105, the robot takes different actions. This is what “depend on the goal” means.
! Goal-based: reach the goal (robot to room 179). Cost-based: make the cost of errors as small as possible (spam filter).`),
pr('s1-2', 'Why PEAS?', 'Sheet 1, Q2 and Lecture 2, slide 23', r`Why do we use the PEAS framework to describe task environments? Mention its four components.`, r`
We use PEAS to specify the task environment clearly before we design the agent.
? The sensors, the actuators and the environment decide which techniques can select rational actions (Lecture 1, slide 14). So we must know them first.
|| Component:5 | Meaning:7
| Perfor&shy;mance measure | A function the agent is maximizing (or minimizing)
| Environ&shy;ment | A formal representation for world states
| Actuators | Actions that change the state, according to a transition model
| Sensors | Observations that allow the agent to infer the world state
! PEAS = Performance measure, Environment, Actuators, Sensors. It specifies the task of the agent.
? If the question says “discuss”, add one example: the PEAS table of the taxi (question 6) or of the spam filter.`),
pr('s1-3', 'Vacuum percepts and actuators', 'Sheet 1, Q3', r`In the Vacuum Cleaner Agent example, what are the percepts and what are the actuators?`, r`
% vac:A,dA,dB;;Percept: [A, Dirty]
|| Part:3 | Vacuum agent:7
| Percepts | Location and status, like [A, Dirty]
? Percepts are what comes in: which room am I in, and is it dirty?
| Actuators (actions) | Left, Right, Suck, NoOp
? The slide does not name the parts of the robot. It gives only the actions. The parts that do them are the wheels (Left, Right) and the suction (Suck), but these two words are not in your files.
! Percepts: location and status [A, Dirty]. Actuators do the actions Left, Right, Suck, NoOp.`),
pr('s1-4', 'Spam filter: goal or cost?', 'Sheet 1, Q4', r`Suppose we design a spam email filter. Is it a Goal-based or Cost-based agent? Why?`, r`
It is a cost-based agent.
1. It makes two types of errors: a wanted email is deleted, or a spam email stays in the inbox.
2. The first error is severe, because the user loses an important email. The second is only annoying.
? So the number of errors is not enough. In the lecture, 12 errors were worse than 38 errors.
3. So each error is weighted with its cost factor, and the agent minimizes the total cost.
! Cost-based, because its errors have different severity and it must minimize their cost, not only their number.`),
pr('s1-5', 'Why is cost-based sometimes better?', 'Sheet 1, Q5', r`Why can a Cost-based agent sometimes be preferred over a Goal-based agent? Give a real-life scenario.`, r`
A goal-based agent only tries to make as few errors as possible. It treats all errors the same.
In real life some errors are much worse than others.
A cost-based agent gives each error a cost, so it avoids the severe errors first.
<b>Scenario:</b> two spam filters read the same 1,000 emails.
|| Agent:3 | Errors:3 | Wanted emails lost:4
| Agent 1 | 12 | 11
| Agent 2 | 38 | 0
? A goal-based choice takes Agent 1, because 12 is smaller than 38. The user wants Agent 2, because no important email is lost.
! Cost-based is preferred when errors have different severity. Example: the spam filter, where losing a wanted email costs much more than seeing a spam email.`),
pr('s1-6', 'Autonomous taxi', 'Sheet 1, Q6 and Lecture 2, slide 19', r`Imagine an Autonomous Taxi agent. Identify its PEAS components. Would you classify it as Goal-based or Cost-based? Justify your answer.`, r`
|| PEAS:5 | Autonomous taxi:7
| Perfor&shy;mance measure | Safe, fast, legal, comfortable trip, maximize profits
? This is what makes a trip good. It is not only “arrive”.
| Environ&shy;ment | Roads, other traffic, pedestrians, customers
| Actuators | Steering wheel, accelerator, brake, signal, horn
? All of these do something to the car or to the people around it.
| Sensors | Cameras, LIDAR, speedometer, GPS, odometer, engine sensors, keyboard
? All of these bring information in. The keyboard is a sensor because the customer types the destination on it.
<b>Goal-based or cost-based?</b>
It has a goal: take the customer to the destination.
But its errors have very different costs: hitting a pedestrian is much worse than arriving 5 minutes late.
? The PEAS table comes from the lecture. The type is not written in the lecture. It is reasoned from the rule of the spam filter: errors of different severity mean cost-based.
! Cost-based. It also has a goal (the destination), but it must minimize the cost of its errors, and safety errors cost the most.`),
pr('p-cap', 'Capacities of an intelligent agent', 'Lecture 2, slide 23', r`What are the basic capacities of an Intelligent Agent? Illustrate using a diagram.`, r`
${LOOP}
? The arrows 1 and 4 go to the agent, because it receives them. The arrow 3 goes to the environment, because the agent changes it. Reason and Learn stay inside the agent.
|| Capacity:3 | Fields that help it:7
| 1: Sense | Natural Language Understanding, Computer Vision, Speech Recognition, Physiological Sensing
| 2: Reason | Reasoning, Decision Theory, Knowledge Representation
| 3: Act | Natural Language Generation, Robotics, Human Computer/Robot Interaction
| 4: Get Feedback and 5: Learn | Machine Learning, Mining of Interaction Logs
? The diagram is slide 14. The names of the fields are on slide 15, next to the arrows. The grouping of the last row with feedback and learning is reasoned from that picture.
! Sense, Reason, Act, Get Feedback, Learn.`),
{ qz: 'fill', id: 'd-peas', def: 1, t: 'Definitions', src: 'Lecture 2', list: [
  [r`What is an <b>agent</b>?`, r`Anything that perceives its environment through sensors and acts upon that environment through actuators.`],
  [r`What does an <b>intelligent agent</b> do? (4 points)`, r`1. Its actions are appropriate for its goals and circumstances.<br>2. It is flexible to changing environments and goals.<br>3. It learns from experience.<br>4. It makes appropriate choices with limited perception and limited resources.`],
  [r`What is <b>bounded rationality</b>?`, r`Making appropriate choices given perceptual limitations and limited resources.`],
  [r`What does a <b>rational agent</b> do?`, r`For each percept sequence, it selects the action that is expected to maximize its performance measure, using the percepts and its built-in knowledge.`],
  [r`What is a <b>performance measure</b>?`, r`An objective criterion for the success of an agent's behaviour. It is also called the utility function.`],
  [r`What is <b>PEAS</b>?`, r`Performance measure, Environment, Actuators, Sensors. It specifies the task environment.`],
  [r`What is a <b>transition model</b>?`, r`It gives the next state (the successor state) for a state and an action.`],
  [r`What is a <b>robot</b>?`, r`An artificial agent that has a physical presence in the world.`],
  [r`What is <b>robotics</b>?`, r`The field concerned with the physical parts of a robot: perception of the physical environment, and actions on it.`],
  [r`What is an <b>interface agent</b>? Give examples.`, r`An artificial agent for stand-alone or Web-based applications. It does not work with the physical environment.<br>Examples: desktop assistants, recommender systems, tutoring systems. This course is about these software agents.`],
  [r`What is a <b>goal-based agent</b>?`, r`An agent whose actions depend on the goal. Example: a robot that moves from room 112 to room 179.`],
  [r`What is a <b>cost-based agent</b>?`, r`An agent whose goal is to minimize the cost of erroneous decisions in the long term. Example: a spam filter.`]] }
] });
FORMULAS.push(['peas', 'Agents and PEAS', r`<p><b>Agent</b> = perceives through sensors, acts through actuators.</p><p><b>PEAS</b> = Performance measure, Environment, Actuators, Sensors.</p>
<p><b>Taxi:</b> P safe, fast, legal, comfortable, profits. E roads, traffic, pedestrians, customers. A steering wheel, accelerator, brake, signal, horn. S cameras, LIDAR, speedometer, GPS, odometer, engine sensors, keyboard.</p>
<p><b>Spam filter:</b> P minimize false positives and negatives. E email account, server. A mark as spam, delete. S incoming messages.</p>
<p><b>Vacuum:</b> Dirty: Suck. Clean in A: Right. Clean in B: Left.</p>
<p><b>Goal-based:</b> actions depend on the goal. <b>Cost-based:</b> minimize the cost of errors. Different severity of errors = cost-based.</p>`]);

/* ------------------------------------------------------------------ Lecture 2: environment types, Sheet 1 Q7 Q8, Sheet 2 */
LESSONS.push({ id: 'env', t: 'Environment types', src: 'Lecture 2, Sheets 1 and 2', body: [
r`<p class="lead">To classify an environment, ask seven questions. Each question has a yes or no answer, and the answer gives you the word.</p>
<div class="rule"><h3>The questions</h3><table class="tb"><thead><tr><th>Ask</th><th>Yes</th><th>No</th></tr></thead><tbody>
<tr><td>Do the sensors see the <b>complete state</b>?</td><td>Fully observ&shy;able</td><td>Partially observ&shy;able</td></tr>
<tr><td>Do the current state and the action <b>completely decide the next state</b>?</td><td>Determi&shy;nistic</td><td>Stochas&shy;tic</td></tr>
<tr><td>Is each decision <b>unconnected</b> to the others?</td><td>Episodic</td><td>Sequen&shy;tial</td></tr>
<tr><td>Does the world <b>stay the same while the agent thinks</b>?</td><td>Static</td><td>Dynamic</td></tr>
<tr><td>Is there a <b>fixed number</b> of percepts, actions and states?</td><td>Discrete</td><td>Contin&shy;uous</td></tr>
<tr><td>Is the agent <b>alone</b>?</td><td>Single agent</td><td>Multi-agent</td></tr>
<tr><td>Does the agent <b>know the rules</b>?</td><td>Known</td><td>Unknown</td></tr></tbody></table></div>
<div class="rule"><h3>The words in the middle</h3><table class="tb"><tbody>
<tr><td><b>Strategic</b></td><td>Deterministic, except for the actions of other agents. Example: chess.</td></tr>
<tr><td><b>Semi-dynamic</b></td><td>The world does not change with time, but the score of the agent does. Example: chess with a clock.</td></tr>
<tr><td><b>Competitive</b></td><td>The other agents want to win against you. Sheet 1 calls this <b>adversarial</b>. Example: chess.</td></tr>
<tr><td><b>Cooperative</b></td><td>The agents work together. Example: factory robots.</td></tr></tbody></table></div>
<div class="how"><h3>How to solve</h3><ol>
<li>Read which properties the question wants, and keep the same order.</li>
<li>Ask the question of each property. Write the word.</li>
<li>Add a short reason. If the doctor thinks of another case, your reason still shows that you know the rule.</li></ol></div>
<div class="warn"><b>Careful.</b> Known or unknown is not about the environment. It is about what the <b>agent knows</b> of the rules.</div>
<h2>Example of the lecture</h2>`,
ex('e-33', 'Four environments', 'Lecture 2, slide 33', r`Characterize these environments: Word Jumble Solver, Chess with a Clock, Scrabble, Autonomous Driving.`, r`
|| Property:4 | Word Jumble Solver:5 | Chess with a Clock:5
| Observ&shy;able | Fully | Fully
? All the letters and all the chess pieces are in front of the agent.
| Determi&shy;nistic | Determi&shy;nistic | Strategic
? In chess your move gives one sure result. Only the move of the other player is not known. This is the meaning of strategic.
| Episodic | Episodic | Sequential
? One word has nothing to do with the next word. In chess each move changes all the moves after it.
| Static | Static | Semi-dynamic
? The chess board waits for you, but the clock runs. So the world is the same and your score gets worse.
| Discrete | Discrete | Discrete
| Single agent | Single | Multi
|| Property:4 | Scrabble:5 | Autono&shy;mous Driving:5
| Observ&shy;able | Partially | Partially
? In Scrabble you cannot see the letters of the other players. The car cannot see behind buildings.
| Determi&shy;nistic | Stochastic | Stochastic
? In Scrabble you take new letters by luck. On the road, nobody knows what the other drivers will do.
| Episodic | Sequential | Sequential
| Static | Static | Dynamic
? The road keeps moving while the car thinks. The Scrabble board does not.
| Discrete | Discrete | Contin&shy;uous
? Speed and position of a car can be any number.
| Single agent | Multi | Multi
The words in the tables are from the lecture. The reasons are explained from the definitions.
! Word Jumble has all the easy words: fully, deterministic, episodic, static, discrete, single. Autonomous Driving has all the hard ones: partially, stochastic, sequential, dynamic, continuous, multi.`),
r`<h2>Sheet 1</h2>`,
pr('s1-7', 'Classify five environments', 'Sheet 1, Q7', r`Classify each environment: Fully / Partially observable, Adversarial?, Deterministic / Stochastic, Discrete / Continuous, Single / Multi-agent.<br>Poker Game, Image Analysis System, Interactive English Tutor, Weather Forecasting System, Traffic Control System.`, r`
|| Environment:5 | Classification:7
| Poker Game | Partially observable<br>Adversarial: yes<br>Stochastic<br>Discrete<br>Multi-agent
? You cannot see the cards of the others. They play against you. The cards come by luck. The number of cards and moves is fixed. It is like Scrabble in the lecture table.
| Image Analysis System | Fully observable<br>Adversarial: no<br>Deterministic<br>Continuous<br>Single agent
? The whole image is given to the agent. Nobody plays against it. The same image and action give the same result. The colour and light values are continuous.
| Interactive English Tutor | Partially observable<br>Adversarial: no<br>Stochastic<br>Discrete<br>Multi-agent
? The tutor cannot see what the student has in mind. Nobody knows what the student will answer. Words and exercises can be counted. The student is the second agent, and both want the same goal.
| Weather Forecasting System | Partially observable<br>Adversarial: no<br>Stochastic<br>Continuous<br>Single agent
? The sensors do not measure every place. Weather is not certain. Temperature and wind can be any number.
| Traffic Control System | Partially observable<br>Adversarial: no<br>Stochastic<br>Continuous<br>Multi-agent (cooperative)
? The cameras do not see every car. Drivers are hard to predict. Speed and time are continuous. There are many drivers and signals, and they work together so the traffic moves.
<b>From your files:</b> only “weather is stochastic” (Sheet 2, Q8). <b>Reasoned from the definitions:</b> all the other words. The lecture table has no answer for these five, so write the short reason next to each one.
! Only poker is adversarial. Only image analysis is fully observable and deterministic. Poker, tutor and traffic are multi-agent.`),
pr('s1-8', 'Vacuum-cleaning robot', 'Sheet 1, Q8', r`A vacuum-cleaning robot operates in a room divided into a grid of squares. It can detect whether its current square is dirty, and no other agents are present. Classify the environment: Fully / Partially observable, Adversarial?, Deterministic / Stochastic, Discrete / Continuous, Single / Multi-agent, Dynamic / Static.`, r`
% vac:A,dA,dB;;It senses A only, not B
|| Property:4 | Answer:4
| Observable | Partially
? The question says it can detect only its <b>current</b> square. It does not know if the other squares are dirty.
| Adversarial? | No
? The question says no other agents are present, so nobody works against it.
| Deterministic / Stochastic | Stochastic
? This is the word of Sheet 2, Q9 for the vacuum robot. The result of an action is not sure: Suck can fail to clean the square.
| Discrete / Continuous | Discrete
? The room is divided into a grid, so the number of squares is fixed.
| Single / Multi-agent | Single
| Dynamic / Static | Static
? Nothing changes while it thinks, because no other agent is there to make new dirt.
! Partially observable, not adversarial, stochastic, discrete, single agent, static.
<b>Two files do not agree:</b> in the graph of Lecture 4 (slide 24) each action has one sure result, and that is deterministic.
? The question does not say if Suck always works. So write your reason next to the word, and ask the doctor which word is wanted.
<b>From the question:</b> partially, discrete, single, not adversarial. <b>From Sheet 2, Q9:</b> stochastic. <b>Reasoned:</b> static.`),
r`<h2>Exercises of Lecture 2</h2>`,
pr('e-taxi', 'Taxi: competitive or cooperative?', 'Lecture 2, slides 31 and 34', r`Is the environment of an autonomous taxi driver a competitive multiagent environment or a cooperative multiagent environment?`, r`
It is multi-agent, because there are other drivers and pedestrians on the road.
|| Cooperative part:1 | Competitive part:1
| All the drivers want no accidents. Stopping and giving signals helps everybody. | Only one car can take a parking place or a customer.
! Both: partly cooperative (avoid accidents) and partly competitive (parking, customers).
? The lecture table says only “Multi”. The rest is reasoned from the meaning of the two words.`),
pr('e-34', 'Characterize four task environments', 'Lecture 2, slide 34', r`Characterize the following task environments: Poker Game, Medical Diagnosis, Image Analysis, Interactive English Tutor.`, r`
|| Environment:5 | Six properties:7
| Poker Game | Partially observable<br>Stochastic<br>Sequential<br>Static<br>Discrete<br>Multi-agent
? Hidden cards, cards come by luck, each bet changes the rest of the game, and the table waits for your move.
| Medical Diagnosis | Partially observable<br>Stochastic<br>Sequential<br>Dynamic<br>Continuous<br>Single agent
? The doctor cannot see everything in the body. A treatment may work or not. Each test changes the next step. The patient changes with time. Temperature and pressure can be any number.
| Image Analysis | Fully observable<br>Deterministic<br>Episodic<br>Static<br>Continuous<br>Single agent
? The whole image is there, and it does not change. One image has nothing to do with the next one, so it is episodic. Sheet 2, Q4 says this too.
| Interactive English Tutor | Partially observable<br>Stochastic<br>Sequential<br>Dynamic<br>Discrete<br>Multi-agent
? The mind of the student is hidden. The next lesson depends on the last one. The student changes while the tutor thinks.
The files give no model answer. These are reasoned from the definitions. The properties are the six rows of the table on slide 33.
<b>Image analysis, static or semi-dynamic?</b> The course textbook (chapter 2, not in your files) writes semi-dynamic. The image does not change, but a slow answer gets a lower score. If you write static, add “the image does not change”.
! Poker, Medical Diagnosis and English Tutor: partially observable, stochastic, sequential. Image Analysis: fully observable, deterministic, episodic.`),
pr('e-known', 'Known and fully observable', 'Lecture 2, slide 34', r`Is the distinction between known and unknown environments the same as the one between fully observable and partially observable?`, r`
No, they are different.
|| Known / Unknown:1 | Fully / Partially observable:1
| Does the agent know the <b>rules</b>? | Can the agent see the <b>complete state</b>?
? Slide 32 says that known is not a property of the environment. It is about the knowledge of the agent.
| Known but partially observable: poker. You know the rules, but you cannot see the cards of the others. | Unknown but fully observable: a new video game. You see the whole screen, but you do not know what the buttons do.
! No. Known is about the rules, observable is about the state. An environment can have one without the other.
? The slide gives no example. The two examples are reasoned.`),
pr('e-epi', 'Episodic is simpler', 'Lecture 2, slide 34', r`Describe briefly, while giving an example: “Episodic environments are much simpler than sequential environments because the agent does not need to think ahead.”`, r`
In an episodic environment each decision is alone. It does not change the next decisions.
Example: image classification. If one image gets a wrong class, the next image is not changed.
In a sequential environment each action changes what comes after it.
Example: chess. One bad move now can lose the game later, so the agent must think ahead.
! Episodic: choose the best action for now only (image classification). Sequential: think about the future too (chess).`),
pr('e-comm', 'Communication between agents', 'Lecture 2, slide 34', r`Describe briefly, while giving an example: “Communication often emerges as a rational behavior in multiagent environments.”`, r`
In a multi-agent environment the result for one agent depends on the actions of the others.
If agents tell each other what they will do, all of them can choose better actions.
Example: the taxi uses its signal and its horn. The other drivers know that it will turn, so there is no accident.
? Signal and horn are actuators of the taxi in the PEAS table of slide 19. Here their only job is to tell other agents something.
! Communication is rational because it increases the performance measure of the agent. Example: a taxi gives a signal before it turns, so the trip is safer.`),
r`<h2>Sheet 2</h2><p>The title of the sheet says “with Model Answers”, but the file has no answers. These answers are checked with the lecture.</p>`,
{ qz: 'mc', id: 'q2-mc', t: 'Choose', src: 'Sheet 2, Part A', list: [
  [r`In a fully observable environment, the agent:`, ['Has no access to the environment’s state', 'Can observe only part of the environment', 'Has complete access to the environment’s state', 'Acts randomly'], 2, 'Fully observable means the sensors see the complete state.'],
  [r`Self-driving car operates in which type of environment:`, ['Fully observable, deterministic, static', 'Partially observable, stochastic, dynamic', 'Fully observable, discrete, static', 'Single agent'], 1, 'This is the Autonomous Driving column of the lecture table.'],
  [r`A chess game is an example of:`, ['Fully observable, deterministic, discrete, competitive multi-agent environment', 'Partially observable, stochastic, continuous', 'Dynamic, cooperative', 'Episodic and stochastic'], 0, 'The board is seen, moves are fixed, and two players compete. The lecture is more exact and says strategic for chess.'],
  [r`Image classification system works in which environment:`, ['Episodic', 'Sequential', 'Dynamic', 'Multi-agent'], 0, 'One image has nothing to do with the next image.'],
  [r`In a dynamic environment:`, ['Environment never changes', 'Environment changes while agent acts', 'Time has no effect', 'Agent has full control'], 1, 'Dynamic means the world changes while the agent is thinking or acting.'],
  [r`Which environment type allows infinite possible actions or states:`, ['Discrete', 'Continuous', 'Static', 'Deterministic'], 1, 'Discrete has a fixed number. Continuous has no limit.'],
  [r`Factory robots working together represent:`, ['Competitive multi-agent environment', 'Cooperative multi-agent environment', 'Deterministic static environment', 'Stochastic episodic environment'], 1, 'Working together means cooperative.'],
  [r`Weather prediction environment is:`, ['Deterministic', 'Stochastic', 'Static', 'Discrete'], 1, 'The next state is not certain.'],
  [r`Vacuum cleaner robot (simple reflex) works in which environment:`, ['Single agent, partially observable, stochastic', 'Multi-agent, fully observable, deterministic', 'Competitive, dynamic', 'Continuous'], 0, 'It is alone and sees only its own square, so b and c are wrong. The squares can be counted, so d is wrong. (The graph of Lecture 4 is deterministic, see Sheet 1, Q8.)'],
  [r`Car racing game (AI vs human) is an example of:`, ['Cooperative multi-agent', 'Competitive multi-agent', 'Static', 'Episodic'], 1, 'Each one wants to win against the other.']] },
{ qz: 'tf', id: 'q2-tf', t: 'True or false', src: 'Sheet 2, Part B', list: [
  [r`Fully observable means the agent sees the entire state of the environment.`, 1],
  [r`Chess is a stochastic environment.`, 0, 'Chess is deterministic. There is no luck in it. The lecture calls it strategic.'],
  [r`Image classification is sequential.`, 0, 'It is episodic. Each image is alone.'],
  [r`Self-driving car is dynamic and partially observable.`, 1],
  [r`Cooperative agents compete with each other to win.`, 0, 'Cooperative agents work together. Competitive agents compete.'],
  [r`Deterministic environments have predictable results.`, 1],
  [r`A single-agent environment involves multiple agents interacting.`, 0, 'It has only one agent. Many agents is multi-agent.'],
  [r`A continuous environment has unlimited states or actions.`, 1],
  [r`Static environments do not change while the agent decides.`, 1],
  [r`In a competitive environment, agents share the same goal.`, 0, 'Each one wants to win. Agents share the same goal in a cooperative environment.']] },
{ qz: 'fill', id: 'd-env', def: 1, t: 'Definitions', src: 'Lecture 2', list: [
  [r`<b>Fully</b> and <b>partially observable</b>`, r`Fully: the sensors give access to the complete state of the environment.<br>Partially: they see only a part of it.`],
  [r`<b>Deterministic</b> and <b>stochastic</b>`, r`Deterministic: the next state is completely determined by the current state and the action (one next state).<br>Stochastic: there is a distribution over many possible next states.`],
  [r`<b>Strategic</b>`, r`The environment is deterministic except for the actions of other agents.`],
  [r`<b>Episodic</b> and <b>sequential</b>`, r`Episodic: the experience is divided into unconnected single decisions.<br>Sequential: a connected sequence of observations and actions.`],
  [r`<b>Static</b> and <b>dynamic</b>`, r`Static: the world does not change while the agent is thinking.<br>Dynamic: it changes.`],
  [r`<b>Semi-dynamic</b>`, r`The environment does not change with the passage of time, but the performance score of the agent does.`],
  [r`<b>Discrete</b> and <b>continuous</b>`, r`Discrete: a fixed number of distinct percepts, actions and states.<br>Continuous: the values of the state variables are continuous.`],
  [r`<b>Single-agent</b> and <b>multi-agent</b>`, r`Single: the agent operates by itself.<br>Multi: there are other agents, competitive or cooperative.`],
  [r`<b>Known</b> and <b>unknown</b>`, r`Known: the agent knows the rules (the transition model and the rewards).<br>Unknown: it does not know them.`]] }
] });
FORMULAS.push(['env', 'Environment types', r`<p><b>Sees all?</b> fully / partially observable. <b>Next state sure?</b> deterministic / stochastic. <b>Decisions unconnected?</b> episodic / sequential.</p>
<p><b>World waits?</b> static / dynamic. <b>Fixed number?</b> discrete / continuous. <b>Alone?</b> single / multi. <b>Rules known?</b> known / unknown.</p>
<p><b>Strategic:</b> only the other agents are not sure (chess). <b>Semi-dynamic:</b> only the score changes with time (chess with a clock).</p>
<p><b>Driving:</b> partially, stochastic, sequential, dynamic, continuous, multi. <b>Scrabble:</b> partially, stochastic, sequential, static, discrete, multi. <b>Word jumble:</b> fully, deterministic, episodic, static, discrete, single.</p>`]);
FIXES.push(
  ['env', 'Sheet 2, title', r`“Practice Questions with Model Answers”`, r`The file has no answers. The answers in this book are solved from the lecture.`],
  ['env', 'Sheet 2, Part A, Q9', r`The only possible answer says that the vacuum robot is stochastic.`, r`The graph in Lecture 4, slide 24 gives one result for each action, so there it is deterministic. In Sheet 2 choose a), because b, c and d are clearly wrong. In Sheet 1, Q8 write stochastic with its reason, and ask the doctor.`],
  ['env', 'Sheet 2, Part A, Q3', r`Chess is deterministic.`, r`Slide 33 of Lecture 2 says strategic for chess: deterministic except for the other player. Answer a) is still the right choice.`]);

/* ------------------------------------------------------------------ Lecture 2: learning and data */
LESSONS.push({ id: 'ml', t: 'Learning and data', src: 'Lecture 2', body: [
r`<p class="lead">Know what is inside what, learn the map of machine learning, and match each application to its approach.</p>
<div class="rule"><h3>AI, machine learning, deep learning</h3><figure>${NEST}<figcaption>Deep Learning is a part of Machine Learning, which is a part of AI.</figcaption></figure>
<table class="tb"><tbody>
<tr><td><b>Artificial Intelligence</b></td><td>Engineering of making intelligent machines and programs</td></tr>
<tr><td><b>Machine Learning</b></td><td>Ability to learn without being explicitly programmed</td></tr>
<tr><td><b>Deep Learning</b></td><td>Learning based on deep neural network</td></tr></tbody></table></div>
<div class="rule"><h3>Machine learning approaches</h3><figure>${MAP}</figure>
<table class="tb"><thead><tr><th>Approach</th><th>Applications</th></tr></thead><tbody>
<tr><td><b>Supervised:</b> classifi&shy;cation</td><td>Image classification, identity fraud detection, diagnostics, customer retention</td></tr>
<tr><td><b>Supervised:</b> regression</td><td>Weather forecasting, market forecasting, estimating life expectancy, population growth prediction, advertising popularity prediction</td></tr>
<tr><td><b>Unsupervised:</b> clustering</td><td>Recommender systems, targeted marketing, customer segmentation</td></tr>
<tr><td><b>Unsupervised:</b> dimension&shy;ality reduction</td><td>Big data visualisation, meaningful compression, structure discovery, feature elicitation</td></tr>
<tr><td><b>Reinforce&shy;ment</b></td><td>Real-time decisions, robot navigation, game AI, skill acquisition, learning tasks</td></tr></tbody></table></div>
<div class="how"><h3>How to choose the approach</h3><p class="src">The lecture gives only the map. These four questions are not in your files, they help you to remember it.</p><ol>
<li>Does the answer come as a <b>number</b> (years, price, temperature)? Supervised, regression.</li>
<li>Does the answer come as a <b>class name</b> (cat, sick, fraud)? Supervised, classification.</li>
<li>Do we make <b>groups</b> with no names given before? Unsupervised, clustering.</li>
<li>Does it <b>try actions and get feedback</b>? Reinforcement.</li></ol></div>
<div class="rule"><h3>Names of the methods (slide 44)</h3><table class="tb"><thead><tr><th>Part of the map</th><th>Methods</th></tr></thead><tbody>
<tr><td>Classification</td><td>K-NN, Naive Bayes, SVM, Decision Trees, Logistic Regression</td></tr>
<tr><td>Regression</td><td>Linear, Polynomial, Ridge/Lasso</td></tr>
<tr><td>Clustering</td><td>K-Means, DBSCAN, Agglomerative, Mean-Shift, Fuzzy C-Means</td></tr>
<tr><td>Pattern search</td><td>Apriori, Euclat, FP-Growth</td></tr>
<tr><td>Dimension reduction</td><td>PCA, LSA, SVD, LDA, t-SNE</td></tr>
<tr><td>Reinforcement learning</td><td>Q-Learning, SARSA, Deep Q-Network (DQN), A3C, Genetic Algorithm</td></tr>
<tr><td>Ensemble methods</td><td>Stacking, Bagging (Random Forest), Boosting (AdaBoost, XGBoost, LightGBM, CatBoost)</td></tr>
<tr><td>Neural nets and deep learning</td><td>CNN, RNN (LSTM, GRU, LSM), GAN, Autoencoders, Perceptrons (MLP)</td></tr></tbody></table></div>
<div class="rule"><h3>Why data science?</h3><ul>
<li>Engineering and computer science gave us cars, airplanes, computers and the internet. These solutions come mostly from <b>theory</b> (deductive).</li>
<li>Other questions need <b>data</b> (empirical). Does fertilizer increase crop yields? Does Streptomycin cure Tuberculosis? Does smoking cause lung-cancer?</li></ul>
<table class="tb"><thead><tr><th>Question</th><th>Data to collect and analyse</th></tr></thead><tbody>
<tr><td>Fertilizer</td><td>Agricultural experimental data</td></tr><tr><td>Streptomycin</td><td>Randomized trials data</td></tr><tr><td>Smoking</td><td>Observational studies data</td></tr></tbody></table>
<p><b>Success stories:</b> MoneyBall (from 2001 the Oakland A's picked players that scouts thought were no good, but the data said otherwise) and poverty mapping (finding poor villages from the roofs in satellite images, to send them money).</p></div>
<div class="warn"><b>Careful.</b> Machine learning <b>predicts</b> with things already known. Data mining <b>discovers</b> things that nobody knew. This is the word the doctor wants in the comparison.</div>
<h2>Exercises of Lecture 2</h2>`,
pr('m-def', 'Define three terms', 'Lecture 2, slide 58', r`Define the following terms: (1) Data Science, (2) Learning Agents, (3) Machine Learning.`, r`
<b>(1) Data Science:</b> the science which uses computer science, statistics, machine learning, visualization and human-computer interactions to collect, clean, integrate, analyse, visualize and interact with data, to create data products.
<b>(2) Learning Agents:</b> agents that can change themselves from training examples, or from positive or negative feedback, so the average utility of their actions grows over time.
<b>(3) Machine Learning:</b> the ability to learn without being explicitly programmed. It focuses on prediction, based on known properties learned from the training data.
! Data science: from data to data products. Learning agent: changes itself and gets better. Machine learning: learns from training data to predict.`),
pr('m-5v', 'The 5 Vs of big data', 'Lecture 2, slide 58', r`What are the characteristics of Big data (the 5 Vs)? Describe briefly.`, r`
|| V:3 | Meaning:7
| Volume | The vast amounts of data generated every second
| Velocity | The speed at which new data is generated and moves around
| Variety | The different types of data (tables, photos, video, social media)
? 80% of the world's data is unstructured. This means it cannot easily be put into tables.
| Veracity | The messiness or trustworthiness of the data
? Can we believe this data? With big data the quality and accuracy are less controllable.
| Value | Big data is useless unless we can turn it into value
! Volume (how much), Velocity (how fast), Variety (which types), Veracity (can we trust it), Value (is it useful).
? The lecture says three more were added later: Visualization, Virality, Viscosity. Then they are the Eight Vs. The question wants only five.`),
pr('m-dm', 'Machine learning and data mining', 'Lecture 2, slide 58', r`Compare between Machine Learning and Data-mining.`, r`
|| Machine Learning:1 | Data Mining:1
| Focuses on <b>prediction</b>. | Focuses on <b>discovery</b>.
| Uses <b>known</b> properties, learned from the training data. | Finds properties that were <b>unknown</b> before.
| Performance = the ability to reproduce known knowledge. | Key task = the discovery of previously unknown knowledge.
? In machine learning the right answers are known, so we can check the result with them. In data mining nobody has the answers before.
| | It is the analysis step of Knowledge Discovery in Databases (KDD).
<b>The same in both:</b> they often employ the same methods and overlap significantly.
! Machine learning predicts using known properties. Data mining discovers unknown properties.`),
pr('m-dl', 'Machine learning and deep learning', 'Lecture 2, slide 58', r`Compare between Machine Learning and Deep Learning.`, r`
${NEST}
|| Machine Learning:1 | Deep Learning:1
| A part of AI. | A part of Machine Learning.
| Ability to learn without being explicitly programmed. | Learning based on deep neural network.
| Input, then Feature extraction, then Classification, then Output. | Input, then Feature extraction + Classification together, then Output.
? In the picture of slide 42 a person sits at the feature extraction step of machine learning. In deep learning the network does this step by itself.
| Two separate steps. | One network with many layers.
! Deep learning is a part of machine learning. In machine learning the features are extracted in a separate step, in deep learning the network extracts them itself.`),
pr('m-sup', 'Supervised learning model', 'Lecture 2, slides 43 and 58', r`Draw a block diagram that describes a generic Supervised Machine Learning model.`, r`
${SUP}
<b>Upper part, training:</b> the training data becomes feature vectors. The feature vectors and the labels go into the algorithm.
? The labels are the right answers. They are the reason for the name supervised: the algorithm is told the right answer for each example.
The result of the training is the predictive model.
<b>Lower part, using it:</b> the new data becomes one feature vector and goes into the predictive model.
? The new data has no label. The label is what we want to find.
! Training data + labels, then algorithm, then predictive model. New data, then predictive model, then expected label.`),
pr('m-app', 'Which approach for each application?', 'Lecture 2, slides 45 and 58', r`Which Machine Learning approach is employed when realizing each of the following applications? Estimating life expectancy, customer segmentation, robot navigation, recommender systems, market or weather forecasting, medical image classification.`, r`
|| Application:5 | Approach:6
| Estimating life expectancy | Supervised, regression
? The answer is a number: years of life.
| Customer segmentation | Unsupervised, clustering
? Segmentation means making groups of customers. The groups have no names before we start.
| Robot navigation | Reinforcement learning
? The robot tries moves and gets good or bad feedback.
| Recommender systems | Unsupervised, clustering
? It puts similar people together, then recommends what the group likes.
| Market or weather forecasting | Supervised, regression
? The answer is a number again: a price or a temperature.
| Medical image classification | Supervised, classification
? The answer is a class, like sick or healthy. The map has “Image Classification” and “Diagnostics” here.
! Regression: life expectancy, market, weather. Classification: medical images. Clustering: segmentation, recommender. Reinforcement: robot navigation.
? The approach of each one is on the map of slide 45. The short reasons are explained here, they are not on the slide.`),
{ qz: 'fill', id: 'd-ml', def: 1, t: 'Definitions', src: 'Lecture 2', list: [
  [r`What is a <b>learning agent</b>?`, r`An agent that can change itself from training examples, or from positive or negative feedback, so that the average utility of its actions grows over time.`],
  [r`What is <b>Machine Learning</b>?`, r`The ability to learn without being explicitly programmed. It focuses on prediction, based on known properties learned from the training data.`],
  [r`What is <b>Deep Learning</b>?`, r`Learning based on deep neural network. It is a part of Machine Learning, which is a part of AI.`],
  [r`What is <b>Data Mining</b>?`, r`The discovery of (previously) unknown properties in the data. It is the analysis step of Knowledge Discovery in Databases.`],
  [r`What is <b>Data Science</b>?`, r`The science which uses computer science, statistics, machine learning, visualization and human-computer interactions to collect, clean, integrate, analyse, visualize and interact with data to create data products.`],
  [r`Data science = ?`, r`statistics + data processing + machine learning + scientific inquiry + visualization + business analytics + big data + …`],
  [r`What are the <b>5 Vs</b> of big data?`, r`Volume, Velocity, Variety, Veracity, Value.`],
  [r`<b>Volume</b> and <b>Velocity</b>`, r`Volume: the vast amounts of data generated every second.<br>Velocity: the speed at which new data is generated and moves around.`],
  [r`<b>Variety</b>, <b>Veracity</b> and <b>Value</b>`, r`Variety: the different types of data.<br>Veracity: the messiness or trustworthiness of the data.<br>Value: the data is useless unless we turn it into value.`],
  [r`<b>Deductive</b> and <b>empirical</b> solutions`, r`Deductive: deduced mostly from theory.<br>Empirical: deduced mostly from data.`]] }
] });
FORMULAS.push(['ml', 'Learning and data', r`<p>Deep Learning is a part of Machine Learning, which is a part of AI.</p>
<p><b>Classification:</b> images, fraud, diagnostics, customer retention. <b>Regression:</b> life expectancy, weather, market, population. <b>Clustering:</b> recommender, targeted marketing, customer segmentation. <b>Reinforcement:</b> robot navigation, game AI, real-time decisions.</p>
<p><b>Machine learning</b> = prediction from known properties. <b>Data mining</b> = discovery of unknown properties.</p>
<p><b>5 Vs:</b> Volume, Velocity, Variety, Veracity, Value.</p>
<p><b>Supervised model:</b> training data to feature vectors, with labels, to the algorithm, to the predictive model. New data to feature vector, to the predictive model, to the expected label.</p>`]);
}
