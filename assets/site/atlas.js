(window.AppStudies||={}).atlas=(()=>{
const __AT={"map":{"gap":{"h":"The Gap","p":"Your user sees a difference between what is and what could be.","m":"11 min","b":[],"l":["mediation","behaviour"],"c":"The bedrock"},"capacity":{"h":"Bounded Capacity","p":"People have only so much time, attention and patience.","m":"13 min","b":[],"l":["cost","mapping","structure"],"c":"The bedrock"},"opacity":{"h":"Opacity","p":"People can’t see what a system is doing unless it shows them.","m":"12 min","b":[],"l":["models","feedback"],"c":"The bedrock"},"variance":{"h":"Variance","p":"The same interface meets people in very different situations.","m":"12 min","b":[],"l":["models","range","evidence"],"c":"The bedrock"},"constraint":{"h":"Constraint","p":"Every solution spends a limited resource.","m":"10 min","b":[],"l":["mediation","tradeoff"],"c":"The bedrock"},"mediation":{"h":"Mediation","p":"Tools determine which actions are easy, difficult or impossible.","m":"12 min","b":["gap","constraint"],"l":["cost","signifiers"],"c":"Tools and intentions"},"cost":{"h":"Cost of Action","p":"Small demands add up between an intention and an outcome.","m":"14 min","b":["capacity","mediation"],"l":["friction","behaviour","error"],"c":"Tools and intentions"},"models":{"h":"Mental Models","p":"People act on their own theory of how a product works.","m":"14 min","b":["opacity","variance"],"l":["signifiers","feedback","mapping","structure","error"],"c":"Tools and intentions"},"tradeoff":{"h":"Trade-off","p":"A design decision usually exchanges one benefit for another.","m":"11 min","b":["constraint"],"l":["friction","loop"],"c":"Tools and intentions"},"signifiers":{"h":"Signifiers","p":"A visible clue tells you what you can do.","m":"12 min","b":["models","mediation"],"l":["error","range"],"c":"A conversation"},"feedback":{"h":"Feedback","p":"How does someone know their action worked?","m":"12 min","b":["opacity","models"],"l":["error","trust","range","flows"],"c":"A conversation"},"mapping":{"h":"Mapping","p":"A control’s position can show what it acts on.","m":"11 min","b":["models","capacity"],"l":["error","flows"],"c":"A conversation"},"structure":{"h":"Structure","p":"Grouping helps people find things without carrying the whole system in memory.","m":"12 min","b":["capacity","models"],"l":["flows"],"c":"A conversation"},"friction":{"h":"Friction","p":"Each extra step costs effort. Sometimes it buys protection.","m":"12 min","b":["cost","tradeoff"],"l":["behaviour"],"c":"What makes us act"},"behaviour":{"h":"Behaviour","p":"A person acts when value, ability and timing come together.","m":"12 min","b":["cost","gap","friction"],"l":["manipulation","evidence","outcomes"],"c":"What makes us act"},"error":{"h":"Error","p":"What people intended and what happened can come apart.","m":"13 min","b":["models","signifiers","feedback","mapping","cost"],"l":["trust","flows"],"c":"When things go wrong"},"range":{"h":"Designing for the Range","p":"Account for the limits people encounter across different contexts.","m":"12 min","b":["variance","signifiers","feedback"],"l":["outcomes"],"c":"When things go wrong"},"trust":{"h":"Trust","p":"Trust grows when a system repeatedly does what it led you to expect.","m":"11 min","b":["feedback","error"],"l":["manipulation","outcomes"],"c":"The relationship"},"manipulation":{"h":"Manipulation","p":"The same design choices can help a decision or exploit it.","m":"12 min","b":["behaviour","trust"],"l":["outcomes"],"c":"The relationship"},"flows":{"h":"Flows & States","p":"A product is a sequence of states, including the awkward ones.","m":"12 min","b":["feedback","mapping","structure","error"],"l":["outcomes"],"c":"The relationship"},"evidence":{"h":"Evidence","p":"How would you tell whether a design helped?","m":"13 min","b":["variance","behaviour"],"l":["loop"],"c":"What changed?"},"outcomes":{"h":"Outcomes","p":"A useful design changes the situation that brought someone to it.","m":"11 min","b":["behaviour","trust","flows","range","manipulation"],"l":["loop"],"c":"What changed?"},"loop":{"h":"The Design Loop","p":"Each outcome gives you evidence for the next decision.","m":"12 min","b":["outcomes","evidence","tradeoff"],"l":["gap"],"c":"Closing the loop"}},"books":[{"n":"Design","q":"Why does anyone need design at all?","m":23,"c":"#f15b32","l":[["History of Design","What connects a stone tool to an AI agent?","Compare the decisions inside tools, cities, books and interfaces across 3.3 million years."],["History of Art","Which side of the window are you on?","Find a flash of red in Monet’s snow. Follow the curtains to work out where the painting puts you."],["Product Design","Why does a booking form need a confirmation step?","Compare the cost of a second click with the cost of booking the wrong day."],["Design Research","What can you learn by watching someone book an appointment?","Watch for the moment they leave the form. What did they need to check?"],["Product Thinking","What would change if an invoice were easier to pay?","Think about who saves time and who actually receives money sooner."],["Visual Form","How do you know which words belong together?","Keep the words fixed. Move the space between them and see what groups change."],["Colour","Can the same grey look like two different shades?","Place the grey on two backgrounds, then cover the backgrounds."],["Typography","What makes a line of type easy to read?","Read the same paragraph in a narrow column and a very wide one. Watch your eyes return to the start of each line."],["Information Design","Can two charts tell different stories with the same data?","Keep the numbers fixed and move the bottom of the vertical axis."],["Words","How much can one word change a decision?","Compare “Delete” with “Delete permanently”. What changes about your expectation?"],["Information Architecture","Where would you look for coconut milk in a grocery app?","Try searching under dairy, cooking ingredients and drinks. Which shelf matches what you plan to make?"],["Interaction and Motion","What makes a tap feel instant?","Separate the first visual response from the time it takes to finish the action."],["Persuasion and Dark Patterns","When does a free trial stop feeling free?","Compare the effort it takes to start the trial with what it takes to leave."],["Sound and Sonic Design","How should a quiet scooter sound?","Think about what a pedestrian needs to hear before deciding to cross."],["Brand and Identity","What makes a packet recognisable from across a shop?","Picture the packet too far away to read. What would still give it away?"],["Game Design","What makes a choice in a game interesting?","Imagine one move that is always best. What decision would be left?"],["Aesthetics and Taste","Why do some objects grow on us?","Compare your first reaction to an unfamiliar song with your tenth listen."],["Design Systems","What should two buttons have in common?","Look at what each button promises and what happens when you press it."],["Design Systems in Practice","Who decides when a shared button changes?","Trace what a change in one component would do to every screen that uses it."],["Designing B2B SaaS","What happens when the buyer and the user want different things?","List what each person has to do and what each person risks."],["AI Products","How do you design for an uncertain answer?","What would let someone check the answer before acting on it?"],["Designing With AI","How do you choose between six hundred designs?","Pick the decision that matters most. Which three examples would test it?"],["Designing Agents","Which decisions should an agent make on its own?","Separate actions a person can easily undo from those they cannot."]]},{"n":"AI","q":"How can a machine learn from examples?","m":3,"c":"#234dce","l":[["Machine Learning","How would you teach a machine to sort waste?","Find two objects that look similar but belong in different bins. Which feature tells them apart?"],["Neural Networks","What can a single artificial neuron learn?","Imagine drawing a single straight boundary between two groups of points."],["Language Models","How can predicting the next word produce a story?","Complete a sentence one word at a time. Each addition changes what can plausibly follow."]]},{"n":"Physics","q":"What is the world made of?","m":2,"c":"#f2c248","l":[["Quantum Mechanics","What happens when light arrives one photon at a time?","Imagine recording the position of each arrival and then looking at a thousand arrivals together."],["The Standard Model","What is inside a proton?","Start with what a collision can tell you about the structure of the things that collide."]]},{"n":"Indian Knowledge","q":"How did India’s knowledge traditions reason from first principles?","m":7,"c":"#005348","l":[["Pāṇini’s Grammar","Can a small set of rules generate a language?","Choose one ending you can attach to many words. How many examples does a single rule replace?"],["Nyāya","When does a clue count as evidence?","Ask whether a different cause could leave the very same clue."],["Darśanas","What changes when you notice a thought?","Distinguish the thought you notice from the act of noticing it."],["Arthaśāstra","Why would a ruler need reliable information?","Consider two advisers who benefit from different outcomes. How could their accounts be checked?"],["Indian Mathematics","How far can you count with ten symbols?","Write 9, 90 and 900. What information does position carry?"],["Jyotiṣa","How do you make a calendar from the sky?","Watch where a shadow falls at noon across a year. What repeats?"],["Rāga and Tāla","How do you know when a rhythm comes home?","Keep tapping the pulse through a pause. What tells you when to come back in?"]]},{"n":"Reality","q":"How does the material world work, from what you can see down?","m":3,"c":"#1f2325","l":[["Building a Body","How does one cell become a body?","Start with a cell dividing. What would make the two descendants take different paths?"],["The Heartbeat","What sets the rhythm of your heartbeat?","Separate the signal that starts each beat from the muscle that contracts."],["Sunlight","How does sunlight end up in your breakfast?","Follow the energy in a grain of rice back to the leaf that captured it."]]},{"n":"Mind","q":"How does a brain make a world?","m":11,"c":"#b9acf2","l":[["Perception","How much of what you see comes from context?","Hide the surroundings of a shape. What about its appearance changes?"],["Attention","Why can’t you notice everything at once?","Read a sentence while trying to count each letter. What happens to its meaning?"],["Memory","Why does testing yourself help you remember?","Compare recognising an answer on the page with producing it from memory."],["Learning and Habit","When does an action become a habit?","Notice what happens just before a familiar action. Is the same cue always there?"],["Metacognition","How do you know when you’re wrong?","Three answers and time to check just one. Which answer would you check first?"],["Executive Control","Why do you follow a rule you know has changed?","A customer cancels just as the phone rings. What will you do first when you return?"],["Neuroplasticity","What stays after practice?","Learn four printing marks. Check them later, reverse the task and see which claims would need a measurement of the brain."],["Decisions","Which Saturday job would you take?","Mira has four hours. Take ₹1,200 for sure or equal chances of ₹2,000 and ₹600. What would make you switch?"],["Cognitive Bias","Would you pick the same job twice?","Choose between Mira’s two jobs. A tick appears, a number slips into the margin and the pay is written another way. Test one change at a time."],["Emotion","What did Noor feel?","Behind a curtain and in a dark lane, her watch gives the same reading. Open the two scenes and check your interpretation against Noor’s words."],["Consciousness and Self","Who is doing the looking?","Look at a print twice and test who steers a dot. What could a record of the display tell someone about your experience?"]]},{"n":"Enterprise","q":"Why do capable people walk past a problem they could fix?","m":13,"c":"#a61f3c","l":[["Taking Action","Why do capable people wait?","Think of something broken that everyone near you can see. Who do you assume has reported it?"],["Finding Gaps","How do you spot a real problem?","Think of something near you held together with tape or a handwritten note. What does it tell you?"],["Making the Fix","How do you make something that works when you can’t know beforehand what will?","Think of something you made that nobody used. What could have told you sooner?"],["Selling","Why does someone say yes to you?","Think of the last thing you were glad you paid for. What made you say yes?"],["Money","How can a busy business run out of money?","Which day of the month is your tightest? What lands just before it?"],["Building a Company","How does one person’s fix keep working without them?","What would stop tomorrow if you did? Who’d notice first?"],["Getting Known","How does word reach someone you’ve never asked?","Where did the last person first hear? What brought them back?"],["Getting Things Through"],["Delivering Under Pressure"],["Making Effort Compound"],["Choosing What Matters"],["Figuring Anything Out"],["Deciding Under Uncertainty"]]},{"n":"Power and Institutions","q":"Who sets the terms when countries depend on each other?","m":4,"c":"#87d6cb","l":[["Geography and Power","Which country can afford to wait?","Two island countries share a shipping route. Close it, then give one country a second port."],["Alliances and Conflict","Whose safety does a promise change?","Cove offers an escort. Read the same pledge from three capitals, then test it against a rumour and a real obstruction."],["Who Makes the Rules?","Who can open the gate before the tide turns?","A port official refuses your ferry a berth. Read the charter, count five votes and file a challenge before the morning crossing closes."],["How the Past Persists","The duty is gone. Why does Westport still send cargo through the old customs gate?","Start with your explanation. Open ten invented records from 1884 to 2024 and see how much of your account survives."]]},{"n":"Economics and Strategy","q":"How do everyday choices connect a household to a market?","m":5,"c":"#c6dc79","l":[["Living on Uneven Income","Will the money last until payday?","Give two families the same yearly pay. Delay one deposit and find the first bill each family cannot cover."],["Borrowing and Compounding","Which loan costs less when one promises a smaller monthly payment?","Tara and Nikhil need a fridge. Compare two offers for ₹30,000 and see what remains when Isha’s family pays the next bill."],["Saving, Insurance and Investing","Which risks can a household absorb, share or spread over time?","Divide ₹24,000 between a reserve, theft cover and Isha’s course. What can the family pay when a claim arrives late?"],["Prices and Incentives","Twelve people want eight seats on the last bus home. Who gets on?","Set the fare and try three ways of handing out tickets. Come back tomorrow to see who arrives earlier and whether the operator hires a bigger bus."],["Games and Cooperation","Will you honour the other operator’s ticket?","Each bus has one spare seat. Make a choice before the other driver reports, then test what happens the night after a refusal."]]},{"n":"Reasoning","q":"What evidence would change your mind?","m":3,"c":"#492567","l":[["What Caused What?","Did the money class help?","Students who finished an optional class scored 18 points higher. Would you credit the class? Examine the school records and test a second explanation."],["Thinking in Systems","Twice as many lifts get repaired. Do more jobs close?","Run the lift repair desk for twelve buildings. Follow each job to inspection and test a staffing rule when reports arrive two days late."],["Arguments and Evidence","Asha submitted a portfolio. Did she finish the workshop?","The school says every pupil who finished submitted one. Build a class register, change one premise and decide whose name belongs in the newsletter."]]},{"n":"People and Relationships","q":"How can two people hear the same words and make different plans?","m":1,"c":"#10394b","l":[["Being Understood","Who agreed to collect the projector by Friday?","Hear three lines after film club. Choose a name, open two calendars and try a different line with the same listener."]]}],"links":{"12":["Can a machine predict a quantum outcome?","A model can learn the distribution of outcomes across many trials. Even an accurate distribution can leave the next individual measurement uncertain."],"13":["Can rules and examples teach the same grammar?","A grammar can express the rules for forming words explicitly. A language model learns patterns from examples. Try a word neither has seen before and compare their predictions."],"14":["How could a machine recognise a heartbeat?","A pulse has a shape and a rhythm. A model can use repeated examples to learn which parts of the signal recur even as the spacing between beats changes."],"15":["What does it mean to learn from a mistake?","Compare what you expected with what happened. A learning algorithm can use the difference to adjust its parameters. A person can use it to rethink an assumption."],"16":["How do you learn from a wrong guess?","A model makes a prediction, measures the error and adjusts. You can do the same. Write down what you expect before you try something, then compare it with what happened."],"17":["Can ship tracks tell us what a country wants?","A model can recognise a change in traffic. A claim about intent needs evidence that distinguishes a policy decision from weather, maintenance or a change in demand."],"18":["Which payday should test a forecast?","Try a model trained on a busy season against the next quiet month. What would the household commit to if it trusted the estimate?"],"19":["Who should get an invitation?","A model predicts who will finish a course. Choosing whom to invite takes another prediction. Whose chances of finishing would the invitation change?"],"23":["What makes a string sing two notes at once?","A string can vibrate along its whole length and in shorter sections at the same time. Those patterns help explain why the same note sounds different on different instruments."],"24":["Where does sunlight get its energy?","When hydrogen nuclei fuse into helium, a small difference in mass becomes energy. That energy makes its way out of the Sun and much of it escapes as light."],"25":["Is colour a property of light?","Light has a spectrum. Colour is what you perceive after your visual system compares signals from the eye. Two different spectra can look identical."],"26":["Can one try tell you the odds?","A single particle lands in one place and says little about the pattern. Send thousands and the pattern appears. One yes or one no tells you just as little about your idea."],"27":["Where does a measurement end?","A detector records a trace. A port records a crossing. In either field, explaining the trace takes a model and a way to check competing explanations."],"28":["What does a reading tell you?","A lab instrument records a particular quantity at a particular time. Ask the same questions of a bank balance. Which events between readings could you have missed?"],"29":["When do two accounts disagree?","Two theories can agree on one measurement. To learn which better describes an experiment, look for a second setting where their predictions differ."],"34":["How does the Moon become a calendar?","The Moon reflects sunlight. As its position changes, we see different fractions of the lit half. A cycle of phases provides a repeatable way to mark time."],"35":["How do you hear a beat in silence?","A recurring pattern sets up a prediction. Leave a beat silent and its place in the cycle can still be felt. Try tapping the pulse through a pause in a familiar song."],"36":["Who does the work that belongs to everyone?","The Arthaśāstra has a rule for people who skip a shared building job: they still send workers and pay their part, and get no claim to the profit. Shared work gets done when it is clear whose job it is."],"37":["Would you send this cargo by road or by water?","Book VII of the Arthaśāstra stages a disagreement about the cost and reliability of trade routes. Try the same comparison with a modern cargo deadline."],"38":["When can a treasury spend the harvest?","A ruler can count on a share of the harvest and still need grain today. Compare the timing of receipts and obligations in a treasury and a household."],"39":["What else comes with the sign?","Nyāya asks whether a sign depends on a hidden condition. If students with a workbook also join an optional class, what would distinguish practice from teaching?"],"45":["Why do you stop noticing your heartbeat?","Your heart keeps sending signals, but those signals rarely occupy your attention. Bring your attention to your pulse and something that was present all along becomes noticeable."],"46":["What happens when every step waits for the last?","In a heart, each cell sets off the next, so one small signal becomes a beat. A person who starts something can set others moving in the same way."],"47":["Can two ports count on the same hours of daylight?","Imagine a ferry licensed to dock only in daylight. The season and the port’s latitude change which departures can reach the far side before sunset."],"48":["Can daylight change a payday?","Imagine a guide paid per trip who only takes visitors out in daylight. Vary the season and latitude. Which months can fit an extra trip before sunset?"],"49":["What made the pulse quicken?","A runner’s heart beats faster on a hot climb. Heat and effort changed together. Which second run would help separate their contributions?"],"56":["Why is starting harder than carrying on?","Effort is felt now and its reward arrives later, so a brain keeps choosing tomorrow. A first step that takes two minutes gives it less to put off."],"57":["How certain are you that a port is open?","Try committing to an answer before you see the permit, timetable and capacity. Which of those records would be most likely to change your mind?"],"58":["How good is your guess about next month?","Write down which bill you expect a family to miss and how sure you feel. Check each date, then name the fact that most changed your estimate."],"59":["What would make you reconsider?","Write down your verdict about the class before seeing the register. Which new record changed your judgement, and did it also change how sure you felt?"],"67":["What is another way out worth?","An alternative can be worth paying for even when it is rarely used. Compare the cost of reserving space with the losses it could prevent during a closure."],"68":["Whose money is it?","A customer pays a shop. The shop pays its suppliers and transfers a wage to its owner. Which entry belongs on the owner’s household calendar?"],"69":["Which trial is worth paying for?","An extra week of observation may leave two stories tied. Ask whether a different comparison could change the decision before spending the week."],"78":["When does a shipping delay reach home?","A carrier gets paid on delivery. A closed crossing delays the delivery, then the pay. Compare the cargo held in reserve at the port with the cash available at home."],"79":["Did the new port relieve the shortage?","The port opened just as demand fell. Replay the crossing with the same demand on both routes. Which real records could test the answer?"],"89":["Which change kept the rent paid?","One household moved a bill and received a payment early. Try each change alone in the calendar. Which one would have covered the rent by itself?"],"110":["Did anyone volunteer to take the notes?","Jo says “I can share the notes”. A language model summarises the meeting with “Jo will take notes”. Which parts of that sentence should the chair check with Jo?"],"210":["Which detector clicked?","Two students face each other across a single-photon experiment. One records “left”, the other “right”. Label the detectors A and B and have each student point. They may be reporting the very same click."],"310":["Who saw the doors close?","“The hall is shut” could come from a caretaker at the door or a friend reading last week’s timetable. Nyāya asks what makes a speaker a reliable witness. Ask how they know."],"410":["Does a tree grow out of sunlight?","Ask two friends what a tree grows from. One says “sunlight”, the other “air”. Light supplies energy. Carbon dioxide in the air supplies the carbon in the wood. What question did each friend hear?"],"510":["Did everyone hear the new platform number?","One friend checks the tickets while another listens for announcements. Both heard the chime. Ask each which platform they are heading for before you split up."],"610":["Who has the keys at six?","The organiser has booked the hall. The first volunteer arrives at six. Ask each who will meet the caretaker, collect the keys and open up. Which handoff still needs an owner?"],"710":["Can the chair promise you a room?","The club chair says “Friday works”. The hall rules give the booking clerk the final say. Check what the chair meant to offer and who can actually confirm the reservation."],"810":["Why did both neighbours bring ladders?","Two neighbours need one ladder and one paint tin. Each would gladly swap if they knew what the other was bringing. Try one message that lets them coordinate before they leave home."],"910":["Does a name on the rota prove a promise?","Someone has written Lee’s name against Saturday. To infer a promise you need a reason to think only volunteers who agreed appear there. Could the organiser have drafted the rota before asking?"],"01":["How does a search box finish your thought?","A model ranks possible next words. The designer decides when a prediction is useful enough to interrupt you and how easily you can ignore it."],"02":["Why does a screen mix colours with light?","A display changes how much light its red, green and blue elements emit. Designers work with combinations of those intensities to create a much larger range of colours."],"03":["How can a few rules create endless layouts?","In a grammar, rules combine small units into larger expressions. A design system does something similar when it specifies which elements can sit inside a component and how they fit."],"04":["Why is a screen harder to read in sunlight?","Light reflected off the screen adds brightness to both dark and light areas. That reduces their contrast. A design that looked clear indoors may disappear outside."],"05":["Why does one button catch your eye?","Your eyes respond to differences. Put a red button among grey ones and it stands out. Put it among twenty other red buttons and that advantage disappears."],"06":["Who is the fix really for?","Watch someone live with a problem before you offer an answer. Designers do it to make something usable. Anyone starting something does it to make something wanted."],"07":["What does a line on a map promise?","A route drawn with a bold stroke can look dependable. Show how much freight it carries, who can use it and whether the two routes share a bridge."],"08":["What disappears in a monthly chart?","Plot the balance after every payment. Now keep only the last point of each month. A family that ran short on rent day can look secure in the second chart."],"09":["Did the redesign help?","The people who tried a new checkout finished faster. Before crediting the design, ask who tried it and which abandoned orders disappeared from the average."],"010":["What did you just cancel?","A booking screen asks whether to cancel a trip. One button says “Cancel”. Ask a traveller what they expect it to do. Try “Keep trip” and “Cancel trip” and ask again."]},"layers":[["Bedrock","Nothing in design causes these. Start here."],["Forces","What happens when intent meets an artifact."],["Prices and levers","The cost an artifact charges, and the levers a designer pulls against it."],["Where designs strain","Cost spent along a path, the gap between intent and effect, and the edges of the range."],["What emerges","Behaviour, trust and the states people move through. You don’t design these; they appear."],["Evidence and ethics","Finding out what a design does, and whether people would endorse it."],["Outcomes","The only honest measure: did the situation change?"],["The loop","Design as a control loop under constraint. Closes back into the gap."]],"graph":{"gap":[0,0,[],1],"capacity":[0,3,[],2],"opacity":[0,2,[],3],"variance":[0,4,[],4],"constraint":[0,1,[],5],"mediation":[1,2,["gap","constraint"],6],"cost":[2,0,["capacity","mediation"],7],"models":[1,3,["opacity","variance"],8],"tradeoff":[1,1,["constraint"],9],"signifiers":[2,2,["models","mediation"],10],"feedback":[2,1,["opacity","models"],11],"mapping":[2,3,["models","capacity"],12],"structure":[2,4,["capacity","models"],13],"friction":[3,1,["cost","tradeoff"],14],"behaviour":[4,2,["cost","gap","friction"],15],"error":[3,2,["models","signifiers","feedback","mapping","cost"],16],"trust":[4,1,["feedback","error"],18],"range":[3,3,["variance","signifiers","feedback"],17],"manipulation":[5,2,["behaviour","trust"],19],"flows":[4,3,["feedback","mapping","structure","error"],20],"evidence":[5,3,["variance","behaviour"],21],"outcomes":[6,2,["behaviour","trust","flows","range","manipulation"],22],"loop":[7,2,["outcomes","evidence","tradeoff"],23]}};
/* The Atlases: the app's own drawing code, copied from guide-art.js and tracks/pd/feedback.js. */
const AtlasArt=(()=>{const night=()=>true,HP=undefined;
  const rnd = (seed) => () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function print(c, amount) {
    let w = c.canvas.width,
      h = c.canvas.height,
      buf = c.getImageData(0, 0, w, h),
      a = buf.data,
      r = rnd(86);
    for (let j = 0; j < a.length; j += 4) {
      let d = (r() + r() - 1) * amount;
      a[j] += d;
      a[j + 1] += d;
      a[j + 2] += d;
    }
    c.putImageData(buf, 0, 0);
  }
  function circle(c, x, y, r, f) {
    c.fillStyle = f;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  function poly(c, pts, f) {
    c.fillStyle = f;
    c.beginPath();
    pts.forEach((p) => c.lineTo(...p));
    c.closePath();
    c.fill();
  }
  function plate(canvas, i, big) {
    const c = canvas.getContext("2d"),
      size = canvas.width,
      ink = night() ? "#251c18" : "#221e18",
      cream = night() ? "#fff4d5" : "#fff2d6",
      fill =
        i === 10
          ? night()
            ? "#ffa473"
            : "#ff9e70"
          : ["#ffbd81", "#c6b8f3", "#9eb9fc", "#98d5bc", "#f9d46c", "#ff9c9c", "#94cdda"][i % 7];
    c.save();
    c.scale(size / 300, size / 300);
    c.fillStyle = fill;
    c.fillRect(0, 0, 300, 300);
    c.translate(150, big ? 183 : 150);
    const p = Math.PI;
    const emblem = HP;
    if (emblem) {
      c.scale(3.65, 3.65);
      c.translate(-32, -32);
      const shape = new Path2D(emblem);
      c.lineJoin = c.lineCap = "round";
      c.lineWidth = 3.25;
      c.strokeStyle = ink;
      c.fillStyle = cream;
      c.fill(shape, "evenodd");
      c.stroke(shape);
    } else {
    if (i >= 8 && i !== 10) c.rotate(((Math.floor(i / 8) % 5) * p) / 12);
    if (big) c.scale(0.74, 0.74);
    switch (i === 2 ? 9 : i === 7 ? 8 : i % 8) {
      case 9:
        circle(c, 0, 0, 123, ink);
        circle(c, 0, 0, 76, fill);
        circle(c, -36, -36, 44, cream);
        break;
      case 8:
        for (let j = 0; j < 4; j++) {
          c.rotate(p / 2);
          c.fillStyle = j % 2 ? cream : ink;
          c.fillRect(0, -108, 107, 107);
        }
        circle(c, 0, 0, 43, fill);
        break;
      case 2:
        for (let j = 0; j < 11; j++) {
          c.strokeStyle = ink;
          c.lineWidth = 5;
          c.beginPath();
          c.arc(0, 0, 37 + j * 10, -p / 2, p / 2);
          c.stroke();
        }
        circle(c, -56, 0, 76, ink);
        circle(c, -56, 0, 43, cream);
        circle(c, 0, 0, 21, fill);
        break;
      case 0:
        circle(c, 0, 0, 122, ink);
        c.fillStyle = fill;
        c.fillRect(-16, -128, 32, 262);
        circle(c, 0, 0, 41, cream);
        break;
      case 1:
        for (let j = 0; j < 5; j++)
          for (let k = 0; k < 5; k++) circle(c, j * 49 - 98, k * 49 - 98, 22, j === 3 && k === 1 ? cream : ink);
        break;
      case 3:
        for (let j = 0; j < 15; j++) {
          c.rotate(p / 15);
          c.beginPath();
          c.ellipse(0, 0, 128, 52, 0, 0, p * 2);
          c.strokeStyle = ink;
          c.lineWidth = 3.5;
          c.stroke();
        }
        break;
      case 4:
        for (let j = 0; j < 6; j++) {
          c.fillStyle = j % 2 ? ink : cream;
          c.fillRect(-122 + 40 * j, 18 - j * 25, 40, 109 + j * 25);
        }
        break;
      case 5:
        for (let j = 0; j < 17; j++) {
          c.rotate((2 * p) / 17);
          c.fillStyle = ink;
          c.fillRect(-11, 20, 22, 111);
        }
        circle(c, 0, 0, 57, cream);
        break;
      case 6:
        circle(c, -40, -36, 95, ink);
        circle(c, 38, 42, 95, cream);
        circle(c, 0, 0, 41, fill);
        break;
      case 7:
        for (let j = 0; j < 8; j++) {
          c.rotate(0.1);
          c.fillStyle = j % 2 ? cream : ink;
          c.fillRect(-104 + j * 10, -104 + j * 10, 208 - j * 20, 208 - j * 20);
        }
        break;
    }
    }
    c.restore();
    print(c, big ? 39 : 22);
  }
  function random(seed) {
    return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  }
  function grain(c, strength, alpha = false) {
    const { width: w, height: h } = c.canvas,
      r = random(16),
      d = c.getImageData(0, 0, w, h),
      p = d.data;
    for (let j = 0; j < p.length; j += 4) {
      let n = (r() + r() - 1) * strength;
      for (let z = 0; z < 3; z++) p[j + z] = (alpha ? 147 : p[j + z]) + n;
      if (alpha) p[j + 3] = 104;
    }
    c.putImageData(d, 0, 0);
  }
  function toolkit(c) {
    function rect(x, y, w, h, color) {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    }
    function dot(x, y, r, color) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = color;
      c.fill();
    }
    function path(arr, color, weight) {
      c.beginPath();
      arr.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      if (weight) {
        c.lineWidth = weight;
        c.strokeStyle = color;
        c.stroke();
      } else {
        c.closePath();
        c.fillStyle = color;
        c.fill();
      }
    }
    function label(str, x, y, size, color) {
      c.fillStyle = color;
      c.font = "600 " + size + "px Arial";
      c.fillText(str, x, y);
    }
    return { rect, dot, path, label };
  }
  function car(c, x, y, scale, color, flip = false) {
    const { rect, dot, path } = toolkit(c),
      ink = "#202030",
      tire = "#1c1c23";
    c.save();
    c.translate(x, y);
    c.scale((flip ? -1 : 1) * scale, scale);
    c.beginPath();
    c.ellipse(135, 83, 134, 6.5, 0, 0, Math.PI * 2);
    c.fillStyle = "#21162460";
    c.fill();
    path(
      [
        [4, 43],
        [39, 35],
        [64, 9],
        [83, 5],
        [156, 5],
        [200, 34],
        [251, 42],
        [265, 54],
        [266, 70],
        [257, 74],
        [9, 74],
        [2, 65],
      ],
      color,
    );
    path(
      [
        [4, 57],
        [266, 57],
        [266, 70],
        [256, 75],
        [12, 75],
        [2, 67],
      ],
      "#7d371c52",
    );
    path(
      [
        [47, 35],
        [69, 13],
        [79, 11],
        [112, 11],
        [112, 35],
      ],
      ink,
    );
    path(
      [
        [121, 11],
        [152, 11],
        [190, 35],
        [121, 35],
      ],
      ink,
    );
    path(
      [
        [126, 13],
        [150, 13],
        [179, 32],
      ],
      "#58596a",
    );
    path(
      [
        [77, 11],
        [93, 11],
        [69, 35],
        [53, 35],
      ],
      "#49495b",
    );
    rect(0, 54, 268, 2, ink);
    rect(72, 44, 13, 3, ink);
    rect(134, 44, 13, 3, ink);
    rect(119, 36, 1, 32, "#542e2655");
    rect(3, 43, 15, 7, "#aa3526");
    rect(245, 45, 12, 7, "#fff4cc");
    path(
      [
        [100, 6],
        [105, -3],
        [128, -3],
        [132, 6],
      ],
      "#fff1c6",
    );
    for (const xx of [48, 214]) {
      dot(xx, 69, 20, tire);
      dot(xx, 69, 11, "#d3cabb");
      dot(xx, 69, 7, ink);
      dot(xx, 69, 3, "#cdc8be");
    }
    rect(3, 67, 19, 5, ink);
    rect(239, 67, 27, 5, ink);
    rect(176, 30, 16, 8, ink);
    c.restore();
  }
  function neighbourhood(c, w, h, photo, dark) {
    const { rect, dot, path, label } = toolkit(c),
      r = random(14);
    const thin = w <= 690 && !photo,
      unit = Math.min(w / (thin ? 475 : 900), h / 525),
      k = photo ? w / 612 : unit;
    const x = w * (thin ? 0.7 : 0.562),
      y = h * (thin ? 0.39 : 0.37);
    const darks = dark ? ["#292333", "#323048", "#564055"] : ["#332333", "#393049", "#69465b"];
    const [ink, slate, purple] = darks;
    const sky = c.createLinearGradient(0, 0, 0, h * 0.77);
    sky.addColorStop(0, dark ? "#f7c791" : "#ffe6b5");
    sky.addColorStop(0.55, dark ? "#ffa16c" : "#ffb373");
    sky.addColorStop(1, "#e06049");
    rect(0, 0, w, h, sky);
    dot(x, y, 83 * k, "#fff4cb");
    for (let i = 0; i < 27; i++) {
      const left = r() * w,
        alt = h * (0.28 + r() * 0.38);
      if (left > w * 0.42 || alt > h * 0.5) rect(left, alt, 15 + r() * 81, 1 + r() * 2, "#fff1cd58");
    }
    const pavement = h * 0.89;
    for (let row = 0; row < 3; row++) {
      let at = -10;
      while (at < w) {
        const wide = (18 + r() * 49) * k;
        const u = at / w;
        const peak = u < 0.45 ? 0 : Math.sin((u - 0.45) * 4) * 0.25;
        const top = h * ((thin ? 0.56 : 0.53) + row * 0.095 + r() * 0.108 - peak);
        const fill = ["#e78456", "#c7644c", "#974955"][row];
        rect(at, top, wide + 1, pavement - top, fill);
        rect(at + wide * 0.64, top, wide * 0.36, pavement - top, "#48284624");
        if (r() < 0.6) rect(at + wide * 0.14, top - 8 * k, wide * 0.32, 10 * k, fill);
        if (r() < 0.5) rect(at + wide * 0.23, top - 18 * k, k, 23 * k, fill);
        if (row > 0)
          for (let v = top + 6 * k; v < pavement; v += 10 * k)
            for (let z = at + 4 * k; z < at + wide - 5 * k; z += 7 * k)
              if (r() < 0.48) rect(z, v, 3 * k, 4 * k, r() < 0.32 ? "#ffcc8188" : "#3e274244");
        at += wide;
      }
    }
    const a = w * 0.96;
    c.save();
    if (thin) c.translate(0, 0.16 * h);
    rect(a - 36 * k, h * 0.24, 88 * k, h * 0.65, slate);
    rect(a - 25 * k, h * 0.2, 58 * k, h * 0.05, slate);
    rect(a, h * 0.09, 2 * k, h * 0.13, ink);
    for (let i = 0; i < 18; i++) rect(a - 28 * k, h * 0.24 + 14 * i * k, 72 * k, 5 * k, "#eb946932");
    c.restore();
    const bridge = h * 0.72;
    for (let j = -1; j < 18; j++) {
      const start = j * 100 * k;
      rect(start, bridge, 13 * k, pavement - bridge, slate);
      path(
        [
          [start - 20 * k, bridge],
          [start + 5 * k, bridge + 32 * k],
          [start + 35 * k, bridge],
        ],
        slate,
      );
    }
    rect(0, bridge, w, 13 * k, slate);
    rect(0, bridge - 3 * k, w, 3 * k, "#ffd08b");
    rect(0, bridge - 8 * k, w, 4 * k, purple);
    c.save();
    c.translate(w * 0.28, bridge - 11 * k);
    c.scale(k, k);
    for (let j = 0; j < 4; j++) {
      const dx = 113 * j;
      rect(dx, -23, 110, 22, "#ffd691");
      rect(dx, -7, 110, 5, "#bf5246");
      for (let b = 0; b < 11; b++) rect(dx + b * 9.7 + 3, -19, 7, 9, "#633748");
      rect(dx + 19, -26, 65, 4, purple);
    }
    c.restore();
    rect(0, pavement - 12 * k, w, 16 * k, "#d87850");
    rect(0, pavement, w, h - pavement, ink);
    for (let i = 0; i < 38; i++)
      rect(r() * w, pavement + 3 * k + r() * h * 0.095, r() * 64 * k, 1 + k * r(), "#bf634932");
    rect(0, pavement - 3 * k, w, 3 * k, "#f5a365");
    for (let i = 0; i < 10; i++) rect(i * 143 * k, pavement + 35 * k, 76 * k, 2.4 * k, "#fabe736d");
    function lamp(x, height) {
      c.save();
      c.translate(x, pavement);
      c.scale(k * height, k * height);
      rect(0, -184, 4, 183, ink);
      rect(-2, -49, 8, 48, ink);
      path(
        [
          [2, -170],
          [2, -186],
          [11, -201],
          [43, -201],
        ],
        ink,
        4,
      );
      rect(27, -204, 28, 6, ink);
      rect(32, -198, 19, 3, "#fff4c0");
      c.restore();
    }
    function wires(sx, sy, ex, ey, bend) {
      c.beginPath();
      c.moveTo(sx, sy);
      c.quadraticCurveTo((sx + ex) / 2, (sy + ey) / 2 + bend, ex, ey);
      c.lineWidth = 1.1 * k;
      c.strokeStyle = slate;
      c.stroke();
    }
    lamp(w * (thin ? 0.88 : 0.435), 0.95);
    lamp(w * 0.947, 1.17);
    wires(w * 0.946, h * 0.23, w * 1.3, 0, 64 * k);
    wires(w * 0.945, h * 0.25, w * 1.3, 0, 75 * k);
    const start = thin ? Math.min(0.03 * w, (w - 207) / 2 - 168 * k) : w * 0.063;
    c.save();
    c.translate(start, pavement);
    c.scale(k, k);
    const sw = thin ? 84 : 177;
    rect(0, -112, sw, 105, "#3c263691");
    rect(7, -105, sw - 14, 94, "#fa965122");
    rect(-19, -121, sw + 38, 9, ink);
    rect(-15, -124, sw + 28, 3, "#ffda8f");
    for (const p of [0, sw * 0.5, sw - 6]) rect(p, -115, 6, 115, ink);
    rect(-2, -112, sw + 4, 6, slate);
    if (!thin) {
      rect(13, -99, 55, 66, "#321c32");
      rect(17, -95, 47, 58, "#ed8053");
      dot(40, -74, 15, "#ffde9c");
      path(
        [
          [19, -42],
          [38, -80],
          [51, -56],
          [58, -69],
          [65, -42],
        ],
        slate,
      );
      rect(30, -27, 116, 6, ink);
      rect(43, -22, 5, 20, ink);
      rect(126, -22, 5, 20, ink);
      rect(101, -96, 61, 20, ink);
      label("OAK ST", 112, -82, 11, "#ffe4b0");
    }
    c.restore();
    const px = start + (sw + 46) * k;
    if (!photo) {
      c.save();
      c.translate(px, pavement - 5 * k);
      c.scale(k, k);
      rect(-58, -3, 86, 4, slate);
      path(
        [
          [-8, -38],
          [-1, -38],
          [-4, -4],
          [0, -1],
          [-11, -1],
        ],
        ink,
      );
      path(
        [
          [-3, -40],
          [4, -38],
          [9, -5],
          [15, -1],
          [3, -1],
        ],
        ink,
      );
      dot(-3, -83, 8.5, ink);
      dot(-10, -83, 5, ink);
      dot(1, -80, 6, "#9f4938");
      path(
        [
          [-8, -77],
          [1, -76],
          [9, -66],
          [12, -33],
          [-15, -33],
          [-10, -65],
        ],
        "#ffb035",
      );
      path(
        [
          [-8, -77],
          [-27, -43],
          [-11, -42],
        ],
        ink,
      );
      path(
        [
          [1, -68],
          [10, -56],
          [21, -63],
        ],
        "#ffb035",
        6,
      );
      rect(19, -70, 5, 10, ink);
      rect(20, -69, 1, 7, "#ffebce");
      c.restore();
    }
    for (let i = 0; i < 5; i++) {
      const xx = w * (thin ? 0.09 : 0.57) + i * 13 * k,
        yy = h * (thin ? 0.3 : 0.155) + k * 11 * Math.sin(i * 1.2);
      path(
        [
          [xx - 4 * k, yy - 2 * k],
          [xx, yy + k],
          [xx + 5 * k, yy - 3 * k],
        ],
        ink,
        1.4 * k,
      );
    }
    if (photo) {
      car(c, w * 0.015, pavement - 44 * k, k, "#ffd06e");
      car(c, w * 0.96, pavement - 38 * k, k, "#e4dcd7", true);
    }
    grain(c, 32);
  }
  function automobile(c, w, h, dark) {
    const { rect, dot, path } = toolkit(c);
    rect(0, 0, w, h, dark ? "#d3cbf5" : "#d6d5f4");
    const scale = w / 230;
    c.save();
    c.scale(scale, scale);
    dot(151, 77, 39, "#fff5d4");
    for (let j = 0; j < 13; j++) {
      const y = 74 + 23 * Math.sin(j * 2) + (j % 3) * 9;
      rect(j * 22 - 8, y, 22, 140 - y, "#a59bd4");
      rect(j * 22 - 8, y, 7, 140 - y, "#9189c0");
    }
    for (let j = 0; j < 12; j++) {
      const y = 108 + 17 * Math.sin(j);
      rect(j * 22 - 8, y, 29, 132 - y, "#66608b");
    }
    rect(0, 130, 230, 100, "#b1a4df");
    path(
      [
        [0, 130],
        [230, 130],
      ],
      "#fff2d6",
      2,
    );
    car(c, 28, 82, 0.64, "#ffb052");
    c.restore();
    grain(c, 21);
  }

return{plate,neighbourhood,automobile,car}})();
/* The app's own drawing code for the experiments and the star field, from landing-art.js and landing.js */
Object.assign(AtlasArt,(()=>{
  function poly(c, pts, fill) {
    c.beginPath();
    for (let p of pts) c.lineTo(...p);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }
  const tau = 2 * Math.PI,
    rand = (seed) => () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  function dot(c, x, y, r, fill) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = fill;
    c.fill();
  }
  function line(c, x, y, X, Y, color, w = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function paper(c, amount, weave = false) {
    const w = c.canvas.width,
      h = c.canvas.height,
      d = c.getImageData(0, 0, w, h),
      a = d.data,
      r = rand(32);
    for (let i = 0; i < a.length; i += 4) {
      if (!a[i + 3]) continue;
      let v = (r() + r() - 1) * amount;
      if (weave) v += ((i / 4) % 3 === 0 ? -4 : 2) + (Math.floor(i / 4 / w) % 3 === 0 ? -4 : 2);
      for (let k = 0; k < 3; k++) a[i + k] += v;
    }
    c.putImageData(d, 0, 0);
  }
  function spectrum(c, r, h) {
    let g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    for (let [x, v] of h) g.addColorStop(x, v);
    dot(c, 0, 0, r, g);
  }
  function experiment(cv, trial, t, ink) {
    const c = cv.getContext("2d", { willReadFrequently: true }),
      blue = "#2844ba",
      orange = "#f3551c";
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.clearRect(0, 0, 710, 246);
    if (t > 0) {
      c.save();
      c.globalAlpha = t * 0.68;
      c.setLineDash([5, 4]);
      if (trial === 2) {
        for (let x of [255, 455]) line(c, x, 39, x, 207, ink, 1.3);
      } else {
        let h = trial ? 42 : 32;
        for (let y of [123 - h, 123 + h]) line(c, 112, y, 598, y, ink, 1.2);
      }
      c.restore();
    }
    for (let j = 0; j < 2; j++) {
      let x = 191 + 328 * j,
        y = 123;
      c.save();
      c.globalAlpha = 1 - t * 0.98;
      if (!trial) {
        const n = j ? 6 : 8,
          R = j ? 78 : 54,
          r = j ? 37 : 13;
        for (let k = 0; k < n; k++) {
          let a = (k * tau) / n + (j ? 0 : 0.195);
          dot(c, x + Math.cos(a) * R, y + Math.sin(a) * R, r, blue);
        }
        c.restore();
        dot(c, x + (j ? -1 : 1) * 123 * t, y, 32, orange);
      } else if (trial === 1) {
        c.fillStyle = j ? "#252728" : "#e4d5ba";
        c.fillRect(x - 108, 15, 216, 216);
        c.restore();
        c.fillStyle = "#8b8984";
        c.fillRect(x - 42 + (j ? -122 : 122) * t, 81, 84, 84);
      } else {
        for (let k of [-1, 1])
          for (let s of [-1, 1]) line(c, x + 100 * k, y, x + 100 * k + k * (j ? -42 : 42), y + s * 46, blue, 7);
        c.restore();
        x += (j ? -1 : 1) * 164 * t;
        y += (j ? 1 : -1) * 38 * t;
        line(c, x - 100, y, x + 100, y, "#f3381f", 7);
      }
    }
    if (t === 0 || t === 1) paper(c, 26);
  }

  function thumb(cv,k){const labOpts={surround:"#2844ba",centre:"#f3551c"},c=cv.getContext("2d");
      c.fillStyle = ["#ebe9dd", "#e4d5ba", "#f6bc47"][k];
      c.fillRect(0, 0, 112, 76);
      if (k === 1) {
        c.fillStyle = "#27282a";
        c.fillRect(56, 0, 56, 76);
        c.fillStyle = "#8b8984";
        for (let x of [17, 73]) c.fillRect(x, 27, 22, 22);
      }
      if (k === 2) {
        for (let j of [0, 1]) {
          let y = 22 + 32 * j;
          line(c, 25, y, 87, y, "#232225", 4);
          for (let a of [1, -1])
            for (let s of [1, -1]) line(c, 56 + a * 31, y, 56 + a * (j ? 18 : 44), y + s * 12, "#232225", 4);
        }
      }
      if (!k) {
        for (let j = 0; j < 8; j++)
          dot(c, 56 + 25 * Math.sin((tau * j) / 8), 38 + 25 * Math.cos((tau * j) / 8), 8, labOpts.surround);
        dot(c, 56, 38, 12, labOpts.centre);
      }
  }
  function stars(canvas,w,FH,coords,MID,h){const W=2*w,H=2*FH,c=canvas.getContext("2d");canvas.width=W;canvas.height=H;c.setTransform(2,0,0,2,0,0);
      const Z=Math.max(.6,Math.min(1,w/930));let r = rand(589),
        cy = MID;
      c.save();
      c.translate(w * 0.5, cy);
      c.rotate(-0.21);
      for (let radius of [w * 0.16, w * 0.29, w * 0.39, w * 0.47, w * 0.48, w * 0.62]) {
        c.beginPath();
        c.arc(0, 0, radius, 0, tau);
        c.strokeStyle = "#b1d4ff32";
        c.lineWidth = 0.55;
        c.stroke();
      }
      for (let i = 0; i < 240; i++) {
        c.rotate(tau / 240);
        line(c, 0, w * 0.39, 0, w * 0.39 + (i % 10 ? 3 : 12), "#a1c5f771", 0.65);
      }
      for (let j = 0; j < 17; j++) {
        c.beginPath();
        c.ellipse(0, 0, w * 0.6, w * (0.04 + j * 0.033), 0, 0, tau);
        c.strokeStyle = "#c8dcff18";
        c.stroke();
      }
      c.restore();
      c.globalCompositeOperation = "lighter";
      for (let j = 0; j < 60; j++) {
        let x = r() * w,
          y = cy + (0.5 - x / w) * h * 0.68 + 35 * Math.cos(x * 0.011) + r() * 60 - 30;
        c.save();
        c.translate(x, y);
        c.scale(1, 0.73);
        spectrum(c, r() * 85 + 30, [
          [0, j % 4 ? "#2461c31e" : "#8b65d624"],
          [1, "#1745a300"],
        ]);
        c.restore();
      }
      for (let j = 0; j < Math.min(44000, w * 48); j++) {
        let x = r() * w,
          y =
            cy +
            (0.5 - x / w) * h * 0.68 +
            35 * Math.cos(x * 0.011) +
            (r() + r() + r() + r() - 2) * (r() * 120 + 12);
        if (j % 5 === 0) y = r() * H * 0.5;
        let s = r() ** 10;
        c.globalAlpha = 0.14 + r() * 0.67;
        dot(c, x, y, 0.23 + s * 0.55, j % 3 ? "#aec9fc" : "#fff2de");
      }
      for (let k = 0; k < 210; k++) {
        let x = w * r(),
          y = (H * r()) / 2;
        dot(c, x, y, r() * 1.4, "#f0f6ff");
        if (k % 5 === 0) {
          line(c, x - 4, y, x + 4, y, "#fff7", 0.6);
          line(c, x, y - 4, x, y + 4, "#fff7", 0.6);
        }
      }
      c.globalAlpha = 1;
      coords.forEach(([x, y], i) => {
        c.save();
        c.translate(x, y);
        c.rotate(i * 1.45);c.scale(Z,Z);
        spectrum(c, 84, [
          [0, "#a6c3ff66"],
          [0.54, "#6e97ff15"],
          [1, "#6e97ff00"],
        ]);
        let last = [0, 0];
        for (let j = 0; j < 13; j++) {
          let a = j * 2.4,
            d = 34 + r() * 65,
            X = d * Math.cos(a),
            Y = d * Math.sin(a) * 0.72;
          line(c, ...last, X, Y, "#b0d7ff5c", 0.65);
          dot(c, X, Y, 0.6 + r() * 1.6, "#d8e5ff");
          last = [X, Y];
        }
        for (let k = 0; k < 950; k++) {
          let t = r(),
            theta = 3 * t + Math.PI * (k % 2) + r() * 0.7,
            d = t * (52 + r() * 35);
          dot(c, Math.cos(theta) * d, Math.sin(theta) * d * 0.5, r() * 0.95, "#b6d4ff66");
        }
        c.restore();
      });
  }
  function arc(canvas,w,FH,coords,pair,t,Z){const c=canvas.getContext("2d");c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,w,FH);if(!coords.length)return;
    let [a,b]=pair.map(i=>coords[i]);
    if(a&&b){const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2-52*Z],m=[a[0]+(mid[0]-a[0])*t,a[1]+(mid[1]-a[1])*t],x=a[0]*(1-t)**2+2*mid[0]*t*(1-t)+b[0]*t*t,y=a[1]*(1-t)**2+2*mid[1]*t*(1-t)+b[1]*t*t;
      c.save();c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,x,y);c.strokeStyle="#ffd28e";c.shadowColor="#ffc267";c.shadowBlur=14;c.lineWidth=1.6;c.stroke();dot(c,x,y,4,"#fff7d6");c.restore()}
    coords.forEach(([x, y], i) => {
      let on = pair.includes(i);
      c.save();
      c.translate(x, y);c.scale(Z,Z);
      spectrum(c, on ? 54 : 28, [
        [0, "#ffffff"],
        [0.09, on ? "#ffdda3" : "#d2edff"],
        [0.24, on ? "#f4a7429a" : "#73c5ff6a"],
        [1, "#b6b0bb00"],
      ]);
      for (let k = 0; k < 4; k++) {
        c.rotate(Math.PI / 2);
        poly(
          c,
          [
            [-1, 0],
            [0, k % 2 ? 22 : 16],
            [1, 0],
          ],
          on ? "#ffe9ae" : "#c8edff",
        );
      }
      dot(c, 0, 0, on ? 5 : 3, "#fff9dd");
      c.restore();
    });
    }
return{experiment,thumb,stars,arc}})());
/* The Atlases. The app's own shelf, map, first lesson and Why Engine, running small, and the page around them. */
const Atlas=(()=>{const{$,$$,snd,calm,fine}=Q,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),D=__AT,BK=D.books,M=D.map,ID=Object.keys(M),pad=n=>String(n).padStart(2,'0');
const ic=d=>'<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="'+d+'"/></svg>',AR=ic('M3 8h10M9 4l4 4-4 4'),AL=ic('M13 8H3M7 4 3 8l4 4'),CX=ic('m4 4 8 8M12 4l-8 8'),px=n=>'calc(var(--u)*'+(+n.toFixed(2))+')',DN=ic('M8 3v10M4 9l4 4 4-4');
const ROM='I II III IV V VI VII VIII IX X XI'.split(' ');

/* ---------- the shelf: twelve books, one facing you ---------- */
const mind='/assets/site/atlas-mind.webp?v=0ce6e8b5ef23 1x, '+Data.url('fit-at-b5')+' 1.5x';
const book=(b,i,live)=>{const T=live?'button':'span';return'<'+T+' data-i="'+i+'" style="--c:'+b.c+';--dx:'+(i-5)+';--sg:'+Math.sign(i-5)+';--a:'+Math.abs(i-5)+'"'+(live?' data-mute aria-label="Open '+b.n+', '+b.m+(b.m>1?' maps':' map')+'"':'')+'><span class="at-f"><span class="at-bk"></span><span class="at-fe"></span><span class="at-cv"><span class="at-sp"></span><img '+(i===5?'srcset="'+mind+'" ':'')+'src="'+Data.url((i===5?'fit':'edge')+'-at-b'+i)+'" fetchpriority="'+(i===5?'high':'low')+'" alt="" draggable="false"><span class="at-dm"></span></span></span></'+T+'>'};
const shelf=live=>'<span class="atz"'+(live?' role="group" aria-label="The eleven atlases"':' role="img" aria-label="Eleven illustrated book covers from The Atlases, one facing you"')+'><span class="at-s">'+BK.map((b,i)=>book(b,i,live)).join('')+'</span></span>';
/* p is which book faces you, as a decimal. Everything else follows from the distance to it. */
function rack(el,p0,o){const s=$('.at-s',el),bs=[...s.children],N=bs.length;let p=p0,v=0,to=p0,raf=0,last=0;const slim=()=>o.slim||el.offsetWidth<=560;
 const u=()=>parseFloat(getComputedStyle(bs[0]).width)/(slim()?178:236);let U=1;
 const draw=()=>{const nar=slim(),g=nar?(o.slim||31):o.gap,ex=nar?74:o.ex,A=nar?56:54;bs.forEach((b,i)=>{const d=i-p,a=Math.abs(d),k=Math.min(1,a),e=k*k*(3-2*k),sg=Math.sign(d);let x=(sg*e*ex+d*g+(nar?0:(p-5)*g*o.fx))*U,z=(-e*96-Math.max(0,a-1)*17)*U,r=-sg*e*A;
   b.style.transform='translate3d('+x.toFixed(1)+'px,'+'0px,'+z.toFixed(1)+'px) rotateY('+r.toFixed(2)+'deg)';b.style.setProperty('--d',cl((a-1)*.035,0,.2).toFixed(3));b.style.zIndex=100-Math.round(a*4)})};
 const step=n=>{raf=0;const dt=Math.min(.032,(n-last)/1000);last=n;const f=(to-p)*o.k-v*o.c;v+=f*dt;p+=v*dt;draw();if(Math.abs(to-p)>.0008||Math.abs(v)>.002)kick()};
 const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
 // The angled books use small covers until someone moves one forward.
 const upgrade=i=>{
  const img=$('img',bs[i]);
  if(img.dataset.upgrading||i===5)return;
  img.dataset.upgrading='1';
  const full=new Image();full.src=Data.url('fit-at-b'+i);
  full.decode().then(()=>img.src=full.src).catch(()=>delete img.dataset.upgrading);
 };
 const go=t=>{to=cl(t,0,N-1);upgrade(Math.round(to));if(calm){p=to;v=0;draw()}else kick()};
 const size=()=>{U=u();draw()};const ro=new ResizeObserver(size);ro.observe(el);size();
 return{go,get to(){return to},get p(){return p},bs,
  end(){ro.disconnect();cancelAnimationFrame(raf)}}}

/* the lead: the same shelf. Pick a book and it comes off the shelf, opens, and its pages turn, as in the app. */
const lead=()=>shelf(1)+'<div class="at-rd" hidden><div class="at-rf"><button class="at-cl" data-mute>'+CX+'Back to shelf</button><div class="at-spd"><div class="at-pa"><div class="at-pc" aria-live="polite"></div><div class="at-nv"><button data-mute aria-label="Previous page">'+AL+'</button><span></span><button data-mute aria-label="Next page">'+AR+'</button></div></div><div class="at-hg"><div class="at-ou" aria-hidden="true"><img alt=""></div><div class="at-in"><small></small><h3></h3><img alt=""><p></p></div></div></div></div></div>';
function runShelf(fig,on){const el=$('.atz',fig),r=rack(el,5,{fx:1,gap:57,ex:126,k:60,c:14}),s=$('.at-s',el),cap=$('.atc',fig.closest('figure')),rd=$('.at-rd',fig),spr=$('.at-spd',rd),pa=$('.at-pa',rd),pc=$('.at-pc',rd),hg=$('.at-hg',rd),inn=$('.at-in',rd),nv=$('.at-nv',rd),cl0=$('.at-cl',rd),SZ=5;
 let bk=-1,page=0,ch=-1,busy=false,fin=null,sx=null,mv=false,wait=0;
 const say=()=>{cap.textContent=bk<0?'Pick a book to open it':ch>=0?'Every map starts with a question':BK[bk].n+'. Turn the page, or pick a map';r.bs.forEach((b,k)=>{b.classList.toggle('sh',bk<0&&k===Math.round(r.to));b.tabIndex=bk<0?0:-1})};
 /* the page stays bound at the spine. The lower corner lifts first, the fold broadens, then it settles flat. */
 function turn(dir,sel){fin&&fin();pc.getAnimations().forEach(a=>a.cancel());if(!dir||calm)return;if(sel){pc.animate([{opacity:0,transform:'translateX('+dir*14+'px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});return}
  const old=pc.cloneNode(true);old.removeAttribute('aria-live');old.classList.add('at-lf');old.inert=true;old.setAttribute('aria-hidden','true');pc.after(old);pc.toggleAttribute('data-rv',dir<0);const sheet=dir>0?old:pc,sh=document.createElement('div');sh.className='at-lf at-fo';sh.setAttribute('aria-hidden','true');old.after(sh);
  const w=pc.offsetWidth,h=pc.offsetHeight;let f=0;fin=()=>{cancelAnimationFrame(f);sheet.style.removeProperty('clip-path');old.remove();sh.remove();fin=null};const t0=performance.now();
  const step=n=>{const e=Math.max(0,(n-t0)/520);if(e>=1)return fin();const t=(1-dir*Math.cos(Math.PI*e))/2,li=Math.sin(t*Math.PI),x=w*(1-t),k=w*.09*li;sheet.style.clipPath='polygon(0 0,'+(x+k)+'px 0,'+(x-k)+'px 100%,0 100%)';sh.style.transform='matrix('+li+',0,'+(-2*k)/h+',1,'+(x+k-w*li*.72)+',0)';f=requestAnimationFrame(step)};step(t0)}
 function draw(dir=0,sel=false){const b=BK[bk],n=b.l.length,pg=Math.ceil(n/SZ);turn(dir,sel);
  if(ch<0){pc.innerHTML='<small>'+b.n+', '+n+(n>1?' maps':' map')+'</small><h3>Contents</h3>'+b.l.slice(page*SZ,page*SZ+SZ).map((m,j)=>'<button class="at-en" data-mute data-m="'+(page*SZ+j)+'"><small>'+pad(page*SZ+j+1)+'</small>'+m[0]+'</button>').join('');$$('.at-en',pc).forEach(x=>x.onclick=()=>{ch=+x.dataset.m;snd.ui('open');draw(1,true);$('button',pc).focus({preventScroll:true})})}
  else{const m=b.l[ch];pc.innerHTML='<button class="at-rt" data-mute>'+AL+'Contents</button><small>'+m[0]+'</small><h3 class="pr">'+(m[1]||m[0])+'</h3><p>'+(m[2]||b.q)+'</p>'+(m[0]==='Product Design'?'<button class="at-om" data-mute>Open map'+AR+'</button>':'');$('.at-rt',pc).onclick=()=>{page=Math.floor(ch/SZ);ch=-1;snd.ui('close');draw(-1,true);$('button',pc).focus({preventScroll:true})};const om=$('.at-om',pc);if(om)om.onclick=()=>{snd.ui('open');$('.gmp',fig.closest('.st')).closest('figure').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}}
  const at=ch>=0?ch:page,end=ch>=0?n:pg;$('span',nv).textContent=(ch>=0?'Map ':'Page ')+(at+1)+' of '+end;const B=$$('button',nv);B[0].disabled=!at;B[1].disabled=at===end-1;nv.classList.toggle('one',end<2);say()}
 const flip=d=>{if(bk<0||busy)return;const e=ch>=0?BK[bk].l.length:Math.ceil(BK[bk].l.length/SZ),n=(ch>=0?ch:page)+d;if(n<0||n>=e)return;if(ch>=0)ch=n;else page=n;snd.ui(d>0?'open':'close');draw(d)};
 $$('button',nv).forEach((b,k)=>b.onclick=()=>flip(k?1:-1));
 async function fold(open){busy=true;fin&&fin();const b=r.bs[bk],B=BK[bk];if(open){rd.hidden=false;rd.style.setProperty('--c',B.c);$('.at-ou img',rd).src=Data.url('at-b'+bk);$('img',inn).src=Data.url('at-j'+bk);$('h3',inn).textContent=B.n;$('h3',inn).className=B.n.length>12?'lg':'';$('small',inn).textContent='Volume '+ROM[bk];$('p',inn).textContent=B.q;draw()}
  const slot=$('.at-cv>img',b).getBoundingClientRect(),nar=getComputedStyle(inn).display==='none',bx=pa.getBoundingClientRect(),st0='translate('+(slot.left-bx.left)+'px,'+(slot.top-bx.top)+'px) scale('+slot.width/bx.width+','+slot.height/bx.height+')',D=open?890:650,X=nar?['0','0']:['-24%','-7%'],sq=k=>open?k:k.reverse().map(x=>({...x,offset:1-x.offset})),go=(e,k)=>e.animate(sq(k),{duration:D,easing:'cubic-bezier(.36,.05,.22,1)',fill:'both'}).finished;
  fig.classList.toggle('rdg',open);b.style.visibility='hidden';spr.inert=true;const A=[];
  if(!calm){A.push(go(hg,[{transform:st0+' rotateY(0deg)',offset:0},{transform:'translate('+X[0]+',0) scale(.94) rotateY(-8deg)',offset:.36},{transform:'translate('+X[1]+',0) scale(1) rotateY(-76deg)',offset:.62},{transform:'translate(0,0) scale(1,1) rotateY(-179.95deg)',offset:1}]),go(pa,[{transform:st0,opacity:0,offset:0},{transform:st0,opacity:0,offset:.04},{transform:'translate('+X[0]+',0) scale(.94)',opacity:1,offset:.36},{transform:'translate('+X[1]+',0) scale(1)',opacity:1,offset:.62},{transform:'translate(0,0) scale(1,1)',opacity:1,offset:1}]))}
  await Promise.allSettled(A);[hg,pa].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));busy=false;spr.inert=false;if(!open){b.style.visibility='';rd.hidden=true;bk=-1;page=0;ch=-1;say();b.focus({preventScroll:true})}}
 const shut=()=>{if(bk<0||busy)return;snd.ui('close');fold(false)},pick=i=>{if(bk>=0||busy)return;busy=true;const far=Math.abs(i-r.p)>.05;r.go(i);clearTimeout(wait);wait=setTimeout(()=>{bk=i;page=0;ch=-1;snd.ui('open');fold(true).then(()=>{if(bk>=0&&s.contains(document.activeElement))cl0.focus({preventScroll:true})})},far&&!calm?480:0)};
 cl0.onclick=shut;rd.addEventListener('click',e=>{if(e.target===rd||e.target.className==='at-rf')shut()});
 let ps=null;pc.addEventListener('pointerdown',e=>ps=[e.clientX,e.clientY]);pc.addEventListener('pointerup',e=>{if(!ps)return;const x=e.clientX-ps[0],y=e.clientY-ps[1];ps=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.7)flip(x<0?1:-1)});pc.addEventListener('pointercancel',()=>ps=null);
 s.addEventListener('pointerdown',e=>{sx=[e.clientX,r.to];mv=false});
 const pm=e=>{if(!sx||bk>=0)return;const d=e.clientX-sx[0];if(Math.abs(d)>7)mv=true;if(mv)r.go(sx[1]-d/(el.offsetWidth>560?58:36))},pu=()=>{if(sx&&mv){r.go(Math.round(r.to));say()}sx=null};
 addEventListener('pointermove',pm);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
 r.bs.forEach((b,i)=>{b.onclick=()=>{if(!mv)pick(i)};b.onfocus=()=>{if(b.matches(':focus-visible')&&bk<0&&!busy){r.go(i);say()}}});
 const vis=()=>{const q=fig.getBoundingClientRect();return q.bottom>80&&q.top<innerHeight-80};
 const key=e=>{const L=e.key==='ArrowLeft',R=e.key==='ArrowRight';if(bk>=0&&vis()){if(e.key==='Escape'){e.stopPropagation();shut()}else if(L||R){e.preventDefault();flip(R?1:-1)}return}if(bk<0&&s.contains(document.activeElement)&&(L||R)){e.preventDefault();r.bs[cl(Math.round(r.to)+(R?1:-1),0,BK.length-1)].focus()}};
 addEventListener('keydown',key,true);say();on.push(()=>{removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);removeEventListener('keydown',key,true);clearTimeout(wait);fin&&fin();r.end()})}

/* ---------- the whole map: eight layers, built up from the bedrock ---------- */
const GR=D.graph,LY=D.layers,GI=Object.keys(GR),dep=i=>GR[i][2],led=GI.reduce((o,i)=>(dep(i).forEach(d=>(o[d]=o[d]||[]).push(i)),o),{}),walk=(i,f)=>{const S0=new Set(),go=x=>(f(x)||[]).forEach(y=>{if(!S0.has(y)){S0.add(y);go(y)}});go(i);return S0},ED=GI.flatMap(t=>dep(t).map(f=>[f,t])),many=(n,w)=>n+' '+w+(n===1?'':'s');
const graph=()=>'<div class="atz wd gm" style="--ar:1040/640;--am:400/868" role="group" aria-label="The Product Design map, layer by layer"><div class="at-w"><div class="at-h"><span><small>The Atlas of Design</small><b>Product Design</b></span><p class="at-lg"><i style="--f:#4cc3a0"></i>Stands on<i style="--f:#f0719f"></i>Leads to</p></div><div class="at-vw"><div class="at-gw"><svg aria-hidden="true"></svg></div></div><div class="at-dk"><div class="at-dt" aria-live="polite"></div><div class="at-ls" role="group" aria-label="Layers">'+LY.map((l,i)=>'<button data-mute data-k="'+i+'" aria-label="Layer '+(i+1)+', '+l[0]+'"></button>').join('')+'</div><button class="at-dn" data-mute>Continue</button></div></div></div>';
function runGraph(el,on){const vw=$('.at-vw',el),gw=$('.at-gw',el),svg=$('svg',gw),dt=$('.at-dt',el),bt=$('.at-dn',el),ls=$$('.at-ls button',el),P=156,W=128,RH=79,NH=55,TOP=60;let nar=null,k=-1,t=0,auto=!calm,see=false,pin='',hot='',els={},cols=[],wires=[],box=[0,0];
 const stop=()=>{auto=false;clearTimeout(t)};
 const lay=()=>{const n=el.offsetWidth<=560;if(n===nar)return;nar=n;$$('.at-gc,.at-gn',gw).forEach(e=>e.remove());const pos={};let WW,HH;const by=LY.map((_,l)=>GI.filter(i=>GR[i][0]===l).sort((a,b)=>GR[a][1]-GR[b][1]));
  if(!nar){WW=7*P+W;HH=TOP+5*RH+10;GI.forEach(i=>pos[i]=[GR[i][0]*P,TOP+GR[i][1]*RH+12,W,NH]);cols=LY.map((l,c)=>[c*P-9,0,W+18,HH])}
  else{WW=372;let y=0;const w=118,g=9,h=37;cols=[];for(let l=7;l>=0;l--){const y0=y;y+=18;const rows=[];for(let a=0;a<by[l].length;a+=3)rows.push(by[l].slice(a,a+3));rows.forEach(R=>{const x0=(WW-R.length*w-(R.length-1)*g)/2;R.forEach((i,j)=>pos[i]=[x0+j*(w+g),y,w,h]);y+=h+6});cols[l]=[-6,y0,WW+12,y-y0];y+=l?7:0}HH=y}
  box=[WW,HH];gw.style.width=px(WW);gw.style.height=px(HH);
  cols.forEach((c,l)=>{const e=document.createElement('div');e.className='at-gc'+(l?'':' bd');e.style.cssText='left:'+px(c[0])+';top:'+px(c[1])+';width:'+px(c[2])+';height:'+px(c[3]);e.innerHTML='<small>Layer '+(l+1)+'</small><b>'+LY[l][0]+'</b>';svg.before(e);cols[l]=e});
  els={};GI.sort((a,b)=>GR[a][3]-GR[b][3]).forEach(i=>{const q=pos[i],e=document.createElement('button');e.className='at-gn'+(GR[i][0]?'':' bd')+(M[i].h.length>18?' lg':'');e.dataset.mute='';e.style.cssText='left:'+px(q[0])+';top:'+px(q[1])+';width:'+px(q[2])+';height:'+px(q[3])+';transition-delay:'+GR[i][1]*45+'ms';e.innerHTML='<i>'+GR[i][3]+'</i><span>'+M[i].h+'</span>';gw.append(e);els[i]=e;if(fine){e.onpointermove=()=>{if(hot!==i){hot=i;trace(i)}};e.onpointerleave=()=>{if(hot){hot='';trace(pin)}}}e.onfocus=()=>{if(e.matches(':focus-visible'))trace(i)};e.onblur=()=>trace(pin);e.onclick=()=>{stop();pin=pin===i?'':i;trace(pin)}});
  svg.setAttribute('viewBox','0 0 '+WW+' '+HH);const seen={};svg.innerHTML=ED.map(([f,to],n)=>{const a=pos[f],b=pos[to],of=(m,l,x)=>(l.indexOf(x)-(l.length-1)/2)*m;let d;
   if(nar){const x1=a[0]+a[2]/2+of(9,led[f],to),y1=a[1],x2=b[0]+b[2]/2+of(9,dep(to),f),y2=b[1]+b[3],m=(y1-y2)*.45;d='M'+x1+' '+y1+'C'+x1+' '+(y1-m)+' '+x2+' '+(y2+m)+' '+x2+' '+y2}
   else{let x=a[0]+W,y=a[1]+NH/2+of(5,led[f],to);const X=b[0],Y=b[1]+NH/2+of(5,dep(to),f),c0=GR[f][0],c1=GR[to][0];d='M'+x+' '+y;const cv=(x2,y2)=>{const m=(x+x2)/2;d+='C'+m+' '+y+' '+m+' '+y2+' '+x2+' '+y2;x=x2;y=y2};for(let c=c0+1;c<c1;c++){const g=y+(Y-y)*.5,r=cl(Math.round((g-TOP)/RH),1,4),q=c+'/'+r,u=seen[q]=(seen[q]||0)+1,ly=TOP+r*RH+[0,3.5,-3.5,6,-6][u%5];cv(c*P-2,ly);d+='H'+(c*P+W+2);x=c*P+W+2}cv(X,Y)}
   return'<path pathLength="1" data-e="'+n+'" d="'+d+'"/>'}).join('');wires=$$('path',svg);if(k>=0){const z=k;k=-1;set(z,true)}};
 const cam=()=>{if(nar){gw.style.transform='';return}const Z=el.querySelector('.at-w'),U=el.offsetWidth/1040,vW=vw.offsetWidth/U,vH=vw.offsetHeight/U,f=Math.min((vW-58)/box[0],(vH-22)/box[1]),z=k>7?f:Math.min(1.04,(vH-16)/box[1]);let x;if(k>7)x=(vW-box[0]*z)/2;else x=Math.min(44,vW*.72-(k*P+W/2)*z);x=Math.max(x,vW-44-box[0]*z);if(k>7)x=(vW-box[0]*z)/2;gw.style.transform='translate('+px(x)+','+px((vH-box[1]*z)/2)+') scale('+z.toFixed(4)+')'};
 const text=(a,b,c)=>dt.innerHTML='<small>'+a+'</small><b>'+b+'</b><p>'+c+'</p>';
 const info=()=>{if(k>7)text('All 8 layers','23 ideas, resting on 5',fine?'Point at any idea to trace it back to the bedrock.':'Tap any idea to trace it back to the bedrock.');else text('Layer '+(k+1)+' of 8',LY[k][0],LY[k][1])};
 /* k runs 0 to 7 for the layers, and 8 is the whole map, pulled back */
 function set(n,quiet){k=n;pin='';el.classList.remove('tr');GI.forEach(i=>{const l=GR[i][0];els[i].classList.toggle('in',l<=k);els[i].classList.toggle('nw',l===k);els[i].tabIndex=l<=k?0:-1;els[i].classList.remove('up','me','dw')});cols.forEach((c,l)=>{c.classList.toggle('in',l<=k);c.classList.toggle('nw',l===k)});wires.forEach((w,i)=>{const l=GR[ED[i][1]][0];w.setAttribute('class',(l<=k?'in':'')+(l===k?' nw':''))});ls.forEach((b,i)=>{b.classList.toggle('on',i<=k);b.toggleAttribute('aria-current',i===k)});bt.innerHTML='<span>'+(k<7?'Add the next layer':k===7?'See the whole map':'Build it again')+'</span>'+(k>7?ic('M4 6a5 5 0 1 1-.5 4M4 2.500V6h3.500'):AR);info();cam()}
 function trace(i){if(i&&!els[i].classList.contains('in'))return;el.classList.toggle('tr',!!i);if(!i){GI.forEach(x=>els[x].classList.remove('up','me','dw'));wires.forEach(w=>w.classList.remove('up','dw'));info();return}const A=walk(i,dep),L=new Set(led[i]||[]),all=walk(i,x=>led[x]);GI.forEach(x=>{els[x].classList.toggle('me',x===i);els[x].classList.toggle('up',A.has(x));els[x].classList.toggle('dw',L.has(x)&&GR[x][0]<=k)});wires.forEach((w,n)=>{const[f,to]=ED[n];w.classList.toggle('up',(to===i||A.has(to))&&(f===i||A.has(f)));w.classList.toggle('dw',f===i)});const l=GR[i][0],bd=[...A].filter(x=>!GR[x][0]).length;text('Layer '+(l+1)+', '+LY[l][0],M[i].h,l?'Stands on '+many(A.size,'idea')+', '+(bd===5?'including all 5 in the bedrock.':'including '+bd+' in the bedrock.'):'Nothing in design causes it. '+many(all.size,'idea')+' rest'+(all.size===1?'s':'')+' on it.')}
 const tick=()=>{clearTimeout(t);if(!auto)return;t=setTimeout(()=>{if(see&&!el.classList.contains('tr')&&!document.hidden)set(k+1);if(k<8)tick();else auto=false},k<0?300:k===7?1900:1500)};
 bt.onclick=()=>{stop();snd.ui('open');if(k>7){set(0);auto=!calm;tick()}else set(k+1)};ls.forEach((b,i)=>b.onclick=()=>{stop();snd.ui('open');set(i)});vw.onclick=e=>{if(!e.target.closest('.at-gn')&&pin){pin='';trace('')}};
 lay();set(calm?8:0,true);const ro=new ResizeObserver(()=>{lay();cam()});ro.observe(el);let io=new IntersectionObserver(([e])=>{const was=see;see=e.isIntersecting;if(see&&!was&&auto)tick()},{threshold:.55});io.observe(el);on.push(()=>{clearTimeout(t);auto=false;ro.disconnect();io.disconnect()})}

/* ---------- the map: one idea, what it builds on, what it leads to ---------- */
const PC={};const plate=(cv,id,big)=>{const k=id+(big?1:0),z=big?380:76;cv.width=cv.height=z;if(!PC[k]){const c=document.createElement('canvas');c.width=c.height=z;AtlasArt.plate(c,ID.indexOf(id),big);PC[k]=c}cv.getContext('2d').drawImage(PC[k],0,0)};
const map=()=>'<div class="atz wd" style="--ar:1040/580;--am:400/640" role="group" aria-label="The Product Design map"><div class="at-w"><div class="at-h"><span><small></small><b></b></span><div class="at-tk">'+ID.map(i=>'<button tabindex="-1" data-g="'+i+'" aria-label="'+M[i].h+'"></button>').join('')+'</div><time></time><button class="at-ar pv" aria-label="Previous idea">'+AL+'</button><button class="at-ar nt" aria-label="Next idea">'+AR+'</button></div><div class="at-n"></div></div></div>';
function runMap(el,on){const n=$('.at-n',el),sm=$('.at-h small',el),bb=$('.at-h b',el),tm=$('.at-h time',el),tk=$$('.at-tk button',el),pv=$('.pv',el),nt=$('.nt',el),ch=[...new Set(ID.map(i=>M[i].c))],been=new Set();let at='';
 const side=(l,first)=>'<div class="at-sd"><small>'+(first?'Builds on':'Leads to')+'</small>'+(l.length?l.map(i=>'<button class="at-br" data-g="'+i+'">'+'<canvas data-p="'+i+'" aria-hidden="true"></canvas><span>'+M[i].h+'</span>'+(first?AL:AR)+'</button>').join(''):'<em>A starting principle</em>')+'</div>';
 const wires=anim=>{const g=$('.at-wr',n);if(!g||!n.offsetWidth)return;const R=n.getBoundingClientRect(),z=R.width/n.offsetWidth||1,C=$('.at-co',n).getBoundingClientRect(),cv=$('.at-cc',n).getBoundingClientRect(),U=n.offsetWidth/1040;let h='';$$('.at-sd',n).forEach((s,j)=>{const b=$$('.at-br',s);b.forEach((x,k)=>{const r=x.getBoundingClientRect(),X=((j?r.left:r.right)-R.left)/z,Y=(r.top+r.height/2-R.top)/z,W=((j?cv.right:cv.left)-R.left)/z+(j?9:-9)*U,V=(cv.top-R.top)/z+cv.height/z*.52+19*U*(k-(b.length-1)/2),m=(X+W)/2;h+='<path pathLength="1" d="M'+W+' '+V+'C'+m+' '+V+' '+m+' '+Y+' '+X+' '+Y+'"/><circle cx="'+W+'" cy="'+V+'" r="'+3.4*U+'"/>'})});g.innerHTML=h;if(anim&&!calm)$$('path',g).forEach((p,i)=>{p.style.strokeDasharray=1;p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:460,delay:120+i*28,easing:'cubic-bezier(.3,.7,.2,1)',fill:'backwards'})})};
 const go=(id,from)=>{if(id===at||!M[id])return;const f=from&&$('canvas',from),r0=f&&f.getBoundingClientRect(),x=M[id],i=ID.indexOf(id);at=id;been.add(id);const foc=el.contains(document.activeElement)&&document.activeElement.matches('.at-br');
  n.innerHTML='<svg class="at-wr" aria-hidden="true"></svg>'+side(x.b,1)+'<div class="at-co" aria-live="polite"><div class="at-cc"><canvas data-p="'+id+'" data-big aria-hidden="true"></canvas><small>N° '+pad(i+1)+'</small></div><h3 class="'+(x.h.length>16?'lg':'')+'">'+x.h+'</h3><p>'+x.p+'</p></div>'+side(x.l,0);
  $$('canvas',n).forEach(c=>plate(c,c.dataset.p,'big'in c.dataset));sm.textContent='Chapter '+(ch.indexOf(x.c)+1)+' of '+ch.length;bb.textContent=x.c;tm.textContent=(i+1)+' of '+ID.length;tk.forEach((b,k)=>{b.toggleAttribute('aria-current',k===i);b.classList.toggle('sn',been.has(ID[k]))});pv.disabled=!i;nt.disabled=i===ID.length-1;
  $$('.at-br',n).forEach(b=>b.onclick=()=>{snd.ui('open');go(b.dataset.g,b)});wires(!!from);if(foc)$('.at-br',n).focus({preventScroll:true});
  if(from&&!calm){const c=$('.at-cc',n),r=c.getBoundingClientRect();if(r0)c.animate([{transform:'rotate(5deg) translate('+(r0.x+r0.width/2-r.x-r.width/2)+'px,'+(r0.y+r0.height/2-r.y-r.height/2)+'px) scale('+r0.width/r.width+')'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.9,.25,1)'});else c.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});$$('h3,p',n).forEach((e,k)=>e.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380,delay:120+k*50,easing:'ease-out',fill:'backwards'}));$$('.at-sd',n).forEach(s=>[...s.children].forEach((e,k)=>e.animate([{opacity:0},{opacity:1}],{duration:300,delay:140+k*36,fill:'backwards'})))}};
 tk.forEach(b=>b.onclick=()=>go(b.dataset.g,b));pv.onclick=()=>go(ID[ID.indexOf(at)-1],pv);nt.onclick=()=>go(ID[ID.indexOf(at)+1],nt);
 go('feedback');const ro=new ResizeObserver(()=>wires());ro.observe(n);document.fonts.ready.then(()=>wires());on.push(()=>ro.disconnect())}

/* ---------- the ride: 2.8 seconds, with and without an answer ---------- */
const ride=()=>'<div class="atz wd" style="--ar:1000/610;--am:400/700" role="group" aria-label="The first screen of the lesson on feedback"><div class="at-w at-r"><canvas class="at-ct" aria-hidden="true"></canvas><div class="at-cy" aria-live="polite"><small>Oak Street, 6:40 pm</small><h3></h3><p></p></div><canvas class="at-tx" aria-hidden="true" hidden></canvas><div class="at-ph"><div class="at-sc"><time>6:40</time><canvas class="at-ca" aria-hidden="true"></canvas><div class="at-sh"><h4></h4><div class="at-st"><span>Oak Street</span><span>Central Station</span></div><div class="at-fa"><span></span><b></b></div><button class="at-go" data-mute>Request ride</button></div></div></div></div></div><div class="sw2 rsw" role="group" aria-label="What the app does while you wait"><i></i><button aria-pressed="true">Silence</button><button aria-pressed="false">An answer</button></div>';
const NM=['','','twice','three times','four times','five times','six times','seven times','eight times','nine times','ten times'];
function runRide(fig,on){const el=$('.atz',fig),go=$('.at-go',el),h=$('.at-cy h3',el),p=$('.at-cy p',el),tx=$('.at-tx',el),sw=$$('.rsw button',fig),pill=$('.rsw i',fig);let mode=0,taps=0,st=0,t=0,key='';
 const paint=()=>{const w=el.offsetWidth,H=el.offsetHeight,nar=w<=560,k=nar+'/'+(w>0);if(!w||k===key)return;key=k;const a=$('.at-ct',el),W=nar?400:1000,HH=Math.round(W*H/w);const c=a.getContext('2d');a.width=W*2;a.height=HH*2;c.scale(2,2);AtlasArt.neighbourhood(c,W,HH,false,true);const d=$('.at-ca',el),e=d.getContext('2d');d.width=500;d.height=414;e.scale(2,2);AtlasArt.automobile(e,250,207,true);const f=tx.getContext('2d');tx.width=560;tx.height=198;f.scale(2,2);AtlasArt.car(f,6,5,1,'#ffa64d')};
 const show=()=>{const dn=st===2;h.innerHTML=dn?(mode?'Same wait.<br><em>Less doubt.</em>':taps>1?'You tapped<br><em>'+(NM[taps]||taps+' times')+'.</em>':'One tap.<br><em>Then silence.</em>'):mode?'Same ride.<br><em>One change.</em>':'Your train leaves<br><em>in 20 minutes.</em>';
  p.textContent=dn?(mode?'Acknowledge the tap right away. Confirm the ride only when a driver accepts.':taps>1?'The first tap worked. The app ignored the rest. For 2.8 seconds, it gave you no clue.':'The first tap worked. For 2.8 seconds, you had no way to know.'):mode?'Try the revised booking. Watch what happens before a driver accepts.':'You’re on Oak Street. Request a ride to Central Station.';
  $('.at-sh h4',el).textContent=dn?'Driver found':'Your ride';$('.at-fa span',el).textContent=dn?'Yellow sedan':'City ride · 12 min';$('.at-fa b',el).textContent=dn?'KA 03 · 0421':'₹240';
  go.className='at-go'+(dn?' ok':st===1&&mode?' wt':'');go.innerHTML=dn?ic('M3 8.500 6.500 12 13 4.500')+'Ride confirmed':st===1&&mode?'<i></i>Finding a driver':'Request ride';tx.hidden=!dn};
 const reset=()=>{clearTimeout(t);st=0;taps=0;show()};
 go.onclick=()=>{if(st===2){reset();return}taps++;if(st)return;st=1;if(mode){show();snd.ui('open')}t=setTimeout(()=>{st=2;show();snd.ui('open');if(!calm){tx.animate([{transform:'translateX(-160%)'},{transform:'none'}],{duration:930,easing:'cubic-bezier(.15,.68,.25,1)'});[h,p].forEach(e=>e.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'ease-out'}))}},2800)};
 const put=()=>{const b=sw[mode];pill.style.width=b.offsetWidth+'px';pill.style.transform='translateX('+b.offsetLeft+'px)'};sw.forEach((b,i)=>b.onclick=()=>{mode=i;sw.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));put();reset()});
 const ro=new ResizeObserver(()=>{paint();put()});ro.observe(el);show();on.push(()=>{clearTimeout(t);ro.disconnect()})}

/* ---------- three things your eyes get wrong ---------- */
const EX=[['Perception','Which orange circle is bigger?','Same size','They’re identical. Your eyes judge size against what surrounds it.','Size and context'],['Colour','Which square is darker?','Same shade','Same grey. Your eyes judge each square against its background.','Light and shade'],['Visual Form','Which red line is longer?','Same length','Same length. The angled ends change where the line seems to stop.','Lines and angles']];
const exp=()=>'<div class="atz wd ex" style="--ar:1040/470;--am:400/560" role="group" aria-label="Three optical illusions to test yourself on"><div class="at-w"><div class="at-eq"></div><div class="at-ep"><canvas width="1420" height="492" role="img"></canvas><label class="at-er" hidden><span>Context</span><input type="range" min="0" max="100" value="100" aria-label="Isolate the shapes"><span>Isolate</span></label></div><div class="at-et">'+EX.map((e,i)=>'<button data-mute data-k="'+i+'"><canvas width="112" height="76" aria-hidden="true"></canvas>'+e[4]+'</button>').join('')+'</div></div></div>';
function runExp(el,on){const A=AtlasArt,cv=$('.at-ep canvas',el),q=$('.at-eq',el),er=$('.at-er',el),sl=$('input',er),tb=$$('.at-et button',el);let k=0,raf=0;const draw=t=>A.experiment(cv,k,t,'#e9eaee');
 tb.forEach((b,i)=>{A.thumb($('canvas',b),i);b.onclick=()=>{snd.ui('open');ask(i)}});
 const ask=i=>{cancelAnimationFrame(raf);k=i;const e=EX[i];er.hidden=true;tb.forEach((b,j)=>b.toggleAttribute('aria-current',j===i));cv.setAttribute('aria-label',e[1]);q.innerHTML='<small>'+e[0]+'</small><h3>'+e[1]+'</h3><div class="at-as"><button data-mute>Left</button><button data-mute>'+e[2]+'</button><button data-mute>Right</button></div>';$$('.at-as button',q).forEach((b,j)=>b.onclick=()=>tell(j));draw(0);if(!calm)cv.animate([{opacity:0},{opacity:1}],{duration:260})};
 const tell=j=>{snd.ui(j===1?'open':'close');$('.at-as',q).outerHTML='<p>'+(j===1?'You got it. ':'')+EX[k][3]+'</p><button class="at-rp" data-mute>'+ic('M4 6a5 5 0 1 1-.5 4M4 2.500V6h3.500')+'Look again</button>';$('.at-rp',q).onclick=()=>ask(k);if(!calm)$$('p,.at-rp',q).forEach(e=>e.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'}));er.hidden=false;const s0=performance.now(),f=n=>{const p=calm?1:cl((n-s0)/820),t=p*p*(3-2*p);sl.value=t*100;draw(t);if(p<1)raf=requestAnimationFrame(f)};f(s0)};
 sl.oninput=()=>{cancelAnimationFrame(raf);draw(sl.value/100)};ask(0);on.push(()=>cancelAnimationFrame(raf))}

/* ---------- where fields meet: two stars, one question ---------- */
const SP=[[.26,.36],[.5,.17],[.84,.34],[.61,.8],[.135,.77],[.7,.53],[.365,.69],[.44,.45],[.14,.13],[.865,.81],[.69,.13]],SN=[[.24,.27],[.27,.09],[.75,.1],[.7,.58],[.24,.43],[.75,.26],[.23,.59],[.74,.42],[.25,.76],[.75,.76],[.5,.92]],SH={'Economics and Strategy':'Economics','Power and Institutions':'Power','People and Relationships':'People'};
const sky=()=>'<div class="atz wd sk" style="--ar:1040/680;--am:400/800" role="group" aria-label="Where fields meet. Pick two to connect them"><div class="at-w"><canvas aria-hidden="true"></canvas><canvas aria-hidden="true"></canvas><div class="at-sy">'+BK.map((b,i)=>'<button data-mute aria-label="'+b.n+'">'+(SH[b.n]||b.n)+'</button>').join('')+'</div><div class="at-cn"><div aria-live="polite"></div><button class="at-dn" data-mute>Continue</button></div></div></div>';
function runSky(el,on){const A=AtlasArt,[c0,c1]=$$('canvas',el),sy=$('.at-sy',el),bs=$$('button',sy),tx=$('.at-cn>div',el),bt=$('.at-dn',el);let pr=[0,5],co=[],raf=0,key='',near=false;
 const lay=()=>{const w=el.offsetWidth,h=el.offsetHeight,H=sy.offsetHeight,k=w+'/'+h;if(!w||!near)return;co=(w<=560?SN:SP).map(p=>[p[0]*w,sy.offsetTop+p[1]*H]);bs.forEach((b,i)=>{b.style.left=co[i][0]+'px';b.style.top=co[i][1]-sy.offsetTop+'px'});if(k!==key){key=k;A.stars(c0,w,h,co,sy.offsetTop+H/2,H);c1.width=w*2;c1.height=h*2}arc(1)};
 const arc=t=>{const w=el.offsetWidth;A.arc(c1,w,el.offsetHeight,co,pr,t,cl(w/930,.62,1))};
 const set=(l,more)=>{pr=l;const ok=l.length===2,L=ok&&D.links[[...l].sort((a,b)=>a-b).join('')];bs.forEach((b,i)=>b.setAttribute('aria-pressed',l.includes(i)));tx.innerHTML='<small>'+l.map(i=>BK[i].n).join(' and ')+'</small><h3>'+(ok?L[0]:'Now pick a field to connect it to')+'</h3>'+(more?'<p>'+L[1]+'</p>':'');bt.innerHTML='<span>'+(!ok?'Surprise me':more?'Another pair':'See the connection')+'</span>'+AR;bt.onclick=()=>{snd.ui('open');const a=l[0],b=l[1];if(!ok)set([a,(a+1+Math.floor(Math.random()*10))%11]);else if(more)set([(a+3)%11,(b+4)%11===(a+3)%11?(b+5)%11:(b+4)%11]);else set(l,true)};
  if(!calm&&!more)[...tx.children].forEach(e=>e.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:340,easing:'ease-out'}));else if(more&&!calm)$('p',tx).animate([{opacity:0},{opacity:1}],{duration:300});
  if(!near||more)return;cancelAnimationFrame(raf);if(calm||!ok){arc(1);return}const s0=performance.now(),f=n=>{const p=cl((n-s0)/620);arc(1-(1-p)**3);if(p<1)raf=requestAnimationFrame(f)};f(s0)};
 bs.forEach((b,i)=>b.onclick=()=>{snd.ui('open');set(pr.includes(i)?(pr.length===1?[i]:pr.filter(x=>x!==i)):pr.length===2?[i]:[...pr,i])});
 set(pr);const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){near=true;io.disconnect();lay()}},{root:el.closest('.st'),rootMargin:'700px'});io.observe(el);const ro=new ResizeObserver(lay);ro.observe(el);on.push(()=>{io.disconnect();ro.disconnect();cancelAnimationFrame(raf)})}

/* ---------- the Why Engine: five questions down from contrast ---------- */
const WY=[['Contrast','Design','#ffa473','','Why does visual contrast work?','Text and shapes are visible only to the extent that they differ from their background.'],
['Vision is built from edges','Cognition','#e08fdc','','Why does the eye care about differences at all?','Because vision is built from edges. Long before you recognise a letter, the visual system has found where the light changes.'],
['Cells compare a spot with its surround','Perception','#bba9ff','','Where do the edge signals come from?','From the eye itself. Its cells subtract the light around each point from the light at it, so an even patch sends almost nothing and a boundary sends a strong signal.'],
['Ratios survive a change of light','Physics','#4cc6da','','What is comparing neighbours for?','The light on a page can change a millionfold between moonlight and sun, but the ratio of ink to paper stays the same. So a system that compares neighbours sees the page, not the light.'],
['Logarithms turn ratios into steps','Mathematics','#8f97ff','','Why does a ratio stay fixed when a difference doesn’t?','Because the light multiplies. A common factor cancels from a ratio, but not from a difference.'],
['Why does mathematics describe the world?','Philosophy','#d9dade','','Why should nature follow a rule proved on paper?','That it fits so often is itself a puzzle.','<b>An open question.</b> Nobody knows yet. There are serious proposals and no agreement.']];
const why=()=>'<div class="atz wd" style="--ar:1040/560;--am:400/540" role="group" aria-label="The Why Engine, starting from contrast"><div class="at-w at-y"><ol class="at-pt" aria-label="Your path">'+WY.map(w=>'<li style="--f:'+w[2]+'">'+w[0]+'<small>'+w[1]+'</small></li>').join('')+'</ol><div class="at-a" aria-live="polite"></div><div class="at-ft"><button class="at-bk1" data-mute>Back</button><button class="at-dn" data-mute>Continue</button></div></div></div>';
function runWhy(el){const a=$('.at-a',el),li=$$('.at-pt li',el),bk=$('.at-bk1',el),dn=$('.at-dn',el);let k=-1;
 const go=(n,d)=>{k=n;const w=WY[n],e=WY[n+1];a.style.setProperty('--f',w[2]);a.innerHTML='<div><small>'+w[1]+'</small><h3>'+w[4]+'</h3><p>'+w[5]+'</p>'+(w[6]?'<p class="fl">'+w[6]+'</p>':'')+'</div>';li.forEach((x,i)=>{x.classList.toggle('on',i<=n);x.classList.toggle('nw1',i===n);x.toggleAttribute('aria-current',i===n)});bk.disabled=!n;dn.innerHTML='<span>'+(e?e[4]:'Start again from contrast')+'</span>'+(e?DN:ic('M4 6a5 5 0 1 1-.5 4M4 2.500V6h3.500'));
  if(d&&!calm)$$('small,h3,p',a).forEach((x,i)=>x.animate([{opacity:0,translate:'0 '+d*16+'px'},{opacity:1,translate:'0 0'}],{duration:460,delay:i*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))};
 dn.onclick=()=>{snd.ui('open');k===WY.length-1?go(0,-1):go(k+1,1)};bk.onclick=()=>{snd.ui('close');go(k-1,-1)};go(0,0)}

/* ---------- the quiz that gave itself away ---------- */
const QZ=[['Twice as loud.','Four times as loud.','Only slightly: doubling the power adds 3 decibels, a small step.','No louder at all.'],['Twice as loud, because it has twice as much power','Four times as loud, because the power counts double','Only slightly, because 3 decibels is a small step','No louder, because the ear can’t hear the change']];
const quiz=()=>'<div class="atz qz" role="group" aria-label="One question from the sound lessons"><p>An alert is too quiet, so a designer doubles its electrical power. How much louder will people hear it?</p>'+QZ[0].map((x,i)=>'<button data-mute><b>'+'ABCD'[i]+'</b><span>'+x+'</span></button>').join('')+'</div><div class="sw2 qsw" role="group" aria-label="The answers before and after"><i></i><button aria-pressed="true">Before</button><button aria-pressed="false">After</button></div>';
function runQuiz(fig,on){const el=$('.qz',fig),bs=$$('button',el),sw=$$('.qsw button',fig),pill=$('.qsw i',fig),cap=$('.atq',fig);let m=0;
 const say=['Don’t read the question. Just guess','The same question, reworded. Now you have to know'],put=()=>{const b=sw[m];pill.style.width=b.offsetWidth+'px';pill.style.transform='translateX('+b.offsetLeft+'px)'};
 const clear=()=>{el.classList.remove('dn');bs.forEach(b=>b.classList.remove('ok','no'));cap.textContent=say[m]};
 bs.forEach((b,i)=>b.onclick=()=>{if(el.classList.contains('dn')){clear();return}el.classList.add('dn');bs[2].classList.add('ok');if(i!==2)b.classList.add('no');snd.ui(i===2?'open':'close');cap.textContent=i===2?(m?'Right. That one took some thought':'Right, and you could tell from its length'):'It’s C. Tap any answer to try again'});
 sw.forEach((b,i)=>b.onclick=()=>{if(m===i)return;m=i;sw.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));put();clear();bs.forEach((x,k)=>{const s=$('span',x);s.textContent=QZ[i][k];if(!calm)s.animate([{opacity:0},{opacity:1}],{duration:280,delay:k*40,fill:'backwards'})})});
 const ro=new ResizeObserver(put);ro.observe(el);clear();on.push(()=>ro.disconnect())}

/* ---------- the page ---------- */
const sc=(h,...p)=>'<section class="sc" data-r><h2>'+h+'</h2><div class="bd">'+p.map(x=>'<p>'+x+'</p>').join('')+'</div></section>';
const fg=(c,h,cap)=>'<figure data-r><div class="pl '+c+'">'+h+'</div><figcaption>'+cap+'</figcaption></figure>',src=n=>Data.url('at-'+n);
const X={id:'atlas',own:1,name:'The Atlases',title:'Eleven fields, rebuilt from first principles',dek:'The Atlases is a library of 75 maps. Each one shows how the ideas in a subject rest on one another, all the way down to the basic facts.'};
const FX=[['Role','Design and code, with AI'],['When','Since October 2026'],['Size','11 atlases, 75 maps, 2,371 ideas'],['Platform','Web app']];
const page=()=>'<header class="hd"><div><h1>'+X.title+'</h1><p class="dek">'+X.dek+'</p></div><dl class="fx">'+FX.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl></header><figure><div class="pl lead atl">'+lead()+'</div><figcaption><span class="atc" aria-live="polite">Pick a book to open it</span></figcaption></figure>'
 +sc('It starts at the bedrock','Most courses hand you conclusions. An atlas rebuilds them. It begins with facts the subject can’t explain, only accept, and adds one layer at a time.','Product Design starts with five of them. Every idea after that has to stand on something already there, all the way up to the design loop.')
 +fg('atp gmp',graph(),'The Product Design map, one layer at a time')
 +fg('atp mpp',map(),'Open any idea to see what it rests on')
 +sc('Lessons start with something to try','The lesson on feedback doesn’t start with a definition. Your train leaves in 20 minutes, and you need a ride to the station. Press the button, and notice what you do next.','The definition comes on the next screen. By then you know why you’d want it. Other lessons start by showing you what your own eyes get wrong.')
 +fg('atp rdp',ride(),'Request the ride. Then try it with an answer')
 +fg('atp exq',exp(),'Take a guess. Then drag the slider to check')
 +sc('Then keep asking why','Ask why of any idea, and the answer has a why of its own, often in another field. Start with contrast, and five questions later you’ve gone from design to philosophy.','It doesn’t pretend to go on for ever. Some paths end in a proof, and some in a question nobody has settled. It tells you which.')
 +fg('atp wyp',why(),'Five questions, six fields')
 +sc('Every pair of fields shares a question','There are 11 fields, so 55 pairs. Each pair has a question that sits between them.')
 +fg('atp skp',sky(),'Pick any two fields to connect them')
 +sc('You have to say it yourself','A lesson ends with three questions. Predict what will happen, explain why, then use the idea somewhere new. You write the answers, and if part of one is missing, it tells you which part.','What you’ve understood comes back after 3 days, then 10, 30, 90 and 180.')
 +fg('atp ckp','<img class="at-ck" src="'+src('check')+'" width="1520" height="1374" alt="A written answer in the app, with two parts found and the one missing part named">','A good answer, with one part still missing')
 +sc('The right answer was usually the longest','Counting the quiz answers turned up something embarrassing. In 2,619 of 2,674 questions, the right answer was also the longest one. You could pass without reading.','So 13,217 answers were reworded, and that 98% fell to 15%, less than you’d get by luck. A script now counts it on every map, so it can’t creep back.')
 +fg('atp qzp',quiz(),'<span class="atq" aria-live="polite">Don’t read the question. Just guess</span>')
 +sc('Where it is now','There’s no public link yet. It also hasn’t been tested with learners, so I know how the ideas hold together, but not how well they teach. That’s the next thing to find out.')
;

let off=[],lights=[];const clean=()=>{off.forEach(f=>f());off=[];lights.forEach(c=>Light.drop(c));lights=[]};
document.addEventListener('q-shut',clean);
document.addEventListener('q-paint',e=>{clean();if(e.detail!=='atlas')return;const st=$('.st');
 $$('.cs figure .pl:not(.lead)',st).forEach(x=>lights.push(S.glow(x,'atlas',x.matches('.qzp')?{rest:.62,w:.46,h:.6}:{rest:.66,w:.54,h:.6})));
 runShelf($('.atl',st),off);// Offscreen simulations can be prepared shortly before they enter the viewport.
 const demos=new Map([
  [$('.gmp .atz',st),runGraph],[$('.exq .atz',st),runExp],[$('.skp .atz',st),runSky],
  [$('.mpp .atz',st),runMap],[$('.rdp',st).parentNode,runRide],[$('.wyp .atz',st),runWhy],[$('.qzp',st).parentNode,runQuiz]
 ]);
 const near=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   near.unobserve(target);demos.get(target)(target,off);
  }
 },{root:st,rootMargin:'820px 0px'});
 demos.forEach((_,node)=>near.observe(node));
 off.push(()=>near.disconnect());
 const lx=$('.atl',st),ml=$('.st>.melt'),see=()=>{const r=lx.getBoundingClientRect(),H=st.clientHeight;ml.classList.toggle('lift',r.bottom<H+60&&r.bottom>H-ml.offsetHeight)};st.addEventListener('scroll',see,{passive:true});off.push(()=>st.removeEventListener('scroll',see));requestAnimationFrame(()=>{see();dispatchEvent(new Event('resize'))})});
return {page}})();

return Atlas;
})();
