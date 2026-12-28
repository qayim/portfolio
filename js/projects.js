/* Every project on the site. To add one, copy an entry and edit it.
   in:    which filters show it: 'ai', 'work', 'web', 'mobile'
   img:   a file in img/web/ (or use steps: [...] for a text illustration)
   links: [label, url] pairs, in order */
const PROJECTS = [
	{
		name: 'ResumeTailor', in: ['ai', 'web'], img: 'app-airesumebuilder',
		text: 'Paste a job description and a resume, and Gemini tailors the resume without inventing anything. It scores the fit, shows matched and missing keywords, and exports a .docx. Runs entirely in the browser with your own API key.',
		made: 'React, TypeScript, Tailwind, Gemini API',
		links: [['Open the app', 'https://qayim.github.io/AIResumeBuilder/'], ['GitHub', 'https://github.com/qayim/AIResumeBuilder']]
	},
	{
		name: 'Tourizz', in: ['ai', 'web', 'mobile'], steps: ['Friends add ideas and vote', 'AI fits them into each day', 'Scan a receipt, tap who ate what', 'Settle up in fewest payments'],
		text: 'A trip planner for groups of friends, made for the phone. It keeps the itinerary, flights, stays and shared costs in one place, with an AI tour guide that knows the plan. Expenses can be added offline and sync later.',
		made: 'Next.js, TypeScript, Supabase, Gemini with Google Maps, Web Push',
		links: []
	},
	{
		name: 'Fitlog', in: ['ai', 'web', 'mobile'], img: 'app-fitlog',
		text: 'A fitness tracker for the iPhone Home Screen. Gemini estimates a meal from its photo, and an adaptive calorie budget spreads one big dinner over the next few days. The AI handles the fuzzy parts, while the budget and calorie-burn maths are plain, unit-tested code.',
		made: 'Next.js, TypeScript, Supabase, Gemini, Web Push, built with Claude Code',
		links: [['Read the post', 'https://www.linkedin.com/feed/update/urn:li:activity:7515689569502269440/']]
	},
	{
		name: 'WhatsApp support bot', in: ['ai', 'web'], img: 'app-whatsapp-bot',
		text: 'Users describe a problem in a normal message. The bot works out the issue, urgency and product, creates a complete Jira ticket and replies with its number in seconds. An admin dashboard manages the connection, users, rules and ticket log without touching code.',
		made: 'Node.js, TypeScript, Gemini, WhatsApp Web, Jira',
		links: [['Why I built it', 'https://www.linkedin.com/feed/update/urn:li:activity:7472505981042769920/'], ['The dashboard', 'https://www.linkedin.com/feed/update/urn:li:activity:7475743942571884544/']]
	},
	{
		name: 'WhatsApp sales and support assistant', in: ['ai'], steps: ['Customer asks on WhatsApp', 'AI works out the intent', 'Answers from the knowledge base', 'Unsure? A human takes over'],
		text: 'Product requirements for a multi-tenant assistant that answers from each business\'s own knowledge base, takes orders, and hands over to a person when confidence is low.',
		made: 'Product design: Gemini, retrieval (RAG), MongoDB, Node.js',
		links: []
	},
	{
		name: 'Cryptoing', in: ['ai', 'mobile'], img: 'cryptoing',
		text: 'My final year project, in collaboration with AmBank. It helps investors choose a suitable cryptocurrency using price predictions and sentiment.',
		made: 'AI and machine learning',
		links: [['Watch the demo', 'https://youtu.be/dv3aOndFGi0'], ['Slides', 'https://docs.google.com/presentation/d/1o6bf0GbgtSfFaTU7uv6IqCN_NsJwf5FUHKhI1eX6f7Q/edit?usp=sharing']]
	},
	{
		name: 'Flight price tracker', in: ['web'], img: 'app-flight-tracker',
		text: 'Watches Google Flights so nobody in the group has to. It builds each search straight from the URL instead of clicking through the form, and alerts everyone on WhatsApp at the same moment.',
		made: 'Node.js, Playwright, WhatsApp',
		links: [['Read the post', 'https://www.linkedin.com/feed/update/urn:li:activity:7503334626082344960/']]
	},
	{
		name: 'MicToSpeaker', in: ['web'], img: 'app-mictospeaker',
		text: 'Turns a laptop into a karaoke machine and PA system. Route any number of microphones to any speaker, each with its own volume, pan, reverb and echo, mixed with backing music.',
		made: 'JavaScript, Web Audio, no dependencies',
		links: [['Open the app', 'https://qayim.github.io/MicToSpeaker/'], ['GitHub', 'https://github.com/qayim/MicToSpeaker']]
	},
	{
		name: 'FairSplit', in: ['web', 'mobile'], img: 'fairsplitter',
		text: 'Splits a group bill fairly, including shared items and tax. The web version can also scan a receipt and read the items from it.',
		made: 'React, Tesseract OCR, React Native',
		links: [['Open the app', 'https://qayim.github.io/BillSplitterWebVersion/'], ['Web code', 'https://github.com/qayim/BillSplitterWebVersion'], ['App code', 'https://github.com/qayim/billsplitter'], ['Android APK', 'https://drive.google.com/file/d/1_p1hMJPy5Y26jZFsysRIKc-kTW8jFnfA/view?usp=drive_link'], ['Demo', 'https://youtu.be/DS0XGsoyrBw']]
	},
	{
		name: 'Destiny\'s Cards', in: ['web', 'mobile'], img: 'app-tarotwebversion',
		text: 'A tarot companion. Browse all 78 cards, star the ones you want as a reading aid, and draw a six-card spread.',
		made: 'React, Vite, React Native',
		links: [['Open the app', 'https://qayim.github.io/TarotWebVersion/'], ['Web code', 'https://github.com/qayim/TarotWebVersion'], ['App code', 'https://github.com/qayim/Tarot'], ['Android APK', 'https://drive.google.com/file/d/1NwYpdOwHL5-XVnGsVt_k7MhAeEpc4SJq/view?usp=sharing']]
	},
	{
		name: 'QR Code Generator', in: ['web'], img: 'app-qrcode-generator',
		text: 'Turns text or a link into a QR code. Choose the size and colours, then download it or copy it to the clipboard.',
		made: 'JavaScript',
		links: [['Open the app', 'https://qayim.github.io/QRCode-Generator/'], ['GitHub', 'https://github.com/qayim/QRCode-Generator']]
	},
	{
		name: 'ITM ERP', at: 'ABOD Tech', in: ['work'], img: 'itm',
		text: 'An ERP for two very different industries, motorcycle retail and waste management, designed to streamline their operations end to end.', links: []
	},
	{
		name: 'KDEB recycling ERP', at: 'ABOD Tech', in: ['work'], img: 'kdeb',
		text: 'A tailor-made ERP for a large recycling centre, replacing manual workflows with automated ones.', links: []
	},
	{
		name: 'Commission module', at: 'ABOD Tech', in: ['work'], img: 'commissionmodule',
		text: 'A financial engine for motorcycle retail that tracks commissions automatically and forecasts future payouts.', links: []
	},
	{
		name: 'T-Rex', at: 'Hilti', in: ['work'], img: 'trex',
		text: 'Transparent Repair Experience: customers see where their tool is at every step of its repair, in real time.',
		made: 'SAP, AWS S3', links: []
	},
	{
		name: 'CX score', at: 'Hilti', in: ['work'], img: 'cxscore',
		text: 'An initiative to lift the repair customer experience score to 80% by the end of 2025. It reached 85% in September 2025.', links: []
	},
	{
		name: 'AMS emails', at: 'Hilti', in: ['work'], img: 'ams5',
		text: 'Seven automated emails that keep customers informed while their tool is being repaired.', links: []
	},
	{
		name: 'Kayaaku', at: 'Finexus', in: ['work', 'mobile'], img: 'kayaaku',
		text: 'An e-wallet app for everyday transfers and payments.', links: []
	},
	{
		name: 'GoPayz', at: 'Finexus', in: ['work', 'mobile'], img: 'gopayz',
		text: 'An e-wallet app for corporate users, mainly U Mobile employees.', links: []
	},
	{
		name: 'FIDU', at: 'Finexus', in: ['work', 'mobile'], img: 'fidu',
		text: 'Invoice management that connects to the e-wallet app, so invoices are easy to track.', links: []
	},
	{
		name: 'PutraFresh', in: ['web'], img: 'putrafresh',
		text: 'Buy fresh groceries from local community farmers, who can list their own products.', links: []
	},
	{
		name: 'eSurat+', in: ['mobile'], img: 'esurat',
		text: 'Helps staff at MBSP organise and confirm their documents.', links: []
	},
	{
		name: 'KeretaCare', in: ['mobile'], img: 'keretacare',
		text: 'Helps car owners find the right workshop, service centre or car wash for their budget and location.',
		links: [['Watch the demo', 'https://youtu.be/maknBg13fcg'], ['Slides', 'https://docs.google.com/presentation/d/1WECz7kX0a9HcFdP4qoPlGm0HPDursvqCF2IaAR96nds/edit?usp=sharing']]
	},
	{
		name: 'Eldearly', in: ['mobile'], img: 'eldearly',
		text: 'Supports older people with ageing in place and loneliness.',
		links: [['Watch the demo', 'https://youtu.be/SdrDqFRwgxk'], ['Slides', 'https://docs.google.com/presentation/d/1hr2d-MG5uJm6rDo8L1tR0I7VkRPudIGr6F8qMlQkg88/edit?usp=sharing']]
	},
	{
		name: 'SNAPS', in: ['web'], img: 'snaps',
		text: 'A website for Pusat Pertanian Putra\'s products and services, built as a university team project.',
		links: [['Open the site', 'https://qayim.github.io/tpu/'], ['Watch the demo', 'https://youtu.be/7OAW1SzHiYI'], ['GitHub', 'https://github.com/qayim/tpu']]
	},
	{
		name: 'SunDry Laundry', in: ['web'], img: 'sundry',
		text: 'Reads temperature and humidity from a sensor and predicts whether it will rain on your laundry.',
		made: 'PHP, NodeMCU, DHT11 sensor',
		links: [['GitHub', 'https://github.com/qayim/SunDry-Laundry']]
	},
	{
		name: 'Ringgit%', in: ['web'], img: 'ringgit',
		text: 'Claim vouchers and rewards. Companies can upload their own.',
		made: 'PHP',
		links: [['Watch the demo', 'https://youtu.be/SzdmD50setc'], ['GitHub', 'https://github.com/qayim/webapp1']]
	},
	{
		name: 'Kappei', in: ['web'], img: 'kappei',
		text: 'Keeps track of your favourite coffees: how to order them, where to get them and the average price.',
		made: 'PHP',
		links: [['GitHub', 'https://github.com/qayim/kappei']]
	},
	{
		name: 'Expense Tracker', in: ['mobile'], img: 'expense-tracker',
		text: 'Records daily expenses and totals what you spent.',
		made: 'React Native',
		links: [['Watch the demo', 'https://youtu.be/I05pYlc0DTI'], ['GitHub', 'https://github.com/qayim/expense-tracker']]
	},
	{
		name: 'Recipe App', in: ['mobile'], img: 'recipe-app',
		text: 'Find recipes by the type of food you want to make.',
		made: 'React Native, Redux',
		links: [['Watch the demo', 'https://youtube.com/shorts/GKawlB6pLE8?feature=share'], ['GitHub', 'https://github.com/qayim/meals']]
	},
	{
		name: 'Goal Tracker', in: ['mobile'], img: 'goaltracker',
		text: 'A simple list for keeping track of your goals.',
		made: 'React Native',
		links: [['Watch the demo', 'https://youtube.com/shorts/IsPu4bKEkpg?feature=share'], ['GitHub', 'https://github.com/qayim/RNCourse']]
	},
	{
		name: 'Guessing Game', in: ['mobile'], img: 'guessing-game',
		text: 'Pick a number and let the computer try to guess it.',
		made: 'React Native',
		links: [['Watch the demo', 'https://youtube.com/shorts/q-prD4co9vE?feature=share'], ['GitHub', 'https://github.com/qayim/guess2']]
	},
	{
		name: 'Colors Task', in: ['mobile'], img: 'colortask',
		text: 'Add, tap and remove random colours, with a running count and the largest number reached.',
		made: 'React Native',
		links: [['Watch the demo', 'https://youtube.com/shorts/KYDvvdha9lY?feature=share'], ['GitHub', 'https://github.com/qayim/ColorsTask']]
	}
];
