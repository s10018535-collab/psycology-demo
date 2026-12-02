// ================= MindLab — script.js =================

// ---------- Mobile Navigation ----------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('show'))
);

// ---------- Scroll Reveal for Cards ----------
const cards = document.querySelectorAll('.card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
cards.forEach((card, i) => {
  card.style.transitionDelay = `${(i % 3) * 0.12}s`; // stagger effect
  revealObserver.observe(card);
});

// ---------- Big Five Trait Sliders ----------
const traitDescriptions = {
  openness: {
    low: 'Practical, conventional, and grounded in the here and now.',
    mid: 'Balanced between curiosity and practicality.',
    high: 'Highly imaginative, curious, and open to new experiences and ideas.'
  },
  conscientiousness: {
    low: 'Spontaneous and flexible — sometimes disorganized.',
    mid: 'A mix of spontaneity and discipline.',
    high: 'Organized, disciplined, and goal-driven. You plan before you act.'
  },
  extraversion: {
    low: 'Reserved and reflective — you recharge in solitude.',
    mid: 'Comfortable in both solitude and crowds.',
    high: 'Energetic and outgoing — you draw energy from social interaction.'
  },
  agreeableness: {
    low: 'Competitive and direct — you prioritize logic over harmony.',
    mid: 'A blend of warmth and healthy skepticism.',
    high: 'Compassionate and cooperative — you value harmony and trust.'
  },
  neuroticism: {
    low: 'Calm and emotionally stable under pressure.',
    mid: 'Average emotional sensitivity.',
    high: 'Highly emotionally sensitive — you feel things deeply and intensely.'
  }
};

document.querySelectorAll('.trait input[type="range"]').forEach(slider => {
  const update = () => {
    const trait = slider.dataset.trait;
    const val = slider.value;
    const level = val < 34 ? 'low' : val > 66 ? 'high' : 'mid';
    document.getElementById(`val-${trait}`).textContent = `${val}%`;
    document.getElementById(`desc-${trait}`).textContent = traitDescriptions[trait][level];
    slider.style.background =
      `linear-gradient(to right, var(--primary) ${val}%, #3a3947 ${val}%)`;
  };
  slider.addEventListener('input', update);
  update();
});

// ---------- Cognitive Biases (Accordion) ----------
const biases = [
  { name: 'Confirmation Bias', desc: 'We seek out information that confirms what we already believe and ignore the rest. <strong>Example:</strong> Only reading news sources that agree with your politics.' },
  { name: 'Dunning–Kruger Effect', desc: 'People with little knowledge overestimate their ability, while experts underestimate theirs. <strong>Origin:</strong> David Dunning & Justin Kruger, 1999.' },
  { name: 'Anchoring Bias', desc: 'The first number or idea we hear becomes an "anchor" that distorts all later judgments. <strong>Example:</strong> A high initial price makes a discount feel like a deal.' },
  { name: 'Availability Heuristic', desc: 'We judge how common something is by how easily examples come to mind. <strong>Example:</strong> Fear of plane crashes after seeing one on the news.' },
  { name: 'Hindsight Bias', desc: '"I knew it all along." After an event happens, we believe we predicted it — which distorts learning from the past.' },
  { name: 'Sunk Cost Fallacy', desc: 'We keep investing in something because we have already invested, even when walking away is the smarter choice. <strong>Example:</strong> Finishing a terrible movie because you paid for the ticket.' },
  { name: 'Fundamental Attribution Error', desc: 'We blame others\' behavior on their character but excuse our own as situational. <strong>Example:</strong> "He cut me off because he\'s rude; I cut someone off because I was late."' },
  { name: 'Halo Effect', desc: 'One positive trait colors our entire perception of a person. <strong>Example:</strong> Assuming attractive people are also kind and intelligent.' }
];

const biasList = document.getElementById('biasList');
biases.forEach(b => {
  const item = document.createElement('div');
  item.className = 'bias-item';
  item.innerHTML = `
    <button class="bias-header">${b.name}<span class="arrow">&#9660;</span></button>
    <div class="bias-body"><p>${b.desc}</p></div>`;
  const header = item.querySelector('.bias-header');
  const body = item.querySelector('.bias-body');
  header.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all others
    document.querySelectorAll('.bias-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.bias-body').style.maxHeight = '0';
    });
    if (!isOpen) {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
  biasList.appendChild(item);
});

// ---------- Quote Carousel ----------
const quotes = [
  { text: '"Until you make the unconscious conscious, it will direct your life and you will call it fate."', author: '— Carl Jung' },
  { text: '"The greatest discovery of my generation is that a human being can alter his life by altering his attitudes."', author: '— William James' },
  { text: '"We are what we repeatedly do. Excellence, then, is not an act, but a habit."', author: '— Will Durant (after Aristotle)' },
  { text: '"The curious paradox is that when I accept myself just as I am, then I can change."', author: '— Carl Rogers' },
  { text: '"A man should learn to detect and watch that gleam of light which flashes across his mind from within."', author: '— Ralph Waldo Emerson' },
  { text: '"Everything can be taken from a man but one thing: the last of the human freedoms — to choose one\'s attitude in any given set of circumstances."', author: '— Viktor Frankl, Man\'s Search for Meaning' },
  { text: '"The mind is not a vessel to be filled, but a fire to be kindled."', author: '— Plutarch' },
  { text: '"He who has a why to live can bear almost any how."', author: '— Friedrich Nietzsche' }
];

let quoteIndex = 0;
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');

function showQuote(i) {
  quoteText.style.opacity = 0;
  setTimeout(() => {
    quoteIndex = (i + quotes.length) % quotes.length;
    quoteText.textContent = quotes[quoteIndex].text;
    quoteAuthor.textContent = quotes[quoteIndex].author;
    quoteText.style.opacity = 1;
  }, 350);
}
document.getElementById('prevQuote').addEventListener('click', () => showQuote(quoteIndex - 1));
document.getElementById('nextQuote').addEventListener('click', () => showQuote(quoteIndex + 1));
showQuote(0);
setInterval(() => showQuote(quoteIndex + 1), 9000); // auto-advance

// ---------- Personality Quiz ----------
const quizQuestions = [
  { q: 'You have a free weekend. You would rather...', a: [
      { text: 'Go to a party or meet new people', type: 'E' },
      { text: 'Stay home with a book or close friends', type: 'I' } ] },
  { q: 'When solving a problem, you trust...', a: [
      { text: 'Logic, facts, and data', type: 'T' },
      { text: 'Gut feeling and personal values', type: 'F' } ] },
  { q: 'You prefer your life to be...', a: [
      { text: 'Planned, structured, and organized', type: 'J' },
      { text: 'Spontaneous and flexible', type: 'P' } ] },
  { q: 'When learning something new, you focus on...', a: [
      { text: 'Concrete details and real examples', type: 'S' },
      { text: 'Big ideas and future possibilities', type: 'N' } ] },
  { q: 'In a disagreement, you usually...', a: [
      { text: 'Argue your point directly and honestly', type: 'T' },
      { text: 'Prioritize keeping the peace', type: 'F' } ] },
  { q: 'Your energy comes mostly from...', a: [
      { text: 'The outer world — people and activity', type: 'E' },
      { text: 'The inner world — thoughts and reflection', type: 'I' } ] },
  { q: 'Deadlines make you feel...', a: [
      { text: 'Comfortable — you finish early', type: 'J' },
      { text: 'Motivated — you work best under pressure', type: 'P' } ] },
  { q: 'You are more drawn to...', a: [
      { text: 'What is practical and proven', type: 'S' },
      { text: 'What is imaginative and untested', type: 'N' } ] }
];

const results = {
  'INTJ': { title: 'The Architect', desc: 'Strategic, independent, and driven by big-picture visions. You see patterns others miss and value competence above all.' },
  'INTP': { title: 'The Logician', desc: 'A relentless seeker of truth and understanding. You love theory, analysis, and solving abstract puzzles.' },
  'ENTJ': { title: 'The Commander', desc: 'Bold and decisive, you naturally take charge. Efficiency and achievement fuel your fire.' },
  'ENTP': { title: 'The Debater', desc: 'Quick-witted and curious, you love intellectual sparring and generating endless ideas.' },
  'INFJ': { title: 'The Advocate', desc: 'Quietly visionary, you combine deep empathy with a strong sense of purpose. You want meaning in everything.' },
  'INFP': { title: 'The Mediator', desc: 'Idealistic and deeply feeling, you are guided by your values and see the good in everyone.' },
  'ENFJ': { title: 'The Protagonist', desc: 'Charismatic and warm, you inspire others and feel responsible for their growth.' },
  'ENFP': { title: 'The Campaigner', desc: 'Enthusiastic and free-spirited, you chase possibilities and connect with people effortlessly.' },
  'ISTJ': { title: 'The Logistician', desc: 'Reliable and thorough, you honor tradition and do things the right way, every time.' },
  'ISFJ': { title: 'The Defender', desc: 'Humble and devoted, you protect the people you love through quiet, consistent care.' },
  'ESTJ': { title: 'The Executive', desc: 'Organized and direct, you bring order to chaos and expect the same dedication from others.' },
  'ESFJ': { title: 'The Consul', desc: 'Caring and social, you create harmony and make sure everyone feels included.' },
  'ISTP': { title: 'The Virtuoso', desc: 'Cool-headed and hands-on, you master tools and systems through fearless experimentation.' },
  'ISFP': { title: 'The Adventurer', desc: 'Gentle and artistic, you live in the moment and express yourself through action, not words.' },
  'ESTP': { title: 'The Entrepreneur', desc: 'Bold and perceptive, you thrive on action, risk, and solving problems in real time.' },
  'ESFP': { title: 'The Entertainer', desc: 'Spontaneous and joyful, you light up any room and live for the present moment.' }
};

let currentQuestion = 0;
const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
const quizBox = document.getElementById('quizBox');
const quizResult = document.getElementById('quizResult');

function renderQuestion() {
  const q = quizQuestions[currentQuestion];
  document.getElementById('quizProgress').textContent =
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  document.getElementById('quizQuestion').textContent = q.q;
  const optionsEl = document.getElementById('quizOptions');
  optionsEl.innerHTML = '';
  q.a.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt.text;
    btn.addEventListener('click', () => {
      scores[opt.type]++;
      currentQuestion++;
      if (currentQuestion < quizQuestions.length) renderQuestion();
      else showResult();
    });
    optionsEl.appendChild(btn);
  });
}

function showResult() {
  const type =
    (scores.E >= scores.I ? 'E' : 'I') +
    (scores.S >= scores.N ? 'S' : 'N') +
    (scores.T >= scores.F ? 'T' : 'F') +
    (scores.J >= scores.P ? 'J' : 'P');
  const r = results[type];
  document.getElementById('resultTitle').textContent = `${type} — ${r.title}`;
  document.getElementById('resultDesc').textContent = r.desc;
  quizBox.classList.add('hidden');
  quizResult.classList.remove('hidden');
}

document.getElementById('retakeBtn').addEventListener('click', () => {
  currentQuestion = 0;
  Object.keys(scores).forEach(k => scores[k] = 0);
  quizResult.classList.add('hidden');
  quizBox.classList.remove('hidden');
  renderQuestion();
});

renderQuestion();

// ---------- Navbar shadow on scroll ----------
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 40 ? '0 5px 20px rgba(0,0,0,0.5)' : 'none';
});