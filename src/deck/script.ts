// Speaker script for every slide.
// `say` is written to be spoken: short lines, plain words, like telling a friend what happened.
//   Read it out loud three times, then put the paper away and tell it your own way.
// `remember` is the one line to fall back on if you go blank.
// `yourStory` asks for one true moment of your own. Real moments are what make it not sound like a robot.
// `do` is what to click while you talk. `who` decides which speaker takes a shared slide.

import { SPEAKERS } from "./config";

export interface SlideScript {
  minutes: number;
  who?: 1 | 2 | 3;
  say: string[];
  remember: string;
  yourStory?: string;
  do?: string;
}

const S = SPEAKERS;

export const SCRIPT: Record<string, SlideScript> = {
  /* ------------------------------ Opening ------------------------------ */
  cover: {
    minutes: 1,
    who: 1,
    say: [
      "Hi everyone. Before we say anything, just look at the right side of the screen.",
      "(pause) That's a saree lying on a bed. Someone shot it on their phone. And now it's on a model. That took about two minutes. That's our product. It's called WearShoot.",
      "Two weeks ago, none of this existed. Not the website, not the name, nothing. Today it's live, and it can take real payments.",
      "We're not here to show off. We did every step ourselves, with AI agents, and we want to show you exactly how. So by the end of this, you could do it too.",
    ],
    remember: "A photo on a bed becomes a model photo. Two weeks ago this didn't exist.",
    do: "Let it cycle through two products before you start talking.",
  },
  story: {
    minutes: 1.25,
    who: 2,
    say: [
      "Here's how fast it went. And this isn't from memory. It's from Bitbucket, where our code lives, and every change there has a time on it.",
      "Sunday the 29th of November, ten to six in the evening: the first line of code. Monday night: live on wearshoot.com. By Friday: sellers could pay monthly with UPI Autopay.",
      "But we'll be honest with you from the start. Building it was the easy part. Getting people to pay is the hard part, and we're still in the middle of it. We'll show you that too.",
      `We split the talk in three: research, build, launch. One of us takes each part. ${S[1]}, start us off.`,
    ],
    remember: "Sunday evening, first code. Monday night, live. Building was easy, selling is hard.",
  },

  /* ------------------------------ Part 1: Research ------------------------------ */
  "p1-chapter": {
    minutes: 0.25,
    say: [
      "Part one: research. Everything we did before writing a single line of code. Really just two questions: will people pay for this, and can we reach them?",
    ],
    remember: "Will people pay? Can we reach them?",
  },
  problem: {
    minutes: 1.25,
    say: [
      "Start with the problem. Most of you know someone who sells clothes online. On Meesho, on Instagram, on WhatsApp. How do they take photos? On the bed. On a hanger. On the floor.",
      "But clothes on a person sell much better. And a real photoshoot means a model, a photographer, a studio, and days of waiting. For a small seller with fifty sarees, that just doesn't happen.",
      "Watch this. (drag) The left side is what the seller actually has. The right side is what WearShoot makes from that same one photo.",
      "So that was the first thing we looked for: a pain that comes back every single week. Not once a year. Every week, with every new product.",
    ],
    remember: "A real pain, every week, with every new product.",
    yourStory: "If you know a real seller (a relative, a shop near your home), say who in one line. Keep their name out.",
    do: "Drag the line slowly left and right. Then click another product on the right.",
  },
  competitors: {
    minutes: 1.25,
    say: [
      "Next question: who's already doing this?",
      "Most people find competitors and think: too late, someone already did it. It's actually the opposite.",
      "We asked the agent to write a teardown of each one: what they charge, what proof they show, and what's missing.",
      "(click) Drapify charges nine to twenty-five rupees a photo. (click) SareeViz says three thousand sellers use it. (click) Ayna works with three thousand brands.",
      "So what does that tell you? People are already paying for this. Competitors aren't bad news. Competitors are proof.",
    ],
    remember: "Competitors are proof that people pay.",
    do: "Click Drapify, SareeViz, then Ayna.",
  },
  "market-map": {
    minutes: 0.75,
    say: [
      "Then: does one company own this whole market? Because if yes, we stay away.",
      "Ayna owns the big brands. But small Indian sellers, the ones with a phone and a Meesho shop? Nobody owns them. Just a few small tools, each with gaps.",
      "(click) So that's where we put WearShoot. Not fighting the big player. Going where nobody has won yet.",
    ],
    remember: "Nobody has won small sellers yet.",
    do: "Click 'Place WearShoot'.",
  },
  gaps: {
    minutes: 1,
    say: [
      "Okay, so why would a seller pick us over them? We needed a real reason, not just 'we're cheaper'.",
      "(click) Their credits expire, ours never do. They charge up to twenty-five rupees a photo, we charge six to eight. They don't make video, we make reels. They're English only, we have Hindi and WhatsApp.",
      "Every answer here came straight from the gaps in that teardown. Their weak spot became our feature.",
    ],
    remember: "Their weak spot becomes our feature.",
    do: "Click 'Show our answer' and let the cards flip.",
  },
  search: {
    minutes: 1.5,
    say: [
      "Now, this is the step most people skip. And it's the cheapest one. Before we picked a name, we checked what people actually type into Google.",
      "Two free tools. Google Ads Keyword Planner tells you how many people search a phrase every month. Google Trends tells you if it's growing or dying.",
      "(click) Look at 'AI photoshoot'. Huge number. But see the competition: high. Big companies are already paying for those clicks. We can't win there.",
      "(click) So we looked for the sweet spot. Fewer searches, but growing, and nobody fighting for them. Like 'AI model for clothes'. Those are the words we put on our home page, and they shaped our name.",
      "Quick honesty note: the numbers on this slide are examples, to show the method. Yours will be different. But the tools are free, and it takes one evening.",
    ],
    remember: "The big searches are taken. Find the growing, quiet ones.",
    do: "Click 'ai photoshoot', then 'Find the sweet spot'. Let the trend line draw.",
  },
  go: {
    minutes: 0.75,
    say: [
      "Before building anything, five questions. Is the pain real? Yes. Are people already paying? Yes. Is there room? Yes. Is there a gap? Yes. Can we reach sellers cheaply, on Instagram? We said yes.",
      "Five yeses. Go. If even one had been a no, we'd have stopped right here.",
      "And remember that last question. It comes back later.",
    ],
    remember: "Five yeses, go. Remember the last question.",
    do: "Tick all five fast, then pause on the stamp.",
  },
  name: {
    minutes: 1.5,
    say: [
      "Last step of research: the name. And this was much faster than you'd think.",
      "We didn't sit around for a week. We pasted everything into one chat with Claude: the competitors, the gaps, the keywords. And we asked for names that are short, easy to say in Hindi and English, and close to what sellers search.",
      "It gave us a list, and it picked WearShoot. Wear is the clothes. Shoot is the photoshoot.",
      "Then we checked each name on instantdomainsearch.com. ModelShoot: taken since 2003. CatalogShoot: taken. WearShoot: free.",
      "We bought it at 5:42 on Sunday evening. The first line of code was at 5:50. Eight minutes later.",
      "That's the point of part one. One evening of research and one good chat, and you're further ahead than a month of just thinking about it. These tools are free, on the phone in your pocket.",
      `Now ${S[2]} will show you how we built it.`,
    ],
    remember: "Bought at 5:42, coding at 5:50.",
    yourStory: "In one honest line, say what it felt like when WearShoot showed 'free'.",
    do: "It plays by itself. Press Replay if you talked over it.",
  },

  /* ------------------------------ Part 2: Build ------------------------------ */
  "p2-chapter": {
    minutes: 0.25,
    say: [
      "Thanks. Part two: build. We turned the research into a plan, picked our tools, and let the agent write the code. Our job changed. We became the ones who check.",
    ],
    remember: "The agent writes. We check.",
  },
  stack: {
    minutes: 1,
    say: [
      "First, the stack. That just means the tools the app is built from. And here's a tip that saved us a lot of pain: pick boring, popular tools. Why? Because the AI has seen them millions of times, so it makes fewer mistakes.",
      "(click) Next.js for the website. Postgres for the data. Google login. Razorpay for payments. Our own image API. WhatsApp. And a server with Docker to run it all.",
      "You don't need to remember the names. Remember the rule: boring and popular.",
    ],
    remember: "Boring, popular tools. The agent knows them best.",
    do: "Click three or four layers, not all of them.",
  },
  workbench: {
    minutes: 1.5,
    say: [
      "A lot of people think there's one magic AI app that builds everything. There isn't. It's more like a workbench, and every tool has one job.",
      "Claude is for thinking: research, names, the plan. Antigravity is our code editor, and Claude Code runs inside it. That's the agent that actually reads our files, writes the code and runs the build.",
      "On the left is a real task from Friday the 4th. We typed one line: add monthly plans with UPI Autopay. Watch. It reads the files, writes the new code, runs the build, and saves it. Thirteen files. Almost seven hundred lines.",
      "And what did we do? We read it. We tested it. That's the job now.",
      "(point down the list) Bitbucket keeps the code. A server with Docker runs it. Hostinger has our domain and email. Google Analytics shows us who visits.",
    ],
    remember: "No magic app. A workbench, one job per tool.",
    do: "Let the editor play, then point at the tools list from top to bottom.",
  },
  "build-day": {
    minutes: 1.25,
    say: [
      "Here's what those two days really looked like. These are our real commits on Bitbucket, with the real times.",
      "Ten to six on Sunday: an empty project. Eight minutes later: a landing page. By half past six: accounts, a studio and payments. By midnight: refunds, receipts and an admin page.",
      "Monday night: a deploy script, Google login, and it's live on the internet.",
      "Now, the agent typed the code. But it didn't decide the order. It didn't decide what matters first. We did. And we checked every step before moving to the next one.",
    ],
    remember: "The agent typed. We chose the order and checked every step.",
    yourStory: "One real moment from that Sunday night: what broke, what you ate, when you slept. One line is enough.",
  },
  "site-tour": {
    minutes: 1.5,
    say: [
      "So what did two days build? This is the real site. You can try it before you sign up. Real results. Sizes. Pricing. And a WhatsApp button.",
      "(Phone) We designed it phone first. Why? Because our sellers don't sit at laptops. They run their whole business on their phone.",
      "(Live site) And this isn't a picture. This is wearshoot.com, live, right now.",
    ],
    remember: "Phone first, because sellers live on their phones.",
    do: "Let the laptop view scroll, switch to Phone, then Live site and click around for a few seconds. Live needs Wi-Fi.",
  },
  "pay-secure": {
    minutes: 1.5,
    say: [
      "Now the part that scares most people: taking money. This is our real pricing page.",
      "One rule here you should never forget: the browser can lie. Anyone can change what their browser says. So we never trust it. Our server creates the order, Razorpay takes the payment, and we only add photos after Razorpay confirms it with a signature.",
      "(Security) And we planned security while building, not after. Here's a great trick: ask the agent, 'how would someone break this?' It will tell you. Keys stay only on the server. Admin is locked. Rate limits stop spam. And a database backup before every deploy.",
    ],
    remember: "The browser can lie. Only trust the server.",
    do: "Let Payments play, then switch to Security and click three risks.",
  },
  test: {
    minutes: 1.5,
    say: [
      "Last step before launch. Honestly, the one most people skip: test it like a real customer would.",
      "We used Claude in Chrome. It's an agent that uses the browser like a person does. It signs up, uploads a saree photo, picks a plan, pays, and then checks the site at phone size.",
      "And it found a real bug. (pause on red) We'd changed the example photos on the site, but it kept showing the old ones. A cache was holding on to them.",
      "So that goes back to Claude Code, which fixes it. We deploy. The agent tests again. Green.",
      "That's the loop. Test, fix, deploy, test again, until everything passes. Only then do you tell the world.",
      `And telling the world is ${S[3]}'s part.`,
    ],
    remember: "Test, fix, deploy, test again. Then tell the world.",
    do: "It runs by itself. Pause on the red bug, then on the loop.",
  },

  /* ------------------------------ Part 3: Launch ------------------------------ */
  "p3-chapter": {
    minutes: 0.25,
    say: [
      "Thanks. Part three: launch. And here's something we learned the hard way: built is not launched. It has to be live, people have to find it, and someone has to sell it.",
    ],
    remember: "Built is not launched.",
  },
  deploy: {
    minutes: 0.75,
    say: [
      "Putting it live is one command, and the agent wrote that too.",
      "We push the code. The server pulls it, builds it, backs up the database, updates it, and restarts. And if a change could lose data, it stops, and the old site just keeps running. So a mistake never takes the site down.",
    ],
    remember: "One command. If it's risky, it stops.",
  },
  "launch-ready": {
    minutes: 1.25,
    say: [
      "Before you tell anyone, there are twelve boring checks. Boring, but they matter.",
      "Can a stranger trust you? Policy pages, an icon, an about page. Can they pay? Live payment keys, one real payment, refunds working. Can Google find you? And is it safe? Backups, health checks.",
      "(red card) And here's one we actually missed. Our WhatsApp button opened WhatsApp with no number in it. Nobody could message us. Our own marketing agent found it in launch week. (click Fix it) The fix was a setting. No code.",
      "So even with a checklist, you'll miss something. That's normal. Just keep checking.",
    ],
    remember: "Twelve boring checks, and we still missed one.",
    do: "Let it tick through, pause on the red card, then click 'Fix it'.",
  },
  "free-tools": {
    minutes: 1.25,
    say: [
      "Next: how do people find you on Google without paying for ads? Our research showed that competitors get lots of visitors from free tools. So we built three.",
      "A Meesho profit calculator. An image resizer. A size chart maker. Free, no sign-up, and every one ends with: try WearShoot.",
      "This one is live. Watch. (change the price) A seller uses it for a real problem, and they see our name. That's the whole trick.",
    ],
    remember: "Free tools bring free Google visitors.",
    do: "Click 'Use it live' on the calculator and change the selling price. Live needs Wi-Fi.",
  },
  marketing: {
    minutes: 1,
    say: [
      "Then the posts and reels. Every one you see here was made with code, using a tool called Remotion.",
      "Why code? Because when we change the offer, we change one line, and every single video updates. No editing each one by hand.",
      "And then we tried something new. We handed all of it to an AI agent.",
    ],
    remember: "Videos made with code. Change one line, they all update.",
    do: "Click one post to enlarge it, click again to close.",
  },
  "agent-marketing": {
    minutes: 1.75,
    say: [
      "After launch, we gave an AI agent our Chrome, our videos, and one goal: find sellers. It worked for a whole week.",
      "On Instagram, it posted reels in English and Hindi, and sent personal DMs to sellers. Each one came with a free sample made from that seller's own product.",
      "On YouTube, it made a channel and posted six Shorts. About five hundred views. Then Threads, X, a real guide on Quora, a Product Hunt page. And thirty-seven personal emails to ecommerce YouTubers.",
      "It also knew when to stop. Telegram groups were just spam, so it left. Reddit doesn't allow ads, so it didn't post. And we gave it rules: don't touch our WhatsApp or our LinkedIn.",
      "Now it runs every morning at ten on its own. It reads replies, answers them, sends a few follow-ups, finds new leads, and writes us a log.",
    ],
    remember: "One goal, find sellers. Every morning at ten.",
    yourStory: "Say in one line what you thought the first time you read its morning log.",
    do: "Let it cycle twice, then click YouTube and Gmail.",
  },
  "launch-week": {
    minutes: 1.75,
    say: [
      `Now let's be honest. Remember the last question on ${S[1]}'s checklist? Can we reach sellers cheaply? We said yes. That's where we were wrong.`,
      "Building took two days. Getting heard is the hard part. Twenty DMs: one yes. Thirty-seven emails: replies take days. And a brand-new account with thirty followers reaches almost nobody.",
      "So the lesson: the offer wasn't the problem. Reach was.",
      "(Plan B) So, plan B: borrow someone else's audience. We made a partner programme. Creators and wholesalers who already have sellers watching them get thirty percent, every month. (slider) Ten sellers, that's three thousand rupees a month for them. Thirty sellers, nine thousand.",
      "And the agent built this page, the links and the tracking in one evening.",
    ],
    remember: "The offer wasn't the problem. Reach was. So borrow an audience.",
    do: "Switch to 'Plan B: partners' and drag the slider to 10, then 30.",
  },
  results: {
    minutes: 1.5,
    say: [
      "So. Two weeks in. Here's the honest number. (pause) Zero paying customers. Yet.",
      "Payments work. We tested them with our own money. Four sellers have signed up so far. But nobody from outside has paid us yet. We could have put a nicer number on this slide. We didn't want to.",
      "Because this is the real lesson of the whole talk. Building is the easy part now. Two days, with agents. Selling is the real work.",
      "So here's our goal, out loud, and you can hold us to it: twenty paying sellers by the thirty-first of December. With free samples made from their own products, partners who already have an audience, and the agent following up every morning.",
      "(point at the money line) Twenty sellers at four hundred and ninety-nine rupees a month. That's nine thousand, nine hundred and eighty rupees, every month, from something we built in two days.",
      "So check on us on the thirty-first of December. We'll post the real number, whatever it is.",
    ],
    remember: "Zero, yet. Goal: twenty paying sellers by 31 December. That's ₹9,980 a month.",
    do: "Let the bars fill to where we really are. Say the goal slowly.",
  },

  /* ------------------------------ Finale ------------------------------ */
  path: {
    minutes: 0.75,
    who: 1,
    say: [
      "So here's everything we showed you, on one page. Eighteen steps, from idea to selling. Take a photo of it.",
      "It's the exact checklist we'll use for our next product. Use it for yours.",
    ],
    remember: "Eighteen steps on one page. Take a photo.",
    do: "Give people five seconds to take a photo.",
  },
  thanks: {
    minutes: 1,
    who: 3,
    say: [
      "One last thing. Coding can be automated now. You saw it: two days. But knowing what to build, and how to sell it? That's still on us. And you can start practising that this week.",
      "Scan this to try WearShoot. Your first four photos are free. And if you know a seller, send it to them. Honestly, that would help us a lot.",
      "Thank you. Questions?",
    ],
    remember: "Building is automated. Knowing what to build and selling it is on us.",
    do: "All three stand together for questions.",
  },
};
