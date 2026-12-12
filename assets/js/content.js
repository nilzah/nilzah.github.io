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
        body: "As enterprise AI assistants, such as SAP Joule, become increasingly integrated into enterprise workflows, this study compares prior training, a static reference document, and a GenAI chatbot assistant during ERP exception handling, to examine whether the type of support influences operational performance and willingness to delegate to an autonomous AI agent.\n\nA collaboration between **Tech3Lab**, one of North America's leading UX labs, and **KIT** (Karlsruhe Institute of Technology), with **SAP** as industry partner."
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
        body: "Sixty-three participants, most with no prior ERP experience, worked in ERPsim in its Cash-to-Cash scenario on SAP Fiori, in a mixed-method study.\n\nWillingness to delegate is easy to ask about and easy to answer dishonestly, so it was measured as a behaviour: before the final exception, each participant chose between doing the task themselves and handing it to a fully automated AI agent.\n\n**Measures:** task logs, eye tracking, electrodermal activity (small changes in skin conductance that track arousal), facial expression, post-block questionnaires, and interviews.",
        note: { term: "ERPsim", text: "A simulation of a real SAP environment used for teaching and research." }
      },

      results: {
        heading: "Results",
        body: "Data collection is complete for all 63 participants and the analysis is written up.\n\nThe findings belong to the partner organizations and are not public yet. If you are interested, you can connect with me on LinkedIn to see the results when they're out."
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
        body: "Oasis Market is an early-stage start-up building the first online marketplace dedicated to hot tubs in North America, bringing listings from many independent retailers into a single platform. The site was already live with its first users, and before scaling up traffic, the Oasis team chose to put it in front of real buyers and see where the journey held up.\n\nAs a team of five from the MSc in User Experience at HEC Montréal, we planned and ran a usability evaluation of the complete buyer journey, from the first visit to the homepage through to contacting a seller.",
        figure: null
      },

      problem: {
        heading: "The Problem",
        body: "Oasis had a working platform and a clear ambition, but little evidence yet of how first-time visitors would experience it. What the team needed to know was whether a visitor would understand what Oasis is, find a product that fit their needs, and feel confident enough to take the next step.\n\nThat confidence matters more than usual here, because a hot tub costs thousands of dollars and most people would normally want to see one in person, or at least speak to a dealer, before committing to it. Asking someone to make that decision online, from a seller they have never heard of, puts a lot of weight on what the site itself communicates."
      },

      study: {
        heading: "The Study", side: "l",
        body: "The study ran in six steps, from turning the client's concerns into research questions to handing over a prioritized set of recommendations."
      },

      steps: [
        {
          n: "01", title: "Framing the questions", side: "l",
          body: "We translated the client's concerns into six research questions, each paired with a testable hypothesis, and grouped them under the three stages of the journey: value proposition, browsing and discovery, and trust and decision-making.",
          note: { term: "testable hypothesis", text: "a prediction stated so the data can support or contradict it, for example that one way of searching will be faster than the other." }
        },
        {
          n: "02", title: "Designing the tasks", side: "r",
          body: "We built a four-step buyer journey on the live site, made up of six tasks that ran from forming a first impression of the homepage to messaging a seller. Product search was tested twice with the same participants, once using keyword search only and once using filters only, so the two approaches could be compared directly.",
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
          body: "We recruited sixteen potential hot tub buyers through social media, targeting homeowners over 30, since they are the people most likely to have both the space and the budget for a purchase of this size. Participants' interests matched Oasis's intended market, including athletic training and recovery, home improvement and outdoor living, and hydrotherapy.\n\nEach person completed a remote moderated session of 30 to 60 minutes on their own computer, with tasks delivered through a Useberry overlay on the live website and sessions recorded in MS Teams.",
          note: { term: "remote moderated session", text: "the participant works from home on their own computer while a moderator follows along live, gives the tasks and asks follow-up questions." }
        },
        {
          n: "04", title: "Measuring", side: "r",
          body: "We combined behavioural, self-report and qualitative measures, so that what people did, what they rated and what they said could be checked against each other through triangulation. Behaviour was logged on an observation grid, questionnaires ran in Qualtrics, and think-aloud and a short interview captured the reasons behind both.",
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
          body: "We used t-tests to compare conditions such as search against filters, checked scale reliability with Cronbach's alpha, and ran a thematic analysis of the think-aloud and interview data, counting how many participants raised each theme unprompted.\n\nIssues were then placed on a severity matrix that weighs how often a problem occurred against its likely impact on conversion.",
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
          body: "The findings went to the client as a prioritized set of recommendations across three time horizons (immediate, one to three months, and three to six months), each linked to the evidence behind it and to published usability research. We also included a technical blueprint for search and filtering and a set of SEO recommendations."
        }
      ],

      results: {
        heading: "Results",
        body: "The evaluation was presented to the Oasis team in April 2026. The findings and recommendations belong to the client and are not public, so they are not included here.\n\nIf you are interested in how the study was run or what kind of evidence it produced, I’ll be happy to connect on LinkedIn."
      },
      /* any phrase listed here becomes a link wherever it appears on the page */
      links: { "LinkedIn": "https://linkedin.com/in/nilooz" },

      setsUp: {
        heading: "What The Work\nSets Up",
        body: "The report was written to be acted on. Every recommendation carries a priority level, a type (strategic or technical), and the area of the site it affects. The recommendations are organized across three time horizons, so the team can hand technical fixes to developers right away while planning the larger strategic changes that shape how the platform grows."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "I was involved in every stage of the study, and my main focus was turning the results into recommendations the company could act on. That meant separating what could be fixed within weeks from what needed longer-term thinking, so the report would help Oasis now and still be useful as the platform grows.\n\nThe study was designed around specific tasks and pages, but some of what we observed went beyond any single screen. It touched on what the site communicated about the company's values and identity, and on the distance between how Oasis sees its brand and how participants actually perceived it. This is what I find most interesting about user experience. You can zoom in on one process and measure it carefully, but each person experiences the product as a whole, shaped by their previous experiences and their own values. Finding the common ground across those individual perceptions is where the most useful insights come from."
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
        body: "Tavendi is a Montreal-based startup that helps people sell second-hand items on marketplaces such as Facebook Marketplace, with its own payment system for the moment the buyer pays. Tavendi asked our team to evaluate that payment experience, both online and in person, and to find out what stands between a first-time buyer and using it.\n\nWe designed and ran the full study ourselves, from the research questions and the protocol to recruiting participants, moderating the sessions, the analysis and the final report presentation to the company.\n\n**A note on confidentiality:** Tavendi asked that the data and results stay private, so this page walks through how the study was built and run, and the kinds of insight it produced, without the findings themselves."
      },

      problem: {
        heading: "The Problem",
        body: "When two strangers meet to hand over a used jacket, most of them pay the way they always have, in cash or with a bank transfer. A payment system built into the selling platform asks both of them to change a habit, and to trust a newer company with their money in the middle of a deal.\n\nSo the question was not only whether people could get through the payment flow, but whether they would choose to. Our mandate was to evaluate the effectiveness and satisfaction of Tavendi's online and in-person payment flows in a mid-fidelity mobile prototype, including two ways of confirming an in-person handover: scanning a QR code or entering a six-digit code.",
        note: { term: "effectiveness and satisfaction", text: "two of the three parts of usability in the ISO 9241-11 standard. Effectiveness asks whether people can complete the task; satisfaction asks how they feel about doing it." }
      },

      study: {
        heading: "The Study",
        body: "The study ran in six steps, from narrowing the mandate down to a set of research questions, to presenting prioritized recommendations to the founder and the development team."
      },

      steps: [
        {
          n: "01", title: "Scoping the mandate", side: "l",
          body: "We bounded the evaluation to what a first-time buyer meets at the moment of paying: the mobile prototype, and only its payment flows. Creating a listing and everything after the sale were left out, and so were professional resellers, so that the study could go deep on one moment rather than skim the whole product.\n\nFrom the client's brief we set five objectives, each tied to effectiveness, satisfaction or the choice to adopt: whether people complete a payment, where they meet friction, how confident and safe they feel, why they would abandon, and whether any of that explains how people choose to pay."
        },
        {
          n: "02", title: "Five research questions", side: "r",
          body: "The objectives became five research questions: whether first-time buyers can complete an in-person payment, what friction gets in their way, whether one verification method is more satisfying than the other, how well the flow conveys trust, security and anonymity, and how all of this affects which payment option people pick when they have a choice.\n\nFor the comparison between the two verification methods we also wrote a formal hypothesis, so that a preference could be tested statistically instead of only described."
        },
        {
          n: "03", title: "A protocol that compares fairly", side: "l",
          body: "Every participant tried both verification methods, in a counterbalanced order, and the order of the online and in-person tasks was randomized, so that whatever someone saw first could not pass for a preference. Each moderated session took about an hour.",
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
          body: "Each goal of the study was measured with more than one kind of evidence, so that what people did, what they rated and what they said could be checked against each other. Think-aloud captured reasoning in the moment, an observation grid recorded hesitations, errors and backtracking, surveys after each task measured perceived security, ease of use and social comfort, and a semi-structured interview at the end got at the reasons behind them.",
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
          body: "We recruited the participants ourselves, against criteria that matched the people Tavendi is built for: adults in Montreal who use a smartphone daily, already pay digitally, sell second-hand casually rather than professionally, and had never used Tavendi's payment system.\n\nThe sessions were moderated and recorded, with screen and audio, while the participant worked through the tasks in the prototype, built in Uizard, and thought aloud."
        },
        {
          n: "06", title: "Analysis and recommendations", side: "r",
          body: "We analysed the think-aloud and interview recordings with an inductive thematic analysis, letting the themes come from what participants said, and compared the survey scores of the two verification methods with independent-samples t-tests.\n\nEach issue was then rated for severity and weighed against how much it could affect adoption, which decided its priority. The recommendations were grouped into immediate actions, short-term design changes and a longer-term adoption strategy.",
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
        body: "The findings and the data behind them belong to Tavendi and stay confidential at the company's request.\n\nWhat I can share is their shape. They were organized around the five research questions and covered whether people could complete each flow, where they hesitated, how the two verification methods compared, how well the flow communicated trust and security, and how it held up against the ways people already pay. We presented them to the founder and the development team as a report and a presentation, with every recommendation tied to the evidence behind it."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "This was a group project, and most of the work was shared across the five of us, from the protocol to the sessions and the report.\n\nThe biggest lesson was how different two questions can be: can people complete a task, and would they choose to. A clean completion rate says nothing about whether someone will trust a new company with their money, so the study had to hear people think and talk, not only watch what they did. Designing the measures so that each goal had more than one kind of evidence is what made the two questions answerable side by side."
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
    },

    /* ---------------- UX + DESIGN ---------------- */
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
        body: "NUX is a concept for a mobile streaming platform that groups movies, series, games and learning content into thematic worlds, so that someone who finishes an indie game can move on to a documentary or a series set in the same kind of world. I took it from the information architecture through to a high-fidelity prototype, and tested the structure at each stage with card sorting, tree testing and a first-click test.",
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
        body: "Most streaming services organize their catalogue by format and genre, which keeps a game, a film and a design talk about the same idea in three separate places. NUX starts from the opposite premise, that discovery should follow the feel of a world rather than the type of media.\n\nThe design was built around Sam Frances, a photographer in her mid-twenties whose real passion is video games. She holds stories to a high standard of world-building and craft, and a typical session starts on her phone when she wants something meaningful but compact. The risk in the premise was clear from the start: if people do not actually think in themes, a theme-first structure would only add friction.",
        note: { term: "Sam Frances", text: "the persona selected for this project, a gamer who follows a story across formats once it has her attention." }
      },

      /* the photo in the right column between The Problem and The Process */
      photo: { src: "nux-cinema.jpg", alt: "A person sitting alone in a cinema of blue seats",
               credit: "Photo by Marius Gire on Unsplash", creditUrl: "https://unsplash.com/photos/f5Ft_POZelA" },

      study: {
        heading: "The Process",
        body: "The project started with a heuristic evaluation of an existing platform, then moved through five rounds of design and testing. Each round tested an assumption from the one before it, and changed the structure or the screens before I moved on."
      },

      /* the numbered steps under The Process. side is the column the text sits in.
         figure: { src, beside: true } sits in the other column;
         figure: { slides: [...] } is a carousel; figure: { duo: [...] } is two side by side. */
      steps: [
        {
          n: "01", title: "Heuristic evaluation of Coursera", side: "l",
          body: "Before designing anything, I ran a heuristic evaluation of Coursera against Nielsen's ten usability heuristics, using Capian. Coursera is not a streaming service, but its courses are delivered in a streaming format, and people browse, preview, choose and resume them much as they would a film or a series. That made it a useful stand-in for the behaviours NUX would have to support.\n\nI found more than five usability issues and documented the five that best represented broader patterns, each with a severity rating and a recommendation. The two critical ones were unclear pricing at checkout and a repeated \u201cUp next\u201d section that left people unsure of their progress. Two others, no way to save a course for later and no way back out of checkout, became things I wanted NUX to handle from its first wireframes.",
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
          body: "In an open card sort with 10 participants, 9 grouped the content by format even when asked to group it by theme. Cross-media titles, such as a story that exists as both a game and a series, were placed inconsistently, and the few theme labels people did create were personal and hard to compare.\n\nSo the first site map became a hybrid. The Mood Worlds stayed at the core of discovery, format-based browsing moved into Search for people who think in formats, and each world got a fixed, recognizable name with light format filters inside it."
        },
        {
          n: "03", title: "Tree testing and the final site map", side: "r",
          body: "A TreeJack test of that structure showed two breakdowns. On the personal landing page, 0% of participants completed the task of finding something new directly. They looped between Your Mix, Explore, Mood Worlds and Search, because the pathways I had offered for different mental models were not different enough from each other. In the follow-up task, most people started in the Mood Worlds but were quickly drawn into individual titles instead of the theme page.\n\nIn the final site map, Your Mix became the signed-in Home with two clear zones, Continue and Discover New. The Mood Worlds got short descriptions and format filters, and Explore was narrowed to community and new releases so it no longer overlapped with discovery.",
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
          n: "04", title: "Three grids for three kinds of screens", side: "l",
          body: "Before drawing screens, I set up a grid for each kind of page. Task screens such as Your Mix and Search use an eight-column grid with 24 px margins and 16 px gutters, which keeps scanning quick and even. The Mood Worlds use a modular matrix of five columns and three rows, so no world looks more important than another. The world pages use a hierarchical grid with a 440 px hero column, which gives the artwork and the story the most weight on the page.",
          figure: { beside: true, width: "82%", stack: [
            { src: "nux-grid-1.png", alt: "Grid 1, multicolumn: eight columns with 24 px margins and 16 px gutters" },
            { src: "nux-grid-2.png", alt: "Grid 2, modular matrix: five columns and three rows of 72 px modules with 20 px gutters" },
            { src: "nux-grid-3.png", alt: "Grid 3, hierarchical: three uneven columns with a wide hero column and 24 px gutters" } ] }
        },
        {
          n: "05", title: "From wireframe to prototype", side: "r",
          body: "The wireframes focused on the two personal landing pages and the catalogue page, since that is where the personalization happens. Each recommendation carries a \"Why you may like it\" section and removable \"considered criteria\" tags, so people can see the logic and change it. An optional mood survey offers lighter suggestions on days when someone's mood does not match their usual interests, without overwriting those interests.\n\nOn the catalogue page, the community section sits right after the content ends, because that is when people most want to see how others reacted, and only then does the page suggest what to watch next. In the prototype these structures stayed the same, while the screens took on a dark theme suited to evening viewing and a single typeface, Montserrat, with hierarchy set through weight and size.",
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
          n: "06", title: "First-click test", side: "l",
          body: "I tested the onboarding and personal landing screens with a first-click test of eleven tasks. Ten people were recruited and six completed every task. The click maps and heat maps showed where people clicked first, and which actions they had to search for before finding them.",
          figure: { src: "nux-heatmap.jpg", beside: true, alt: "Click map and heat map for one task of the first-click test", caption: "Click map and heat map for the task of finding out why something was recommended." }
        }
      ],

      results: {
        heading: "Results",
        body: "Every one of the eleven tasks reached a 100% completion rate. Primary actions such as signing in or exploring by world took 3.2 to 5.1 seconds on average. Secondary actions such as skipping onboarding, returning to something recently started or saving something for later took 22 to 26 seconds, and the heat maps showed people scanning the screen before they found them.\n\nWhen asked why something had been recommended to them, participants went straight to \"Why you may like it\", which suggested the explainable recommendations read the way they were meant to."
      },

      setsUp: {
        heading: "What I Would\nChange Next",
        body: "The next iteration would give secondary actions like Skip and Save a clearer place in the visual hierarchy, make the save icon less ambiguous, and separate optional paths more clearly from primary ones.\n\nI would also change the test itself. Some of the early hesitation came from the concept rather than the layout, because thematic worlds and explainable recommendations were new to participants, so future tests would open with a short, neutral introduction to the platform."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "The card sort was the most useful surprise of the project. I had asked participants to sort by theme and most of them sorted by format anyway, which said more about how strong the existing mental model is than any amount of desk research would have. It turned the project from designing a purely thematic platform into designing a bridge between the way people already browse and the way NUX wants them to.\n\nTree testing did something similar to my own assumptions, since the extra pathways I had added for flexibility turned out to be the source of the confusion."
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
        body: "Habitooth is a service concept for Docter & Gambit, a dental care brand that wanted to move beyond physical products toward a technology-driven approach to oral health for customers under 40, built around preventive dentistry.\n\nWith one teammate, I went from user interviews and personas to a design thinking workshop with eight participants, a convergent session, and customer journey maps for a child and his parent. The result is Habitooth, an app, potentially paired with physical products, that turns daily brushing into a game for kids and takes the nagging out of it for their parents."
      },

      problem: {
        heading: "The Problem",
        body: "The brief asked: **how might we support and delight Docter & Gambit's customers through an improved dental hygiene routine?**\n\nNobody needs to be told that they should brush their teeth. The interviews pointed to a different problem: brushing is a chore people rush through on autopilot, and for children it is a chore someone else makes them do. An app that only reminds people to brush would just add one more voice telling them what to do.",
        note: { term: "how might we", text: "a design thinking format for turning a problem into an open question, broad enough to allow many answers and narrow enough to act on." }
      },

      study: {
        heading: "The Process", side: "l", mt: 110,
        body: "The project moved from research to ideation to concept in five steps, each one narrowing what the last one opened up."
      },

      steps: [
        {
          n: "01", title: "User interviews", side: "l", mt: 83,
          body: "My teammate and I wrote the interview guide together, thirteen questions about routines, motivation, products, dentist visits and the gap between the routine people have and the one they would like. We interviewed two participants who fit the target audience, and added the interview videos provided in the course.\n\nWe recorded and analysed the answers to find the moments where intention and habit come apart: when people are tired, rushed or bored, and how they decide they are done.",
          note: { term: "interview guide", text: "questions included “How do you know when you are done?”, “What is preventing you from achieving your ideal routine?” and “If you're lazy or busy, describe your dental routine.”" }
        },
        {
          n: "02", title: "Joe, a persona who would rather not", side: "r",
          body: "From the interviews we developed two personas. My primary persona was Joe, a ten-year-old who sees brushing as homework. He brushes because his parents make him and because he is afraid of the dentist, zones out halfway, forgets which teeth he has already done, and hides a toothache because telling anyone could mean a dentist visit.\n\nJoe made the problem sharper. A solution that works for him has to be engaging enough that he wants to do it, without anyone standing over him.",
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
          body: "We ran a workshop with eight participants: the two of us and three people each of us recruited. The first ideation round used the Value Proposition Canvas to map Joe's jobs, pains and gains against what a product could offer. The second used the Alter Ego method, asking how Steve Jobs or Snoop Dogg would solve the problem, to push the group past the obvious answers. A Power of Ten round was planned but dropped for time.",
          note: { term: "Alter Ego method", text: "participants take on the mindset of a well-known person and generate ideas as that person would. It loosens up a group that keeps returning to safe answers." },
          figure: { src: "habitooth-workshop-wide.jpg", mt: 45, alt: "Participants around the table during the design thinking workshop, faces hidden", caption: "The workshop. Faces are hidden to protect the participants." }
        },
        {
          n: "04", title: "Convergent thinking", side: "r", mt: 173,
          body: "After the workshop, my teammate and I sorted through everything it produced. We prioritized the ideas with a mix of frameworks, including a 2×2 matrix, and our own judgment of what would actually change Joe's routine, which narrowed a wall of sticky notes down to one direction: make brushing social and rewarding, and give parents a role that is not nagging."
        },
        {
          n: "05", title: "Two journeys, one routine", side: "l",
          body: "Joe is the user, but his parents decide whether the app is downloaded at all, help with onboarding and keep encouraging him. So I mapped two customer journeys side by side: one for Joe and one for his mother, Emilia, a busy working parent tired of bedtime battles.\n\nEach map follows five steps, from the struggle before the app to the habit after it, with the actions, the cognitive and emotional load, and the opportunities at each one. Joe's journey runs from resistance through a playful “Cool Kids Questionnaire” and a digital oath to streaks and guild challenges. Emilia's runs from frustration to passive monitoring, and ends with her recommending the app to other parents.",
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
        body: "Habitooth is a service built for a long-term relationship rather than a one-time purchase, promoting awareness, education and prevention. The app, potentially paired with physical products, tailors its recommendations to a short questionnaire and offers three approaches.",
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
        after: "For Joe, the Kids and Family approach does the work. He forms a guild with his friends, keeps a streak, and has a companion character, not an AI chatbot, with him while he brushes. His parents set the milestones instead of the reminders, and he can earn rewards such as a custom 3D model of his teeth. Schools could use the same service to reach more children."
      },

      setsUp: {
        heading: "What Comes Next",
        body: "The concept has not been tested yet, so the next step is user testing: whether it engages children, whether it eases parents' worries, and whether that engagement lasts long enough to change habits.\n\nThe social side needs its own research, especially guilds and group tracking among children, and what the service would do to peer dynamics if schools adopted it. The concept could also grow into physical products, such as customizable or interactive toothbrushes and health monitoring devices."
      },

      reflectionHeading: "What I took from it",
      reflection:
        "Designing for a ten-year-old meant designing for two people at once. Joe is the one who brushes, but his mother is the one who downloads the app, so a concept that only delighted him would never reach him. Mapping both journeys is what turned a game for kids into a service for families.\n\nI also wrote in the report that we hoped it works, but would not know until we tested it. That is still true, and it is the part of the project I would most like to go back to."
    },

    {
      slug: "mrreserve",
      title: "MRreserve and To The Event",
      subtitle: "Two booking apps, one interaction system",
      discipline: "ux",
      lens: ["design"],
      year: "2023",
      role: "Product designer",
      scope: "Hospitality and event discovery",
      context: "Client work",
      tools: ["Figma", "Interactive prototyping"],
      tags: ["Mobile design", "Booking flows", "Design systems", "Information architecture"],
      featured: false,
      hero: "mrreserve-hero.jpg",

      problem: {
        heading: "The problem",
        body:
          "Two related products in hospitality and event discovery, both needing end-to-end mobile design: search, comparison, reservation, confirmation.\n\nBooking flows are deceptively hard. Every state has an edge case, and the failure states matter more than the happy path because that is where people abandon."
      },

      process: [
        {
          step: "Information architecture first",
          body: "Started from structure rather than screens for both products, defining how content and actions were organized before designing any interface.",
          image: ""
        },
        {
          step: "Mapping the complete booking flow",
          body: "Defined the full flow across search, comparison, reservation, and confirmation, including the states that are easy to skip: no results, partial availability, failed confirmation.",
          image: ""
        },
        {
          step: "High-fidelity UI",
          body: "Designed both applications through to high-fidelity interface and interactive prototypes.",
          image: ""
        },
        {
          step: "A shared component system",
          body: "Built consistent component and interaction systems applied across both products, so that two apps for one client behaved like siblings rather than strangers.",
          image: ""
        }
      ],

      results: {
        heading: "Results",
        body: "Two complete end-to-end mobile applications with interactive prototypes and a shared component system.\n\n[ Niloofar: this one needs images more than words. Which screens do you want here? ]",
        metrics: []
      },

      recommendations: { heading: "", body: "" },
      reflection: ""
    },

    /* ---------------- BRAND + RESEARCH / DESIGN ---------------- */
    {
      slug: "studio-09",
      cardPhoto: { src: "home/studio-09.jpg", credit: "charlesdeluvio", url: "https://unsplash.com/photos/Lks7vei-eAg" },
      title: "Studio 09",
      subtitle: "Co-founding a design studio and building identity systems for clients who had never had one",
      discipline: "brand",
      lens: ["research", "design"],
      year: "2022–2023",
      role: "Co-founder and visual designer",
      scope: "Design studio",
      context: "Healthcare, HVAC, arts and culture, public sector",
      tools: ["Illustrator", "Photoshop", "InDesign", "After Effects"],
      tags: ["Visual identity", "Design systems", "Brand strategy", "Competitor research"],
      featured: true,
      hero: "studio09-hero.jpg",

      problem: {
        heading: "The problem",
        body:
          "Most of our clients were organizations with a real business and no coherent visual identity: a healthcare provider, an HVAC company, arts and culture organizations, public sector bodies.\n\nThese clients do not need a logo. They need a system that non-designers can keep using correctly after the designers leave."
      },

      process: [
        {
          step: "Founding the studio",
          body: "Co-founded Studio 09, growing to a team of members within a few months and collaborating with other design studios, digital marketing studios, and a statue design and manufacturing company.",
          image: ""
        },
        {
          step: "Research before creative direction",
          body: "Grounded creative direction in audience and competitor research rather than in aesthetic preference. This is the part of brand work that is genuinely research, and the part most often skipped.",
          image: ""
        },
        {
          step: "Positioning",
          body: "Worked on brand positioning before visual identity, so that the design decisions had something to be accountable to.",
          image: ""
        },
        {
          step: "Identity systems",
          body: "Designed visual identity systems and communication materials across print and digital.",
          image: ""
        },
        {
          step: "Reusable systems and libraries",
          body: "Built reusable design systems and component libraries ensuring consistency across client deliverables, and so that clients could produce their own materials without breaking the identity.",
          image: ""
        }
      ],

      results: {
        heading: "Clients and projects",
        body: "Brand positioning and visual identity work across a range of sectors, plus packaging, content creation, social media, ad campaign design, and industrial photography.",
        metrics: []
      },

      recommendations: {
        heading: "The through-line to research",
        body: "Identity work taught me to design for the person who has to use the system later, not for the presentation. That is the same instinct that makes a research deliverable useful: it has to survive being handed to someone who was not in the room."
      },

      reflection: "",

      gallery: [
        { name: "Modico", note: "Visual identity, social media content, and product packaging for an emerging medical products brand, starting with scrubs.", image: "brand-modico.jpg" },
        { name: "Shahrzad Art House", note: "Brand strategy and visual identity for an arts and culture organization.", image: "brand-shahrzad.jpg" },
        { name: "Arona Gallery", note: "Identity and communication materials.", image: "brand-arona.jpg" },
        { name: "Zigg Plus", note: "Brand positioning and visual identity.", image: "brand-zigg.jpg" },
        { name: "Artup", note: "Brand positioning and visual identity.", image: "brand-artup.jpg" },
        { name: "Artimix", note: "Brand positioning and visual identity.", image: "brand-artimix.jpg" },
        { name: "Noar", note: "Visual identity and communication design.", image: "brand-noar.jpg" },
        { name: "Mananeshan", note: "Visual identity and communication design.", image: "brand-mananeshan.jpg" }
      ]
    },

    {
      slug: "akid",
      title: "AKID International Development Group",
      subtitle: "Four years of applied research on problems that arrived without a brief",
      discipline: "brand",
      lens: ["research"],
      year: "2019–2023",
      role: "R&D team member and marketing associate",
      scope: "Strategy and R&D consulting",
      context: "Food, pharmaceutical, and retail sectors",
      tools: ["Market research", "Competitor analysis", "Business model analysis"],
      tags: ["Problem framing", "Strategy", "Applied research", "Stakeholder communication"],
      featured: false,
      hero: "akid-hero.jpg",

      problem: {
        heading: "The problem",
        body:
          "Client organizations arrived with real business challenges and no research question. A food manufacturer, a pharmaceutical company, a retail group, each describing a symptom and asking for a solution.\n\nThe first job in every engagement was to work out what was actually being asked."
      },

      process: [
        {
          step: "Problem framing",
          body: "Conducted problem framing to identify root causes rather than treating the presenting complaint as the brief. This is the skill that transferred most directly into UX research.",
          image: ""
        },
        {
          step: "Market and competitor research",
          body: "Ran market research and competitor analysis to situate the client's problem in its actual context.",
          image: ""
        },
        {
          step: "Business model development",
          body: "Contributed to business model development and strategic recommendations with measurable organizational impact.",
          image: ""
        },
        {
          step: "Communicating to senior stakeholders",
          body: "Produced research reports and presentation deliverables to communicate findings to senior stakeholders, in contexts where the audience had no obligation to care about method.",
          image: ""
        }
      ],

      results: {
        heading: "Results",
        body: "Strategic recommendations with measurable organizational impact across multiple sectors.\n\n[ Niloofar: if any of these are shareable with specifics, this page gets much stronger. ]",
        metrics: []
      },

      recommendations: {
        heading: "Why this is on a UX portfolio",
        body: "Four years of being handed an ill-defined business problem and having to turn it into something researchable is the reason I am comfortable pushing back on a research mandate. A client asking for conversion research is rarely asking the question they need answered."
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
        project: "studio-09",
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
      "One is the designer in me: trained in architecture, visual systems, spatial thinking, how people move through and experience the world. The other is the strategist: four years consulting across food, pharma, and retail, framing problems, building business models, translating messy realities into recommendations that actually get used.",
      "UX research is where those two sides finally made sense together.",
      "I'm drawn to the kind of work where the impact is invisible but significant. Not the interface everyone compliments, but the decision architecture that quietly makes things work better. The insight that reframes the whole problem.",
      "The brands I keep coming back to as references are Pixar, Apple, and Duolingo. Not because they're famous, but because their design goes all the way down. The values are in the details. That's the standard I'm working toward.",
      "Right now I'm a student researcher at Tech3Lab, finishing my MSc in UX at HEC Montréal, and looking for opportunities where research actually drives decisions, not just decorates them."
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
      "This is not a traditional portfolio.",
      "It shows the moments I missed, the ideas that fell apart, and the work that changed me rather than the work that impressed anyone.",
      "How I think is more important than what I have made, and reflection is part of the design process rather than its aftermath."
    ],
    entries: []
  }
};

if (typeof module !== "undefined") { module.exports = SITE; }
