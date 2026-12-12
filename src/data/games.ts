/* Interactive mini-games (ported from the prototype), assigned to the module categories.
   Each round: a scenario + answer options; ok=true is the confident/connecting answer. */

export interface GameOption { t: string; ok: boolean; fb: string; }
/** Teaching block shown after answering: the principle behind the round plus a
 *  ready-to-use sentence people can take into their next real conversation. */
export interface GameLearn { title: string; text: string; steal?: string; }
export interface GameRound {
  msg: string;
  options: GameOption[];
  speaker?: { name: string; flag?: string };
  dim?: string;
  learn?: GameLearn;
}
export type GameKind = "quiz" | "commonground" | "signalnoise" | "failforward" | "crisisroom" | "feedbackclass";

export interface Game {
  key: string;
  category: string; // module id
  emoji: string;
  title: string;
  skill: string;
  intro: string;
  closing: string;
  howItWorks?: string[]; // 2-4 short steps shown on the intro card
  concepts?: string[]; // frameworks / ideas the game draws on (educational context)
  estMinutes?: number; // rough time to play
  metaTags?: string[]; // extra intro-card chips (format, e.g. "Timed", "Private")
  kind?: GameKind; // undefined = "quiz"
  route?: string; // direct route (for live-only games without a solo entry)
  scoreNoun?: string;
  proLabel?: string;
  rounds: GameRound[];
}

export const GAMES: Record<string, Game> = {
  listen: {
    key: "listen", category: "communication", emoji: "🎧", title: "Active listening", skill: "Active listening",
    intro: "A colleague shares something with you. Choose the answer that shows you really listened, instead of immediately judging or giving advice.",
    closing: "Active listening means: mirror first, then respond. Try it today in a real conversation: once, summarize what you heard before you reply.",
    howItWorks: ["Read what a colleague just shared", "Pick the reply that shows you truly heard them", "See instantly why it connects, or misses"],
    concepts: ["Mirroring", "Open questions", "Naming the feeling"],
    estMinutes: 3,
    metaTags: ["Private & solo"],
    rounds: [
      { speaker: { name: "Mara", flag: "🇸🇪" }, msg: "I just can't get the hang of the new tool. I feel like I'm the only one who doesn't get it.", options: [
        { t: "Don't make such a big deal, it's easy.", ok: false, fb: "That belittles and shuts things down. The person doesn't feel heard." },
        { t: "You should just watch the tutorial.", ok: false, fb: "Advice, but too early. The person first wanted to be understood, not solved." },
        { t: "Sounds frustrating, you feel alone with it right now. Want to show me where you're stuck?", ok: true, fb: "Strong! You mirror the feeling and open the conversation. That's exactly how connection happens." },
      ], learn: {
        title: "Understand first, solve second",
        text: "When someone shares a struggle, the first thing they're asking for is rarely a solution, it's the feeling of not being alone with it. Advice that comes too early says, between the lines: stop feeling, start executing. Mirror the feeling in one sentence first, then ask whether they want ideas at all. Half the time, being heard IS the solution.",
        steal: "That sounds frustrating. Do you want ideas, or do you mainly need to vent for a minute?",
      } },
      { speaker: { name: "Noah", flag: "🇨🇦" }, msg: "I didn't say anything in the meeting, even though I had a different opinion.", options: [
        { t: "Why didn't you say something?!", ok: false, fb: "“Why” questions sound like an accusation and trigger justification." },
        { t: "So you had a different view but held it back. What stopped you?", ok: true, fb: "Perfect: paraphrase + open question. That invites, instead of judging." },
        { t: "Next time just say something.", ok: false, fb: "Well-meant, but it skips over the real concern." },
      ], learn: {
        title: "Swap “why” for “what”, and paraphrase first",
        text: "“Why didn't you…?” sounds like a cross-examination, and people answer it with a defense, not the truth. Two small tools change everything: paraphrase what you heard (“so you saw it differently but held back”), which proves you listened and slows down your judgment, and ask a “what” question instead of a “why” question. “What stopped you?” opens a story. “Why didn't you?” opens a trial.",
        steal: "So you saw it differently but held back. What would have made it easier to speak up?",
      } },
      { speaker: { name: "Maya", flag: "🇦🇺" }, msg: "Since moving to home office, I somehow feel cut off from the team.", options: [
        { t: "Same here! For me it's actually like…", ok: false, fb: "You redirect to yourself, that takes the person's space away." },
        { t: "That's just remote, you have to push through it.", ok: false, fb: "Brushing it off signals: your feeling doesn't count." },
        { t: "Cut off, that sounds lonely. What would help you feel more connected again?", ok: true, fb: "Yes! Name the feeling + ask about the need. That's how real closeness happens." },
      ], learn: {
        title: "Support response beats shift response",
        text: "“Same here! For me it's…” feels like empathy from the inside, but it quietly moves the spotlight from them to you, sociologists call it the shift response. The support response keeps the light on the other person: name their feeling, ask about their need. Your own story isn't forbidden, it just goes second, after theirs has been fully heard. Rule of thumb: in their moment, you're the flashlight, not the stage.",
        steal: "That sounds lonely. What would help you feel more connected again?",
      } },
    ],
  },
  ask: {
    key: "ask", category: "communication", emoji: "🔍", title: "Spot the Ask", skill: "Pick the clearest wording",
    intro: "Remote, requests often fail on ambiguity. Each time, choose the wording that's clearest: unambiguous recipient, unambiguous what, unambiguous by-when.",
    closing: "A clear request names: WHO, WHAT exactly and BY WHEN. In remote teams that saves an enormous amount of back-and-forth.",
    howItWorks: ["Read a real remote request", "Choose the clearest wording", "See what makes it unambiguous"],
    concepts: ["Who · What · By when", "Removing ambiguity"],
    estMinutes: 2,
    metaTags: ["Private & solo"],
    rounds: [
      { msg: "You need feedback on your presentation. How do you ask for it?", options: [
        { t: "Can someone take a look at my slides?", ok: false, fb: "“Someone” and no time: no one feels responsible, no deadline." },
        { t: "@Mara, could you review slides 3–5 by Thursday 12pm and tell me if the message is clear?", ok: true, fb: "Clear: recipient, exact what, concrete time. That lands." },
        { t: "Could use some feedback on the slides sometime, that'd be nice.", ok: false, fb: "“Sometime” is non-committal, that fizzles out." },
      ], learn: {
        title: "“Someone” is nobody: the anatomy of an ask that lands",
        text: "A request to “someone” triggers the bystander effect: everyone assumes someone else will do it, so nobody does. A clear ask has three parts: one named person, a scoped what (slides 3 to 5, one concrete question), and a real by-when. Bonus effect: small, scoped asks are much easier to say yes to than “look at my slides”, you're lowering their cost, not just raising your clarity.",
        steal: "@Name, could you review X by Thursday noon and answer me one question: is the message clear?",
      } },
      { msg: "You'd like the docs updated. Which request is clearest?", options: [
        { t: "The docs are out of date.", ok: false, fb: "A statement, not a request, unclear who should do what." },
        { t: "Could someone maybe update the docs at some point?", ok: false, fb: "Lots of softeners, no recipient, no deadline." },
        { t: "@Kenji, can you update section 2 of the docs to the new process by Friday?", ok: true, fb: "Top: concrete person, concrete part, concrete deadline." },
      ], learn: {
        title: "A complaint is not a request",
        text: "“The docs are out of date” describes a problem and assigns it to nobody, in remote teams that message simply evaporates. Softeners (“maybe”, “someone”, “at some point”) feel polite but really just hand the decision to no one. Every ambiguity in async work costs a full message round-trip, or worse, silence. The polite version isn't vagueness, it's clarity plus an exit: name the person, the exact part, the deadline, and invite pushback.",
        steal: "@Name, can you update section 2 to the new process by Friday? If that doesn't fit your week, tell me what would.",
      } },
    ],
  },
  feedback: {
    key: "feedback", category: "communication", emoji: "💬", title: "Feedback Gym", skill: "Constructive feedback",
    intro: "Good feedback follows the SBI method: Situation – Behavior – Impact. Choose the feedback that's appreciative AND clear.",
    closing: "SBI separates observation from judgment: concrete situation, observable behavior, its impact on you. That keeps feedback fair and acceptable.",
    howItWorks: ["Read a feedback situation", "Pick the version that's kind and clear", "Learn why it lands without triggering defense"],
    concepts: ["SBI method", "Observation vs. judgment", "Praise that's specific", "Receiving feedback", "Feedback timing"],
    estMinutes: 5,
    metaTags: ["Private & solo"],
    rounds: [
      { msg: "A colleague often interrupts you in meetings. How do you give feedback?", options: [
        { t: "You're so dominant and never let anyone finish.", ok: false, fb: "A character judgment (“you are…”). That triggers defensiveness." },
        { t: "In the standup today you interrupted me twice before I was done. It threw me off.", ok: true, fb: "SBI at its purest: situation, concrete behavior, impact on you, without an attack." },
        { t: "You always talk over everyone.", ok: false, fb: "“Always” generalizes and describes no concrete behavior." },
      ], learn: {
        title: "Behavior can change, character can only defend itself",
        text: "The moment feedback describes who someone IS (“dominant”, “sloppy”, “difficult”), the only possible answer is defense, because nobody can change their character by Friday. Describe what happened and what it did to you instead: a time, a behavior, an impact. That version is checkable, answerable, and changeable. Watch for the two smuggle-words “always” and “never”, they turn any observation back into a verdict.",
        steal: "In today's standup I was interrupted twice before finishing, and it threw me off. Can we let each other land the point?",
      } },
      { msg: "You want to give positive feedback (which often gets missed!). Which is most effective?", options: [
        { t: "Well done, keep it up!", ok: false, fb: "Nice, but vague, the person doesn't know what exactly was good." },
        { t: "In the demo yesterday you explained the client's question calmly and in simple words. That saved us the deal.", ok: true, fb: "Praise works with SBI too: concrete, observable, with impact. That reinforces specifically." },
        { t: "You're just a natural.", ok: false, fb: "Sounds nice, but it's unspecific and hard to repeat." },
      ], learn: {
        title: "Vague praise is candy, specific praise is a map",
        text: "“Well done” feels good for a minute; a concrete description of what worked tells the person exactly what to do more of. Same SBI skeleton as criticism: situation, behavior, impact. Two habits make praise powerful: name the impact (“that saved us the deal”), and deliver it soon, not saved up for the annual review. Healthy teams run on far more specific positive feedback than negative, most run a deficit.",
        steal: "In the demo yesterday, the way you answered the client calmly in simple words saved us the deal. More of exactly that.",
      } },
      { msg: "Your team lead gives you critical feedback that stings, and part of you thinks it's unfair. What's the strongest reaction in the moment?", options: [
        { t: "I defend myself point by point, right away, so the wrong picture doesn't stick.", ok: false, fb: "Understandable, but in the heat you defend instead of listen, and the conversation becomes a court case." },
        { t: "I say nothing, swallow it, and quietly resent it.", ok: false, fb: "The sting stays, the disagreement goes underground, and nothing gets clarified or corrected." },
        { t: "I ask for the concrete situation behind it, say thanks, and take a day before I respond.", ok: true, fb: "Receiving is a skill too: get the data, buy time, respond when your cortex is back in charge." },
      ], learn: {
        title: "Receiving feedback is a skill of its own",
        text: "You don't have to agree with feedback to receive it well. Three moves: ask for the concrete situation behind it (turn a verdict back into data), thank the person for the risk they took saying it, and give yourself 24 hours before responding. Agreement is optional, curiosity is not. The rebuttal you write in your head during their sentence is the one you'll regret.",
        steal: "Thanks, I want to take this seriously. Which situation is this based on? And give me a day to sit with it, then let's talk details.",
      } },
      { msg: "Something a colleague did last month still bothers you. The annual review is coming up in three weeks. When do you raise it?", options: [
        { t: "In the annual review, that's what it's for.", ok: false, fb: "By then it's cold: the person can't remember the details, and it lands as a stored-up grievance." },
        { t: "Not at all. After a month it would be petty to bring it up.", ok: false, fb: "The bother doesn't expire, it compounds. Unspoken feedback tends to leak out sideways as irritation." },
        { t: "This week, in a short 1:1: small, fresh and private beats big, old and official.", ok: true, fb: "Feedback has a shelf life. Small and soon keeps it a conversation, saved-up makes it a case file." },
      ], learn: {
        title: "Feedback has a shelf life",
        text: "The value of feedback decays fast: fresh, it's a helpful observation, aged, it's an indictment with exhibits. Waiting for the official moment (review season) also teaches your team that feedback is an event instead of a habit. The rule of thumb: if it still bothers you after two days, it earns a two-minute conversation this week, private and casual. Reviews are for patterns, not for surprises.",
        steal: "Do you have two minutes today? I'd rather mention something small now than let it grow into something big.",
      } },
    ],
  },
  culture: {
    key: "culture", category: "communication", emoji: "🌍", title: "Culture Code", skill: "Intercultural communication",
    intro: "Across our offices, many “conflicts” are really different cultural norms. Decode the scenes, all set between the places we actually work, and choose the reaction that reads the situation correctly instead of taking it personally.",
    closing: "Golden rule: behavior is often culturally shaped, not personally meant. Make expectations explicit and ask (“How is that usually done where you're from?”), instead of judging from your own norm.",
    howItWorks: ["Read a cross-cultural scene", "Choose the culturally-aware reaction", "Decode the norm behind the behavior"],
    concepts: ["The Culture Map", "Direct vs. indirect", "Consensus vs. top-down", "Task vs. relationship trust"],
    estMinutes: 6,
    metaTags: ["Private & solo"],
    rounds: [
      { speaker: { name: "Oliver", flag: "🇬🇧" }, dim: "Giving criticism: direct ↔ indirect", msg: "You send your plan to London. Oliver replies: “Interesting approach. I just wonder whether the timeline might be slightly ambitious. But you know the details better than I do.” You read it as a green light.", options: [
        { t: "I take it at face value and go ahead, he said it's interesting.", ok: false, fb: "Classic misread. In British understatement, “slightly ambitious” plus a compliment often means: this will not work." },
        { t: "I ask him to be concrete: “Would you say the timeline doesn't hold? I'd rather hear it plainly.”", ok: true, fb: "Exactly: you invite the plain version instead of decoding. That saves weeks of wrong assumptions." },
        { t: "I think: why doesn't he just say it, that's passive-aggressive.", ok: false, fb: "That's judging from your own norm. Softening is politeness in his dialect, not evasion." },
      ], learn: {
        title: "Criticism has a dialect, and British is the trickiest",
        text: "Some cultures say “this is wrong” and mean it kindly; others wrap the same message in three softeners and expect you to hear it anyway. British understatement is the most famous trap for Dutch, German and US colleagues: “I wonder whether…” often means no, and “with the greatest respect” rarely signals respect. Neither style is more honest. The reliable move is to ask for the plain version, and to say which version you yourself speak.",
        steal: "I'd rather hear it plainly than politely. Would you say this doesn't hold?",
      } },
      { speaker: { name: "Sanne", flag: "🇳🇱" }, dim: "Giving criticism: the other extreme", msg: "In the review, Sanne from Amsterdam says in front of everyone: “No, that part is simply wrong, we can't ship that.” You feel attacked.", options: [
        { t: "I fire back, that tone is unacceptable.", ok: false, fb: "Escalates something that was never meant as an attack. In Dutch directness this is normal, even respectful." },
        { t: "I say nothing and pull back from the project.", ok: false, fb: "Understandable, but you withdraw over a style difference, and she won't even notice why." },
        { t: "I take the content, not the tone: “Good, tell me which part exactly, then we'll fix it.”", ok: true, fb: "Right: separate the message from its packaging. Directness here is a sign she takes your work seriously." },
      ], learn: {
        title: "Blunt is not rude",
        text: "In the Netherlands and the Nordics, saying plainly that something is wrong is a form of respect: it assumes you are robust and that the work matters more than the wrapping. Dressing criticism up would feel evasive, even dishonest. The same sentence in London or Toronto would land as an attack, which is why mixed teams need the rule out loud: we aim at the work, never at the person, and nobody has to decode anything.",
        steal: "Tell me which part exactly. I'd rather have it blunt than wrapped.",
      } },
      { speaker: { name: "Mateo", flag: "🇪🇸" }, dim: "Time & planning: linear ↔ flexible", msg: "The call starts at 5:00pm. Mateo in Madrid joins at 5:08, completely relaxed, and for you that's late.", options: [
        { t: "I raise it with the team: “Let's agree together on what ‘on time' means for us.”", ok: true, fb: "Strong: instead of judging, you make the expectation explicit. That resolves time conflicts for good." },
        { t: "I make a pointed remark about his lateness.", ok: false, fb: "Shaming worsens the relationship. In more flexible time cultures, 5:08 often doesn't register as “late”." },
        { t: "I make a mental note: Mateo is unreliable.", ok: false, fb: "A snap judgment. It's a different sense of time, not a lack of reliability." },
      ], learn: {
        title: "“On time” is a team setting, not a universal truth",
        text: "Some cultures treat a start time as a precise commitment, others as a friendly approximation, and both sides think they're being normal. Across a company with Munich, Madrid and Melbourne on the same call, this is the single most common silent irritation. The mistake isn't 5:08, it's that the team never defined what “on time” means. Norms that stay implicit get enforced through resentment; norms made explicit get followed.",
        steal: "Let's agree what “on time” means for this team, so nobody has to guess or judge.",
      } },
      { speaker: { name: "Elin", flag: "🇸🇪" }, dim: "Deciding: top-down ↔ consensus", msg: "You want to settle the direction in today's call. Elin in Stockholm asks to loop in two more people first and come back next week. For you that feels slow.", options: [
        { t: "I decide now, we can inform the others afterwards.", ok: false, fb: "Fast on paper. In a consensus culture, a decision made over people's heads gets quietly re-opened later." },
        { t: "I make the trade-off explicit: “Is this a decision we need everyone behind, or one I should just call?”", ok: true, fb: "Exactly: you name the process instead of fighting about the pace. Then the speed question becomes a shared choice." },
        { t: "I think: Swedes just can't decide anything.", ok: false, fb: "A stereotype that misses the logic. Broad buy-in up front usually means faster, smoother execution afterwards." },
      ], learn: {
        title: "Consensus is slow at the start and fast at the end",
        text: "Sweden and the Netherlands sit at the consensus end: many people are consulted, the decision takes longer, and once made it rarely gets reopened. The US and UK tend to decide faster and then spend the saved time re-litigating and chasing buy-in. Neither is better, but mixing them without naming it produces the classic frustration: one side feels steamrolled, the other feels blocked. Say up front which kind of decision this is.",
        steal: "Is this one we need everyone behind, or one I should simply call? Let's agree before we start.",
      } },
      { speaker: { name: "Rafa", flag: "🇧🇷" }, dim: "Trust: task-based ↔ relationship-based", msg: "Before the actual topic, Rafa first wants to chat and connect personally. For you that's too much lead-up.", options: [
        { t: "I take the few minutes, relationship is the basis for the work here.", ok: true, fb: "Right: in relationship-based cultures, trust grows through the person. That's not lost time, it's the foundation." },
        { t: "I interrupt and get straight to the point.", ok: false, fb: "Can come across as cold and rude and cost trust, especially when trust is built through relationship." },
        { t: "Small talk is a waste of time, I think.", ok: false, fb: "That's your norm. For others, that's exactly the trust-building that makes good collaboration possible." },
      ], learn: {
        title: "Two currencies of trust",
        text: "Task-based cultures build trust through work: you deliver reliably, so I trust you. Relationship-based cultures build it through the person: I know you, so I trust your work. If you're task-based, small talk feels like the queue before the real thing; for your counterpart, it IS the real thing, the infrastructure everything else runs on. Five personal minutes at the start of a call are often the highest-yield minutes in it.",
        steal: "Before we jump into the agenda: how have you been since we last spoke?",
      } },
    ],
  },
  leadership: {
    key: "leadership", category: "leadership", emoji: "🎲", title: "Decision Roulette", skill: "Leadership",
    scoreNoun: "confident decisions", proLabel: "Leadership pro!",
    intro: "Leadership shows in small decisions, regardless of title. Read the dilemma and choose the most confident reaction. Then you'll see the consequence and the matching leadership principle.",
    closing: "Good leadership usually means: raise things early and calmly, coach instead of command, give feedback privately and concretely, and under uncertainty make a reversible decision rather than none at all.",
    howItWorks: ["Read a real leadership dilemma", "Choose your most confident reaction", "See the consequence and the principle behind it"],
    concepts: ["GROW coaching", "SBI feedback", "Reversible decisions", "Psychological safety", "Amplification", "The 70% rule", "Yes-if"],
    estMinutes: 8,
    metaTags: ["Private & solo"],
    rounds: [
      { dim: "Delegation & trust", msg: "A team member misses a deadline for the third time. You're annoyed. How do you react as an (informal) leader?", options: [
        { t: "From now on I check every intermediate step daily.", ok: false, fb: "Consequence: micromanagement. It solves the problem short-term, but undermines trust and ownership." },
        { t: "I just take the task off their plate.", ok: false, fb: "Consequence: you become the bottleneck and the person learns nothing. Overload is guaranteed." },
        { t: "I seek a calm conversation: “What's holding you up? What do you need to hit the deadline?”", ok: true, fb: "Confidently led (GROW model): understand first, then clarify the solution & responsibility together. Coach instead of punish." },
      ], learn: {
        title: "The GROW model, coaching in 4 questions",
        text: "Instead of fixing it for them, walk them through four questions: Goal (what should be true by when?), Reality (what's actually in the way?), Options (what could you try?), Will (what will you do, by when?). The person keeps ownership, you get reliability back. Rule of thumb: if you're talking more than they are, you're commanding, not coaching.",
        steal: "What would need to be true for you to hit the next deadline comfortably?",
      } },
      { dim: "Moderating conflict", msg: "Two colleagues clash in the meeting, the mood tips. Everyone's watching how you react.", options: [
        { t: "I let it run, they can sort it out among themselves.", ok: false, fb: "Consequence: the conflict keeps smoldering and poisons the team dynamic. Looking away is also a decision." },
        { t: "I name it calmly: “I notice two views are colliding here, let's hear both of them out clearly.”", ok: true, fb: "Confident: you make the conflict discussable without taking sides. Creates psychological safety." },
        { t: "I side with the person who's usually right on the facts.", ok: false, fb: "Consequence: taking sides damages trust and reinforces camp-building." },
      ], learn: {
        title: "Name the dynamic, not the guilty party",
        text: "In a heated moment the team doesn't need a judge, it needs someone who makes the situation speakable. Describe what's happening on the process level (“two views are colliding”) instead of who's right. That lowers the temperature, keeps both faces intact, and signals: conflict is allowed here, contempt is not. That's the core of psychological safety.",
        steal: "I notice we have two strong views here. Let's give each one two minutes, uninterrupted.",
      } },
      { dim: "Difficult feedback", msg: "The work quality of an otherwise strong colleague has noticeably dropped. How do you raise it?", options: [
        { t: "I mention it casually in the team call so everyone hears.", ok: false, fb: "Consequence: public criticism shames and destroys safety. Criticism belongs one-on-one." },
        { t: "I say nothing, she'll surely notice herself.", ok: false, fb: "Consequence: the problem grows, and you miss the chance to support early." },
        { t: "I ask for a 1:1 and use SBI: concrete situation, observed behavior, its impact, and I ask questions.", ok: true, fb: "Confident (SBI + 1:1): concrete, appreciative, private. That keeps feedback acceptable and solution-oriented." },
      ], learn: {
        title: "SBI: feedback that lands instead of hurts",
        text: "SBI = Situation, Behavior, Impact. Name the concrete situation (“in Tuesday's review”), the observable behavior (“the numbers were missing”), and the impact on you or the team (“we couldn't decide”). No character judgments (“you're sloppy”), no “always/never”. Then hand over the microphone: ask what's going on. Praise works with SBI too, and lands twice as well.",
        steal: "In Tuesday's review the numbers were missing, so we couldn't decide. What happened, and how can I help?",
      } },
      { dim: "Deciding under uncertainty", msg: "You have to set a direction, but data is still missing. The team looks to you.", options: [
        { t: "I wait until we really have all the information.", ok: false, fb: "Consequence: paralysis. Perfect data rarely exists, hesitating blocks the whole team." },
        { t: "I decide quickly alone and communicate it as final.", ok: false, fb: "Consequence: pace, yes, but without input & without a way back you risk a wrong call and resistance." },
        { t: "I make a deliberately reversible decision, explain the assumption and set a review date.", ok: true, fb: "Confident: able to act despite uncertainty. Reversible decisions + transparency = pace without recklessness." },
      ], learn: {
        title: "One-way vs. two-way doors",
        text: "Sort decisions into two kinds: one-way doors (hard to undo, decide slowly and carefully) and two-way doors (reversible, decide fast and learn). Most everyday decisions are two-way doors treated like one-way doors. Say your assumption out loud, pick a review date, and commit until then. Speed comes from reversibility, not from certainty.",
        steal: "Let's treat this as a two-way door: we go with option A, assumption X, and we review it in two weeks.",
      } },
      { dim: "Credit & visibility · tricky", msg: "In a meeting with senior leadership, someone presents your teammate Lena's idea as their own. Lena says nothing. You're only a peer. What do you do, right there in the room?", options: [
        { t: "Nothing. It's Lena's battle, she can speak up for herself.", ok: false, fb: "Consequence: silence normalizes credit-taking, and Lena learns the team won't back her. Bystanding is a choice too." },
        { t: "I call it out: “Hold on, that was Lena's idea, not yours.”", ok: false, fb: "Tempting, and better than silence. But framing it as an accusation in front of seniors forces defensiveness and makes the meeting about the conflict instead of the idea." },
        { t: "I amplify: “Strong point, it builds directly on what Lena proposed earlier. Lena, want to walk us through the detail?”", ok: true, fb: "Attribution restored, no one publicly shamed, and Lena gets the floor. The idea stays center stage." },
      ], learn: {
        title: "Amplification: restore credit without a courtroom",
        text: "When credit slips to the wrong person, you rarely need an accusation, you need re-attribution. Repeat the idea, name the originator, and hand them the microphone. The room updates who it belongs to, the taker keeps face, and you've shown the team that credit is protected here. If it happens repeatedly, that's a different conversation, in private, with the pattern named.",
        steal: "It builds directly on what Lena proposed earlier. Lena, want to walk us through the detail?",
      } },
      { dim: "Delegation under pressure · tricky", msg: "Big deadline week. A task would take you 2 focused hours. Your junior colleague would need a full day and the result would be rougher. Everyone expects pace from you.", options: [
        { t: "I do it myself. Fastest, safest, and the team needs pace right now.", ok: false, fb: "Tempting, and this week it's true. But do the math over a year: you stay the bottleneck, the junior stays junior, and every deadline week looks exactly like this one." },
        { t: "I hand it over with the outcome and a midpoint check-in, and accept a good-enough result.", ok: true, fb: "Short-term slower, long-term the only version that scales. The check-in catches the big misses without hovering." },
        { t: "I hand it over, then quietly rewrite it in the evening so the quality is right.", ok: false, fb: "Consequence: the junior learns nothing (or worse, false confidence), you work double, and the real quality bar stays invisible." },
      ], learn: {
        title: "The hero trap, and the 70% rule",
        text: "If someone can do a task about 70% as well as you, delegating it is usually the right call, because your last 30% is bought with the whole team's future capacity. Delegate the outcome, not the steps: say what good looks like and by when, agree one midpoint check-in, and resist fixing the result in secret. Feedback on a rough draft teaches; a silent rewrite teaches nothing.",
        steal: "Here's the outcome we need by Thursday. Let's look at a midpoint version Wednesday noon. What do you need from me to get there?",
      } },
      { dim: "Saying no to a peer · tricky", msg: "Your team is already at its limit. The lead of another team asks you “as a quick favor” for something that would quietly blow up your sprint. Saying no feels uncollegial.", options: [
        { t: "I take it. Good relationships with other teams matter more than one sprint.", ok: false, fb: "Consequence: your team pays for your harmony, silently. And the next “quick favor” is already in the mail, because yes worked." },
        { t: "I decline: “Sorry, we simply don't have capacity.”", ok: false, fb: "Honest, and sometimes necessary. But a flat no without alternatives reads as unwilling, and it hides the real question: what should come first?" },
        { t: "I make the trade-off visible: “We can do this if X moves by a week. Which is more important right now?”", ok: true, fb: "A yes-if instead of a yes or a no: the cost becomes visible, the priority call lands where it belongs, and nobody has to be the villain." },
      ], learn: {
        title: "Yes-if: the no that keeps the relationship",
        text: "Between silent self-sacrifice and a hard no there's a third move: name the cost and share the decision. “Yes, if X moves” turns a favor into a visible priority call. Your team is protected, the other lead keeps a path forward, and recurring overload becomes data instead of resentment. Protecting your team's focus is not uncollegial, it's your job.",
        steal: "We can take this if X moves by a week. Which of the two is more important right now?",
      } },
    ],
  },
};

/* ── Live games from the game-design sheets (solo-playable adaptations) ── */
GAMES.commonground = {
  key: "commonground", category: "bonding", kind: "commonground", emoji: "🤝",
  title: "Common Ground", skill: "Intercultural awareness",
  intro: "Make invisible work norms visible. Position yourself on the scale, then it appears how differently your team sees the same question. No right, no wrong.",
  closing: "The same terms mean something different to everyone. That very spread is the conversation starter: make expectations visible instead of assuming them.",
  estMinutes: 5, metaTags: ["Team or solo"],
  howItWorks: ["Read a work-norm statement", "Place yourself on the scale", "See how differently the team reads the same thing"],
  concepts: ["Invisible norms", "Making expectations explicit"],
  rounds: [],
};
GAMES.signalnoise = {
  key: "signalnoise", category: "communication", kind: "signalnoise", emoji: "📡",
  title: "Signal & Noise", skill: "Close the say-understand gap",
  intro: "How big is the gap between what's meant and what lands? Read a pure word description and draw what you understand, then compare with the original.",
  closing: "Words leave room. In round 2 you're allowed to ask questions. That very feedback closes the gap. Carry it into your workday.",
  estMinutes: 5, metaTags: ["Draw & compare", "2 rounds"],
  howItWorks: ["Read a words-only description", "Draw what you understand", "Compare with the original, then retry with feedback"],
  concepts: ["The say-understand gap", "Feedback loops"],
  rounds: [],
};
GAMES.failforward = {
  key: "failforward", category: "bonding", kind: "failforward", emoji: "🛟",
  title: "Fail Forward", skill: "Psychological safety & resilience",
  intro: "Worst-case lottery: draw a fictional, exaggerated disaster card and react spontaneously. No one shares anything personal, humor lowers the barrier. The reflection is the learning.",
  closing: "Playing through mistakes in a safe space builds resilience and safety. In a real team: mistakes are allowed. What counts is the next step.",
  estMinutes: 5, metaTags: ["Solo or team", "Playful"],
  howItWorks: ["Draw an exaggerated disaster card", "React spontaneously, no real secrets shared", "Reflect, that's where the learning sits"],
  concepts: ["Psychological safety", "Resilience", "Mistakes as learning"],
  rounds: [],
};

GAMES.crisisroom = {
  key: "crisisroom", category: "leadership", kind: "crisisroom", emoji: "🚨",
  title: "Crisis Room", skill: "Situational leadership & self-organization",
  intro: "A fictional crisis, a time limit, no pre-named leader. You make decisions under pressure, react to unexpected turns, and reflect afterwards on which role you took.",
  closing: "Leadership emerges situationally, not from titles. Whoever brings structure under pressure, offers options or stays calm, leads, even without a role. In a real team, notice when you take on which role.",
  estMinutes: 10, metaTags: ["Timed", "Solo or live"],
  howItWorks: ["A fictional crisis lands and the clock starts", "Make calls under pressure as new turns hit", "Capture your plan, roles and a plan B", "Reflect on which role you naturally took"],
  concepts: ["Situational leadership", "Self-organization", "Deciding under pressure"],
  rounds: [],
};

GAMES.feedbackclass = {
  key: "feedbackclass", category: "leadership", kind: "feedbackclass", emoji: "🎓",
  title: "Feedback Masterclass", skill: "Build a feedback culture · for leads",
  intro: "An interactive mini-class: what holds you back from giving feedback? You choose your barriers, work through short learning paths with scenarios and practice how feedback lands, incl. culture map.",
  closing: "",
  estMinutes: 10, metaTags: ["Interactive class", "Private"],
  howItWorks: ["Pick the barriers that hold you back", "Work through short scenario-based paths", "Place feedback styles on the culture map", "Practice wording that actually lands"],
  concepts: ["SBI method", "Feedback barriers", "Culture map"],
  rounds: [],
};

GAMES.defuse = {
  key: "defuse", category: "communication", route: "/app/live/defuse", emoji: "💣",
  title: "Defuse", skill: "Precise communication under pressure · Live",
  intro: "Asymmetric live game: one sees the device, the others the manual. Only precise talking defuses it.",
  closing: "",
  estMinutes: 10, metaTags: ["Live", "In pairs+"],
  howItWorks: ["One sees the device, the others hold the manual", "Talk precisely enough to defuse it in time", "Debrief what made the talk clear or murky"],
  concepts: ["Precision under pressure", "Shared language"],
  rounds: [],
};
GAMES.heist = {
  key: "heist", category: "bonding", route: "/app/live/heist", emoji: "🗝️",
  title: "The Heist", skill: "Team effort · Live escape room",
  intro: "Collaborative escape room: no one sees all the clues. Only by sharing and combining do you break out together.",
  closing: "",
  estMinutes: 15, metaTags: ["Live", "Team"],
  howItWorks: ["Everyone gets different clues", "Share and combine what each of you sees", "Break out together before time runs out"],
  concepts: ["Information sharing", "Collaboration"],
  rounds: [],
};

/* ── Communication: One Clear Ask (solo) + Translate This (live) ── */
GAMES.oneclearask = {
  key: "oneclearask", category: "communication", route: "/app/communication/oneclearask", emoji: "🎯",
  title: "One Clear Ask", skill: "Turn fuzzy into one clear request · Solo, daily",
  intro: "Daily micro-challenge: turn a situation into a crystal-clear request, along four building blocks.",
  closing: "",
  estMinutes: 3, metaTags: ["Solo", "Daily"],
  howItWorks: ["Take a real, fuzzy situation", "Shape it into one clear ask", "Check it against the four building blocks"],
  concepts: ["Who · What · By when", "Crisp requests"],
  rounds: [],
};
GAMES.translatethis = {
  key: "translatethis", category: "communication", route: "/app/live/translatethis", emoji: "🔁",
  title: "Translate This", skill: "Active listening · Live, in pairs",
  intro: "One talks, the other mirrors before replying. Makes the gap between said and understood tangible.",
  closing: "",
  estMinutes: 8, metaTags: ["Live", "In pairs"],
  howItWorks: ["One person talks", "The other mirrors before replying", "Notice the gap between said and understood"],
  concepts: ["Mirroring", "Active listening"],
  rounds: [],
};

/* ── Performance-Driven Culture: Ownership Cards (solo+live) + The Trade-Off (live) ── */
GAMES.ownershipcards = {
  key: "ownershipcards", category: "performance", route: "/app/performance/ownershipcards", emoji: "🛡️",
  title: "Ownership Cards", skill: "Responsibility without blame · Solo & Live",
  intro: "Practice constructive responsibility instead of blame. Mistakes as a source of learning, on fictional cards.",
  closing: "",
  estMinutes: 8, metaTags: ["Solo & live"],
  howItWorks: ["Draw a fictional mistake card", "Choose the response that owns it, without blame", "See how ownership turns a mistake into learning"],
  concepts: ["Ownership vs. blame", "Learning from mistakes"],
  rounds: [],
};
GAMES.thetradeoff = {
  key: "thetradeoff", category: "performance", route: "/app/live/thetradeoff", emoji: "⚖️",
  title: "The Trade-Off", skill: "Saying yes means saying no too · Live",
  intro: "You can't do everything at once. Prioritize together and make the trade-offs visible, deliberately leaving things out is the win.",
  closing: "",
  estMinutes: 10, metaTags: ["Live", "Team"],
  howItWorks: ["Face more asks than you can possibly do", "Prioritize together, out loud", "Make the deliberate 'no's visible"],
  concepts: ["Prioritization", "Trade-offs", "Focus"],
  rounds: [],
};

/* ── Performance-Driven Culture: Goalcraft, solo + live ── */
GAMES.goalcraft = {
  key: "goalcraft", category: "performance", route: "/app/performance/goalcraft", emoji: "📐",
  title: "Goalcraft", skill: "Vague becomes measurable · Solo & Live",
  intro: "Turn a vague directive into a goal that pulls instead of pushes. Solo to practice, or live with the team.",
  closing: "",
  estMinutes: 8, metaTags: ["Solo & live"],
  howItWorks: ["Start from a vague directive", "Shape it into a goal that pulls, not pushes", "Make it concrete and measurable"],
  concepts: ["Outcome over output", "Measurable goals"],
  rounds: [],
};

/* ── Onboarding: First Week Quest, solo to team over the first days ── */
GAMES.firstweek = {
  key: "firstweek", category: "onboarding", route: "/app/onboarding/firstweek", emoji: "🌅",
  title: "First Week Quest", skill: "Arriving & connecting · Solo & Team",
  intro: "Guides you through the first days: small steps that connect you with the team quite naturally.",
  closing: "",
  estMinutes: 10, metaTags: ["Solo → team", "Over your first days"],
  howItWorks: ["Take small steps, day by day", "Connect with the team naturally", "Build momentum through your first week"],
  concepts: ["Gentle onboarding", "Belonging"],
  rounds: [],
};

/* ── Leadership: 1:1 Companion, structured guide for one-on-ones ── */
GAMES.oneonone = {
  key: "oneonone", category: "leadership", route: "/app/leadership/oneonone", emoji: "🧭",
  title: "1:1 Companion", skill: "Better one-on-ones · Solo & shared",
  intro: "Turn a routine check-in into a conversation worth having: a shared agenda, rotating questions, a gentle guide, and agreements that carry over each time.",
  closing: "",
  estMinutes: 15, metaTags: ["Solo prep + shared", "Private"],
  howItWorks: ["Prep privately, then build a shared agenda", "Capture what they raise, add your own topics", "Follow the gentle guide with rotating questions", "Leave with agreements that carry into the next one"],
  concepts: ["Shared agenda", "Rotating questions", "Carry-over agreements", "No HR reporting"],
  rounds: [],
};

/* ── Conflict & Repair: private solo preparation tool ── */
GAMES.cleartheair = {
  key: "cleartheair", category: "conflict", route: "/app/conflict/cleartheair", emoji: "🌬️",
  title: "Clear the Air", skill: "Raise tensions fairly · Solo & private",
  intro: "Sort out a tension calmly for yourself and find a good way to raise it. Calm, fair and without blame.",
  closing: "",
  estMinutes: 8, metaTags: ["Solo", "Private"],
  howItWorks: ["Arrive with three guided breaths", "Sort the tension out calmly, facts, feeling, need", "Shape a fair way to raise it, no blame"],
  concepts: ["Fair repair", "Non-blaming language", "The gap between spark and reaction"],
  rounds: [],
};

GAMES.conflictstyles = {
  key: "conflictstyles", category: "conflict", route: "/app/conflict/styles", emoji: "🎭",
  title: "Conflict Styles", skill: "Know your default · Solo & private",
  intro: "React to a few everyday conflict moments and discover which of the five conflict styles you lean on by default, plus when each one actually helps. A lens, not a label.",
  closing: "",
  estMinutes: 5, metaTags: ["Solo & private", "Educational"],
  howItWorks: ["React to a few quick conflict moments", "See which style you reach for by default", "Learn when each of the five styles helps, and costs"],
  concepts: ["Thomas-Kilmann modes", "Assertiveness × cooperation", "No style is 'best'"],
  rounds: [],
};

GAMES.repairkit = {
  key: "repairkit", category: "conflict", route: "/app/conflict/repair", emoji: "🧰",
  title: "Repair Kit", skill: "Mend after a rupture · Solo & private",
  intro: "After friction, a genuine repair matters more than being right. Work through the impact, own your part, and shape a message that opens the door again.",
  closing: "",
  estMinutes: 5, metaTags: ["Solo & private"],
  howItWorks: ["Look at what happened, from both sides", "Own your part, even a small one", "Shape a warm, non-blaming way back in"],
  concepts: ["Repair over being right", "Owning your part", "Impact before intent"],
  rounds: [],
};

/* ── Transitions: the human side of changing ownership ──────────────────────
   Specific to a buy-and-hold / acquisition environment: arriving as a new
   owner, holding a confidence during a live process, and working with a
   founder after the sale. Deliberately out of scope: anything touching
   redundancies or restructuring process, which is legal territory, not a game. */

GAMES.dayone = {
  key: "dayone", category: "transitions", emoji: "🚪", title: "Day One", skill: "Arriving as the new owner",
  scoreNoun: "trust-building moves", proLabel: "Safe pair of hands!",
  intro: "The deal closed on Friday. On Monday you meet a team of fourteen people whose company you now own, and who did not choose you. What you say in the first hour sets the tone for the first year. Choose the move that builds trust instead of buying short-term calm.",
  closing: "The pattern across all five: say only what you can keep, name the question nobody dares ask, and understand why something works before you improve it. Trust in week one is built almost entirely out of honesty about what you do not know yet.",
  howItWorks: ["Read a real post-acquisition moment", "Choose what you actually say", "See the consequence and the principle behind it"],
  concepts: ["Promise only what you can keep", "Chesterton's fence", "Naming the unasked question", "Earned vs. formal authority"],
  estMinutes: 6,
  metaTags: ["Private & solo"],
  rounds: [
    { dim: "The first sentence", msg: "You are standing in front of the acquired team for the first time. Fourteen faces, almost no eye contact. You have one opening sentence.", options: [
      { t: "“First of all: nothing is going to change.”", ok: false, fb: "The kindest sentence in the room and the most expensive. You cannot keep it, and the first promise you break is the one they will quote back to you for years." },
      { t: "“Let's be honest, quite a lot is going to change.”", ok: false, fb: "Honest, but you just confirmed their worst fear and gave them nothing to hold. Candour without specifics is just anxiety with better manners." },
      { t: "“Here is what I know will stay the same, here is what I genuinely don't know yet, and here is when you'll hear from me.”", ok: true, fb: "This is the one. You traded comfort you cannot deliver for certainty you can. People can carry uncertainty surprisingly well, as long as it comes with a date." },
    ], learn: {
      title: "Certainty you can keep beats comfort you can't",
      text: "Every new owner is tempted by “nothing will change”, because it visibly relaxes the room. It is also the single most damaging thing you can say, because something always changes, and on that day you stop being the person who meant well and become the person who lied. The durable alternative has three parts: what is fixed, what is genuinely open, and when the open part gets answered. The third part is the one people remember. A date turns an unanswered question into a scheduled one.",
      steal: "Here's what I know today, here's what I don't know yet, and here's when I'll come back to you on it.",
    } },
    { dim: "The silence", msg: "You finish and ask if there are questions. Nobody says anything. The silence runs long enough to get uncomfortable.", options: [
      { t: "I take it as a good sign and move on, they seem on board.", ok: false, fb: "Almost never true. Silence in this particular room is risk assessment, not agreement. Nobody wants to be the first person to look worried in front of the new owner." },
      { t: "I fill the gap with more detail about the group and the strategy.", ok: false, fb: "Understandable, but now it is a monologue. The more you talk, the more the silence becomes permanent, and you have taught them that this is a broadcast." },
      { t: "I name it: “I'd guess some of you are wondering what this means for your own work. I'd much rather you asked me than guessed.”", ok: true, fb: "Exactly. You asked the question for them, so nobody has to volunteer as the worried one. Follow it with a private channel, because the real questions arrive one-to-one." },
    ], learn: {
      title: "Silence in that room is not agreement, it's risk assessment",
      text: "People do not ask the question that matters most in front of their colleagues and a stranger who now owns the company. The cost of asking feels enormous and the cost of waiting feels like zero, so everybody waits, and you walk out thinking it went well. The fix is to say the unasked question out loud yourself. It costs you nothing, it signals that the topic is allowed, and it moves the conversation from the corridor into the room. Then open a one-to-one route, because that is where the honest version will actually arrive.",
      steal: "Let me say the question out loud, so nobody has to be the one who asks it.",
    } },
    { dim: "The obvious improvement", msg: "By day three you have spotted a process that is clearly inefficient. You could fix it this week and show some early momentum.", options: [
      { t: "Change it now. Early wins build credibility.", ok: false, fb: "Early wins build credibility when they are wins. Changing something you do not understand yet, in a company you have owned for three days, mostly builds a reputation for not asking." },
      { t: "Say nothing for the first year and only observe.", ok: false, fb: "Too far the other way. You were not brought in to be a tourist, and a year of visible passivity reads as either indifference or weakness." },
      { t: "Ask why it is like that before touching it: “Tell me the story of how this came to work this way.”", ok: true, fb: "Right. Strange processes in an acquired company are usually scar tissue from a real incident, and the customer behind it is often still a customer." },
    ], learn: {
      title: "Chesterton's fence, the acquirer's edition",
      text: "The old rule says: do not remove a fence from a field until you know why someone put it there. In a company built over fifteen years by people who are still sitting in the room, almost every odd process is a fence. It exists because a customer once churned, an audit once failed, or a founder once got burned. Some of those reasons expired years ago and the process should go. You cannot tell which is which from the outside, and asking takes ten minutes. The question also does something else for you: it tells the team that their history counts as knowledge rather than baggage.",
      steal: "Before I suggest changing this, walk me through why it works this way. What happened that made it necessary?",
    } },
    { dim: "The loaded pronoun", msg: "In a planning call you say “the way we do this at group level is…”. The energy in the room drops noticeably and you are not sure why.", options: [
      { t: "Carry on. They will get used to the new standard soon enough.", ok: false, fb: "They will get used to something, but it is likely to be keeping their real opinions away from you. The drop in the room was information and you just discarded it." },
      { t: "Stop referring to the group or its practices at all.", ok: false, fb: "Overcorrection. You bring genuinely useful experience from elsewhere and hiding it helps nobody. The problem was the framing, not the content." },
      { t: "Reframe it as an offer: “That's how it's worked elsewhere. I don't know yet whether it fits here. What would break if we tried it?”", ok: true, fb: "Good. Same information, completely different contract. You turned a standard being announced into an option being tested, and you asked the people who know where the bodies are buried." },
    ], learn: {
      title: "“We” is a loaded word in week one",
      text: "Every “we do it this way” from a new owner is heard as “you will do it this way, soon”, no matter how collegially you meant it. Early on you have not yet earned the right to use the first person plural about this company, and claiming it is the fastest way to be politely managed rather than told the truth. Offer practices as experiments with a visible exit, and ask what would break. That last question is the valuable one: the people in front of you know the dependencies you cannot see, and framing it this way gives them a safe, expert-shaped way to tell you no.",
      steal: "This is how it's worked elsewhere. I don't know yet whether it fits here. What would break if we tried it?",
    } },
    { dim: "The test question", msg: "A senior engineer asks, with a definite edge: “So how long until you sell us on to someone else?”", options: [
      { t: "Deflect it: “That's well above my pay grade.”", ok: false, fb: "Technically true, functionally a shrug. He asked the question he actually cares about and you told him it is not your department. That answer will be repeated at lunch." },
      { t: "Reassure him: “Never. You have my word.”", ok: false, fb: "Tempting, but you are promising something you do not individually control. A promise like this feels great on the day and becomes a grievance the moment anything changes." },
      { t: "Answer it straight, including the limit: here is how the model actually works, here is what I can commit to, and here is the part I honestly cannot promise.", ok: true, fb: "This is what buys trust. The person asking is not expecting a guarantee, they are testing whether you will give them a straight answer when it would be easier not to." },
    ], learn: {
      title: "The hostile question is the one that most wants an answer",
      text: "Edge in a question like this is usually fear wearing a coat. The engineer has a mortgage, a team and fifteen years of context, and he has just been told that none of it is in his hands any more. What he is actually testing is whether you are someone who answers hard questions or someone who manages them. Answering straight, and explicitly marking the part you cannot promise, is more convincing than any reassurance, because the visible limit is what makes the rest of your answer credible. People trust a qualified yes far more than an unqualified one.",
      steal: "Fair question, and you deserve a straight answer. Here's the honest version, including the part I can't promise.",
    } },
  ],
};

GAMES.quietperiod = {
  key: "quietperiod", category: "transitions", emoji: "🔒", title: "The Quiet Period", skill: "Confidentiality without stonewalling",
  scoreNoun: "clean calls", proLabel: "Discreet and still human!",
  intro: "Sooner or later you will know something you are not allowed to share, while the people around you are asking directly. Most people solve this badly in one of two ways: they lie, or they go cold. There is a third option, and it is learnable.",
  closing: "The whole skill in one line: protect the information, never the relationship at its expense. Name the boundary instead of denying it exists, give people a rhythm rather than hints, and do the repair the day it becomes public.",
  howItWorks: ["Read a moment where you can't say what you know", "Choose how you hold the line", "See what it costs, and the principle behind it"],
  concepts: ["Name the boundary, don't deny it", "Cadence over hints", "Silence reads as data", "Repair after the reveal"],
  estMinutes: 6,
  metaTags: ["Private & solo"],
  rounds: [
    { dim: "The direct question", msg: "A colleague you genuinely like leans in: “Is something going on with that company? You've been in a lot of closed calls lately.”", options: [
      { t: "“No, nothing. Just the usual.”", ok: false, fb: "The easy exit and the expensive one. When this becomes public, and it will, every other true thing you have ever told them gets quietly re-audited." },
      { t: "“I can't say anything.” Then change the subject briskly.", ok: false, fb: "You kept the secret and spent the relationship. The words were fine, the coldness around them told them they are in the out-group." },
      { t: "“There are things I can't talk about right now. That's not about trusting you, and when I can say more you'll hear it from me.”", ok: true, fb: "The third door. You confirmed nothing, you lied about nothing, and you explicitly told them the wall is structural rather than personal." },
    ], learn: {
      title: "Three doors, and only one keeps both the secret and the person",
      text: "You can lie, you can stonewall, or you can name the boundary. Lying works until the announcement, at which point it retroactively damages everything else you have said. Stonewalling keeps you technically clean while telling the other person they have been moved into a category. Naming the boundary is the only version that survives the reveal, because it is true on the day you say it and still true afterwards. The crucial addition is the second half: say that the silence is not about them, and that they will hear it from you. That sentence is what stops a professional boundary being read as a personal one.",
      steal: "There's something I can't discuss right now. That's not about you, and you'll hear it from me the moment I can say more.",
    } },
    { dim: "Three weeks of nothing", msg: "You have been visibly unavailable for three weeks. Your team has noticed and has started filling the gap with theories of their own.", options: [
      { t: "Ignore it. Rumours burn themselves out.", ok: false, fb: "They do not. In an information vacuum people do not stop reasoning, they just reason from worse inputs, and the version they settle on is almost always darker than the truth." },
      { t: "Drop a small hint, just enough to calm everyone down.", ok: false, fb: "The most dangerous option on the list. A hint is a leak you no longer control, and it teaches the team to read you, so from now on your tone of voice is a data source." },
      { t: "Give them a rhythm: “I can't tell you what. I can tell you I'll update you every Friday, and if there's nothing new I'll say that too.”", ok: true, fb: "Right. You cannot give them content, so you give them structure. A reliable “nothing new yet” removes most of the anxiety without leaking a single fact." },
    ], learn: {
      title: "People don't need information, they need a rhythm",
      text: "Most of the distress during a confidential process is not caused by the missing facts, it is caused by not knowing when the facts arrive. A predictable empty update is genuinely calming, because it converts an open-ended threat into a scheduled checkpoint, and it costs you nothing in confidentiality. Hints feel like the compassionate middle path and are the worst of all worlds: they are uncontrolled disclosure, they are unfair to whoever was not in the room, and they train your team to analyse your behaviour instead of asking you questions. Choose the boring cadence over the kind hint, every time.",
      steal: "I can't tell you what. I can tell you I'll update you every Friday, even when the update is “nothing new yet”.",
    } },
    { dim: "The accidental copy", msg: "An email lands in your inbox that you were clearly never meant to see. You have already read enough of it to understand what it is.", options: [
      { t: "Say nothing and quietly factor it into your decisions.", ok: false, fb: "Now you are carrying it, and anything you do with it is traceable back to information you should not have had. Convenient today, indefensible later." },
      { t: "Delete it and act as though it never arrived.", ok: false, fb: "Understandable instinct, but the circle is still wrong and nobody knows. If it reached you by mistake it has probably reached someone else, and only you can start that clock." },
      { t: "Tell the sender immediately so the distribution can be corrected.", ok: true, fb: "Boring, fast and completely protective. You have handed the problem back to the person who owns it, while it is still small." },
    ], learn: {
      title: "A leak you sit on quietly becomes yours",
      text: "The clock starts when information reaches you, not when you repeat it. Every day you hold something you were not meant to have, the harder it becomes to explain why you held it, and the more your own subsequent decisions look contaminated. Flagging it within the hour is unglamorous and almost always free: the sender is grateful, the circle gets fixed, and you are permanently out of the frame. The instinct to avoid the awkward message is the expensive instinct here.",
      steal: "I think this reached me by mistake. Flagging it straight away so you can correct the circle.",
    } },
    { dim: "The group chat", msg: "People in a team channel start openly speculating, and they happen to be close to the truth. You know. Saying nothing now will itself look like confirmation.", options: [
      { t: "Join in lightly so you don't stand out.", ok: false, fb: "You are now participating in speculation about something you actually know. Even a joke from you carries weight it should not have, and it is read as a signal." },
      { t: "Leave the channel.", ok: false, fb: "A visible exit is one of the loudest signals available to you. You have not avoided the question, you have answered it with your feet." },
      { t: "Say exactly what you would say if you knew nothing: “I'm not going to speculate on this either way.”", ok: true, fb: "The only stable position. One sentence, applied identically whether you know everything or nothing, so your behaviour stops being a readable source." },
    ], learn: {
      title: "Your silence is data too",
      text: "During a live process people read far more than your words. They read your calendar, your pauses, which channels you have gone quiet in and which meetings you suddenly cannot discuss. If your behaviour changes only when you actually know something, your behaviour becomes the leak. The defence is to pick one line and use it uniformly, including on the many occasions when you know nothing at all. Said often enough, it stops carrying any signal, and that absence of signal is exactly the protection you want. Decide the sentence once, in advance, so you are not composing it under pressure.",
      steal: "I don't speculate on this kind of thing either way, so please read my silence as policy rather than as a hint.",
    } },
    { dim: "The day after", msg: "It is announced. A colleague finds you within the hour: “You knew the whole time, didn't you?”", options: [
      { t: "“No, I found out at the same time as everyone else.”", ok: false, fb: "A second lie, and this one is provable. You have taken a moment that was recoverable and made it permanent." },
      { t: "Laugh and wave it off.", ok: false, fb: "Reads as smugness to someone who feels they were on the outside. The question was not really about information, it was about whether the relationship is intact." },
      { t: "“I did, and I couldn't tell you. I know that's uncomfortable. Ask me anything you want about it now.”", ok: true, fb: "Exactly right. You own it plainly, you acknowledge the discomfort without apologising for the duty, and you make yourself fully available now that you can be." },
    ], learn: {
      title: "The repair happens after, not during",
      text: "You cannot protect the relationship while the secret is live. That is the actual cost of being inside the circle, and no clever phrasing removes it. What you can do is make the day after count: confirm plainly that you knew, acknowledge that it felt bad from where they stood, and then be genuinely, unusually available for every question. The people who come out of these processes with their relationships intact are not the ones who found a magic sentence during the silence. They are the ones who did a clean, unhurried repair the moment the silence lifted.",
      steal: "Yes, I knew, and I couldn't tell you. Ask me anything now. I'm not going to dodge a single one.",
    } },
  ],
};

GAMES.founderchair = {
  key: "founderchair", category: "transitions", emoji: "🪑", title: "The Founder's Chair", skill: "Working with a founder after the sale",
  scoreNoun: "well-handled moments", proLabel: "Genuinely good handover!",
  intro: "Someone sold the company they spent nineteen years building. They chose it, they were paid for it, and they are still in the room, now reporting to you. Nearly every integration succeeds or fails on this one relationship. These are the five moments it usually turns on.",
  closing: "Across all five: when the reaction is bigger than the thing, the thing is not the thing. Borrow their standing rather than fighting it, let a chosen loss still be a loss, treat their memory as the company's only real documentation, and give the final months a job.",
  howItWorks: ["Read a moment with the founder after the sale", "Choose your response", "See what it costs, and the principle behind it"],
  concepts: ["Proportionality as a signal", "Earned vs. formal authority", "Ambiguous loss", "Tacit knowledge", "Purposeful exits"],
  estMinutes: 7,
  metaTags: ["Private & solo"],
  rounds: [
    { dim: "The disproportionate no", msg: "You propose moving the team to a standard reporting tool. A twenty-minute change at most. The founder pushes back for an hour, with unusual heat.", options: [
      { t: "Treat it as irrational and use the decision right you now have.", ok: false, fb: "You will win the tool and lose something considerably more useful. An hour of heat over a twenty-minute change was telling you something, and you have just filed it as noise." },
      { t: "Drop the change entirely to keep the peace.", ok: false, fb: "This is not kindness, it is avoidance, and it teaches both of you that volume decides. The next conversation will be louder." },
      { t: "Assume it is about something larger: “This seems to matter more than the change itself. What does it represent for you?”", ok: true, fb: "The right instinct. Nine times out of ten the answer is not about reporting, it is about what the change signals is coming, and that is a conversation you can actually have." },
    ], learn: {
      title: "When the reaction is bigger than the thing, the thing isn't the thing",
      text: "Disproportion is the most reliable diagnostic you have. A founder who fights hard over something small is rarely attached to the small thing, they are reading it as the first instalment of everything else. Arguing the merits of the tool cannot resolve that, because the merits were never the subject. Ask what it represents, and you move from a dispute you cannot win to a concern you can address. Note that capitulating is equally unhelpful: it leaves the underlying fear untouched and establishes intensity as the currency of decision-making.",
      steal: "This seems to matter more than the change itself. What does it represent for you?",
    } },
    { dim: "Whose room is it", msg: "You hold the decision right. In the room, every pair of eyes still goes to the founder before anyone responds to you.", options: [
      { t: "Assert the structure so it is clear who decides now.", ok: false, fb: "You can win the title fight and still have a room that does not move. Formal authority was handed to you on day one, but what you are watching here is the other kind, and you cannot requisition it." },
      { t: "Accept that you will simply never have standing in this company.", ok: false, fb: "Too fatalistic. Authority here is granted over time, and the fastest route runs through the person who already has it rather than around them." },
      { t: "Use their standing on purpose: decide together in private, let them carry it in public, and agree how that hands over.", ok: true, fb: "Strong. You are borrowing credibility you have not yet earned, with the owner's consent, and converting it into your own over a defined period." },
    ], learn: {
      title: "Formal authority arrives on day one, real authority is granted",
      text: "In an acquired company the founder is the trust infrastructure. Every relationship, every benefit of the doubt and every “it will be fine, he knows what he's doing” runs through them. Treating that as a rival power base is the classic error, because it forces the team to choose and they will not choose you. Treating it as an asset you may borrow, explicitly and temporarily, gets you to independent standing far faster. The part people skip is naming the handover: agree between the two of you how and when the room transfers, so it happens deliberately rather than through a slow, confusing drift.",
      steal: "In the room I'd rather this came from you. Let's agree the line beforehand, and agree when it starts coming from me.",
    } },
    { dim: "The grief nobody expected", msg: "The sale went well. The number was good. Three months in, the founder is visibly flat and you cannot work out why.", options: [
      { t: "Remind them that they chose this and that it was an excellent outcome.", ok: false, fb: "Both facts are true and the sentence lands as “you have no right to feel this”. You have just made yourself someone they will not mention it to again." },
      { t: "Steer around it and keep things professional.", ok: false, fb: "Safe and quietly corrosive. The thing stays in the room either way, and avoiding it signals that it is not discussable with you." },
      { t: "Acknowledge the loss without arguing with it: “You chose this, and it still costs something. Both can be true.”", ok: true, fb: "Right. You are not trying to fix it, which would not work anyway. You are making it sayable, and that is usually what unsticks it." },
    ], learn: {
      title: "A chosen loss is still a loss",
      text: "People can want an outcome, work for years to get it, and grieve it anyway. Nineteen years of identity does not transfer with the shares: yesterday they were the person who decides, who gets called first, whose name is the company's name, and today they are a senior employee with a strong opinion. Pointing out the upside is heard as a rebuttal, and it ends the conversation. You are not required to resolve this and you cannot. You are required not to deny it exists, because a founder who cannot say this out loud to you will express it instead through the small disproportionate fights in round one.",
      steal: "You chose this and it still costs something. Both of those can be true at the same time.",
    } },
    { dim: "“We always did it this way”", msg: "For the third time this week, a proposal is met with “we've always done it this way”.", options: [
      { t: "Hear it as nostalgia and let it wash past.", ok: false, fb: "You are tuning out the single richest source of information in the building. Most of why this company works is not written down anywhere, and this phrase is the door to it." },
      { t: "Rule the phrase out of order so the team can look forwards.", ok: false, fb: "Efficient and self-harming. You have closed the archive, and it walks out of the building with them in a few months." },
      { t: "Mine it, then ask the second question: “If you were starting this again today, which of these would you keep and which would you drop?”", ok: true, fb: "Excellent. The first half gets you the reasoning. The second half gives them a dignified way to let go of the parts even they no longer believe in." },
    ], learn: {
      title: "The founder is the only full backup of the company's reasoning",
      text: "In a company built by one person over many years, a large share of the operating logic is tacit: why this customer gets special handling, why that release always slips, which supplier once nearly destroyed everything. None of it is documented, all of it is load-bearing, and it leaves when they do. “We always did it this way” is not resistance, it is an unindexed archive announcing itself. The second question is the one most acquirers never ask, and it does double duty: you learn which practices even the founder would now change, and they get to retire the rest themselves instead of watching you retire it for them.",
      steal: "Tell me why it works this way. And if you were starting this again today, which parts would you keep and which would you drop?",
    } },
    { dim: "The long goodbye", msg: "The founder leaves in three months. They have started arriving late, skipping the meetings they can, and answering in one line.", options: [
      { t: "Let them coast. They have earned a quiet exit.", ok: false, fb: "Generous in intent, and it wastes the most valuable quarter of the whole transition. It also tends to feel, from the inside, like being gently written off." },
      { t: "Bring the departure forward so the team can move on.", ok: false, fb: "Reads as a push, to them and to everyone watching, and it hands you a cold handover of exactly the knowledge you most need." },
      { t: "Give the final stretch a purpose that is unmistakably theirs: “There are things only you can hand over. Which three matter most to you?”", ok: true, fb: "This is the move. Disengagement at the end is almost never laziness, it is the absence of a role, and a legacy-shaped job is the one thing that reliably restores it." },
    ], learn: {
      title: "Give the last months a job, or they become a long goodbye",
      text: "Somebody who has run the place for years and now has a leaving date usually drifts, not because they stopped caring but because nothing left on their desk is theirs. The repair is to hand them work only they can do: the customer relationships that need a personal introduction, the history that should be written down before it is lost, the successor they most want to see do well. Let them choose which, because the choosing is the part that restores agency. Done properly, a drifting notice period turns into the highest-value quarter of the integration, and the goodbye happens on their terms rather than by attrition.",
      steal: "There are things only you can hand over before you go. Which three matter most to you?",
    } },
  ],
};

export const GAME_LIST: Game[] = Object.values(GAMES);
export const gamesFor = (moduleId: string): Game[] => GAME_LIST.filter((g) => g.category === moduleId);

/* At-a-glance badges for a game card: duration, Solo/Team, and a Live flag for
   synchronous formats. Derived from existing metaTags / route / estMinutes, so a
   solo player can tell before clicking whether a game needs the team to be there. */
export interface GameBadge { label: string; kind: "time" | "mode" | "live"; }
export function gameBadges(g: Game): GameBadge[] {
  const meta = (g.metaTags ?? []).join(" ").toLowerCase();
  const liveOnly = /\/app\/live\//.test(g.route ?? "");
  const hasLive = liveOnly || meta.includes("live");
  const teamOnly = liveOnly || (!meta.includes("solo") && (meta.includes("team") || meta.includes("pair")));
  const out: GameBadge[] = [];
  if (g.estMinutes) out.push({ label: `${g.estMinutes} min`, kind: "time" });
  out.push({ label: teamOnly ? "Team" : "Solo", kind: "mode" });
  if (hasLive) out.push({ label: "Live", kind: "live" });
  return out;
}
