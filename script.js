// Week 2 — project data is the single source of truth for the cards.
const projects = [
  {
    "title": "Cloud-Based Biometric Voting System with Real-Time Analysis Using Aadhaar Verification",
    "description": "A cloud-based biometric voting system designed to ensure secure and transparent elections using Aadhaar-based voter verification.",
    "category": "Web Development",
    "technologies": [
      "cloud",
      "Python",
      "Flask",
      "JavaScript"
    ],
    "repository": null
  },
  {
    "title": "Stock Market Analysis And Prediction",
    "description": "Developed a Stock Market Analysis and Prediction system using Machine Learning to analyze historical stock data, identify market trends, and predict future stock prices.",
    "category": "Machine Learning",
    "technologies": [
      "Python",
      "HTML",
      "Machine Learning",
      "Matplotlib"
    ],
    "repository": null
  },
  {
    "title": "Smart Wireless Earhook: A Wearable Bluetooth Design to Support Communication for Individuals with Speech Disorders",
    "description": "Smart Wireless Earhook is an AI-powered wearable Bluetooth device designed to support communication for individuals with speech disorders.",
    "category": "IoT & AI",
    "technologies": [
      "Python",
      "C/C++",
      "Embedded AI",
      "IoT"
    ],
    "repository": null
  }
];

// Mobile navigation: toggle, close on selection, Escape or outside click.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');
const desktop = window.matchMedia('(min-width: 801px)');
function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}
menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a') && !desktop.matches) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
desktop.addEventListener('change', () => setMenu(false));
document.documentElement.classList.add('js-enabled');
menuToggle.hidden = false;

// Dynamic project cards: use DOM methods, not hard-coded HTML cards.
const projectGrid = document.querySelector('#projects-grid');
const filters = document.querySelector('.project-filters');
const status = document.querySelector('#project-status');
const filterButtons = [...filters.querySelectorAll('button[data-category]')];

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function createProjectCard(project) {
  const card = element('article', 'project-card');
  card.dataset.category = project.category;
  card.append(element('h3', 'project-title', project.title));
  card.append(element('p', 'project-description', project.description));
  const techList = element('ul', 'project-tech-list');
  techList.setAttribute('aria-label', 'Technologies used');
  project.technologies.forEach(tech => techList.append(element('li', 'tech-tag', tech)));
  card.append(techList);
  const links = element('div', 'project-links');
  if (project.repository) {
    const link = element('a', 'project-link', 'GitHub Repository');
    link.href = project.repository;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    links.append(link);
  } else {
    const placeholder = element('span', 'project-link', 'GitHub Repository (Placeholder)');
    placeholder.setAttribute('aria-disabled', 'true');
    links.append(placeholder);
  }
  card.append(links);
  return card;
}
function renderProjects(category = 'All') {
  const visible = projects.filter(project => category === 'All' || project.category === category);
  projectGrid.replaceChildren(...visible.map(createProjectCard));
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
  status.textContent = `Showing ${visible.length} of ${projects.length} projects`;
  if (!visible.length) projectGrid.append(element('p', 'empty-state', 'No projects in this category yet.'));
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (button) renderProjects(button.dataset.category);
});
renderProjects();
filters.hidden = false;
