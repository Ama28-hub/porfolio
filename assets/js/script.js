// File: assets/js/script.js

// 1. Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const menu    = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});

// 2. Language dropdown toggle
const langBtn     = document.getElementById('lang-btn');
const langMenu    = document.getElementById('lang-menu');
const langCurrent = document.getElementById('lang-current');
langBtn.addEventListener('click', () => {
  langMenu.classList.toggle('show');
});

// 3. Translations dictionary
const translations = {
  fr: {
    // Nav
    'nav.about':        'À propos',
    'nav.skills':       'Compétences',
    'nav.experience':   'Expériences',
    'nav.education':    'Formation',
    'nav.technologies': 'Technos & Outils',
    'nav.contact':      'Contact',
    // Hero
    'hero.subtitle':    'Étudiante en Informatique de Gestion – Passionnée par le développement et la modélisation de données',
    // À propos
    'section.about.title':   'À propos de moi',
    'section.about.content': 'Je suis Adou Ama, étudiante en Informatique de Gestion à IPESPS-Henri La Fontaine (Mons). Motivée, rigoureuse et dotée d’un excellent esprit d’équipe, je souhaite apporter mon dynamisme et ma proactivité dans des projets informatiques stimulants.',
    // Compétences
    'section.skills.title': 'Compétences',
    'skill.web':             'Web',
    'skill.programming':    'Programmation & Algorithmique',
    'skill.database':       'Bases de données',
    'skill.analysis':       'Analyse & Conception de Projets',
    'skill.management':     'Gestion de Projets',
    'skill.english':        'Anglais (intermédiaire)',
    'skill.others':         'Autres',
    // Expériences
    'section.experience.title': 'Expériences Professionnelles',
    'exp1.title':           'Assistante de rédaction | Université Virtuelle de Côte d’Ivoire',
    'exp1.date':            '2019 – 2021',
    'exp1.desc':            'Rédaction et relecture de contenus, gestion de la communication interne et externe.',
    'exp3.title':           'Employée Polyvalente | Autogrill Brussels Airport Zaventem',
    'exp3.date':            '2024',
    'exp3.desc':            'Service client, gestion de la caisse, adaptabilité.',
    // Formation
    'section.education.title': 'Formation',
    'edu1':                 'Bachelier en Informatique de Gestion – IPESPS Henri La Fontaine, Mons (en cours)',
    'edu2':                 'Licence en Informatique et Sciences du Numérique – Université Virtuelle de Côte d’Ivoire, Abidjan (01/2018 – 07/2021)',
    // Projets
    'section.projects.title':   'Projets personnels',
    // Contact
    'section.contact.title': 'Contact',
    'contact.email':        'Email : adouamalaetitiacarmelle@gmail.com',
    'contact.phone':        'Téléphone : +32 455 13 32 74',
    'contact.address':      'Adresse : Rue du Centenaire, 7300 Boussu',
    'contact.download':     'Télécharger mon CV'
  },
  en: {
    'nav.about':        'About',
    'nav.skills':       'Skills',
    'nav.experience':   'Experience',
    'nav.education':    'Education',
    'nav.technologies': 'Technologies & Tools',
    'nav.contact':      'Contact',
    'hero.subtitle':    'Bachelor’s student in Management IT – Passionate about development and data modeling',
    'section.about.title':   'About Me',
    'section.about.content': 'I am Adou Ama, a Bachelor’s student in Management IT at IPESPS Henri La Fontaine (Mons). Motivated, meticulous, and a team player, I aim to bring my dynamism and proactivity to exciting IT projects.',
    'section.skills.title': 'Skills',
    'skill.web':             'Web Development',
    'skill.programming':    'Programming & Algorithms',
    'skill.database':       'Databases',
    'skill.analysis':       'Systems Analysis & Design',
    'skill.management':     'Project Management',
    'skill.english':        'English (Intermediate)',
    'skill.others':         'Others',
    'section.experience.title': 'Professional Experience',
    'exp1.title':           'Editorial Assistant | Virtual University of Côte d’Ivoire',
    'exp1.date':            '2019 – 2021',
    'exp1.desc':            'Writing and proofreading content, managing internal and external communications.',
    'exp3.title':           'Multi-task Employee | Autogrill Brussels Airport Zaventem',
    'exp3.date':            '2024',
    'exp3.desc':            'Customer service, cashier management, adaptability.',
    'section.education.title': 'Education',
    'edu1':                 'Bachelor in Management IT – IPESPS Henri La Fontaine, Mons (ongoing)',
    'edu2':                 'Bachelor’s Degree in Computer Science and Digital Sciences – Virtual University of Côte d’Ivoire, Abidjan (01/2018 – 07/2021)',
    'section.projects.title':   'Personal Projects',
    'section.contact.title': 'Contact',
    'contact.email':        'Email: adouamalaetitiacarmelle@gmail.com',
    'contact.phone':        'Phone: +32 455 13 32 74',
    'contact.address':      'Address: Rue du Centenaire, 7300 Boussu',
    'contact.download':     'Download my CV'
  },
  nl: {
    'nav.about':        'Over',
    'nav.skills':       'Vaardigheden',
    'nav.experience':   'Ervaring',
    'nav.education':    'Opleiding',
    'nav.technologies': 'Technologie & Tools',
    'nav.contact':      'Contact',
    'hero.subtitle':    'Bachelorstudent Management IT – Gepassioneerd door ontwikkeling en datamodellering',
    'section.about.title':   'Over mij',
    'section.about.content': 'Ik ben Adou Ama, bachelorstudent Management IT aan IPESPS Henri La Fontaine (Mons). Gemotiveerd, nauwkeurig en een teamspeler, ik breng graag mijn dynamiek en proactiviteit in boeiende IT-projecten.',
    'section.skills.title': 'Vaardigheden',
    'skill.web':             'Webontwikkeling',
    'skill.programming':    'Programmeren & Algoritmen',
    'skill.database':       'Databases',
    'skill.analysis':       'Systeemanalyse & -ontwerp',
    'skill.management':     'Projectmanagement',
    'skill.english':        'Engels (intermediair)',
    'skill.others':         'Overigen',
    'section.experience.title': 'Professionele Ervaring',
    'exp1.title':           'Redacte-assistente | Virtuele Universiteit van Ivoorkust',
    'exp1.date':            '2019 – 2021',
    'exp1.desc':            'Schrijven en proeflezen van inhoud, beheren van interne en externe communicatie.',
    'exp3.title':           'Allround Medewerker | Autogrill Brussels Airport Zaventem',
    'exp3.date':            '2024',
    'exp3.desc':            'Klantenservice, kassa beheer, aanpassingsvermogen.',
    'section.education.title': 'Opleiding',
    'edu1':                 'Bachelor Management IT – IPESPS Henri La Fontaine, Mons (lopend)',
    'edu2':                 'Bachelor in Computerwetenschappen en Digitale Wetenschappen – Virtuele Universiteit van Ivoorkust, Abidjan (01/2018 – 07/2021)',
    'section.projects.title':   'Persoonlijke projecten',
    'section.contact.title': 'Contact',
    'contact.email':        'E-mail: adouamalaetitiacarmelle@gmail.com',
    'contact.phone':        'Telefoon: +32 455 13 32 74',
    'contact.address':      'Adres: Rue du Centenaire, 7300 Boussu',
    'contact.download':     'Download mijn CV'
  }
};

// 4. Handle language selection
const langButtons = document.querySelectorAll('.lang-select');
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    setLanguage(lang);
    langMenu.classList.remove('show');
  });
});

// 5. Apply translations
function setLanguage(lang) {
  console.log("Changement de langue :", lang);
  Object.entries(translations[lang]).forEach(([key, text]) => {
    document.querySelectorAll(`[data-i18n='${key}']`).forEach(el => {
      el.innerHTML = text;
    });
  });
  langCurrent.innerText = lang.toUpperCase();
  localStorage.setItem('lang', lang);
}

// 6. Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(localStorage.getItem('lang') || 'fr');
});
