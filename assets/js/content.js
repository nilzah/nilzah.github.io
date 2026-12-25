/* ============================================================
   CONTENT.JS  —  THE ONLY FILE YOU EVER NEED TO CHANGE
   ============================================================
   Everything on the site lives here: your bio, every project,
   every process step, every resume entry, every image path.

   To change the site, tell Claude what you want. Examples:
     "add a 'What I'd do differently' section to every project"
     "change the Tavendi hero image"
     "add a new project called X"

   IMAGES: drop a file into assets/img/ and reference it by name.
   If an image is missing, the page still looks intentional.

   TAGS drive the filters and the adaptive resume:
     discipline: "ux" | "brand"
     lens:       ["research"] | ["design"] | ["research","design"]
   ============================================================ */

const SITE = {

  /* ---------- IDENTITY ---------- */
  name: "NILZAH",
  fullName: "Niloofar Zahirisorouri",
  shortName: "Niloofar",
  role: "UX Researcher",
  roleLong: "UX Researcher | Human-AI Interaction",
  location: "Montreal, QC",
  currently: "Student Researcher at Tech3Lab",
  languages: "EN · FR · FA",

  email: "niloofarzahiriii@gmail.com",
  linkedin: "https://linkedin.com/in/nilooz",
  instagram: "https://www.instagram.com/niloooxd/",

  /* Headline and belief are drawn from Niloofar's own About copy. */
  tagline: "Research that drives decisions, not decorates them.",

  introShort:
    "UX researcher and MSc candidate at HEC Montréal, conducting research at Tech3Lab. " +
    "Two sides that took a while to stop seeing as a contradiction: the designer trained " +
    "in architecture and visual systems, and the strategist who spent four years turning " +
    "messy business realities into recommendations that got used.",

  /* ---------- HOMEPAGE BELIEF ---------- */
  belief: {
    text: "Not the interface everyone compliments, but the decision architecture that quietly makes things work better.",
    note: "I am drawn to the kind of work where the impact is invisible but significant. The insight that reframes the whole problem. Every case study here opens at the problem and walks the whole process, because that is the part that transfers."
  },

  /* ---------- PROJECT ORDER, ONE LIST PER FILTER ----------
     Used by the home page row and the Projects page. Projects that
     do not match the chosen filter follow, dimmed, in the "all"
     order. A slug left out of a list goes last. */
  order: {
    all:      ["barstow", "nux", "perpla", "oasis-market", "tavendi", "habitooth", "akid", "mrreserve", "gift-registry"],
    research: ["barstow", "oasis-market", "tavendi", "habitooth", "akid", "nux"],
    design:   ["nux", "perpla", "habitooth", "mrreserve", "gift-registry"]
  },

  /* ============================================================
     PROJECTS
     Each project page renders: problem → process timeline →
     results → recommendations.
     Add a project by copying one block and editing it.
     ============================================================ */
  projects: [

    /* ---------------- UX + RESEARCH ---------------- */
    {
      slug: "barstow",
      cardPhoto: { src: "home/barstow.jpg", credit: "Cash Macanaya", url: "https://unsplash.com/photos/X9Cemmq4YjM" },
      title: "Barstow",
      /* the line on the Projects card */
      subtitle: "What operators do when an AI assistant is available and the work goes wrong",
      discipline: "ux",
      lens: ["research"],
      year: "2025–2026",
      role: "Lead researcher, full study lifecycle",
      scope: "MSc thesis",
      context: "Tech3Lab, HEC Montréal",
      tools: ["Eye tracking", "EDA", "Facial expression analysis", "Qualtrics", "SAS", "SAP"],
      tags: ["Experimental design", "Triangulation", "Human-AI interaction", "Enterprise systems"],
      featured: true,

      /* ---- this project uses the "dark" page design ----
         Niloofar's Illustrator design of 16 Oct 2026: one dark page,
         sections alternating between a left and a right column,
         blue headings, and margin notes that explain a term.
         Wrap words in **double stars** to set them in bold.
         A note's `term` is highlighted where it first appears in the
         section text, and the note sits in the opposite column. */
      layout: "dark",
      notes: "tooltip",
      stage: {
        name: "Barstow",
        photo: "home/barstow-light.jpg", photoAlt: "A robot hand, printed in pink",
        credit: "Photo by Cash Macanaya on Unsplash", creditUrl: "https://unsplash.com/photos/X9Cemmq4YjM",
        art: "chip",
        caption: "2025 – present\nMSc thesis · Tech3Lab, HEC Montréal",
        words: [
          { text: "trust", x: 560, y: 330, sp: 0.8 },
          { text: "AI", x: 120, y: 380, sp: 1.2, tight: true },
          { text: "exception handling", x: 1300, y: 480, sp: 1 },
          { text: "SAP Joule", x: 380, y: 520, sp: 0.7 },
          { text: "ERP", x: 40, y: 640, sp: 1.4 },
          { text: "delegation", x: 1500, y: 600, sp: 0.9 },
          { text: "eye tracking", x: 1320, y: 780, sp: 1.1 },
          { text: "chatbot", x: 60, y: 900, sp: 0.6, tight: true },
          { text: "workflow", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      eyebrow: "UX ·\nResearch & Development",
      heroSubtitle: "AI Support When the Workflow Breaks",

      /* the row under the title. Leave k empty for a line with no label. */
      meta: [
        { k: "Scope", v: "MSc thesis" },
        { k: "",      v: "Tech3Lab,\nHEC Montréal" },
        { k: "",      v: "2025 –\npresent" }
      ],

      summary: {
        heading: "Summary",
        body: "As enterprise AI assistants, such as SAP Joule, become increasingly integrated into enterprise workflows, this study compares prior training, a static reference document, and a GenAI chatbot assistant during ERP exception handling, to examine whether the type of support influences operational performance and willingness to delegate to an autonomous AI agent.\n\nA collaboration between **Tech3Lab**, one of North America's leading UX labs, and **KIT** (Karlsruhe Institute of Technology), with **SAP** as industry partner.\n\nPublished at the **25th Annual Pre-ICIS Workshop on HCI Research in MIS**, Lisbon, Portugal, December 13, 2026."
      },

      problem: {
        heading: "The Problem",
        body: "In a company, ERP software connects the different parts of a business workflow across departments. The work inside it is highly procedural, with a defined sequence of steps for each process, and those processes are interdependent: if one step is delayed, it can delay or disrupt the processes and departments depending on it. A purchase order that stalls holds up production, and production holds up sales.\n\nNow, if that disruption is something the operators have not been trained on, or is simply outside the routine, which is what we call an exception, we wanted to see how effective an AI assistant actually is at helping them resolve it, and how that experience affects their willingness to hand the task over to an autonomous agent. Is it worth the investment, and what is it doing to how much people are willing to delegate?",
        note: { term: "ERP", text: "enterprise resource planning software, a single system holding production, purchasing, inventory, sales and invoicing" }
      },

      /* the photo in the right column between The Problem and The Study */
      photo: { src: "barstow-lab.jpg", alt: "A study session in the Tech3Lab research room, with the ERP simulation on screen" },

      study: {
        heading: "The Study",
        body: "Most participants had no prior ERP experience, and the study combined several kinds of data (mixed methods).\n\nWillingness to delegate is easy to ask about and easy to answer dishonestly, so it was measured as a behaviour: before the final exception, each participant chose between doing the task themselves and handing it to a fully automated AI agent.\n\n**Measures:** task logs, eye tracking, electrodermal activity (small changes in skin conductance that track arousal), facial expression, post-block questionnaires, and interviews.",
        facts: [
          { icon: "people", text: "NeuroIS laboratory experiment, between-subjects, ***N* = 62** (C1 = 21, C2 = 21, C3 = 20)." },
          { icon: "screen", text: "SAP S/4HANA (Fiori) through the ERPsim Cash-to-Cash exercise." }
        ],
        note: { term: "ERPsim", text: "A simulation of a real SAP environment used for teaching and research." }
      },

      results: {
        heading: "Results",
        body: "- How the knowledge was delivered made no detectable difference: training, the document and the GenAI assistant led to similar performance, help-seeking and delegation.\n- Most errors came from applying the knowledge, not finding it: 80.3% of partial successes were accuracy errors.\n- Help-seeking tracked poor performance: blocks where people consulted help had 23.2% full success, against 40.5% without.\n- Delegation tracked failure: 89.8% of participants with no full success handed the last task to the agent, against 53.8% of those with at least one.\n\nA smarter assistant is not enough if people only turn to it once they are already struggling, and people who hand a task to AI after failing at it may be the least able to catch its mistakes.",
        note: { term: "full success", text: "the task completed accurately and completely within the time limit. A partial success was completed with errors." }
      },
      /* phrases in the text that become links */
      links: { "LinkedIn": "https://linkedin.com/in/nilooz" },

      setsUp: {
        heading: "What The Work\nSets Up",
        body: "The design brief this points at is not \"should there be an assistant.\" That is settled in practice, because the assistant is shipping either way.\n\nThe open questions are narrower: when does support need to reach someone to still be useful, how much of a task should a person keep hold of when an agent could take all of it, and what should a system do differently for an operator whose last attempt went badly."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "This was my first experience working with the lab's equipment, physiological data, and in a room full of brilliant people who were happy to teach me. The mentorship I got at Tech3Lab has shaped how I think about research since.\n\nIt also came with real responsibility, hard work and intense schedules. I learned how to compromise and keep a study within scope. The experimental design here was complicated and working on several levels at once, and knowing where to stop is its own skill.\n\nWhat made all of it worth it was the industry side. When the research has a partner, you are answering a problem someone actually has, and sometimes pointing at something that had been going unnoticed."
    },

    {
      slug: "nux",
      theme: "dark",  // always dark, no light-mode switch (her call, 11 Dec)
      cardPhoto: { src: "home/nux.jpg", credit: "Joseph Pearson", url: "https://unsplash.com/photos/rva30A3HUWI" },
      title: "NUX",
      /* the line on the Projects card */
      subtitle: "A mobile streaming concept where content is grouped by theme instead of format",
      discipline: "ux",
      lens: ["research", "design"],
      year: "2025",
      role: "UX researcher and designer",
      scope: "Course project",
      context: "HEC Montréal",
      tools: ["Card sorting", "TreeJack tree testing", "First-click testing", "Figma"],
      tags: ["Information architecture", "Card sorting", "Tree testing", "Prototyping"],
      featured: true,

      /* ---- this project uses the "dark" page design, like Barstow ----
         A section can carry a  figure: { src, alt, caption, side }
         (side is "l", "r" or "wide"), or a looping video with
         figure: { video, poster, alt, caption }. */
      layout: "dark",
      stage: {
        name: "NUX",
        photo: "home/nux.jpg", photoAlt: "A cinema, colour graded",
        credit: "Photo by Joseph Pearson on Unsplash", creditUrl: "https://unsplash.com/photos/rva30A3HUWI",
        art: "screen",
        phone: true, box: "#abc9db", cta: "Scroll inside\nthe phone to\nexplore it all!",
        caption: "2025, fall\nHEC Montréal · individual project",
        words: [
          { text: "themes", x: 560, y: 330, sp: 0.8 },
          { text: "streaming", x: 1300, y: 480, sp: 1 },
          { text: "card sorting", x: 40, y: 760, sp: 1.4, tight: true },
          { text: "prototype", x: 1500, y: 600, sp: 0.9 },
          { text: "site map", x: 1320, y: 780, sp: 1.1 },
          { text: "wireframes", x: 40, y: 825, sp: 0.6, tight: true },
          { text: "play", x: 1460, y: 1050, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "UX ·\nResearch & Design",
      heroSubtitle: "A Streaming Platform Organized by Theme",

      meta: [
        { k: "Scope", v: "Individual course project" },
        { k: "",      v: "HEC Montréal" },
        { k: "",      v: "Fall 2025" }
      ],

      summary: {
        heading: "Summary",
        body: "NUX is a concept for a mobile streaming platform that groups movies, series, games and learning content into thematic worlds. I took it from information architecture to a high-fidelity prototype, testing the structure along the way with card sorting, tree testing and a first-click test.",
        figure: {
          side: "wide",
          alt: "The NUX prototype inside a phone held sideways. Scroll inside the screen to go from the landing page through every screen.",
          phone: {
            arc: {
              bg: "nux-arc-bg.jpg", rail: "nux-arc-rail.png",
              alt: "The NUX landing page: poster cards for films, series, games and talks orbit along an arc around the headline",
              cards: ["nux-arc-card-01.jpg", "nux-arc-card-02.jpg", "nux-arc-card-03.jpg", "nux-arc-card-04.jpg", "nux-arc-card-05.jpg", "nux-arc-card-06.jpg", "nux-arc-card-07.jpg", "nux-arc-card-08.jpg", "nux-arc-card-09.jpg", "nux-arc-card-10.jpg", "nux-arc-card-11.jpg", "nux-arc-card-12.jpg"]
            },
            cta: "Scroll inside\nthe phone to\nexplore it all!",
            screens: [
              { src: "nux-proto-01-landing.jpg", alt: "The rest of the general landing page" },
              { src: "nux-proto-02-sign-in.jpg", alt: "Sign in" },
              { src: "nux-proto-03-sign-up.jpg", alt: "Sign up" },
              { src: "nux-proto-04-get-to-know-you.jpg", alt: "Onboarding: getting to know you" },
              { src: "nux-proto-05-plans.jpg", alt: "Plans and testimonials" },
              { src: "nux-proto-06-home.jpg", alt: "Personal Home" },
              { src: "nux-proto-07-home-2.jpg", alt: "Personal Home, continued" },
              { src: "nux-proto-08-catalogue.jpg", alt: "A catalogue page" },
              { src: "nux-proto-09-player.jpg", alt: "The streaming page" }
            ]
          }
        }
      },

      problem: {
        heading: "The Problem",
        body: "Streaming services sort their catalogue by format and genre. NUX asks whether discovery could follow the feel of a world instead.\n\nThe design was built around Sam Frances, a photographer and keen gamer who wants something meaningful but compact on her phone. The risk was clear: if people don't think in themes, a theme-first structure only adds friction.",
        note: { term: "Sam Frances", text: "the persona selected for this project, a gamer who follows a story across formats once it has her attention." }
      },

      /* the photo in the right column between The Problem and The Process */
      photo: { src: "nux-cinema.jpg", alt: "A person sitting alone in a cinema of blue seats",
               credit: "Photo by Marius Gire on Unsplash", creditUrl: "https://unsplash.com/photos/f5Ft_POZelA" },

      study: {
        heading: "The Process",
        body: "I started with a heuristic evaluation of an existing platform, then went through five rounds of design and testing, each one testing an assumption from the last."
      },

      /* the numbered steps under The Process. side is the column the text sits in.
         figure: { src, beside: true } sits in the other column;
         figure: { slides: [...] } is a carousel; figure: { duo: [...] } is two side by side. */
      steps: [
        {
          n: "01", title: "Heuristic evaluation of Coursera", side: "l",
          body: "I evaluated Coursera against Nielsen's ten heuristics using Capian. Its courses are browsed, previewed and resumed much like films, which made it a good stand-in.\n\n- Five issues documented, each with a severity and a recommendation\n- Critical: unclear pricing at checkout, and a repeated “Up next” section\n- No way to save for later or back out of checkout, which NUX handles from its first wireframes",
          note: { term: "Capian", text: "a UX audit tool that captures screens as you browse, so each issue can be tagged with the heuristic it breaks and its severity." },
          figure: {
            beside: true, dots: true, zoom: true, ratio: "1600/900", fit: "contain", bg: "#1d2122",
            slides: [
              { label: "Cover", src: "nux-heuristic-1.jpg", alt: "Coursera heuristic evaluation, cover" },
              { label: "Introduction", src: "nux-heuristic-2.jpg", alt: "Coursera heuristic evaluation, introduction" },
              { label: "Issue 1: unclear pricing and subscription model", src: "nux-heuristic-3.jpg", alt: "Coursera heuristic evaluation, Issue 1: unclear pricing and subscription model" },
              { label: "Issue 2: duplicate Up next sections", src: "nux-heuristic-4.jpg", alt: "Coursera heuristic evaluation, Issue 2: duplicate Up next sections" },
              { label: "Issue 3: no visible option to like or save a course", src: "nux-heuristic-5.jpg", alt: "Coursera heuristic evaluation, Issue 3: no visible option to like or save a course" },
              { label: "Issue 4: no clear way back from checkout", src: "nux-heuristic-6.jpg", alt: "Coursera heuristic evaluation, Issue 4: no clear way back from checkout" },
              { label: "Issue 5: institution name missing from preview cards", src: "nux-heuristic-7.jpg", alt: "Coursera heuristic evaluation, Issue 5: institution name missing from preview cards" },
              { label: "Executive summary", src: "nux-heuristic-8.jpg", alt: "Coursera heuristic evaluation, executive summary" }
            ],
            caption: "The full evaluation: the five issues, each with the heuristics it breaks, its severity and a recommendation, and a summary at the end."
          }
        },
        {
          n: "02", title: "Card sorting and the first site map", side: "l",
          body: "In an open card sort, 9 of 10 participants grouped content by format, even when asked to sort by theme.\n\nSo the first site map became a hybrid: Mood Worlds at the core, format browsing in Search, and each world with a fixed name and light format filters."
        },
        {
          n: "03", title: "Tree testing and the final site map", side: "r",
          body: "A TreeJack test showed two breakdowns:\n\n- 0% found something new directly from the landing page; people looped between pathways that felt too alike\n- People started in the Mood Worlds but drifted into single titles\n\nIn the final map, Your Mix became the Home with Continue and Discover New, the worlds got descriptions and filters, and Explore was narrowed to community and new releases.",
          note: { term: "TreeJack", text: "a tree testing tool by Optimal Workshop. Participants look for items in a bare text version of the site's structure, with no visual design to lean on." },
          figure: {
            ratio: "1809/1066", fit: "contain", bg: "#f5f5f5",
            slides: [
              { label: "First version", src: "nux-sitemap-first.jpg", alt: "The first NUX site map, built from the card sort" },
              { label: "Final version", src: "nux-sitemap-final.jpg", alt: "The final NUX site map after tree testing" }
            ],
            caption: "The site map before and after tree testing. In the final version, Your Mix is the signed-in Home and the five Mood Worlds form the core content hierarchy."
          }
        },
        {
          n: "04", title: "Three grids for three kinds of screens", side: "l", split: true,
          body: "I set up a grid for each kind of page:\n\n- Task screens: eight columns, 24 px margins, 16 px gutters\n- Mood Worlds: a five-by-three modular matrix, so no world dominates\n- World pages: a hierarchical grid with a 440 px hero column",
          figure: { beside: true, width: "82%", stack: [
            { src: "nux-grid-1.png", alt: "Grid 1, multicolumn: eight columns with 24 px margins and 16 px gutters" },
            { src: "nux-grid-2.png", alt: "Grid 2, modular matrix: five columns and three rows of 72 px modules with 20 px gutters" },
            { src: "nux-grid-3.png", alt: "Grid 3, hierarchical: three uneven columns with a wide hero column and 24 px gutters" } ] }
        },
        {
          n: "05", title: "From wireframe to prototype", side: "r", split: true,
          body: "The wireframes covered the personal Home and the catalogue page, where the personalization happens. Each recommendation says why it was picked, with tags people can remove, and the community section comes right after the content ends. The prototype kept this structure and added a dark theme for evening viewing.",
          figure: {
            duo: [
              { ratio: "1000/1200", start: 1, slides: [
                { label: "Wireframe", src: "nux-wf-home.jpg", alt: "Wireframe of the personal Home" },
                { label: "Prototype", src: "nux-proto-home.jpg", alt: "The personal Home in the high-fidelity prototype" } ] },
              { ratio: "1000/1200", start: 1, slides: [
                { label: "Wireframe", src: "nux-wf-catalogue.jpg", alt: "Wireframe of a catalogue page" },
                { label: "Prototype", src: "nux-proto-catalogue.jpg", alt: "A catalogue page in the high-fidelity prototype" } ] }
            ],
            caption: "The personal Home and a catalogue page. Switch between the wireframe and the high-fidelity prototype."
          }
        },
        {
          n: "06", title: "First-click test", side: "l", split: true,
          body: "A first-click test of eleven tasks on the onboarding and landing screens: ten people recruited, six completed every task. Click maps and heat maps showed where people clicked first, and what they had to hunt for.",
          figure: { src: "nux-heatmap.jpg", beside: true, alt: "Click map and heat map for one task of the first-click test", caption: "Click map and heat map for the task of finding out why something was recommended." }
        }
      ],

      results: {
        heading: "Results",
        body: "- All eleven tasks reached a 100% completion rate\n- Primary actions took 3.2 to 5.1 seconds on average\n- Secondary actions, like skipping onboarding or saving for later, took 22 to 26 seconds\n\nAsked why something was recommended, people went straight to \"Why you may like it\"."
      },

      setsUp: {
        heading: "What I Would\nChange Next",
        body: "Next, I would give secondary actions like Skip and Save a clearer place, make the save icon less ambiguous, and separate optional paths from primary ones.\n\nI would also open future tests with a short introduction, since some hesitation came from the new concept rather than the layout."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "The card sort was the best surprise. Asked to sort by theme, most people sorted by format, which showed how strong the existing mental model is. It turned NUX into a bridge between how people already browse and how NUX wants them to.\n\nTree testing did the same to my own assumptions: the extra pathways I added for flexibility were the source of the confusion."
    },

    {
      slug: "perpla",
      cardPhoto: { src: "home/planner.jpg", credit: "Paico Oficial", url: "https://unsplash.com/photos/7RLFOWGA2_I" },
      title: "Perpla",
      subtitle: "One place for my tasks, my time, my focus and my workouts, with an assistant that does the typing",
      discipline: "ux",
      lens: ["design"],
      year: "2026",
      role: "Product designer, personal project",
      scope: "Personal project, in development",
      context: "A web app that plans a whole week across many projects",
      tools: ["Interaction design", "AI assistant design", "Design systems", "Accessibility", "UX writing"],
      tags: ["Product design", "AI", "Planning tools", "Design systems"],
      featured: true,

      layout: "dark",
      stage: {
        name: "Perpla",
        wide: "plannerProblem",
        caption: "2026 · personal project · in development",
        words: [
          { text: "this week", x: 540, y: 330, sp: 0.8 },
          { text: "how did it go?", x: 700, y: 1100, sp: 0.6 },
          { text: "just tell me", x: 60, y: 1180, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "Product ·\nAI",
      heroSubtitle: "5 Apps Held My Tasks. None Could Tell Me Why I Wasn't Doing Them",

      meta: [
        { k: "Role", v: "Product designer" },
        { k: "",     v: "Personal project" },
        { k: "",     v: "2026, in development" }
      ],

      summary: {
        heading: "Summary",
        body: "My tasks live in Notion. My meetings live in Outlook calendar. My projects live on Trello boards. I even ask Claude to sort out my week. And I still do a bad job of it, without knowing why.\n\nAm I really procrastinating? Or am I burned out, do I just need a night out, or am I simply planning badly? Perpla learns from my own days to tell those apart, and turns the answer into recommendations for the next week. Around that sit everything a week needs: projects and free hours, focus sessions with music, workouts and the inspiration to do them, and an assistant that fills it all in for me. I use it every day, and it's still growing."
      },

      problem: {
        heading: "The Problem",
        body: "Each app I used does one part well. None of them sees the whole week.\n\n- A calendar knows where my hours go, not whether my thesis is getting enough of them.\n- A to-do list knows what's left, not when I'll do it.\n- A board shows progress, but it can't tell me what to start right now.\n\nAnd none of them asks the real question: when a plan falls apart, why? Every app I tried treated a missed task as my fault. Sometimes it was. Often I was tired, or the plan was unrealistic from the start.\n\nThey also want every detail entered by hand, one field at a time. I'm honestly too lazy for that, so most of my plans never made it in."
      },

      study: {
        heading: "How It Works",
        body: "Every project gets a weekly target in hours. The planner weighs it against the week: the fixed hours, the planned blocks and the free time left.\n\nTry it right in the laptop below, or **[open the demo full screen](demo/planner.html)**.",
        figure: { laptop: true, iframe: "demo/planner.html", laptopNote: "it's live, try it\nright here. all\nsample data", src: "pl-mist-overview.jpg", alt: "The overview: up next, this week's plan with a ring per project, booked hours, free hours by day and hours still to plan" }
      },

      steps: [
        {
          n: "01", title: "The whole week, side by side", side: "r",
          body: "Fixed hours, planned blocks and suggestions, side by side. Each project shows how far it is from its target, like **1.5 h short**. **Plan my week** fills the gaps.",
          figure: { screen: true, src: "pl-mist-week.jpg", alt: "The week view: fixed hours striped, planned blocks in project colours, a red line for now, and each project's hours against its target" }
        },
        {
          n: "02", title: "Focus, then move", side: "l",
          body: "One button starts a focus session: Pomodoro rounds of 25 minutes on and 5 off, with focus music and Do Not Disturb.\n\nWorkouts fit around the work: a run on light days, a stretch on full ones, with inspiration photos and videos for the days I need a push.",
          note: { term: "Pomodoro", text: "a way of working in short timed rounds, usually 25 minutes of focus and a 5 minute break, so starting feels small." },
          figure: { screen: true, video: "pl-focus-clip.mp4", poster: "pl-focus-clip.jpg", alt: "In the dark Dusk look: starting a 25 minute focus session, the timer counting down, and the workout carousel with inspiration photos and videos" }
        },
        {
          n: "03", title: "Just say it", side: "r",
          body: "Adding a task usually means a title, a project, a date, a length and subtasks, one field at a time. I'm too lazy for that. So I just type it the way I'd say it, or drop in a screenshot of an email, and the assistant fills in every detail.",
          figure: { screen: true, video: "pl-assistant.mp4", poster: "pl-assistant.jpg", alt: "Typing one sentence to the assistant, which adds a task with subtasks, then attaching a screenshot of an email; the assistant adds two shifts and a task" }
        },
        {
          n: "04", title: "Burned out, or procrastinating?", side: "l",
          body: "After each block the planner asks **How did it go?** The AI reads the answers and recommends what to change.\n\n- Rest keeps coming up? That's burnout, not laziness. Take a lighter day.\n- A task slips on every full day? The plan was the problem. Move it.\n\nIt learns from your own data, so its advice fits you better every week.",
          figure: { screen: true, video: "pl-reflect-clip.mp4", poster: "pl-reflect-clip.jpg", alt: "Marking today's blocks as done or not done with a reason, then the weekly diagram of what happened and why" }
        },
        {
          n: "05", title: "Make it yours", side: "r",
          body: "No two people plan the same way, so Perpla bends. Switch between **Mist** for the day and **Dusk** for the evening, add outlines, choose how much it moves, give any project any colour from the wheel, or drop in a picture and get a palette from it.",
          figure: { screen: true, video: "pl-custom-clip.mp4", poster: "pl-custom-clip.jpg", alt: "The Customize panel: switching from Mist to Dusk and back, turning outlines on, recolouring the Thesis project with the colour wheel, and making a palette from a picture" }
        }
      ],

      design: {
        heading: "Under the Hood",
        body: "Two small pieces of the logic behind the planner. The first finds the free time in a day; the second decides whether a day gets a run or a short stretch.",
        figure: { code: [
          { title: "free time in a day", text: "// what's left of [start, end) once busy blocks are taken out\nfunction subtract(start, end, busy) {\n  let free = [[start, end]];\n  for (const b of busy) {\n    const next = [];\n    for (const [s, e] of free) {\n      if (b.end <= s || b.start >= e) { next.push([s, e]); continue; }\n      if (b.start > s) next.push([s, b.start]);\n      if (b.end < e) next.push([b.end, e]);\n    }\n    free = next;\n  }\n  // gaps under 30 minutes are not worth planning\n  return free.filter(([s, e]) => e - s >= 30);\n}" },
          { title: "run or stretch?", text: "// full days get a short stretch, lighter days a run\nconst busy = hoursBooked(day) > run.busyHours;\nconst slot = findSlot(day, busy ? 30 : run.minutes);\nif (slot) slot.title = busy ? \"Stretch or yoga\" : \"Run\";" }
        ] }
      },

      reflectionHeading: "Still in progress",
      reflection:
        "Perpla is still under development, and new features land almost every day. Next up is the assistant learning from each person's own history, so its suggestions get better the longer you use it.\n\nDesigning for myself was the easy part. The real work is keeping it simple while it keeps growing."
    },

    {
      slug: "oasis-market",
      cardPhoto: { src: "home/oasis.jpg", credit: "Signature June", url: "https://unsplash.com/photos/iMaawezKnbE" },
      title: "Oasis Market",
      /* the line on the Projects card */
      subtitle: "A usability evaluation of the full buyer journey on an early-stage hot tub marketplace.",
      discipline: "ux",
      lens: ["research"],
      year: "2026",
      context: "Oasis Market, HEC Montréal",
      tools: ["Useberry", "Qualtrics", "MS Teams"],
      tags: ["Usability testing", "Buyer journey", "Triangulation", "Live product"],
      featured: true,

      /* ---- this project uses the "dark" page design, like Tavendi (12 Dec, her call) ----
         The findings belong to Oasis and are not public, so the page shows the
         process and the methods only. The diagrams are drawn in code. */
      layout: "dark",
      notes: "tooltip",
      /* try-out hero (12 Dec): photo + animated tub + giant name + sliding cobalt words */
      stage: {
        name: "Oasis",
        photo: "home/oasis-light.jpg", photoAlt: "Water in a pool, printed in pink",
        credit: "Photo by Signature June on Unsplash", creditUrl: "https://unsplash.com/photos/iMaawezKnbE",
        art: "tub",
        caption: "2026, winter\nHEC Montréal · team of five",
        /* scattered words: x and y in u (1/1920 of the width), sp = speed */
        words: [
          { text: "trust", x: 560, y: 330, sp: 0.8 },
          { text: "Oasis", x: 120, y: 380, sp: 1.2, tight: true },
          { text: "hot tub", x: 1300, y: 480, sp: 1 },
          { text: "buyer journey", x: 380, y: 520, sp: 0.7 },
          { text: "search", x: 40, y: 640, sp: 1.4 },
          { text: "filters", x: 1500, y: 600, sp: 0.9 },
          { text: "usability", x: 1320, y: 780, sp: 1.1 },
          { text: "16 participants", x: 60, y: 900, sp: 0.6, tight: true },
          { text: "discovery", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      eyebrow: "UX ·\nResearch & Evaluation",
      heroSubtitle: "Buyer Journey Assessment: From Discovery to Purchase Decisions",

      meta: [
        { k: "Scope", v: "Client project with an early-stage start-up, team of five" },
        { k: "",      v: "HEC Montréal" },
        { k: "",      v: "Winter 2026" }
      ],

      summary: {
        heading: "Summary",
        body: "[Oasis Market](https://marketoasis.co/) is building the first online marketplace for hot tubs in North America. The site was already live, and before scaling up, the team wanted to see where real buyers got stuck.\n\nAs a team of five from the MSc in User Experience at HEC Montréal, we evaluated the full buyer journey, from the homepage to contacting a seller.",
        figure: null
      },

      problem: {
        heading: "The Problem",
        body: "Oasis needed to know whether first-time visitors would understand what it is, find a hot tub that fits, and feel confident enough to act.\n\nA hot tub costs thousands of dollars, and most people want to see one or talk to a dealer first. Buying online from an unknown seller puts a lot of weight on what the site communicates."
      },

      study: {
        heading: "The Study", side: "l",
        facts: [
          { icon: "people", text: "Remote moderated usability test, ***N* = 16** potential hot tub buyers." },
          { icon: "screen", text: "The live Oasis Market site, with tasks in Useberry and sessions recorded in MS Teams." }
        ],
        body: "The study ran in six steps, from turning the client's concerns into research questions to handing over a prioritized set of recommendations."
      },

      steps: [
        {
          n: "01", title: "Framing the questions", side: "l",
          body: "We turned the client's concerns into six research questions, each paired with a testable hypothesis, grouped under the three stages of the journey: value proposition, browsing and discovery, and trust and decision-making.",
          note: { term: "testable hypothesis", text: "a prediction stated so the data can support or contradict it, for example that one way of searching will be faster than the other." }
        },
        {
          n: "02", title: "Designing the tasks", side: "r",
          body: "We built a four-step buyer journey on the live site, with six tasks from a first look at the homepage to messaging a seller. Search was tested twice, once with keywords only and once with filters only, so the two could be compared.",
          figure: {
            diagram: {
              alt: "The buyer journey tested: a first impression of the homepage, finding a hot tub with keyword search and with filters, then trust and contacting a seller",
              legendLabel: "Journey stages",
              legend: [
                { k: "vp", label: "Value proposition" },
                { k: "bd", label: "Browsing and discovery" },
                { k: "td", label: "Trust and decision-making" }
              ],
              flow: [
                { title: "Land on the homepage", time: "Start", text: "Form a first impression of what Oasis is", k: ["vp"] },
                { title: "Find a hot tub", time: "Search, twice", pair: ["Keywords", "Filters"], pairNote: "Each person tried both", k: ["bd"] },
                { title: "Weigh the options", time: "Decide", text: "Judge a listing and the seller behind it", k: ["bd", "td"] },
                { title: "Message a seller", time: "Finish", text: "Take the next step toward buying", k: ["td"] }
              ]
            },
            caption: "The journey participants went through on the live site. Hover a stage to see where it was tested."
          }
        },
        {
          n: "03", title: "Running the sessions", side: "l",
          body: "- Sixteen potential hot tub buyers, recruited through social media\n- Homeowners over 30, with interests that matched Oasis's market\n- One remote moderated session each, 30 to 60 minutes\n- Tasks delivered through Useberry on the live site, recorded in MS Teams",
          note: { term: "remote moderated session", text: "the participant works from home on their own computer while a moderator follows along live, gives the tasks and asks follow-up questions." }
        },
        {
          n: "04", title: "Measuring", side: "r",
          body: "We combined three kinds of measures, so that what people did, rated and said could be checked against each other through triangulation:\n\n- Behaviour, logged on an observation grid\n- Self-report, through questionnaires in Qualtrics\n- Qualitative, through think-aloud and a short interview",
          note: { term: "triangulation", text: "checking a finding against more than one kind of evidence, so it does not rest on a single measure." },
          figure: {
            diagram: {
              alt: "How each question about the journey was measured with behavioural, self-report and qualitative measures",
              map: {
                goalsLabel: "What we wanted to know",
                goals: [
                  { k: "do", label: "What they did", text: "Can people get through it?" },
                  { k: "feel", label: "How it felt", text: "Was it easy and credible?" },
                  { k: "buy", label: "Would they buy", text: "Confidence to commit" },
                  { k: "why", label: "The reasons why" }
                ],
                groups: [
                  { label: "Behavioural", items: [
                    { label: "First click", k: ["do"] },
                    { label: "Time to first click", k: ["do"] },
                    { label: "Hesitations", k: ["do"] },
                    { label: "Backtracking", k: ["do"] },
                    { label: "Irrelevant clicks", k: ["do"] },
                    { label: "Query count", k: ["do"] },
                    { label: "Task success", k: ["do"] } ] },
                  { label: "Self-report", items: [
                    { label: "SEQ", k: ["feel"] },
                    { label: "WebQual", k: ["feel"] },
                    { label: "CSAT", k: ["feel"] },
                    { label: "SUS", k: ["feel"] },
                    { label: "Confidence", k: ["buy"] },
                    { label: "NPS", k: ["buy"] },
                    { label: "Purchase likelihood", k: ["buy"] } ] },
                  { label: "Qualitative", items: [
                    { label: "Think-aloud", k: ["why"] },
                    { label: "Interview", k: ["why", "buy"] } ] }
                ]
              }
            },
            caption: "What each question was measured with. Hover a question, or a measure, to see how they connect."
          }
        },
        {
          n: "05", title: "Analysing", side: "l",
          body: "- t-tests to compare conditions, such as search against filters\n- Cronbach's alpha to check scale reliability\n- Thematic analysis of the think-aloud and interviews\n\nEach issue was then placed on a severity matrix: how often it occurred against its likely impact on conversion.",
          note: { term: "Cronbach's alpha", text: "a check that the items of a questionnaire scale measure the same thing, so their scores can be added together." },
          figure: {
            below: true,
            diagram: {
              alt: "A frequency by impact-on-conversion matrix used to rate the severity of each issue",
              matrix: {
                yLabel: "How often", xLabel: "Impact on conversion",
                y: ["Often", "Sometimes", "Rarely"], x: ["Low", "Medium", "High"],
                levels: ["Monitor", "Monitor", "Plan", "Next", "Act first"]
              }
            },
            caption: "The severity matrix. Every issue was placed on it before it became a recommendation. Hover a cell to see its priority."
          }
        },
        {
          n: "06", title: "Delivering", side: "r",
          body: "The client received prioritized recommendations across three time horizons (now, one to three months, three to six months), each linked to its evidence, plus a technical blueprint for search and filtering and SEO recommendations."
        }
      ],

      results: {
        heading: "Results",
        body: "The study was presented to Oasis in April 2026. The findings belong to the client, so they are not shared here.\n\nIf you want to know how the study was run, I’ll be happy to connect on LinkedIn."
      },
      /* any phrase listed here becomes a link wherever it appears on the page */
      links: { "LinkedIn": "https://linkedin.com/in/nilooz" },

      setsUp: {
        heading: "What The Work\nSets Up",
        body: "Every recommendation has a priority, a type (strategic or technical) and the area of the site it affects. Developers can pick up the technical fixes right away, while the team plans the bigger strategic changes."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "My main focus was turning the results into recommendations Oasis could act on, separating quick fixes from longer-term thinking.\n\nSome of what we saw went beyond any single screen: the gap between how Oasis sees its brand and how participants perceived it. That is what I find most interesting in UX. You can measure one process carefully, but people experience the product as a whole."
    },

    {
      slug: "tavendi",
      cardPhoto: { src: "home/tavendi.jpg", credit: "Jonathan Borba", url: "https://unsplash.com/photos/Qvc9gB06U0w" },
      title: "Tavendi",
      /* the line on the Projects card */
      subtitle: "A mixed-method evaluation of online and in-person payments for a resale startup",
      discipline: "ux",
      lens: ["research"],
      year: "2026",
      role: "UX researcher, team of five",
      scope: "Client mandate, Advanced UX Evaluation, HEC Montréal",
      context: "Team of 5 · Client: Tavendi",
      tools: ["Uizard prototype", "Qualtrics", "Think-aloud", "Observation grids"],
      tags: ["Mixed methods", "Counterbalanced protocol", "Trust", "Payment UX"],
      featured: true,

      /* ---- this project uses the "dark" page design, like NUX ----
         Tavendi asked that its data and results stay confidential, so this
         page shows the process, the methods and the kinds of insight only:
         no numbers, findings, quotes, participant data or product screens.
         The three diagrams are drawn in code (figure: { diagram }). */
      layout: "dark",
      stage: {
        name: "Tavendi",
        photo: "home/tavendi-light.jpg", photoAlt: "Banknotes, printed in pink",
        credit: "Photo by Jonathan Borba on Unsplash", creditUrl: "https://unsplash.com/photos/Qvc9gB06U0w",
        art: "pay",
        caption: "2026, winter\nHEC Montréal · team of five",
        words: [
          { text: "trust", x: 560, y: 330, sp: 0.8 },
          { text: "pay", x: 120, y: 380, sp: 1.2, tight: true },
          { text: "QR code", x: 1300, y: 480, sp: 1 },
          { text: "in person", x: 380, y: 520, sp: 0.7 },
          { text: "6-digit code", x: 40, y: 640, sp: 1.4 },
          { text: "online", x: 1500, y: 600, sp: 0.9 },
          { text: "think-aloud", x: 1320, y: 780, sp: 1.1 },
          { text: "second-hand", x: 60, y: 900, sp: 0.6, tight: true },
          { text: "Montreal", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "UX ·\nResearch",
      heroSubtitle: "Evaluating a Peer-to-Peer Payment Experience",

      meta: [
        { k: "Scope", v: "Client mandate, team of five" },
        { k: "",      v: "HEC Montréal" },
        { k: "",      v: "Winter 2026" }
      ],

      summary: {
        heading: "Summary",
        body: "[Tavendi](https://www.tavendi.com/en/) is a Montreal startup that helps people sell second-hand items on marketplaces like Facebook Marketplace, with its own payment system. Our team evaluated that payment experience, online and in person, for first-time buyers, and ran the whole study, from research questions to the final presentation.\n\n**A note on confidentiality:** Tavendi asked that the data and results stay private, so this page shows how the study was built, not its findings."
      },

      problem: {
        heading: "The Problem",
        body: "Most people pay strangers for used items in cash or by bank transfer. A built-in payment system asks them to change a habit and trust a newer company mid-deal.\n\nSo the question was not only whether people could pay, but whether they would choose to. We evaluated the effectiveness and satisfaction of the online and in-person flows in a mobile prototype, including two ways to confirm a handover: a QR code or a six-digit code.",
        note: { term: "effectiveness and satisfaction", text: "two of the three parts of usability in the ISO 9241-11 standard. Effectiveness asks whether people can complete the task; satisfaction asks how they feel about doing it." }
      },

      study: {
        heading: "The Study",
        facts: [
          { icon: "people", text: "Moderated usability test, ***N* = 16** first-time buyers in Montreal." },
          { icon: "screen", text: "Tavendi's mobile payment flow, as a Uizard prototype, online and in person." }
        ],
        body: "The study ran in six steps, from narrowing the mandate down to a set of research questions, to presenting prioritized recommendations to the founder and the development team."
      },

      steps: [
        {
          n: "01", title: "Scoping the mandate", side: "l",
          body: "We focused on one moment: a first-time buyer paying, in the mobile prototype. Listings, after-sale and professional resellers were left out.\n\nFive objectives followed from the brief: whether people complete a payment, where they meet friction, how safe they feel, why they would abandon, and how they choose to pay."
        },
        {
          n: "02", title: "Five research questions", side: "r",
          body: "- Can first-time buyers complete an in-person payment?\n- What friction gets in their way?\n- Is one verification method more satisfying than the other?\n- Does the flow convey trust, security and anonymity?\n- How does all this affect which payment option they pick?\n\nA formal hypothesis let us test the comparison between the two methods statistically."
        },
        {
          n: "03", title: "A protocol that compares fairly", side: "l",
          body: "Each participant tried both verification methods in a counterbalanced order, and the online and in-person tasks were randomized, so order could not pass for preference. Each moderated session took about an hour.",
          note: { term: "counterbalanced", text: "half the participants meet method A first and half meet method B first, so learning and fatigue spread evenly across both methods." },
          figure: {
            diagram: {
              alt: "The session protocol: welcome and consent, product selection, then online and in-person payment tasks in random order, a questionnaire, an interview and a debrief",
              legendLabel: "Instruments",
              legend: [
                { k: "ta", label: "Think-aloud" },
                { k: "og", label: "Observation grid" },
                { k: "sv", label: "Surveys" },
                { k: "iv", label: "Interview" }
              ],
              flow: [
                { title: "Welcome and consent", time: "~10 min", text: "Pre-test briefing" },
                { title: "Choose an item", time: "Task 1", text: "Find a product and reach the payment options", k: ["ta", "og", "sv"] },
                { label: "Order randomized", branch: [
                  { title: "Pay online", time: "Task 2", text: "Complete a delivery payment", k: ["ta", "og", "sv"] },
                  { title: "Pay in person", time: "Task 3", pair: ["QR code", "6-digit code"], pairNote: "Both methods, counterbalanced", k: ["ta", "og", "sv"] }
                ] },
                { title: "Questionnaire", time: "Post-test", text: "Likelihood to use and to switch", k: ["sv"] },
                { title: "Interview", time: "10–15 min", text: "Trust, privacy, effort and real-world preference", k: ["iv"] },
                { title: "Debrief", time: "1–2 min", text: "Thank-you and close" }
              ]
            },
            caption: "One session, from welcome to debrief. Hover an instrument to see where it was used."
          }
        },
        {
          n: "04", title: "Four kinds of evidence", side: "r",
          body: "Every goal had more than one kind of evidence:\n\n- Think-aloud, for reasoning in the moment\n- An observation grid, for hesitations, errors and backtracking\n- Surveys after each task, for security, ease and social comfort\n- A closing interview, for the reasons behind them",
          note: { term: "observation grid", text: "a coding sheet the observer fills in live, marking each hesitation, error or step back against the task it happened in." },
          figure: {
            diagram: {
              alt: "How each goal of the study maps to behavioural, perceptual and qualitative measures",
              map: {
                goalsLabel: "What we wanted to know",
                goals: [
                  { k: "eff", label: "Effectiveness", text: "Can people pay?" },
                  { k: "sat", label: "Satisfaction and trust", text: "How does paying feel?" },
                  { k: "use", label: "Overall usability" },
                  { k: "adopt", label: "Adoption intent", text: "Would they choose it?" },
                  { k: "why", label: "The reasons why" }
                ],
                groups: [
                  { label: "Behavioural", items: [
                    { label: "Task success", k: ["eff"] },
                    { label: "Observed friction", k: ["eff"] },
                    { label: "Completion time", k: ["eff"] } ] },
                  { label: "Perceptual", items: [
                    { label: "WebQual baseline", k: ["sat"] },
                    { label: "Perceived security", k: ["sat"] },
                    { label: "Ease of use", k: ["sat"] },
                    { label: "Social comfort", k: ["sat"] },
                    { label: "SUS", k: ["use"] },
                    { label: "Intention to use", k: ["adopt"] } ] },
                  { label: "Qualitative", items: [
                    { label: "Think-aloud", k: ["why"] },
                    { label: "Interview", k: ["why", "adopt"] },
                    { label: "Moderator notes", k: ["why"] } ] }
                ]
              }
            },
            caption: "What each goal was measured with. Hover a goal, or a measure, to see how they connect."
          }
        },
        {
          n: "05", title: "Recruiting and running the sessions", side: "l",
          body: "We recruited adults in Montreal who use a smartphone daily, already pay digitally, sell second-hand casually, and had never used Tavendi's payments.\n\nSessions were moderated and recorded while participants used the Uizard prototype and thought aloud."
        },
        {
          n: "06", title: "Analysis and recommendations", side: "r",
          body: "- An inductive thematic analysis of the think-aloud and interviews\n- Independent-samples t-tests comparing the two verification methods\n- Each issue rated for severity and its effect on adoption\n\nRecommendations were grouped into immediate actions, short-term design changes and a longer-term adoption strategy.",
          note: { term: "inductive thematic analysis", text: "coding the transcripts without a fixed list of categories, and grouping the codes into themes as patterns appear." },
          figure: {
            below: true,
            diagram: {
              alt: "A severity by impact-on-adoption matrix used to prioritize the issues",
              matrix: {
                yLabel: "Severity", xLabel: "Impact on adoption",
                y: ["Critical", "Major", "Moderate"], x: ["Low", "Medium", "High"],
                levels: ["Monitor", "Monitor", "Plan", "Next", "Act first"]
              }
            },
            caption: "The prioritization matrix. Every issue was placed on it before it became a recommendation. Hover a cell to see its priority."
          }
        }
      ],

      results: {
        heading: "Results",
        body: "The findings belong to Tavendi and stay confidential.\n\nThey were organized around the five research questions, from task completion and hesitation to trust, and how the flow compared with the ways people already pay. We presented them to the founder and the development team, each recommendation tied to its evidence."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "This was a group project, and most of the work was shared across the five of us.\n\nThe biggest lesson: whether people can complete a task and whether they would choose to are different questions. A clean completion rate says nothing about trust, so we had to hear people think and talk, not only watch them."
    },

    {
      slug: "habitooth",
      cardPhoto: { src: "home/habitooth.jpg", credit: "Amr Taha", url: "https://unsplash.com/photos/FMcKJXPQtY0" },
      title: "Habitooth",
      /* the line on the Projects card */
      subtitle: "A service concept that turns brushing into a game a ten-year-old wants to play",
      discipline: "ux",
      lens: ["research", "design"],
      year: "2025",
      role: "UX researcher and designer, team of two",
      scope: "Course project, UX Design, HEC Montréal",
      context: "Team of 2 · Brief: Docter & Gambit",
      tools: ["User interviews", "Personas", "Design thinking workshop", "Customer journey maps"],
      tags: ["Service design", "Preventive health", "Workshop facilitation", "Concept development"],
      featured: true,

      /* ---- this project uses the "dark" page design, like NUX and Tavendi ----
         Images come from the final report, the persona and journey map PDFs,
         and the workshop photos in the recorded final presentation. */
      layout: "dark",
      stage: {
        name: "Habitooth",
        photo: "home/habitooth-light.jpg", photoAlt: "A smile, printed in pink",
        credit: "Photo by Amr Taha on Unsplash", creditUrl: "https://unsplash.com/photos/FMcKJXPQtY0",
        art: "brush",
        caption: "2025, winter\nHEC Montréal · team of two",
        words: [
          { text: "habits", x: 560, y: 330, sp: 0.8 },
          { text: "Joe", x: 120, y: 380, sp: 1.2, tight: true },
          { text: "brushing", x: 1300, y: 480, sp: 1 },
          { text: "parents", x: 380, y: 520, sp: 0.7 },
          { text: "rewards", x: 40, y: 640, sp: 1.4 },
          { text: "workshop", x: 1500, y: 600, sp: 0.9 },
          { text: "streaks", x: 1320, y: 780, sp: 1.1 },
          { text: "journey", x: 60, y: 900, sp: 0.6, tight: true },
          { text: "smile", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "UX ·\nResearch & Design",
      heroSubtitle: "A Family Service for Better Dental Habits",

      meta: [
        { k: "Scope", v: "Course project, team of two" },
        { k: "",      v: "HEC Montréal" },
        { k: "",      v: "Winter 2025" }
      ],

      summary: {
        heading: "Summary",
        body: "Habitooth is a service concept for Docter & Gambit, a dental care brand moving toward technology-driven, preventive oral health for customers under 40.\n\nWith one teammate, I went from interviews and personas to a design thinking workshop and customer journey maps. The result is an app that turns brushing into a game for kids and takes the nagging out of it for parents."
      },

      problem: {
        heading: "The Problem",
        body: "The brief asked: **how might we support and delight Docter & Gambit's customers through an improved dental hygiene routine?**\n\nEveryone knows they should brush. The real problem is that brushing is a chore people rush through, and for kids, one that someone else makes them do. A reminder app would just add one more nagging voice.",
        note: { term: "how might we", text: "a design thinking format for turning a problem into an open question, broad enough to allow many answers and narrow enough to act on." }
      },

      study: {
        heading: "The Process", side: "l", mt: 110,
        body: "The project moved from research to ideation to concept in five steps, each one narrowing what the last one opened up."
      },

      steps: [
        {
          n: "01", title: "User interviews", side: "l", mt: 83,
          body: "We wrote a thirteen-question interview guide on routines, motivation, products and dentist visits, interviewed two people from the target audience, and added the course's interview videos.\n\nWe looked for the moments where intention and habit come apart: when people are tired, rushed or bored.",
          note: { term: "interview guide", text: "questions included “How do you know when you are done?”, “What is preventing you from achieving your ideal routine?” and “If you're lazy or busy, describe your dental routine.”" }
        },
        {
          n: "02", title: "Joe, a persona who would rather not", side: "r",
          body: "Our primary persona was Joe, a ten-year-old who sees brushing as homework:\n\n- He brushes because his parents make him\n- He zones out and forgets which teeth he has done\n- He hides a toothache to avoid the dentist\n\nA solution for Joe has to make him want to brush, with no one standing over him.",
          figure: {
            diagram: {
              alt: "Joe's persona: his objectives, motivations, behaviours, pain points and needs, linked to the Habitooth features that answer them",
              persona: {
                profile: {
                  board: {
                    paper: "habitooth-paper.jpg",
                    edges: [
                      { cls: "t1", t: "PERSONA 01" } ],
                    photos: [
                      { src: "habitooth-joe-close.jpg", x: 9, y: 15, w: 26, r: -2, alt: "Joe, close up, smiling", credit: "Photo by Jimmy Chang on Unsplash", creditUrl: "https://unsplash.com/photos/Crwm9q2lHus" },
                      { src: "habitooth-joe-peace.jpg", x: 41, y: 7, w: 28, r: 3, alt: "Joe making a peace sign", credit: "Photo by Jimmy Chang on Unsplash", creditUrl: "https://unsplash.com/photos/Crwm9q2lHus" },
                      { src: "habitooth-joe-laugh.jpg", x: 37, y: 37, w: 31, r: -3, alt: "Joe laughing with his head tilted back", credit: "Photo by Jimmy Chang on Unsplash", creditUrl: "https://unsplash.com/photos/XAF3038PN44" }
                    ],
                    notes: [
                      { t: "Joe", cls: "pb-name", x: 5.5, y: 10, r: -8 },
                      { t: "age 10", x: 79, y: 12, r: 8 },
                      { t: "Montreal, QC", x: 78, y: 34, r: -5 },
                      { t: "student", x: 76, y: 56, r: 4 },
                      { t: "zones out and brushes on autopilot", x: 5, y: 64, w: 24, r: -3 },
                      { t: "\u201cBrushing my teeth is just another thing I have to do\u2014like homework. I don\u2019t really think about it. I just want to finish fast.\u201d", cls: "pb-quote", x: 7, y: 85, w: 86, r: -1.5 }
                    ]
                  }
                },
                caption: "Joe's persona. Hover a Habitooth feature to see which of his needs it answers, or hover a need to find its feature.",
                featuresLabel: "Habitooth answers with",
                features: [
                  { k: "buddy", label: "Virtual companion" },
                  { k: "streak", label: "Streaks and points" },
                  { k: "guild", label: "Guilds and leaderboards" },
                  { k: "parent", label: "Parent milestones and rewards" },
                  { k: "games", label: "Educational mini-games" },
                  { k: "products", label: "Personalized products" }
                ],
                groups: [
                  { label: "Objectives", items: [
                    { label: "Avoid losing teeth", k: ["games"] },
                    { label: "A fresh taste after brushing", k: ["products"] },
                    { label: "No food stuck between his teeth", k: ["buddy"] },
                    { label: "Not be reminded by his parents", k: ["streak", "parent"] } ] },
                  { label: "Motivations", items: [
                    { label: "Fear of cavities or the dentist", k: ["games"] },
                    { label: "Toothpaste that tastes good", k: ["products"] },
                    { label: "Parental pressure", k: ["parent"] } ] },
                  { label: "Behaviours", items: [
                    { label: "Gets distracted by his thoughts", k: ["buddy"] },
                    { label: "Brushes on autopilot", k: ["buddy", "games"] },
                    { label: "Wants to finish fast", k: ["streak"] },
                    { label: "Forgets which areas he brushed", k: ["buddy"] } ] },
                  { label: "Pain points", items: [
                    { label: "Too sleepy to brush properly", k: ["buddy"] },
                    { label: "Being told what he can't eat", k: ["games"] },
                    { label: "Hates flossing" },
                    { label: "Hates brushing at school", k: ["guild"] },
                    { label: "Worries his toothbrush isn't cool", k: ["products", "guild"] },
                    { label: "Pain even after brushing" } ] },
                  { label: "Needs", items: [
                    { label: "A fun, cool-looking toothbrush", k: ["products"] },
                    { label: "Toothpaste that tastes like cola or candy", k: ["products"] } ] }
                ]
              }
            }
          }
        },
        {
          n: "03", title: "Design thinking workshop", side: "r", mt: 122,
          body: "We ran a workshop with eight participants, in two ideation rounds:\n\n- The Value Proposition Canvas, to map Joe's jobs, pains and gains\n- The Alter Ego method, asking how Steve Jobs or Snoop Dogg would solve it, to get past the obvious answers",
          note: { term: "Alter Ego method", text: "participants take on the mindset of a well-known person and generate ideas as that person would. It loosens up a group that keeps returning to safe answers." },
          figure: { src: "habitooth-workshop-wide.jpg", mt: 45, alt: "Participants around the table during the design thinking workshop, faces hidden", caption: "The workshop. Faces are hidden to protect the participants." }
        },
        {
          n: "04", title: "Convergent thinking", side: "r", mt: 173,
          body: "We prioritized the workshop ideas with a 2×2 matrix and our own judgment, down to one direction: make brushing social and rewarding, and give parents a role that is not nagging."
        },
        {
          n: "05", title: "Two journeys, one routine", side: "l",
          body: "Joe uses the app, but his mother Emilia decides whether it gets downloaded. So I mapped both journeys side by side, five steps each:\n\n- Joe: from resistance, through a playful questionnaire and a digital oath, to streaks and guild challenges\n- Emilia: from bedtime battles to passive monitoring, to recommending the app to other parents",
          note: { term: "guild", text: "a gaming term for a group of players who team up for shared goals. In Habitooth, a group of friends who keep their streaks together." },
          figure: {
            diagram: {
              alt: "Customer journey maps for Joe and his mother Emilia, five steps each, with cognitive load, emotions and opportunities",
              journey: { people: [
                { label: "Joe, 10", intro: "Joe sees brushing as a chore he skips whenever he can. His main motivations are parental pressure and fear of the dentist.",
                  steps: [
                    { phase: "Before", title: "Initial struggle and resistance", load: "Low", loadText: "He isn't making decisions or thinking about the problem.", emotions: "frustration, annoyance and mild anxiety about the dentist.",
                      action: "Joe is annoyed when his parents remind him to brush, especially when he's sleepy, and when they limit his cola and sweets. He has a toothache but is too scared to tell them, because he fears the dentist.",
                      opps: ["Let Joe take responsibility for his oral health instead of feeling forced", "Build awareness in a fun, non-intimidating way", "Position the app as a cool tool kids discover through school or their parents"] },
                    { phase: "During", title: "Discovery and onboarding", load: "High", loadText: "He is answering questions and making choices.", emotions: "excitement and curiosity about the games and rewards to come.",
                      action: "His parents download the app and help him fill out the \u201cCool Kids Questionnaire\u201d, a playful introduction designed to get kids excited.",
                      opps: ["Make the questionnaire a strong, playful first impression", "Personalize the experience from his answers: colours, characters, interests", "Make the questions subtly educational, without a lecture"] },
                    { phase: "", title: "Commitment and motivation", load: "Moderate", loadText: "He makes a commitment, but doesn't have to think too hard.", emotions: "excitement, motivation and a sense of purpose.",
                      action: "Joe takes a fun digital oath to keep up his brushing streak. He learns that by keeping it, he can build a guild with his friends, level up and prove he is responsible.",
                      opps: ["Frame the commitment as a hero's journey", "Use leaderboards, friendly competition and group challenges", "Let parents recognize his progress"] },
                    { phase: "", title: "Engagement and gamification", load: "Low", loadText: "The process is intuitive and enjoyable.", emotions: "high engagement, excitement and motivation to keep his streak.",
                      action: "Joe brushes daily to keep his streak and earn points, competes on the leaderboard, learns through mini-games, and has a virtual buddy keeping him on track while he brushes.",
                      opps: ["Make the buddy keep brushing time from feeling lonely", "Daily challenges and unlockable items", "Quests with friends", "Learning built into the mini-games"] },
                    { phase: "After", title: "Achievement and habit formation", load: "Low", loadText: "Brushing has become automatic and stress-free.", emotions: "satisfaction, pride and a boost from seeing his progress.",
                      action: "Joe is satisfied to have kept his streak and moved closer to his rewards. His parents are proud and stop nagging, which feeds his sense of independence.",
                      opps: ["Celebrate with badges, streak notifications and animations", "Let him invite friends into his guild", "Bigger rewards and milestones for consistency"] }
                  ] },
                { label: "Emilia, his mother", intro: "Emilia, 38, is a busy working mother and Joe's primary caregiver. She wants him to take care of his teeth without bedtime battles.",
                  steps: [
                    { phase: "Before", title: "Frustration and concern", load: "Low", loadText: "She knows what needs to be done, but is stuck on how to make Joe do it.", emotions: "frustration, concern and helplessness over Joe's resistance.",
                      action: "Emilia constantly has to remind Joe to brush. She worries about his oral health, since he resists brushing and avoids talking about the dentist, and he's eating too many sweets.",
                      opps: ["Position the app as a stress-free way to shift responsibility to Joe", "Show that it removes the need for nagging", "Educational resources for parents"] },
                    { phase: "During", title: "Discovery and app download", load: "Moderate", loadText: "She is guiding Joe through the setup.", emotions: "cautiously optimistic, but unsure Joe will stay interested.",
                      action: "After a search or a recommendation, Emilia downloads the app, chooses the Kids and Family plan and sits with Joe to fill out the Cool Kids Questionnaire.",
                      opps: ["A seamless onboarding for parents", "A questionnaire engaging enough that she doesn't have to push him", "Parental controls and progress tracking", "Make the app easy to find for parents like her"] },
                    { phase: "", title: "Joe's commitment, Emilia's encouragement", load: "Low", loadText: "She simply observes and supports his enthusiasm.", emotions: "relief and mild excitement: Joe is engaged without being forced.",
                      action: "Joe takes his digital oath. Emilia sees him excited about the challenge, already asking about rewards and setting his own goals.",
                      opps: ["Let her celebrate milestones with Joe", "Reminders for her to give positive reinforcement, not nagging", "Real-world rewards she can give for milestones"] },
                    { phase: "", title: "Reduced stress and passive monitoring", load: "Low", loadText: "She no longer needs to micromanage his brushing.", emotions: "satisfaction and relief, in a more peaceful home.",
                      action: "Joe keeps his streak on his own and reminds himself to brush. He also tells her he has sensitive teeth, not a cavity, which he had been too afraid to mention.",
                      opps: ["Check streaks and achievements at a glance", "Tools to support him without stepping in", "Tips to keep him motivated in the long run"] },
                    { phase: "After", title: "Satisfaction and advocacy", load: "Low", loadText: "The problem is solved without extra effort.", emotions: "satisfaction, pride and relief.",
                      action: "Joe brushes without being reminded and the arguments stop. Emilia recommends the app to other parents with the same struggle.",
                      opps: ["Make it easy to share in parent groups and school networks", "Long-term rewards, such as a small prize after 30 days", "Show how the game is building lifelong habits"] }
                  ] }
              ] }
            },
            caption: "The two customer journeys. Switch between Joe and his mother, then hover or tap a step to see what happens, how it feels and the opportunities it opens."
          }
        }
      ],

      results: {
        heading: "The Concept",
        body: "Habitooth is built for a long-term relationship, not a one-time purchase. The app, possibly paired with physical products, tailors itself to a short questionnaire and offers three approaches.",
        approaches: {
          items: [
            { icon: "family", title: "Kids and Family", pick: "Joe's pick", for: "Turns dental care into a game the whole family plays.",
              features: ["Group tracking", "Leaderboards", "Guilds with friends", "Virtual companion", "Goals set by parents", "Rewards"] },
            { icon: "habit", title: "Lifestyle and Habit Change", for: "For people who struggle with consistency or bad habits, such as smokers.",
              features: ["Behaviour shifts", "Consistency", "Breaking bad habits"] },
            { icon: "box", title: "Subscription Plan", for: "Dental care that arrives on its own, tailored to the person.",
              features: ["Custom product packages", "Automatic toothbrush replacement", "Other incentives"] }
          ],
          shared: "Each approach can add optional products that make dental care more engaging, and some features carry across approaches."
        },
        after: "For Joe, Kids and Family does the work: a guild with his friends, a streak, and a companion character while he brushes. His parents set milestones instead of reminders, and he can earn rewards like a 3D model of his teeth."
      },

      setsUp: {
        heading: "What Comes Next",
        body: "The concept has not been tested yet. Next is user testing: does it engage kids, ease parents' worries, and last long enough to change habits?\n\nThe social side, guilds and group tracking among children, needs its own research."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "Designing for a ten-year-old meant designing for two people. Joe brushes, but his mother downloads the app, so mapping both journeys turned a kids' game into a family service.\n\nWe wrote that we hoped it works but would not know until we tested it. That is the part I would most like to go back to."
    },

    {
      slug: "akid",
      cardPhoto: { src: "home/akid.jpg", credit: "Hogir Saeed", url: "https://unsplash.com/photos/6gASztttN-Q" },
      title: "AKID",
      subtitle: "Four years of R&D and strategy consulting, from my first client deliverable to leading a project",
      discipline: "brand",
      lens: ["research"],
      year: "2019–2023",
      role: "R&D team member, marketing associate and project manager",
      scope: "Strategy and R&D consulting",
      context: "Food, pharmaceutical and hospitality sectors",
      tools: ["Market research", "Field studies", "Regulations research", "Business models"],
      tags: ["Problem framing", "Strategy", "Applied research", "Project management"],
      featured: true,

      layout: "dark",
      stage: {
        name: "AKID",
        photo: "home/akid-light.jpg", photoAlt: "A hand moving a pawn on a chessboard, printed in pink",
        credit: "Photo by Hogir Saeed on Unsplash", creditUrl: "https://unsplash.com/photos/6gASztttN-Q",
        art: "growth",
        caption: "2019–2023\nAKID International · R&D team",
        words: [
          { text: "market analysis", x: 520, y: 330, sp: 0.8 },
          { text: "past", x: 110, y: 390, sp: 1.2, tight: true },
          { text: "regulations", x: 1260, y: 470, sp: 1 },
          { text: "present", x: 360, y: 540, sp: 0.7 },
          { text: "field studies", x: 30, y: 650, sp: 1.4 },
          { text: "future", x: 1480, y: 610, sp: 0.9, tight: true },
          { text: "business model", x: 1250, y: 790, sp: 1.1 },
          { text: "strategy", x: 70, y: 910, sp: 0.6 },
          { text: "the client", x: 1430, y: 990, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "Research ·\nStrategy",
      heroSubtitle: "Growing from the Back of the Room to Leading the Project",

      meta: [
        { k: "Role", v: "R&D team member, marketing associate and project manager" },
        { k: "",     v: "AKID International Investment & Development Group" },
        { k: "",     v: "2019–2023" }
      ],

      summary: {
        heading: "Summary",
        body: "For four years I worked in the R&D team of [AKID](https://www.akidltd.com/) International Investment & Development Group, a strategy and development consultancy. Companies brought AKID a business problem, and a small team researched it and built the strategy to solve it.\n\nThis page follows three of those projects, in food, pharmaceuticals and hospitality, and how my part grew from helping with a final deliverable to managing a project with the CEO. I also worked on a few architecture projects there.\n\n**A note:** the work belongs to AKID and its clients, so this page shows how I worked, not what we delivered."
      },

      problem: {
        heading: "How AKID Thinks",
        body: "AKID works with regenerative development. Its CEO, Dr. Ali M. S. Kashkooli, is an architect and one of the early practitioners of the field. Classic sustainability asks how to do less harm today. Regenerative development weighs each decision against the past, the present and the future.\n\nSo no project started from the brief alone. First we had to understand where a client came from, and where it could go.",
        note: { term: "regenerative development", text: "an approach to design and business development that goes beyond doing less harm: it looks at what a place or a company already is, and plans for it to give back more than it takes." },
        figure: {
          diagram: {
            alt: "The three questions AKID asked of every client: the past, the present and the future",
            eras: {
              sustainable: "sustainable: today, for tomorrow",
              regenerative: "regenerative: past, present and future",
              items: [
                { k: "past", label: "Past", icon: "column", title: "Where it comes from", text: "The history, the identity and what the company already does well" },
                { k: "now", label: "Present", icon: "lens", title: "Where it stands", text: "The market, the competitors, the regulations and the people it serves" },
                { k: "next", label: "Future", icon: "sprout", title: "Where it can go", text: "A business model and a strategy it can grow into" }
              ]
            }
          },
          caption: "Sustainability looks forward from today. Regenerative development also looks back, so every project asked all three questions before any strategy was written."
        }
      },

      study: {
        heading: "Three Projects, Three Roles",
        facts: [
          { icon: "people", text: "Teams of **4 to 6**, with a mentor, reporting to the CEO." }
        ],
        body: "Each project put me one step further in.",
        figure: {
          diagram: {
            alt: "Three rings widening around me: Azarmehr Trading, then Shina Trading, then Artimix Commercial Complex, where I was project manager",
            rings: {
              hint: "hover a ring",
              items: [
                { k: "az", n: "01", title: "Azarmehr Trading", sector: "Food industry", role: "New to the team", with: "the project team, at the very end", text: "I helped finish the presentation and the client deliverable." },
                { k: "sh", n: "02", title: "Shina Trading", sector: "Pharmaceuticals", role: "Inside the R&D team", with: "the R&D team and my mentor", text: "I did the research and helped build the business model and strategies." },
                { k: "ar", n: "03", title: "Artimix Commercial Complex", sector: "Hospitality", role: "Project manager", with: "the CEO, directly", text: "I helped shape the direction of the research and saw it through to the pitch." }
              ]
            }
          },
          caption: "Each project widened my scope, from one part of a project to leading one."
        }
      },

      steps: [
        {
          n: "01", title: "Azarmehr Trading, food", side: "l",
          body: "I joined AKID near the end of this project. I helped build the final presentation and the deliverable the client kept.\n\nIt was the fastest way to learn how AKID turns research into something a client can act on."
        },
        {
          n: "02", title: "Shina Trading, pharmaceuticals", side: "r",
          body: "Here I was inside the R&D team from the start:\n\n- Desk research and field studies\n- Market analysis\n- The regulations a pharmaceutical company works within\n- Helping develop the business model and the strategies"
        },
        {
          n: "03", title: "Artimix Commercial Complex, hospitality", side: "l",
          body: "My last project, and my first as project manager, working directly with the CEO. The client planned to tear down their building and put up a new commercial complex. After the research, we gave them a full plan for what the complex should include instead. I stayed with it through the strategies, the deliverable and the pitch.",
          figure: {
            below: true, art: "landmark",
            toggle: [
              { id: "plan", label: "The plan", note: "Demolish the existing building and build a new commercial complex in its place." },
              { id: "kept", label: "What we did", note: "Keep it, renovate it and add new sections. With its setting, it could become a **landmark** with endless opportunities." }
            ],
            hint: "switch between the two",
            caption: "The past turned out to be the asset."
          }
        }
      ],

      design: {
        heading: "How a Project Ran",
        body: "Every project followed the same path, from a client's problem to a strategy they could act on. Each of my projects is a line on this map.",
        figure: {
          diagram: {
            alt: "The path of an AKID project, from the client's challenge to the presentation, with the parts I worked on in each project",
            metro: {
              stations: [
                { title: "Challenge", text: "A client brings a business problem" },
                { title: "Research", text: "Desk research and field studies" },
                { title: "Market", text: "Competitors and regulations" },
                { title: "Strategy", text: "The business model and the plan" },
                { title: "Deliverable", text: "The report the client keeps" },
                { title: "Pitch", text: "Presenting it to the client" }
              ],
              lines: [
                { k: "ar", label: "03 Artimix, project manager", color: "#1e34c4", from: 0, to: 5 },
                { k: "sh", label: "02 Shina, R&D team", color: "#0d0d0d", from: 1, to: 3 },
                { k: "az", label: "01 Azarmehr, joined at the end", color: "#e296c4", from: 4, to: 5 }
              ]
            }
          },
          hint: "hover a line or a stop",
          caption: "Each line is one of my projects, running through the stops I worked on."
        }
      },

      reflectionHeading: "What I took from it",
      reflection:
        "AKID is where I learned how to work: the work ethic, the professionalism, and how to stand behind research in front of a client.\n\nIt also taught me that a brief is only a starting point. A client describes the problem as they see it today, and the job is to find out what is really going on first. I use that same habit in UX research now."
    },

    {
      slug: "mrreserve",
      anti: true,  // also an Anti-portfolio story: pink bulb badge on the card and the title
      cardPhoto: { src: "home/mrreserve.jpg", credit: "Danny Howe", url: "https://unsplash.com/photos/bn-D2bCvpik" },
      title: "MRreserve and To The Event",
      /* the line on the Projects card */
      subtitle: "My first full app, a Figma meltdown, and a second chance with the same client",
      discipline: "ux",
      lens: ["design"],
      year: "2023",
      role: "Product designer, freelance",
      scope: "Freelance",
      context: "Two mobile apps, one client",
      tools: ["Figma", "Interactive prototyping"],
      tags: ["Mobile design", "Booking flows", "Component libraries", "Anti-portfolio"],
      featured: true,

      layout: "dark",
      stage: {
        name: "MRreserve",
        photo: "home/mrreserve-light.jpg", photoAlt: "A concert crowd under falling confetti, printed in pink",
        credit: "Photo by Danny Howe on Unsplash", creditUrl: "https://unsplash.com/photos/bn-D2bCvpik",
        art: "meltdown",
        caption: "2023\nfreelance · two apps, one client",
        words: [
          { text: "venues", x: 560, y: 330, sp: 0.8 },
          { text: "auto layout?", x: 1300, y: 480, sp: 1 },
          { text: "2 a.m.", x: 120, y: 400, sp: 1.2, tight: true },
          { text: "deadline", x: 40, y: 640, sp: 1.4 },
          { text: "handoff", x: 1500, y: 600, sp: 0.9 },
          { text: "round two", x: 1320, y: 780, sp: 1.1 },
          { text: "components", x: 60, y: 900, sp: 0.6, tight: true },
          { text: "catering", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "UX ·\nDesign",
      heroSubtitle: "My Figma Meltdown: Fake It Till You Break It",

      meta: [
        { k: "Scope", v: "Freelance" },
        { k: "",      v: "Two mobile apps, one client" },
        { k: "",      v: "2023" }
      ],

      summary: {
        heading: "Summary",
        body: "**MRreserve** was my first full product: an app to find and book venues and catering for events. I said yes with more confidence than skill. It was late, messy, and the developers noticed.\n\nThen the same client asked for **To The Event**, an app for guests during the event. This time I started from components. Both apps were built.",
        figure: {
          phones: [
            { label: "MRreserve", screens: [
              { src: "mrr-ph-mr-home.jpg", tab: "home", alt: "MRreserve home page: Start Planning search, past events, services, testimonials" },
              { src: "mrr-ph-mr-search.jpg", tab: "search", alt: "MRreserve search results with filters and a Create a List prompt" },
              { src: "mrr-ph-mr-start.jpg", tab: "start", alt: "MRreserve start screen: Discover, Plan, Reserve with MRreserve, over sparklers" } ] },
            { label: "To The Event", screens: [
              { src: "mrr-ph-tte-home.jpg", tab: "my events", alt: "To The Event: My Events, upcoming event card, speakers, updates and top rated events" },
              { src: "mrr-ph-tte-agenda.jpg", tab: "agenda", alt: "To The Event: agenda with a month calendar and sessions by day" } ] }
          ],
          note: "scroll inside\nthe phones, or switch\nscreens with the tabs"
        }
      },

      problem: {
        heading: "What I Thought",
        body: "A client in the event and venue space needed a full app. Not a few screens: a complete, interactive product. I had made mockups before. I was good at design. I could figure it out.\n\nI said yes. Back then, I didn't even know what a mandate was."
      },

      study: {
        heading: "What Happened",
        body: "I misjudged the scope completely. I knew in theory that every page, button and settings menu had to be designed, but my brain refused to accept it. I thought I knew Figma; it turned out I knew how to make rectangles.\n\nSo: YouTube tutorials at 2 a.m., prototype glitches, whole flows redrawn because they didn't scale, deadlines renegotiated. Scroll to watch my confidence do this.",
        figure: { curve: {
          scroll: true,
          yLabel: "confidence", xLabel: "time →",
          points: [
            { x: 4, y: 92, label: "I've totally got this", char: "smug", note: "First full app, first client in events. I said yes." },
            { x: 27, y: 40, label: "Wait… what's auto layout?", char: "confused", note: "Every page, button and settings menu, all to design. Rectangles were not enough." },
            { x: 48, y: 6, label: "everything is breaking", char: "fire", note: "Deadline close, flows that didn't scale, prototype glitches." },
            { x: 72, y: 34, label: "renegotiating, learning, fixing", char: "tired", note: "2 a.m. tutorials, plans cancelled, deadlines moved. Late anyway." },
            { x: 97, y: 74, label: "so this is product design", char: "zen", note: "Logic, behaviour, documentation and handoff, not just screens. Then came round two." }
          ] } }
      },

      steps: [
        {
          n: "01", title: "What went wrong", side: "l",
          body: "**I was too proud, and too afraid, to ask questions early and get the help I needed.** The stress was real.\n\nThe file shows it. Watch my first MRreserve file tidy up into the final one, then drag across to compare.",
          figure: { laptop: true, laptopNote: "drag the pink\nhandle left and right\nto compare", laptopNoteSide: "l", compare: { before: "mrr-canvas-messy.jpg", after: "mrr-canvas-clean.jpg", labels: ["first file", "final file"], alt: "My first MRreserve Figma file, scattered frames and loose components, compared with the final file, organised into labelled sections" } }
        },
        {
          n: "02", title: "What the client got", side: "r",
          body: "In the end MRreserve covered the whole journey: search by date, place, guests, event type and services, then book one venue or caterer, or add several to **My List** and book them together, ending in a review page with the full price.",
          figure: { phones: [
            { label: "search results", screens: [{ src: "mrr-ph-mr-search.jpg", alt: "MRreserve search results with filter tags" }] },
            { label: "my list", screens: [{ src: "mrr-ph-mr-list.jpg", alt: "MRreserve My List: several services for one event, with suggestions by venue, catering and decoration" }] },
            { label: "review and book", screens: [{ src: "mrr-ph-mr-review.jpg", alt: "MRreserve Review Details: price breakdown, total and Confirm Booking, then additional services" }] }
          ] }
        },
        {
          n: "03", title: "Round two: To The Event", side: "l",
          body: "The same client came back for an app for the event itself: your events, agenda, speakers, live feed, and meetings with other guests. This time the file started from a component page: navigation, search, calendars, buttons, cards and an icon set, before a single screen.",
          figure: { laptop: true, laptopNote: "sorry for the unrealistically long laptop :)", src: "mrr-tte-components.jpg", alt: "The To The Event component page: navigation, search, calendar and button components on a violet canvas", caption: "Part of the To The Event component page, made before the screens." }
        },
        {
          n: "04", title: "Built on parts that already worked", side: "r",
          body: "With the parts ready, every screen was built from the same system: one event in one place, a week strip and agenda, and a way to **request a meeting** with any attendee or speaker.",
          figure: { phones: [
            { label: "agenda", screens: [{ src: "mrr-ph-tte-agenda.jpg", alt: "To The Event: personal agenda with a month calendar" }] },
            { label: "speaker", screens: [{ src: "mrr-ph-tte-speaker.jpg", alt: "To The Event: a speaker's page with sessions, links, request a meeting and a message form" }] },
            { label: "request a meeting", screens: [{ src: "mrr-ph-tte-request.jpg", alt: "To The Event: request a meeting with date, subject, duration, time, type, location and members" }] }
          ] }
        }
      ],

      results: {
        heading: "What I Learned",
        body: "- A few screens and a real product are very different things\n- Figma looks simple; real fluency takes time\n- Developers need structure, clarity and logic, not just pretty layouts\n- It's okay to learn as you go, not to pretend you already know\n- Overconfidence isn't confidence. It's often fear wearing a mask"
      },

      setsUp: {
        heading: "What I'd Do\nDifferently",
        body: "Each card is a mistake I made. Flip it to see what I'd do now. And above all: say when I'm learning, and take myself a little less seriously.",
        flips: [
          { front: "I said yes to a project I didn't fully understand", back: "Break a big scope into phases before saying yes" },
          { front: "I didn't ask for help, feedback or technical support early", back: "Ask early. There are no stupid questions, and when better than the start of the project?" },
          { front: "I focused on visuals, not on handoff, logic or scale", back: "Think in components and scalable systems from the start (round two did)" },
          { front: "I was designing for a presentation, not a product", back: "Share messy early drafts with developers and mentors" }
        ]
      },

      reflectionHeading: "What I took from it",
      reflection: "The lesson I carry everywhere: ask early. Pride and fear kept me quiet, and the stress was real.\n\nI came out with a grounded idea of what product design means: not just visuals, but behaviour, communication, scale and handoff.\n\nIt made me a better researcher too. I don't assume anymore. I investigate, even when I think I know.",

      /* Figma frame names over each section: messy at the top, tidy by the end */
      frames: {
        summary: { name: "Frame 47", mess: 3, warn: "missing font" },
        problem: { name: "Copy of Frame 47", mess: 2 },
        study: { name: "final FINAL v3 (use this one)", mess: 2, warn: "detached instance" },
        step0: { name: "Rectangle 212", mess: 1 },
        step1: { name: "MRreserve / flows", mess: 0 },
        step2: { name: "TTE / components", mess: 0 },
        step3: { name: "TTE / screens", mess: 0 },
        results: { name: "Learnings", mess: 0 },
        sets: { name: "Next time", mess: 0 },
        took: { name: "Takeaway", mess: 0 }
      },

      polls: {
        heading: "Your Turn",
        intro: "Just out of curiosity.",
        items: [
          { q: "You said yes to a project you weren't ready for. Your post-fake-it coping strategy?",
            options: [
              { icon: "🧃", text: "Cry a little, then open Figma again", reply: "Honestly, the healthiest option." },
              { icon: "🎓", text: "Watch 37 tutorials and become a new person overnight", reply: "Been there. 2 a.m. tutorials are a genre." },
              { icon: "🫣", text: "Push through quietly and hope no one notices", reply: "The developers always notice." },
              { icon: "🤖", text: "Dear Claude…", reply: "Wait, this project was kind of pre-AI age, so you don't get to use AI either." }
            ] },
          { q: "You're the developer who opens my file. It's… chaotic. What do you do?",
            options: [
              { icon: "🧘", text: "Breathe. You've seen worse.", reply: "Thank you for your service." },
              { icon: "🧨", text: "Cry inside, then message the designer", reply: "Fair. I'd message me too." },
              { icon: "🧼", text: "Clean it up and pretend it never happened", reply: "A true hero. Also: sorry." }
            ] }
        ]
      }
    },

    /* ---------------- gift registry (personal project, 25 Dec 2026) ----------------
       The name shows in title, stage.name and the four clips. The slug stays neutral. */
    {
      slug: "gift-registry",
      cardPhoto: { src: "home/registry.jpg" },
      title: "Psst",
      subtitle: "A gift registry for my sister's birthday, built with AI using only my voice",
      discipline: "ux",
      lens: ["design"],
      year: "2026",
      role: "Personal project",
      scope: "Personal project, in testing",
      context: "A phone web app for one birthday and one family",
      tools: ["Problem framing", "AI workflow", "Voice prompting"],
      tags: ["AI", "Workflow", "Mobile", "Family"],
      featured: true,

      layout: "dark",
      stage: {
        name: "Psst",
        photo: "home/registry-light.jpg", photoAlt: "A small gift box tied with a ribbon, printed in pink",
        credit: "Photo by Michelle McEwen on Unsplash", creditUrl: "https://unsplash.com/photos/uCCgI3IFvHM",
        art: "voice",
        caption: "2026\npersonal project · in testing",
        words: [
          { text: "voice", x: 560, y: 330, sp: 0.8 },
          { text: "mom", x: 120, y: 380, sp: 1.2, tight: true },
          { text: "WhatsApp", x: 1300, y: 480, sp: 1 },
          { text: "my sister", x: 380, y: 520, sp: 0.7 },
          { text: "searching", x: 60, y: 640, sp: 1.4 },
          { text: "prices", x: 1500, y: 600, sp: 0.9 },
          { text: "one hour", x: 1320, y: 780, sp: 1.1 },
          { text: "photos", x: 90, y: 900, sp: 0.6, tight: true },
          { text: "gifts", x: 1460, y: 980, sp: 1.3 }
        ]
      },
      notes: "tooltip",
      eyebrow: "Product ·\nAI",
      heroSubtitle: "How I Built an App for My Sister Using Only My Voice",

      meta: [
        { k: "Role", v: "Personal project" },
        { k: "",     v: "2026, in testing" }
      ],

      summary: {
        heading: "Summary",
        body: "My sister was planning a WhatsApp group where she would send us pictures of things she liked, so we'd have enough time to buy her birthday presents. While she was still choosing the pictures, I told her to wait and made her an app instead.\n\nI built it with Claude using only voice commands, partly to test what Claude could do. It took about an hour, and I was doing other things at the same time."
      },

      /* everything after the summary is this one section: the need, the features it led to, their clips */
      study: {
        heading: "From the Need to the App",
        body: "I told Claude the need, the features I wanted and the style it should have. Then I used it, and told Claude what to add and what to adjust. This is how each feature answers the need.",
        figure: { tiles: {
          hint: "drag any tile onto the big one",
          hintTouch: "tap a tile, or swipe the big one",
          items: [
            { color: "cob", who: "The need", title: "I didn't want to be the one who ends up looking for everything online.",
              text: "Even the thought of the WhatsApp group overwhelmed me. I hate that kind of searching, and I barely do it for myself.",
              voice: "Said out loud to Claude", photos: ["speed", "puffer", "shades", "nb", "stack", "pouches"] },
            { color: "pink", who: "For my sister", title: "Photos that sort themselves", points: ["She rates each photo", "AI names and sorts it", "It's all in one place"],
              video: "rg-add.mp4", poster: "rg-add.jpg", photo: "speed", alt: "Picking two photos, rating them, and watching them get a name and land in their folders" },
            { color: "lime", who: "For me", title: "Shops and prices", points: ["AI does the searching", "It finds the shops", "It checks for deals"],
              video: "rg-price.mp4", poster: "rg-price.jpg", photo: "puffer", alt: "A green jacket from the list with three shops. A new check finds a lower price" },
            { color: "cream", who: "For my mom", title: "A shopping plan", points: ["What to buy first", "What's already bought", "No waiting for me"],
              video: "rg-list.mp4", poster: "rg-list.jpg", photo: "suitcase", alt: "The shopping plan: opening the first gift and marking it as bought, which updates the plan" },
            { color: "ink", who: "For all of us", title: "Outfits from her list", points: ["What goes together", "Only things she picked"],
              video: "rg-looks.mp4", poster: "rg-looks.jpg", photo: "hoodie", alt: "The Looks page: a short description of her style, then complete looks made from the items on her list" }
          ],
          note: "The people, prices and shops in the videos are made up."
        } }
      },

      reflectionHeading: "My Take",
      reflection: "I always use AI, but my mind was set on certain tasks I could delegate to it. I thought I had to use it for the most important ones.\n\nYet there is a whole pool of unwanted tasks that could easily be delegated, and that would make my life easier, and the lives of the people around me.\n\nThis one kind of opened my mind. It's probably one of many more personal projects to come."
    },

    {
      slug: "asterx",
      title: "AsterX Expert Evaluation",
      subtitle: "Diagnosing a start-up's interface without the budget for a study",
      discipline: "ux",
      lens: ["research"],
      year: "2025–present",
      role: "Junior UX Consultant",
      scope: "AsterX × Québecor program, Tech3Lab",
      context: "5th cohort, 10 junior consultants",
      tools: ["Heuristic evaluation", "Expert review", "Accessibility evaluation"],
      tags: ["Expert evaluation", "Consulting", "Prioritization", "Start-up"],
      featured: false,
      hero: "asterx-hero.jpg",

      problem: {
        heading: "The problem",
        body:
          "A Québec start-up needs to know what is wrong with its product. It does not have the time or money for a full user study. This is the most common real-world research constraint and the one least represented in coursework.\n\nExpert evaluation is what you do when you cannot run the study you would prefer. The risk is that it becomes opinion with a methodology sticker on it."
      },

      process: [
        {
          step: "Selection and pairing",
          body: "Selected for the 5th cohort of the AsterX UX program, which places ten junior consultants with Québec start-ups for expert interface evaluation.",
          image: ""
        },
        {
          step: "Global diagnostic",
          body: "Started at the level of the whole product rather than the individual screen: what is this interface asking users to do, and where does its structure work against that.",
          image: ""
        },
        {
          step: "Detailed findings against heuristics",
          body: "Worked through the interface systematically against established heuristics, so that each finding is traceable to a principle rather than a preference. This is what separates expert evaluation from a design opinion.",
          image: ""
        },
        {
          step: "Prioritized recommendations",
          body: "Ranked findings for a founding team with finite engineering time, weighting severity against effort.",
          image: ""
        },
        {
          step: "Presenting to the founders",
          body: "Delivered the structured report and presented findings directly to the founding team.",
          image: ""
        }
      ],

      results: {
        heading: "Status",
        body: "Engagement in progress. [ Niloofar: update this once the report is delivered, and say what you can about the client. ]",
        metrics: []
      },

      recommendations: {
        heading: "What expert evaluation is good for",
        body: "It is not a substitute for testing with users, and presenting it as one damages the credibility of both. It is good at finding structural problems fast, and at telling a team what to test when they do have budget."
      },

      reflection: ""
    }
  ],

  /* ============================================================
     RESUME
     Each entry is tagged. The adaptive resume bar filters and
     reorders on these tags.
       interests: "research" | "design" | "strategy"
     ============================================================ */
  resume: {
    summaries: {
      all: "UX researcher and MSc in User Experience at HEC Montréal, conducting research at Tech3Lab, one of North America's leading UX labs. I own studies end to end, from scoping and recruiting through analysis and communication. My background in visual design and business strategy means I do not just produce findings; I connect them to design decisions and organizational outcomes.",
      research: "UX researcher and MSc in User Experience at HEC Montréal, conducting research at Tech3Lab. I own studies end to end, designing experimental protocols and surveys and running statistical analysis in SAS. My work covers adoption and activation research for commercial clients and behavioural research in enterprise systems, triangulating experimental, behavioural, and self-reported data to explain what users do and why.",
      design: "UX researcher and designer, MSc in User Experience at HEC Montréal, conducting research at Tech3Lab. I work across mixed-methods research, accessibility evaluation, and product design, from information architecture through high-fidelity interface and prototype. My background in visual identity and design systems means structure and craft are not separate concerns."
    },

    /* Conversational line shown once a choice is made. */
    tailoredNote: {
      research: "OK, content tailored to Research & Development first :)",
      design: "OK, content tailored to Design first :)",
      all: "Showing everything, newest first."
    },

    cvFiles: {
      all:      { file: "assets/cv/Niloofar-Zahirisorouri-CV.pdf",          label: "Full CV" },
      research: { file: "assets/cv/Niloofar-Zahirisorouri-CV-Research.pdf", label: "Research CV" },
      design:   { file: "assets/cv/Niloofar-Zahirisorouri-CV-Design.pdf",   label: "Design CV" },
      strategy: { file: "assets/cv/Niloofar-Zahirisorouri-CV-Strategy.pdf", label: "Strategy CV" }
    },

    education: [
      { school: "HEC Montréal", degree: "Master of Science (MSc) in User Experience", dates: "Winter 2025 – present", note: "GPA 3.93 / 4.3", interests: ["research", "design", "strategy"] },
      { school: "Shiraz University of Art", degree: "Bachelor of Science (BSc) in Interior Architecture", dates: "2015–2020", note: "GPA 3.7", interests: ["design"] }
    ],

    /* Each entry carries:
         cat      the chip label shown on the card
         lens     "research" (blue) or "design" (yellow) — drives the card colour
         project  slug of the case study the card's arrow links to, or ""     */
    experience: [
      {
        title: "Researcher, Human-AI Interaction",
        org: "Tech3Lab, HEC Montréal",
        dates: "2025 – 2026",
        cat: "Research & Development",
        lens: "research",
        project: "barstow",
        interests: ["research"],
        bullets: [
          "Designing and running a controlled experimental study on AI support in enterprise workflows, comparing prior training, static documentation, and a GenAI assistant across conditions",
          "Owning the full study lifecycle: protocol and instrument design, participant recruiting, pretesting, moderated sessions, statistical analysis, and reporting",
          "Applying triangulation across eye tracking, EDA, facial expression analysis, surveys, and interviews to capture behavioural, physiological, and self-reported data",
          "Translating experimental results into practical implications for industry partners, delivered to senior stakeholders"
        ]
      },
      {
        title: "Junior UX Consultant",
        org: "AsterX × Québecor, Tech3Lab",
        dates: "2026 – present",
        cat: "Research & Development",
        lens: "research",
        project: "asterx",
        interests: ["research", "strategy"],
        bullets: [
          "Selected for the 5th cohort of the AsterX UX program, pairing ten junior consultants with Québec start-ups for expert interface evaluation",
          "Conducting an expert evaluation and delivering a structured report covering global diagnostic, detailed findings, and prioritized recommendations",
          "Presenting findings directly to the founding team"
        ]
      },
      {
        title: "UX Consultant, Oasis Market",
        org: "Advanced UX Evaluation, HEC Montréal",
        dates: "2026",
        cat: "Research & Development",
        lens: "research",
        project: "oasis-market",
        interests: ["research", "strategy"],
        bullets: [
          "Ran diagnostic discovery on the adoption experience, from onboarding through to the point of payment, against a client mandate focused on acquiring new customers",
          "Conducted moderated and unmoderated usability testing on the live product using Useberry, identifying friction and drop-off across a four-step journey",
          "Suggested design and experiment ideas based on research insights, presented directly to the client team"
        ]
      },
      {
        title: "UX Consultant, Tavendi",
        org: "Advanced UX Evaluation, HEC Montréal",
        dates: "2026",
        cat: "Research & Development",
        lens: "research",
        project: "tavendi",
        interests: ["research"],
        bullets: [
          "Designed and executed a mixed-method study evaluating online and in-person payment experiences, including a counterbalanced protocol comparing two verification methods",
          "Combined think-aloud sessions, observation grids, Qualtrics surveys, and semi-structured interviews to capture friction, trust, and behavioural intent",
          "Translated findings into strategic recommendations delivered in a formal client presentation"
        ]
      },
      {
        title: "Quantitative Analysis, CityPulse",
        org: "Advanced UX Evaluation, HEC Montréal",
        dates: "2026",
        cat: "Research & Development",
        lens: "research",
        interests: ["research"],
        bullets: [
          "Took over an inherited comparative evaluation dataset of two interface versions across affect and WebQual quality measures",
          "Ran descriptive and inferential analysis in SPSS, and documented the reasoning in an analytic memo including the false start",
          "Identified an apparent data error as a deliberate cross-condition comparison by re-reading the data dictionary and dataset structure"
        ]
      },
      {
        title: "Product Designer",
        org: "NUX, Streaming Platform Prototype and Information Architecture",
        dates: "2025",
        cat: "Design & Research",
        lens: "design",
        project: "nux",
        interests: ["design", "research"],
        bullets: [
          "Designed a concept streaming platform end to end, from information architecture through high-fidelity UI and a complete mobile prototype",
          "Built the information architecture on research, validated through card sorting and TreeJack tree testing",
          "Ran heuristic evaluation on the design and iterated on structure and interface based on the findings",
          "Documented design rationale connecting each structural and interface decision to research evidence"
        ]
      },
      {
        title: "Product Designer",
        org: "MRreserve and To The Event, hospitality and event discovery apps",
        dates: "2023",
        cat: "Design",
        lens: "design",
        project: "mrreserve",
        interests: ["design"],
        bullets: [
          "Designed two end-to-end mobile applications, from information architecture through high-fidelity UI and interactive prototypes",
          "Defined complete booking flows across search, comparison, reservation, and confirmation states",
          "Built consistent component and interaction systems applied across both products"
        ]
      },
      {
        title: "UX Designer and Researcher, Habitooth",
        org: "Client project, Docter & Gambit",
        dates: "2025",
        cat: "Design & Research",
        lens: "design",
        project: "habitooth",
        interests: ["design", "research"],
        bullets: [
          "Conducted user interviews and built personas from behavioural data to understand the gap between dental intention and habit",
          "Facilitated a design thinking workshop running Value Proposition Canvas, Alter Egos, and Power of Ten, then a convergent session with the team",
          "Conceptualised Habitooth, a service app that attaches to existing routine rather than asking users to adopt a new one",
          "Delivered the design brief, personas, methodology, final concept, and next-steps roadmap to the client"
        ]
      },
      {
        title: "Visual Designer and Co-founder",
        org: "Studio 09",
        dates: "2022 – 2023",
        cat: "Design",
        lens: "design",
        project: null, /* Studio 09 page removed 15 Dec (nothing on it yet) */
        interests: ["design", "strategy"],
        bullets: [
          "Co-founded a design studio serving healthcare, HVAC, arts and culture, and public sector clients",
          "Designed visual identity systems and communication materials across print and digital",
          "Built reusable design systems and component libraries ensuring consistency across client deliverables",
          "Grounded creative direction in audience and competitor research"
        ]
      },
      {
        title: "R&D Team Member and Marketing Associate",
        org: "AKID International Development Group",
        dates: "2019 – 2023",
        cat: "Research & Strategy",
        lens: "research",
        project: "akid",
        interests: ["strategy", "research"],
        bullets: [
          "Collaborated on applied research engagements where client organizations presented real business challenges across food, pharmaceutical, and retail sectors",
          "Conducted market research, competitor analysis, and problem framing to identify root causes and inform strategic direction",
          "Contributed to business model development and strategic recommendations with measurable organizational impact",
          "Produced research reports and presentation deliverables for senior stakeholders"
        ]
      }
    ],

    skills: [
      { group: "UX Research and Evaluation", interests: ["research"], items: ["Usability Testing", "Heuristic Evaluation", "Accessibility Evaluation", "Behavioural Research", "Physiological Measurement", "Eye Tracking", "EDA", "Facial Expression", "Mixed-Methods Research", "Journey Mapping", "Study Design", "Research Synthesis", "Experimental Design", "AI-Assisted Research Workflows"] },
      { group: "Enterprise Systems and AI", interests: ["research", "strategy"], items: ["Human-AI Interaction", "AI Agent and Assistant Evaluation", "Delegation, Reliance, and Help-Seeking Behaviour", "Enterprise Systems and ERP Workflows (SAP)", "Exception Handling Processes"] },
      { group: "Design and Prototyping", interests: ["design"], items: ["Interaction Design", "Information Architecture", "Systems Thinking", "Wireframing", "Prototyping", "Design Patterns and Guidelines", "Visual Identity Systems", "Infographic and Editorial Design"] },
      { group: "Analysis and Strategy", interests: ["strategy", "research"], items: ["Problem Framing", "Quantitative and Qualitative Analysis", "Data Synthesis", "Business Model Analysis", "Market and Competitor Research", "Strategic Recommendations", "Stakeholder Communication", "Client Presentation"] },
      { group: "Tools", interests: ["research", "design", "strategy"], items: ["Figma", "Framer", "Miro", "FigJam", "Qualtrics", "Optimal Workshop", "Useberry", "SPSS", "SAS", "Excel", "Google Analytics", "Adobe Creative Suite", "Procreate", "Claude", "ChatGPT", "Midjourney", "NotebookLM"] }
    ],

    certifications: [
      { name: "ERPsim, Level 1 Certification (2024)", interests: ["research", "strategy"] },
      { name: "Google, UX Design (2024)", interests: ["research", "design"] },
      { name: "Meta, Marketing Analytics (2023)", interests: ["strategy"] },
      { name: "AKID, Strategic Management and Changeable Systems in Business and Investment (2023)", interests: ["strategy"] },
      { name: "Harvard / CS50x Iran, Introduction to Computer Science (2022)", interests: ["design", "research"] }
    ],

    languages: "English (C1, Fluent) · French (B2, Intermediate) · Farsi (Native)"
  },

  /* ============================================================
     ABOUT
     ============================================================ */
  about: {
    /* Niloofar's own About copy, used as written. */
    story: [
      "I have two sides that took me a while to stop seeing as a contradiction.",
      "One is the designer in me: trained in architecture, visual systems, spatial thinking, how people move through and experience the world. The other is the **strategist**: four years consulting across food, pharma, and retail, framing problems, building business models, translating messy realities into recommendations that actually get used.",
      "UX research is where those two sides finally made sense together.",
      "I'm drawn to the kind of work where the impact is invisible but significant. Not the interface everyone compliments, but the decision architecture that quietly makes things work better. The insight that reframes the whole problem.",
      "The brands I keep coming back to as references are Pixar, Apple, and Duolingo. Not because they're famous, but because their design goes all the way down. The values are in the details. That's the standard I'm working toward.",
      "Right now I'm a student researcher at Tech3Lab, finishing my MSc in UX at HEC Montréal, and looking for opportunities where research actually drives decisions, not just decorates them."
    ],

    /* 14 Dec About redesign: her story cut down (her words, trimmed). */
    storyShort: [
      "I have two sides that took me a while to stop seeing as a contradiction.",
      "One is the **designer**: trained in architecture, visual systems and how people move through the world. The other is the **strategist**: four years consulting across food, pharma and retail, turning messy realities into recommendations that actually get used.",
      "UX research is where the two finally made sense together. I'm drawn to work where the impact is invisible but significant: not the interface everyone compliments, but the decision architecture that quietly makes things work better.",
      "Right now I'm a student researcher at Tech3Lab, finishing my MSc in UX at HEC Montréal."
    ],

    /* "On my mind" (14 Dec, her pick: open tabs). x/y/w in u inside the
       1262u area under the intro; later tabs sit on top. */
    mindIntro: "This is what's on my mind. It's chaotic in there, so I'm not cleaning it up here either.",
    tabs: [
      { tab: "another life", url: "search: what if I'd been a photographer", x: 0, y: 0, w: 430,
        text: "How I could have had a completely different life as a photographer. Still not over it." },
      { tab: "native fluency", url: "search: chip that closes the language barrier", x: 470, y: 40, w: 440,
        text: "When the chip that closes the language barrier becomes real. Not translation, actual native fluency." },
      { tab: "not shipped yet", url: "search: what's already built", x: 880, y: 0, w: 380,
        text: "What's already built that we haven't seen yet." },
      { tab: "bent reality", url: "search: how did they do it", x: 70, y: 250, w: 400,
        text: "How they did it. Jobs, Musk, the people who bent reality." },
      { tab: "manipulation", url: "search: manipulated without noticing", x: 890, y: 240, w: 372,
        text: "How people get manipulated without ever noticing. Myself included." },
      { tab: "the black box", url: "search: what is actually inside the black box", x: 400, y: 330, w: 450,
        text: "What's actually inside the black box. Not metaphorically. Literally, what is happening in there." },
      { tab: "disrupted next", url: "search: which industry gets disrupted next", x: 20, y: 520, w: 420,
        text: "Which industry gets disrupted next and who will be the last to see it coming." },
      { tab: "black mirror ep. ?", url: "search: which episode are we living in", x: 920, y: 520, w: 342,
        text: "What episode of Black Mirror we're currently living in." },
      { tab: "my footprint", url: "search: my digital footprint", x: 480, y: 610, w: 430,
        text: "What my digital footprint actually looks like to someone who can see all of it." },
      { tab: "dog forever (urgent)", url: "search: medicine to keep my dog alive forever", x: 120, y: 770, w: 440,
        text: "When someone will finally make a medicine to keep my dog alive forever. Asking for urgent personal reasons." },
      { tab: "new tab", url: "personal projects and aspirations", x: 760, y: 800, w: 380, tbd: true,
        text: "TBD." }
    ],

    portrait: "portrait.jpg",

    thinkAboutTitle: "What I think about when I'm not working",
    thinkAbout: [
      "How I could have had a completely different life as a photographer. Still not over it.",
      "When the chip that closes the language barrier becomes real. Not translation, actual native fluency. That one keeps me up.",
      "What's already built that we haven't seen yet. Not anxious about AI, just genuinely fascinated by how far ahead the lab is from the product.",
      "How they did it. Jobs, Musk, the people who bent reality.",
      "How people get manipulated without ever noticing. Myself included.",
      "What's actually inside the black box. Not metaphorically. Literally, what is happening in there.",
      "Which industry gets disrupted next and who will be the last to see it coming.",
      "What episode of Black Mirror we're currently living in.",
      "What my digital footprint actually looks like to someone who can see all of it.",
      "When someone will finally make a medicine to keep my dog alive forever. Asking for urgent personal reasons."
    ],

    /* The ghosted stack on the About page. Hover or focus a row to open it. */
    values: [
      { title: "Frame before you measure", body: "Most bad research is well-executed work on the wrong question. Problem framing is not the preamble to the study, it is the study." },
      { title: "Triangulate", body: "What people say, what they do, and what their bodies do are three different measurements. The distance between them is usually where the finding is." },
      { title: "The process is the deliverable", body: "A conclusion someone cannot retrace is a conclusion they cannot trust or extend. Every case study here shows the path, including the parts that turned." },
      { title: "Design goes all the way down", body: "The values are in the details. A finding that cannot be acted on has stopped halfway." }
    ]
  },

  /* ============================================================
     ANTI-PORTFOLIO  (route exists, fill it after launch)
     ============================================================ */
  anti: {
    live: false,
    intro: [
      "This won’t be a traditional portfolio.",
      "It shows the moments I missed, the ideas that fell apart, and the work that changed me rather than the work that impressed anyone.",
      "How I think is more important than what I have made, and reflection is part of the design process rather than its aftermath.",
      "Stay tuned! :)"
    ],
    entries: []
  }
};

if (typeof module !== "undefined") { module.exports = SITE; }
