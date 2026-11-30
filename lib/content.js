// All brand copy lives here — edit this file to rebrand the site.

export const brand = {
  name: "Pixora",
  founder: "Maya",
  founded: 2019,
  email: "hello@pixora.studio",
  hq: "Austin, Texas",
  tagline: "One subscription, unlimited ideas",
};

export const pricing = {
  monthly: 5495,
  quarterly: 4945, // per month, billed quarterly
  includes: [
    "One request at a time",
    "Avg. 48 hour delivery",
    "Unlimited brands",
    "Webflow & Framer builds",
    "Unlimited stock photos",
    "Up to 3 team members",
    "Pause or cancel anytime",
    "Private Slack channel",
  ],
};

export const clients = [
  { name: "orbitly", glyph: "◐", style: "font-semibold tracking-tight" },
  { name: "Fernway", glyph: "❦", style: "font-serif italic text-[22px]" },
  { name: "kiln.", glyph: "▲", style: "font-bold tracking-tighter" },
  { name: "Northstack", glyph: "◆", style: "font-medium tracking-wide uppercase text-[13px]" },
  { name: "mellow", glyph: "●", style: "font-semibold lowercase" },
  { name: "Quartzo", glyph: "✦", style: "font-mono text-[15px]" },
  { name: "Tidepool", glyph: "≋", style: "font-medium" },
];

export const steps = [
  {
    key: "subscribe",
    title: "Subscribe",
    body: "Pick a plan and request as many designs as you'd like.",
    grad: "grad-sun",
  },
  {
    key: "request",
    title: "Request",
    body: "Ask for anything you need, from mobile apps to logos.",
    grad: "grad-ocean",
  },
  {
    key: "receive",
    title: "Receive",
    body: "Get your designs back within two business days on average.",
    grad: "grad-ember",
  },
];

export const benefits = [
  { title: "Design board", body: "Manage your design queue with a simple drag-and-drop board.", pal: "sun", tint: "#ff9d1a", icon: "kanban" },
  { title: "Fixed monthly rate", body: "No surprise invoices. Pay the same flat fee each month.", pal: "ocean", tint: "#6d5bff", icon: "lock" },
  { title: "Fast delivery", body: "Get designs one at a time in just a couple of days on average.", pal: "sun", tint: "#ffb000", icon: "zap" },
  { title: "Top-notch quality", body: "Senior-level design quality at your fingertips, whenever you need it.", pal: "lime", tint: "#21c46b", icon: "star" },
  { title: "Flexible and scalable", body: "Scale up or down as needed, and pause or cancel at any time.", pal: "fire", tint: "#ff4a3d", icon: "layers" },
  { title: "Unique and all yours", body: "Every file, every pixel, is 100% owned by you. Forever.", pal: "grape", tint: "#b04dff", icon: "sparkles" },
];

export const testimonials = [
  { quote: "Design is everything, and these folks absolutely nailed it.", name: "Dana Whitfield", role: "Founder, Orbitly", tone: "from-amber-300 to-rose-500" },
  { quote: "Like having a senior design team on speed dial, minus the overhead.", name: "Theo Marsh", role: "CEO, Fernway", tone: "from-sky-400 to-indigo-600" },
  { quote: "We shipped our rebrand in three weeks. I still can't believe it.", name: "Priya Anand", role: "Head of Growth, kiln.", tone: "from-lime-300 to-emerald-600" },
];

export const services = [
  "Web design", "Logos", "Slide decks", "Branding", "Social media",
  "UI/UX design", "Framer development", "Mobile apps", "Print design",
  "Email", "Display ads", "Icons", "Brand guides", "Packaging", "+ more",
];

export const work = [
  { title: "Ledgerly", tag: "Fintech app", variant: "finance" },
  { title: "Glow Theory", tag: "Beauty brand", variant: "beauty" },
  { title: "Octave One", tag: "Hardware launch", variant: "device" },
  { title: "Hello Summer", tag: "Campaign", variant: "poster" },
  { title: "Taskbird", tag: "SaaS dashboard", variant: "app" },
  { title: "Bloom & Co", tag: "Identity", variant: "brand" },
];

export const faqs = [
  { q: "How fast will I receive my designs?", a: "On average, most requests are completed in just two business days or less. Larger requests like full websites or complex apps may take a little longer — we'll always tell you up front." },
  { q: "How does onboarding work?", a: "Subscribe, and you'll get an invite to your private design board within minutes. Add your first request and we'll get started the same business day." },
  { q: "Who are the designers?", a: `${brand.name} is a one-woman studio run by ${brand.founder}, a senior product designer with 12+ years of experience. No juniors, no outsourcing — ever.` },
  { q: "Is there a limit to how many requests I can make?", a: "Nope. Add as many requests to your queue as you'd like and they'll be delivered one by one." },
  { q: "How does the pause feature work?", a: "Billing cycles are 31 days. If you use 21 days and pause, you'll have 10 days banked to use whenever you come back." },
  { q: "How do you handle larger requests?", a: "Larger requests are broken into smaller deliverables so you receive progress every 48 hours or so." },
  { q: "What programs do you design in?", a: "Most work happens in Figma. Sites are built in Framer or Webflow, and motion work in After Effects or Rive." },
  { q: "How does Framer & Webflow development work?", a: "Once a design is approved, we build it out as a fully responsive, CMS-ready site and hand over full ownership." },
  { q: "How will I request designs?", a: "Through your design board. Write a short brief, attach references or a Loom video — whatever works for you." },
  { q: "What if I don't like the design?", a: "We'll keep revising until you're 100% satisfied. Unlimited revisions are included." },
  { q: "Are there any requests you don't support?", a: "We don't do 3D modeling, animated GIF banners or document design like eBooks — everything else is fair game." },
  { q: "What if I only have a single request?", a: "That's fine! Subscribe, get your request done, then pause until you need us again." },
  { q: "Are there any refunds?", a: "Because of the high quality of work, refunds aren't issued — but the 7-day trial lets you test the waters first." },
  { q: "Can I use Pixora for just a month?", a: "Absolutely. Use us for a month and cancel anytime — no contracts, no hard feelings." },
];

export const timeSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];
