/* ============================================================
   EDIT THIS FILE to change any text. No other code needs touching.
   Each day: { day, title, mission, trivia: { q, options[], answer, fact } }
   "answer" must exactly match one of the options. "fact" is optional.
   ============================================================ */
window.CALENDAR_CONTENT = {
  siteTitle: "24 Days of Running Joy",
  byline: "by Miles With Clare",
  introTitle: "A little running. A little Christmas. A whole lot of nonsense.",
  intro: "24 days of running fun, festive challenges, questionable humor, and a few surprises along the way.",
  welcome: [
    "Hey, running friends! 👋",
    "If there’s one thing I love almost as much as running, it’s Christmas! So I figured, why not combine the two?",
    "Welcome to 24 Days of Running Joy, a little something I put together to make December more fun.",
    "Behind each door you’ll find a mix of running trivia, silly challenges, games, surprises, and maybe even learn something new along the way.",
    "Whether you’re training for your next big race, getting back into running, or just here for the holiday fun, there’s something for everyone.",
    "No pace goals. No pressure. Just a little running joy each day."
  ],
  sign: ["Merry miles!", "Clare 🎄👟"],
  from: "Miles With Clare | @mileswithclare",
  closing: "Powered by Christmas cookies, coffee, and questionable running decisions.",
  year: 2026,
  timezone: "America/New_York",
  startISO: "2026-12-01T00:00:00-05:00", // moment Day 1 opens (midnight Eastern)
  /* AMAZON / AFFILIATE (all optional). Leave storeUrl "" to hide the storefront button.
     Add a daily pick to any day with:  pick: { name: "...", blurb: "...", url: "https://amzn.to/..." }
     Use your own Amazon Associates links. Keep the disclosure visible. */
  shopTitle: "Clare’s pick",
  storeUrl: "https://www.amazon.com/shop/clt_withthree?tag=onamzclarek04-20&ccs_id=8bc5ae60-ced2-434d-971b-b988b65fb2a7", // your Amazon storefront
  storeLabel: "Shop my running favorites on Amazon",
  disclosure: "As an Amazon Associate I earn from qualifying purchases.",
  blogUrl: "https://cltwiththree.com/", // leave "" to hide blog links. Add blog: { title: "...", url: "..." } to any day to link a specific post.
  blogLabel: "Read more on the blog",
  instagramUrl: "https://www.instagram.com/mileswithclare/", // leave "" to hide Instagram links
  instagramHandle: "@mileswithclare",
  instagramLabel: "Follow along on Instagram",
  /* GIFT GUIDE (all optional). Days 5, 13, 17 and 21 have a "bonus" with url: "" -> paste that day's gift guide link there.
     Empty bonus links send visitors to the on-site gift guide page instead. */
  bonusTitle: "🎄 Clare’s Holiday Running Finds",
  bonusTagline: "A little festive fun for your miles! From Christmas 5K hats and holiday accessories to stocking stuffers and recovery favorites, here are a few things to make the season more fun.",
  bonusTag: "Optional shopping • Affiliate links",
  /* HOLIDAY RUNNING FINDS: shown on Days 5 and 11 (bonus.holiday: true) and behind Day 5's "Want to dress the part?" card.
     url = the one collection the Day 5 button opens (currently your Stocking Stuffers list; swap in a combined holiday list when you have one).
     Add your festive link to "Festive Running Fun" below. Until you do, it stays hidden on the live site. */
  holiday: {
    url: "https://a.co/d/0fwtLQFN",
    categories: [
      { title: "Festive Running Fun", blurb: "Christmas 5K hats, holiday running headbands, festive socks and other fun race-day accessories.", url: "" },
      { title: "Stocking Stuffers for Runners", blurb: "Running essentials, recovery favorites and small practical running gifts.", url: "https://a.co/d/0fwtLQFN" }
    ]
  },
  bonusNote: "Totally optional. Your day counts either way.",
  gifts: {
    linkLabel: "Clare’s Runner Gift Guide",
    footerLabel: "Runner Gift Guide",
    title: "Clare’s Runner Gift Guide",
    intro: "Gifts for the runners in your life (or yourself… no judgment here! 😂)",
    tagline: "Because apparently running is a free sport… until you start buying all the things.",
    shop: { title: "🎁 Shop All My Running Favorites", blurb: "More running finds, gear, and gift ideas over on my Amazon storefront. Because there’s always room for one more running accessory… right?" },
    guideUrl: "", // PLACEHOLDER: your full Amazon Influencer gift guide link (falls back to storeUrl above)
    guideLabel: "See the full guide on Amazon",
    /* Each category: url = that category's guide link (optional). products = cards with name, desc,
       image (a link to an image or a file like "images/hat.jpg") and your Amazon affiliate url.
       Products with no url stay hidden on the live site. Use only links and images you have rights to. */
    categories: [
      { title: "🧦 Stocking Stuffers for Runners", blurb: "Little gifts that runners will actually use! Perfect for your running buddies, gift exchanges, or that runner who already owns approximately 47 pairs of running socks. (And somehow still needs more.)", url: "https://a.co/d/0fwtLQFN", products: [ { name: "Product name", desc: "Short description", image: "", url: "" } ] },
      { title: "🧘 Recovery Day Favorites", blurb: "Because running is the easy part. Remembering to stretch, recover, and actually take a rest day? That’s another story. 😂 Here are a few things to help those tired legs.", url: "https://a.co/d/0fJSbw6V", products: [ { name: "Product name", desc: "Short description", image: "", url: "" } ] },
      { title: "❄️ Cold-Weather Running Essentials", blurb: "I love running in cooler weather. Getting out of my warm bed to do it? Not so much. 😂 A few things to make those chilly morning miles a little more bearable.", url: "https://a.co/d/0j8q291w", products: [ { name: "Product name", desc: "Short description", image: "", url: "" } ] },
      { title: "👟 Everyday Running Favorites", blurb: "The little things that make running easier, more comfortable, or just more fun. Some are things I didn’t know I needed until I tried them. Others are things I refuse to run without!", url: "https://a.co/d/091z4ovS", products: [ { name: "Product name", desc: "Short description", image: "", url: "" } ] }
    ]
  },
  completionTitle: "You did it!",
  completionMessage: "All 24 days complete. You showed up for yourself again and again. That is what running joy looks like. Happy holidays from Miles With Clare!",
  testHash: "79006f3367ed51e6377e6ead39e0a68b371d0f7fce21734b936a86ad0dc9946e", // SHA-256 of your private test code (see README). Visit yoursite/?test=CODE to enter test mode.
  allowPreview: false, // true shows a "simulate date" menu in the footer (for testing only)
  days: [
    { day: 1, title: "Which Runner Are You?", mission: "Move for 10 minutes any way you like. Resting or injured? Reading this and picking an answer is a perfectly good day one.", type: "personality", done: "Your runner personality has officially been diagnosed. 😂",
      act: { q: "Which runner are you?", o: [
        ["I have my entire route planned.", "The Planner. You have a route, a backup route and a weather app open. Takeaway: leave room for one spontaneous left turn."],
        ["I leave the house and figure it out.", "The Free Spirit. Your plan is “outside.” It works about 80% of the time. Takeaway: tell someone roughly where you’re going."],
        ["I spend longer deciding what to wear than actually running.", "The Outfit Strategist. The run itself is basically a fashion show with cardio. Takeaway: dress for 15–20 degrees warmer than the thermometer says."],
        ["I’m resting right now, but I still read every running post.", "The Cheerleader in Residence. Resting is part of running. Your comeback is lucky to have you."] ] } },
    { day: 2, title: "Watch Wednesday: Your Data Screen", mission: "Open your watch’s run data screen and see how many fields are on it. No run required. On most Garmin running watches you can choose which numbers show up on each screen. Most of us need three or four, not nine. Menus vary by model, so check your manual if you can’t find it. No Garmin? Same idea on any watch or phone app.", type: "personality", done: "Screen sorted. Your watch is now slightly less of a backseat driver.",
      act: { q: "Which number do you check most during a run?", o: [
        ["Pace", "Tip: on easy runs, try putting heart rate or time front and center so easy actually stays easy."],
        ["Heart rate", "Tip: wrist heart rate can lag at the start. Give it a few minutes before you panic."],
        ["Distance", "Tip: add elapsed time too, in case GPS gets moody."],
        ["Time", "Simple and valid. Nothing to fix."],
        ["“How much longer?”", "Honest. Try a lap alert so your watch can ask the question for you."] ] } },
    { day: 3, title: "Holiday Run Bingo", mission: "Think back on your running adventures! How many of these runner moments have you experienced?\nTap the squares that apply and see how close you are to BINGO! 👟", type: "bingo", done: "Bingo. Please redeem your prize of knowing you’re not alone.",
      act: { hint: "Three in a row is a bingo. The middle square is free.", bingo: "Bingo. Painfully relatable.", full: "Blackout. You’re officially a runner, and also a little tired.",
        cells: ["Got passed by someone pushing a stroller", "Waved at a runner who didn’t wave back", "A dog tried to adopt you", "Said “almost home” and was not almost home", "FREE: Showed up anyway", "Stopped to “tie your shoe” (it was tied)", "Found a hill you forgot existed", "Turned around because you forgot something", "Thought about quitting in the first mile"] } },
    { day: 4, title: "Myth or Fact: Running Edition", mission: "Think you know your running facts? 👟 Put your runner knowledge to the test with 5 myth-or-fact questions.\nSome might surprise you!\nNo Googling... we see you. 👀😂", type: "swipe", done: "You now know more than the average comment section.",
      act: { yes: "Fact", no: "Myth", items: [
        { s: "You should never walk during a run.", a: false, e: "Walk breaks are a legitimate strategy, not a failure." },
        { s: "Easy runs should feel easy.", a: true, e: "If you can’t chat, you’re probably going too fast." },
        { s: "Static stretching right before a run is the best warm-up.", a: false, e: "Gentle dynamic movement like leg swings and marching works better before; save the long stretches for later." },
        { s: "Rest days mean you’re slacking.", a: false, e: "That’s when your body adapts." },
        { s: "A slow run doesn’t count.", a: false, e: "It counts. Every time." } ] } },
    { day: 5, title: "Festive Race Day Outfit Court", mission: "Picture a holiday fun run or turkey-trot-style race. Daydreaming counts. Moving for 15 minutes counts too.", type: "quiz", reveal: { title: "🎁 Want to dress the part?", text: "From festive 5K hats to fun holiday running accessories, I’ve rounded up a few favorites for your next holiday run!", button: "See Clare’s Holiday Running Finds" }, done: "Verdict: wear the hat, skip the inflatable reindeer. Case closed.",
      act: { qs: [{ q: "You’re running a festive 5K tomorrow. Which outfit is the smartest choice?", o: ["Brand-new shoes and a never-worn costume, for the photos", "Layers and a festive hat you’ve actually run in", "A full inflatable reindeer suit"], a: 1, f: ["New shoes AND a new costume? Bold move! 😂 Race day rule #1: Nothing new. Save the surprises for Christmas morning, not mile two.", "The court approves! 🎄 Festive, functional, and already tested. You understood the assignment! Bonus points for holiday spirit.", "Technically incorrect... but we respect the commitment. 🦌😂 Race day rule #1: Nothing new! (Unless it’s an inflatable reindeer suit. Then we have questions, but we’re cheering for you.) Just beware of chafing!"] }] },
      bonus: { holiday: true, title: "Festive Running Finds", blurb: "Festive stocking stuffer ideas for the runners on your list. Peek if you like!", url: "https://a.co/d/0fwtLQFN", label: "Browse the festive finds" } },
    { day: 6, title: "Run Lingo Match-Up", mission: "Easy, tempo, intervals, or long run? 🏃‍♀️ Think you know the difference?\nMatch each workout to its description and see if you’ve got your running lingo down!", type: "match2", done: "Four for four. You now speak fluent runner.",
      act: { retry: "Not quite, but good thinking! Pick again. There’s no penalty.", win: "Workout wizard! 🏆 You’ve officially earned your imaginary running coach certification.", tip: "Not every run needs to be fast! Easy days and recovery are just as important as harder workouts.", pairs: [
        ["Easy Run", "Conversational pace. You could chat with a running buddy the whole time.", "Easy runs build your base without wearing you out."],
        ["Tempo Run", "Comfortably hard. You can speak in short phrases, but you’re definitely working.", "Tempo effort sits just outside comfortable, which builds stamina."],
        ["Intervals", "Alternating harder efforts with recovery breaks.", "The recovery breaks are what let you work hard in small doses."],
        ["Long Run", "More time on your feet, usually at an easy, sustainable effort.", "Long runs build endurance, and easy is totally allowed."] ] } },
    { day: 7, title: "The Excuse Generator", mission: "Tap for an excuse, then get a two-minute alternative. Tap as many times as you like.", type: "gen", intro: "**How many of these excuses will you be using this holiday season? Asking for a friend. 😂**", done: "Excuse heard, noted and politely ignored. Or respected. Your call.",
      act: { btn: "Tap for an excuse", cards: [
        ["“It’s too cold.”", "Five minutes of mobility inside. Counts."],
        ["“I can’t find my other glove.”", "Wear socks on your hands. Or don’t run and look for it. Both valid."],
        ["“I just did my hair.”", "Fair. Dry shampoo was invented for a reason."],
        ["“It’s dark.”", "Walk a lap of the living room, or go out in something bright and reflective."],
        ["“The kids need snacks.”", "Snack first. Then maybe a ten-minute walk with everyone."],
        ["“I’m tired.”", "Walk ten minutes. If you still feel terrible, you’ve earned a nap."],
        ["“I have too much to do.”", "Five minutes. That’s all this asks."],
        ["“I’m injured.”", "Then rest. That’s the right answer, not an excuse. Healing is part of training, and if something hurts, check with a healthcare professional."] ] } },
    { day: 8, title: "The Cold-Weather Dress Code", mission: "Check the weather and decide what you’d wear. Ten minutes outside is a bonus. Resting? Decide for a future you.", type: "quiz", done: "Dressed correctly. A little cold is the plan.",
      act: { qs: [{ q: "It’s 35°F. Which is a good starting outfit?", o: ["Shorts and a cotton hoodie", "Long sleeve plus a light layer, tights, gloves and a hat. A little chilly at the start", "Every winter item you own, all at once"], a: 1, f: ["Shorts at 35°F? Okay, we see you! 😂 But cotton and cold weather aren’t exactly best friends. Once you start sweating, that hoodie can get chilly fast. Save the cotton for post-run coffee!", "Ding ding ding! 🔔 You’ve got it! Start a little chilly, because you’ll warm up once you get moving. Layers are your friend, and bonus points if you can still feel your fingers!", "Listen, if you need to wear your entire winter wardrobe just to get out the door, WE SUPPORT YOU. 😂🧣 You might regret it by mile two, but hey, you’re out there! Just remember, you’ll warm up faster than you think."], n: "Dressing as though it’s 15–20°F warmer is a common starting guideline, but wind, rain, running pace, and personal comfort all matter." }] } },
    { day: 9, title: "Watch Wednesday: Garmin Quiz and Settings Scavenger Hunt", mission: "Find three things on your watch: your Auto Pause setting, your data screens and one alert (pace, heart rate or walk break). Menus vary by model, so check your manual or search your watch name. No Garmin? Do this on whatever watch or app you use. Then try the quiz.", type: "quiz", done: "Three settings found. Your watch is now 10% less mysterious.",
      act: { qs: [
        { q: "What does Auto Pause do?", o: ["It pauses your timer when you stop moving", "It pauses the music", "It pauses your lunch break"], a: 0, e: "Stop at a crosswalk and the timer stops with you." },
        { q: "Why does your watch ask you to wait for GPS before starting?", o: ["So it can find satellites for accurate distance and pace", "It’s a personality test", "It’s buffering"], a: 0, e: "A few seconds of patience means better data." },
        { q: "What can make wrist heart rate read less accurately?", o: ["Cold weather or a loose fit", "A festive hat", "Running on a Tuesday"], a: 0, e: "Snug fit, and a few minutes of warm-up, usually help." }] } },
    { day: 10, title: "Real Runner Term or Total Fake?", mission: "Real running term or total nonsense? Test your knowledge with 5 rapid-fire questions. Couch-friendly, no running shoes required!\nFeeling victorious? Celebrate with 10 jumping jacks. Or just give yourself a high five. We don’t judge. 😂", type: "swipe", done: "You’re fluent in runner. The fakes were free.",
      act: { yes: "Real", no: "Fake", items: [
        { s: "“Taper tantrum”", a: true, e: "The cranky feeling when you cut back before a race." },
        { s: "“Dreadmill”", a: true, e: "Treadmill, with feelings." },
        { s: "“Hitting the wall”", a: true, e: "Running low on fuel, usually late in a long effort." },
        { s: "“Reindeer split”", a: false, e: "We made it up. Feel free to use it." },
        { s: "“Cookie cadence”", a: false, e: "Also made up. It sounds right, though." } ] } },
    { day: 11, title: "The Runner Gift Exchange", mission: "Match each runner to a stocking stuffer type. Gift shopping from the couch.", type: "match", done: "Everyone on the nice list gets something. You’re efficient.",
      act: { take: "Small, useful gifts win. Nobody ever said “I wish I had fewer socks.”", pairs: [["The early-bird runner", "Something bright or reflective"], ["The blister-prone runner", "Blister and chafe care"], ["The always-cold-hands runner", "Gloves or hand warmers"], ["The forgetful runner", "A small pouch for keys and phone"]] },
      bonus: { holiday: true, title: "Stocking Stuffer Finds", blurb: "Small, fun ideas for the runners on your list. Peek if you like!", url: "https://a.co/d/0fwtLQFN", label: "Browse stocking stuffers" } },
    { day: 12, title: "Halfway There! The 12 Days of Running Christmas", mission: "🎄 **12 days down, 12 to go!** We’re halfway to Christmas!\nIn honor of the 12 Days of Christmas, pick your halfway celebration:\n🏃‍♀️ **Log a 12-mile run** (or 1.2 miles, because Strava appreciates a good theme).\n🥁 **Find 12 drummers drumming.** Bonus points if you actually find one.\n🎅 **Put on your favorite Christmas song** and dance like nobody’s watching.\nOr celebrate from the couch. You’ve made it halfway, and that’s worth something too! 😂", type: "personality", done: "Halfway there! Your prize is bragging rights and absolutely no additional laundry. 😂",
      act: { q: "Which sentence best describes your last 12 days?", o: [
        ["Consistent, mostly.", "Steady wins. Keep it boring on purpose."],
        ["Chaotic but present.", "That’s most of us. You’re still here, and that’s the point."],
        ["Mostly in spirit.", "Spirit is a valid training method. Probably."],
        ["I opened the doors and that’s the headline.", "A door a day is still a win. The rest is optional."] ] } },
    { day: 13, title: "Build Your Recovery Plate", mission: "Pick three recovery moves for today. Doing them is optional but encouraged. If something hurts in a sharp or lingering way, check with a healthcare professional.", type: "build", done: "Recovery plate built. Rest day: A+.",
      act: { pick: 3, good: "Solid recovery plan. You’re ahead of the curve.", bad: "Honest. Maybe swap it for sleep, which is the secret weapon.", items: [["Legs up the wall for 5 minutes"], ["An easy 10-minute walk"], ["Water and a snack"], ["Gentle foam rolling or a massage"], ["An actual bedtime"], ["Scrolling until midnight", 1]] },
      bonus: { title: "Recovery Favorites", blurb: "Cozy ideas for rest days and sore legs. Peek if you like!", url: "https://a.co/d/0fJSbw6V", label: "Browse recovery favorites" } },
    { day: 14, title: "Shoe Check", mission: "Look at your running shoes. Today’s activity is purely a sniff test.", type: "quiz", done: "Shoes assessed. No new pair required, but you’re allowed to look.",
      act: { qs: [{ q: "Which is the biggest sign your running shoes might need replacing?", o: ["They’re no longer the newest model.", "The cushioning or support feels noticeably different", "You’ve worn them with the wrong outfit."], a: 1, e: "Mileage is a guideline, not an expiration date. Many runners replace shoes somewhere in the 300–500 mile range, but how they feel matters more. New aches that weren’t there before are worth noticing." }] } },
    { day: 15, title: "Before, During, After: The Snack Sort", mission: "Sort six snacks into before, during and after, then notice which ones could fit more than one spot. Hot cocoa counts as a legitimate category. Not running right now? Sort them for a normal day.", type: "sort", done: "Any sorting counts. Cocoa has been approved either way.",
      act: { slots: ["Before", "During", "After"], take: "Most of these can work in more than one slot, depending on how long you’re running, how hard, and what your stomach tolerates. There’s no single correct answer, and plenty of runners need nothing for a short easy run. Try new things on easy days, not on race day.",
        items: [{ t: "Banana", ok: [0, 1] }, { t: "Toast with peanut butter", ok: [0, 2] }, { t: "Chews or a gel", ok: [1, 0] }, { t: "Sports drink", ok: [1, 0, 2] }, { t: "Chocolate milk", ok: [2, 0] }, { t: "Hot cocoa", ok: [2, 0], n: "Also for joy. Some people sip it before a cold run." }] } },
    { day: 16, title: "Watch Wednesday: Watch-Free (and a 60-Second Guess)", mission: "Leave the watch on the counter. Move by feel for as long as feels good. Easy is around 3–4 on a 1–10 scale, and you should be able to talk. Resting or injured? Play the timer game instead.", type: "timer", done: "No data, no problem. The run (or your excellent couch participation) still counts.", act: {} },
    { day: 17, title: "Hint Dropper", mission: "Figure out your holiday gift hint style. Optional wishlist glance after.", type: "personality", done: "Hint style identified. Use it wisely.",
      act: { q: "How do you drop a gift hint?", o: [
        ["Subtle comments over several weeks", "The Slow Burner. Nobody notices. Be braver."],
        ["Screenshot, text, done", "The Direct Messenger. Efficient. Respect."],
        ["Leave a link open on the family laptop", "The Opportunist. The kind of planning that wins relay races."] ] },
      bonus: { title: "Runner’s Holiday Wishlist", blurb: "Wishlist ideas to share with your family or treat yourself. Peek if you like!", url: "https://a.co/d/091z4ovS", label: "Browse the wishlist" } },
    { day: 18, title: "Lights Inspector", mission: "Take a 15-minute walk, run or drive to find these. Check them off. Works from the passenger seat.", type: "check", done: "Inspection complete. The neighbors are doing their best.",
      act: { items: ["An inflatable something", "A house with way too many lights", "A single sad strand of lights", "A blinking tree", "A wreath on something odd", "Lights in a color that defies the theme"], levels: [[0, "Casual Observer"], [3, "Seasoned Light Judge"], [5, "Neighborhood Lights Inspector (official title)"]] } },
    { day: 19, title: "Two-Minute Posture Pit Stop", mission: "Do this standing, seated or mid-run. 90 seconds.", type: "steps", done: "Posture reset. You may now slouch on the couch.",
      act: { take: "Tension sneaks up on everyone. A quick reset helps you feel smoother.", steps: ["Unclench your hands, like you’re holding a potato chip you don’t want to break.", "Let your shoulders drop away from your ears.", "Stand tall and look about 20 feet ahead.", "Take 10 quick, light steps in place or on your next run.", "Take one deep breath out."] } },
    { day: 20, title: "Kindness Card Draw", mission: "Tap to draw one small kindness card. Do it today or this week.", type: "gen", done: "Kindness delivered. Small, easy and a little weirdly satisfying.",
      act: { btn: "Draw a kindness card", cards: ["Tell a runner you see, “Nice work.”", "Pick up three pieces of litter on your walk or run.", "Text an injured friend and ask how they’re doing.", "Thank a race volunteer or director.", "Send a funny run photo to a running friend.", "Leave a nice note for your local running store."] } },
    { day: 21, title: "The Shortest Day", mission: "Today is the winter solstice, the shortest day of the year in the Northern Hemisphere. From here, daylight grows. Get outside in daylight for 10 minutes, or sit by a window.", type: "quiz", done: "Shortest day, handled. It only gets brighter from here.",
      act: { qs: [{ q: "Which is the best way to be seen on a dark run?", o: ["All black, for the sleek look", "Reflective gear plus a light, with reflective pieces on moving parts like wrists and ankles", "Run closer to traffic so drivers notice you"], a: 1, e: "Reflective gear helps drivers see you, but only when headlights or another light shine on it. A light makes you visible on its own and helps you see the path and your surroundings. The two together, with reflective pieces on moving parts like wrists and ankles, work best." }] },
      bonus: { title: "Winter Running Essentials", blurb: "Gear ideas for chilly, short-daylight runs. Peek if you like!", url: "https://a.co/d/0j8q291w", label: "Browse winter essentials" } },
    { day: 22, title: "Cookie Court", mission: "Short walk or easy run before the cookies. Or just the cookies.", type: "quiz", done: "Verdict: not guilty. Cookies dismissed.",
      act: { qs: [{ q: "Which statement about holiday treats and running is most accurate?", o: ["You must run one mile per cookie", "Food is fuel, and a run is not a bill you’re paying off", "Cookies are only allowed on long-run days"], a: 1, e: "Eat the cookie. If you have a long run coming, have something simple beforehand and bring water. That’s the whole policy." }] } },
    { day: 23, title: "Watch Wednesday: Rewind", mission: "Scroll back through your activity history on your watch or app. Find the run you almost skipped. Resting? Scroll through your memories.", type: "personality", done: "Year reviewed. Whatever it looked like, you’re still here.",
      act: { q: "What kind of running year was it?", o: [
        ["Consistent, mostly", "Look at you, making consistency look easy. We know it wasn’t."],
        ["Started, stopped, restarted", "Welcome to every runner’s year. Restarting is a skill."],
        ["Ran when I could and that counted", "Real life. That’s the whole sport."],
        ["Healing and waiting", "Healing is training. Your comeback is already underway."] ] } },
    { day: 24, title: "Finish Line: Pick One Thing for 2027", mission: "Enjoy something warm, move if you like, and pick one thing for next year.", type: "personality", done: "24 doors, a few questionable runner jokes, and hopefully a little extra joy. Thanks for playing along. Merry Christmas from Miles With Clare! 🎄",
      act: { q: "Pick one thing for 2027.", o: [
        ["Run more consistently", "Consistency: pick two days a week and protect them like nap time."],
        ["Try something new (a race, a route, a club)", "Something new: sign up for one thing. Then future you has to show up."],
        ["Stay healthy and rest on purpose", "Healthy and rested: schedule rest the same way you schedule runs."],
        ["Have more fun, period", "More fun: run with a friend and stop to look at things. Best plan, honestly."] ] } }
  ]
};
