/* ---------- Mobile menu ---------- */
{
	const menu = document.querySelector('.menu');
	const links = document.querySelector('.links');
	const set = (open) => {
		links.classList.toggle('open', open);
		menu.setAttribute('aria-expanded', open);
		menu.textContent = open ? 'Close' : 'Menu';
	};
	if (menu) {
		menu.addEventListener('click', () => set(!links.classList.contains('open')));
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && links.classList.contains('open')) { set(false); menu.focus(); }
		});
	}
}

const el = (tag, props = {}, ...kids) => {
	const node = Object.assign(document.createElement(tag), props);
	node.append(...kids);
	return node;
};

/* ---------- Project browser (projects.html, data in projects.js) ---------- */
{
	const grid = document.getElementById('grid');
	if (grid) {
		const search = document.getElementById('search');
		const count = document.getElementById('count');
		const chips = [...document.querySelectorAll('[data-filter]')];
		const names = chips.map((c) => c.dataset.filter);
		let filter = names.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'all';

		const card = (p) => {
			const shot = el('div', { className: 'shot' });
			if (p.img) shot.append(el('img', { src: `img/web/${p.img}.webp`, alt: `${p.name} screenshot`, decoding: 'async' }));
			else shot.append(el('ol', { className: 'steps' }, ...p.steps.map((s) => el('li', { textContent: s }))));
			const art = el('article', { className: 'card' }, shot, el('h3', { textContent: p.name }), el('p', { textContent: p.text }));
			const made = [p.at && `Work at ${p.at}`, p.made].filter(Boolean).join('. ');
			if (made) art.append(el('p', { className: 'made', textContent: made }));
			if (p.links.length) {
				art.append(el('div', { className: 'go' }, ...p.links.map(([label, href]) => {
					const a = el('a', { href, textContent: label });
					a.append(el('span', { className: 'sr', textContent: `, ${p.name}` }));
					return a;
				})));
			}
			return art;
		};

		const draw = () => {
			const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
			const hits = PROJECTS.filter((p) => {
				const text = [p.name, p.text, p.made, p.at, ...p.in].join(' ').toLowerCase();
				return (filter === 'all' || p.in.includes(filter)) && words.every((w) => text.includes(w));
			});
			chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === filter));
			count.textContent = hits.length
				? `${hits.length} project${hits.length === 1 ? '' : 's'}`
				: 'No projects match. Try another word or choose All.';
			grid.replaceChildren(...hits.map(card));
		};

		chips.forEach((c) => c.addEventListener('click', () => {
			filter = c.dataset.filter;
			history.replaceState(null, '', filter === 'all' ? location.pathname : `#${filter}`);
			draw();
		}));
		search.addEventListener('input', draw);
		draw();
	}
}

/* ---------- Ask about my work ----------
   A small retrieval engine: it ranks the notes below against the question and
   shows the best one. No AI model, no API key, and nothing leaves the browser. */
{
	const NOTES = [
		{ t: 'What I do now', k: 'current job now today role siemens position title work company employer', a: 'I\'m an IT Solution Consultant (SAP SD) at Siemens, since September 2026. I work on moving sales data from SAP ECC to S/4HANA: mapping, loading and validating it.', l: ['See my experience', 'experience.html#siemens'] },
		{ t: 'How I use AI at work', k: 'ai artificial intelligence automation automate agent llm claude gemini chatgpt genai machine learning use', a: 'I automate repetitive checks, use AI to draft and to triage, and keep a person in charge of every change. At Siemens I built scripts that monitor data loads, read why one failed and brief an AI assistant. At ABOD Tech I used AI with the code repository to draft user stories.', l: ['See AI at work', 'experience.html#ai'] },
		{ t: 'AI projects', k: 'ai project projects built build gemini rag chatbot whatsapp bot jira ticket fitlog fitness calorie flight tracker tourizz trip travel planner app side personal', a: 'ResumeTailor tailors a resume to a job description. Tourizz helps friends plan a trip and split its costs. Fitlog estimates calories from a photo of a meal. My WhatsApp support bot reads a message and creates the Jira ticket. All four use Gemini. I also build automation without AI, such as a flight price tracker.', l: ['Browse AI projects', 'projects.html#ai'] },
		{ t: 'SAP experience', k: 'certificate certified certification sap sd s4hana s/4hana ecc hana migration syniti admm data erp gateway release transport abap', a: 'Two years on SAP at Hilti as a business analyst and release manager, with 3 major releases and 0 escaped defects. Now ECC to S/4HANA sales data migration at Siemens, using Syniti ADMM. I became an SAP Certified Associate in SAP SD in 2024.', l: ['See my experience', 'experience.html#siemens'] },
		{ t: 'My time at Hilti', k: 'hilti repair customer experience cx score cycle time results impact achievement achievements biggest proud business analyst', a: 'As an IT Business Analyst from 2023 to 2025, I helped lift the repair customer experience score from 63% to 85%, and cut the repair order cycle from 5 days to 2.', l: ['See the Hilti role', 'experience.html#hilti'] },
		{ t: 'My time at ABOD Tech', k: 'abod itm erp lead senior previous last job motorcycle waste kdeb recycling commission tech', a: 'I was Senior Lead IT Business Analyst for the ITM ERP from 2025 to 2026. I led 3 workstreams and a team of 6, from scoping through to release and support.', l: ['See the ABOD Tech role', 'experience.html#abod'] },
		{ t: 'Leadership', k: 'lead leader leadership team manage manager management people scrum master agile project mentor mentoring hackathon', a: 'I led a team of 6 business analysts and developers at ABOD Tech, and also acted as Scrum Master and project lead. In August 2026 I was a mentor for an AI agent hackathon in Kuala Lumpur.', l: ['See the ABOD Tech role', 'experience.html#abod'] },
		{ t: 'My engineering background', k: 'code coding developer development engineer engineering full stack fullstack software react javascript typescript program programming finexus fintech ewallet wallet payment', a: 'I started as a full stack developer at Finexus, building e-wallet apps such as Kayaaku and GoPayz. I still build: my recent apps use React, TypeScript and plain JavaScript.', l: ['Browse web apps', 'projects.html#web'] },
		{ t: 'Skills and tools', k: 'skill skills tool tools stack technology technologies sql jira aws confluence know methodology methodologies waterfall lean', a: 'SAP, SQL, Jira, Confluence and AWS on the systems side. Requirements, solution design, data mapping, testing and release management on the delivery side. Agile, Waterfall and Lean.', l: ['See all skills', 'aboutMe.html#skills'] },
		{ t: 'How I work', k: 'work with style stakeholder stakeholders why hire you approach communication documentation document requirements personality strength strengths', a: 'I ask why until we reach the root problem, write documentation people actually read, keep meetings short and share even small progress. I wrote 575 Confluence pages at Hilti.', l: ['More about me', 'aboutMe.html'] },
		{ t: 'What colleagues say', k: 'feedback review reviews colleague colleagues manager reference references testimonial testimonials say recommendation award awards recognition', a: 'Colleagues mention proactive work, clear documentation and good energy. Hilti gave me a Spontaneous Bonus in 2024, and my team named me Release King.', l: ['Read the feedback', 'index.html#feedback'] },
		{ t: 'Get in touch', k: 'contact email phone whatsapp linkedin reach hire touch message resume cv available location based where malaysia', a: 'Email is the easiest way to reach me, and my résumé is linked at the bottom of every page. I\'m based in Malaysia. You can also use WhatsApp or LinkedIn.', l: ['See my contact details', 'contactMe.html'] }
	];
	const STOP = new Set('a an and are at be been can could did do does for from give had has have he her him his how i in is it know me much my of on or qayim s should tell than that the their them they this to us was were what when which who will with would you your about any some'.split(' '));
	const stem = (w) => w.replace(/(ing|ed|es|s)$/, (m) => (w.length - m.length >= 3 ? '' : m));
	const words = (s) => (s.toLowerCase().match(/[a-z0-9/]+/g) || []).filter((w) => !STOP.has(w)).map(stem);

	const docs = NOTES.map((n) => ({ note: n, key: new Set(words(`${n.k} ${n.t}`)), body: new Set(words(n.a)) }));
	const rarity = (w) => Math.log(1 + docs.length / docs.filter((d) => d.key.has(w) || d.body.has(w)).length);

	const find = (question) => {
		const q = [...new Set(words(question))];
		const best = docs
			.map((d) => ({ note: d.note, score: q.reduce((s, w) => s + (d.key.has(w) ? 2 * rarity(w) : d.body.has(w) ? rarity(w) : 0), 0) }))
			.sort((a, b) => b.score - a.score)[0];
		return best.score > 0 ? best.note : null;
	};

	const form = document.getElementById('ask-form');
	if (form) {
		const input = document.getElementById('ask-input');
		const out = document.getElementById('ask-answer');
		const show = (question) => {
			const n = find(question);
			out.replaceChildren(...(n
				? [el('h3', { textContent: n.t }), el('p', { textContent: n.a }), el('a', { href: n.l[1], textContent: n.l[0] })]
				: [el('h3', { textContent: 'That isn\'t covered here' }), el('p', { textContent: 'Try asking about AI, SAP, leadership or a company I\'ve worked for. Or ask me directly.' }), el('a', { href: 'contactMe.html', textContent: 'Contact me' })]));
		};
		form.addEventListener('submit', (e) => { e.preventDefault(); if (input.value.trim()) show(input.value); });
		document.querySelectorAll('[data-ask]').forEach((b) => b.addEventListener('click', () => {
			input.value = b.textContent;
			show(b.textContent);
		}));
	}
	window.askPortfolio = find;
}
