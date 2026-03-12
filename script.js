const STORAGE_KEY = 'portfolio_data_v1';
const EDITOR_AUTH_KEY = 'portfolio_editor_auth_ok';
// Passcode hash for: 21731A0505
// Replace with your own SHA-256 hash before sharing publicly.
const EDITOR_PASSCODE_HASH = '1610c096946e6dc174c9d4e0db3fba36c2f14b8d3a4a83da91a29536887151f2';

const defaultData = {
  name: 'Baliboina Manikanta',
  roleTag: 'Fresher Software Developer',
  lead: 'I build clean and practical web applications with a strong focus on real-world impact, responsive UX, and maintainable code.',
  about: 'I am a motivated software developer at the beginning of my career, with hands-on project experience in full-stack web development. I enjoy solving practical problems, learning fast, and shipping meaningful features from idea to deployment.',
  openTo: 'Open to entry-level opportunities',
  email: 'manikanta1610598@gmail.com',
  phone: '+91 00000 00000',
  linkedin: 'http://www.linkedin.com/in/manikantayadavb',
  github: 'https://github.com/manikanta-baliboina',
  profilePic: '',
  profileAdjust: { zoom: 1, x: 50, y: 50 },
  skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Python', 'Django', 'REST APIs', 'Git & GitHub', 'Responsive Design', 'Problem Solving', 'Team Collaboration'],
  projects: [
    {
      title: 'AgroConnect Platform',
      description: 'A practical agriculture-focused web platform built and deployed with a frontend and backend architecture.',
      meta: 'Full Stack Web Project',
      link: 'https://agroconnect-frontend-gamma.vercel.app/',
      image: ''
    },
    {
      title: 'Realtime Chat App',
      description: 'A real-time messaging application with authentication flow and an interactive chat experience.',
      meta: 'Real-Time Communication Project',
      link: 'https://realtime-chat-app-beta-flax.vercel.app/login',
      image: ''
    },
    {
      title: 'Chat App Source Code',
      description: 'Source repository showcasing architecture, implementation, and iterative development workflow.',
      meta: 'GitHub Repository',
      link: 'https://github.com/manikanta-baliboina/realtime-chat-app',
      image: ''
    }
  ]
};

let data = loadData();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const reveals = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('main section[id]');

const year = document.getElementById('year');
const heroName = document.getElementById('heroName');
const heroRoleTag = document.getElementById('heroRoleTag');
const heroLead = document.getElementById('heroLead');
const aboutText = document.getElementById('aboutText');
const openToText = document.getElementById('openToText');
const emailLink = document.getElementById('emailLink');
const phoneLink = document.getElementById('phoneLink');
const linkedinLink = document.getElementById('linkedinLink');
const githubLink = document.getElementById('githubLink');
const contactEmail = document.getElementById('contactEmail');
const contactPhone = document.getElementById('contactPhone');
const contactGithub = document.getElementById('contactGithub');
const contactLinkedin = document.getElementById('contactLinkedin');
const profileImage = document.getElementById('profileImage');
const profileFallback = document.getElementById('profileFallback');
const skillsList = document.getElementById('skillsList');
const projectsList = document.getElementById('projectsList');

const openEditorBtn = document.getElementById('openEditor');
const closeEditorBtn = document.getElementById('closeEditor');
const editorModal = document.getElementById('editorModal');
const saveChangesBtn = document.getElementById('saveChanges');
const resetDataBtn = document.getElementById('resetData');
const lockEditorBtn = document.getElementById('lockEditor');

const inputName = document.getElementById('inputName');
const inputRoleTag = document.getElementById('inputRoleTag');
const inputOpenTo = document.getElementById('inputOpenTo');
const inputEmail = document.getElementById('inputEmail');
const inputPhone = document.getElementById('inputPhone');
const inputLinkedin = document.getElementById('inputLinkedin');
const inputGithub = document.getElementById('inputGithub');
const inputLead = document.getElementById('inputLead');
const inputAbout = document.getElementById('inputAbout');
const inputProfilePic = document.getElementById('inputProfilePic');
const inputProfileZoom = document.getElementById('inputProfileZoom');
const inputProfileX = document.getElementById('inputProfileX');
const inputProfileY = document.getElementById('inputProfileY');

const newSkill = document.getElementById('newSkill');
const addSkillBtn = document.getElementById('addSkill');
const editorSkills = document.getElementById('editorSkills');

const projectTitle = document.getElementById('projectTitle');
const projectMeta = document.getElementById('projectMeta');
const projectLink = document.getElementById('projectLink');
const projectDesc = document.getElementById('projectDesc');
const projectImage = document.getElementById('projectImage');
const addProjectBtn = document.getElementById('addProject');
const editorProjects = document.getElementById('editorProjects');

let pendingProjectImage = '';

if (year) {
  year.textContent = new Date().getFullYear();
}

renderPortfolio();

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealOnScroll.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => revealOnScroll.observe(el));

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);

openEditorBtn?.addEventListener('click', async () => {
  const hasAccess = await ensureEditorAccess();
  if (!hasAccess) return;
  populateEditor();
  editorModal.classList.remove('hidden');
  editorModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});

closeEditorBtn?.addEventListener('click', closeEditor);
editorModal?.addEventListener('click', (event) => {
  if (event.target === editorModal) {
    closeEditor();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !editorModal.classList.contains('hidden')) {
    closeEditor();
  }
});

saveChangesBtn?.addEventListener('click', () => {
  data.name = valueOrFallback(inputName.value, defaultData.name);
  data.roleTag = valueOrFallback(inputRoleTag.value, defaultData.roleTag);
  data.openTo = valueOrFallback(inputOpenTo.value, defaultData.openTo);
  data.email = valueOrFallback(inputEmail.value, defaultData.email);
  data.phone = valueOrFallback(inputPhone.value, defaultData.phone);
  data.linkedin = valueOrFallback(inputLinkedin.value, defaultData.linkedin);
  data.github = valueOrFallback(inputGithub.value, defaultData.github);
  data.lead = valueOrFallback(inputLead.value, defaultData.lead);
  data.about = valueOrFallback(inputAbout.value, defaultData.about);

  saveData();
  renderPortfolio();
  closeEditor();
});

resetDataBtn?.addEventListener('click', () => {
  data = structuredClone(defaultData);
  saveData();
  renderPortfolio();
  populateEditor();
});

lockEditorBtn?.addEventListener('click', () => {
  sessionStorage.removeItem(EDITOR_AUTH_KEY);
  closeEditor();
});

inputProfilePic?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  data.profilePic = await fileToDataURL(file);
  saveData();
  renderPortfolio();
});

[inputProfileZoom, inputProfileX, inputProfileY].forEach((input) => {
  input?.addEventListener('input', () => {
    data.profileAdjust = {
      zoom: Number(inputProfileZoom.value || 1),
      x: Number(inputProfileX.value || 50),
      y: Number(inputProfileY.value || 50)
    };
    saveData();
    renderPortfolio();
  });
});

addSkillBtn?.addEventListener('click', () => {
  const skill = newSkill.value.trim();
  if (!skill) return;

  data.skills.push(skill);
  newSkill.value = '';
  saveData();
  renderPortfolio();
  renderEditorSkills();
});

addProjectBtn?.addEventListener('click', () => {
  const title = projectTitle.value.trim();
  const description = projectDesc.value.trim();
  const meta = projectMeta.value.trim();
  const link = projectLink.value.trim();

  if (!title || !description || !meta || !link) {
    alert('Please fill title, description, meta, and URL.');
    return;
  }

  data.projects.push({
    title,
    description,
    meta,
    link,
    image: pendingProjectImage
  });

  projectTitle.value = '';
  projectDesc.value = '';
  projectMeta.value = '';
  projectLink.value = '';
  projectImage.value = '';
  pendingProjectImage = '';

  saveData();
  renderPortfolio();
  renderEditorProjects();
});

projectImage?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  pendingProjectImage = await fileToDataURL(file);
});

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultData);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultData),
      ...parsed,
      profileAdjust: {
        ...structuredClone(defaultData.profileAdjust),
        ...(parsed.profileAdjust || {})
      },
      skills: Array.isArray(parsed.skills) ? parsed.skills : structuredClone(defaultData.skills),
      projects: Array.isArray(parsed.projects) ? parsed.projects : structuredClone(defaultData.projects)
    };
  } catch {
    return structuredClone(defaultData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderPortfolio() {
  heroName.textContent = data.name;
  heroRoleTag.textContent = data.roleTag;
  heroLead.textContent = data.lead;
  aboutText.textContent = data.about;
  openToText.textContent = data.openTo;

  emailLink.href = `mailto:${data.email}`;
  emailLink.textContent = data.email;

  phoneLink.href = `tel:${phoneToTelHref(data.phone)}`;
  phoneLink.textContent = data.phone;

  linkedinLink.href = data.linkedin;
  linkedinLink.textContent = cleanLinkText(data.linkedin);

  githubLink.href = data.github;
  githubLink.textContent = cleanLinkText(data.github);

  contactEmail.href = `mailto:${data.email}`;
  contactEmail.textContent = data.email;

  contactPhone.href = `tel:${phoneToTelHref(data.phone)}`;
  contactPhone.textContent = data.phone;

  contactGithub.href = data.github;
  contactGithub.textContent = cleanLinkText(data.github);

  contactLinkedin.href = data.linkedin;
  contactLinkedin.textContent = cleanLinkText(data.linkedin);

  setProfileImage(data.profilePic, data.name, data.profileAdjust);

  skillsList.innerHTML = data.skills.map((skill) => `<span>${escapeHTML(skill)}</span>`).join('');

  projectsList.innerHTML = data.projects
    .map((project) => {
      const imageMarkup = project.image ? `<img class="project-image" src="${project.image}" alt="${escapeHTML(project.title)}" />` : '';
      return `
        <article class="card">
          ${imageMarkup}
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>
          <p class="meta">${escapeHTML(project.meta)}</p>
          <a href="${escapeAttr(project.link)}" target="_blank" rel="noreferrer">View Project</a>
        </article>
      `;
    })
    .join('');
}

function setProfileImage(imageData, name, adjust) {
  const initials = (name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  profileFallback.textContent = initials || 'U';

  if (imageData) {
    profileImage.src = imageData;
    profileImage.style.objectPosition = `${Number(adjust?.x ?? 50)}% ${Number(adjust?.y ?? 50)}%`;
    profileImage.style.transform = `scale(${Number(adjust?.zoom ?? 1)})`;
    profileImage.classList.remove('hidden');
    profileFallback.classList.add('hidden');
  } else {
    profileImage.classList.add('hidden');
    profileFallback.classList.remove('hidden');
  }
}

function populateEditor() {
  inputName.value = data.name;
  inputRoleTag.value = data.roleTag;
  inputOpenTo.value = data.openTo;
  inputEmail.value = data.email;
  inputPhone.value = data.phone;
  inputLinkedin.value = data.linkedin;
  inputGithub.value = data.github;
  inputLead.value = data.lead;
  inputAbout.value = data.about;
  inputProfilePic.value = '';
  inputProfileZoom.value = String(data.profileAdjust?.zoom ?? 1);
  inputProfileX.value = String(data.profileAdjust?.x ?? 50);
  inputProfileY.value = String(data.profileAdjust?.y ?? 50);
  projectImage.value = '';
  pendingProjectImage = '';
  renderEditorSkills();
  renderEditorProjects();
}

function renderEditorSkills() {
  editorSkills.innerHTML = '';
  data.skills.forEach((skill, index) => {
    const item = document.createElement('div');
    item.className = 'editor-pill';
    item.innerHTML = `<span>${escapeHTML(skill)}</span><button type="button" data-index="${index}">x</button>`;
    editorSkills.appendChild(item);
  });

  editorSkills.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-index'));
      data.skills.splice(index, 1);
      saveData();
      renderPortfolio();
      renderEditorSkills();
    });
  });
}

function renderEditorProjects() {
  editorProjects.innerHTML = '';
  data.projects.forEach((project, index) => {
    const row = document.createElement('div');
    row.className = 'editor-project';
    row.innerHTML = `<span>${escapeHTML(project.title)}</span><button type="button" data-index="${index}">Delete</button>`;
    editorProjects.appendChild(row);
  });

  editorProjects.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-index'));
      data.projects.splice(index, 1);
      saveData();
      renderPortfolio();
      renderEditorProjects();
    });
  });
}

function closeEditor() {
  editorModal.classList.add('hidden');
  editorModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function valueOrFallback(value, fallback) {
  const normalized = value.trim();
  return normalized || fallback;
}

function cleanLinkText(url) {
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
}

function phoneToTelHref(phone) {
  return String(phone).replace(/[^\d+]/g, '');
}

async function ensureEditorAccess() {
  if (sessionStorage.getItem(EDITOR_AUTH_KEY) === '1') {
    return true;
  }

  const passcode = window.prompt('Enter admin passcode to edit portfolio:');
  if (!passcode) return false;

  const inputHash = await sha256(passcode);
  if (inputHash === EDITOR_PASSCODE_HASH) {
    sessionStorage.setItem(EDITOR_AUTH_KEY, '1');
    return true;
  }

  alert('Incorrect passcode.');
  return false;
}

async function sha256(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function setActiveNav() {
  let current = 'home';

  sections.forEach((section) => {
    const top = window.scrollY;
    const offset = section.offsetTop - 130;
    const height = section.offsetHeight;

    if (top >= offset && top < offset + height) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', isActive);
  });
}

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(value) {
  return escapeHTML(value);
}
