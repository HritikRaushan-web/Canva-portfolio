(() => {
  'use strict';

  const projects = [
    {
      category: 'Live Production • SaaS & AI',
      title: 'SaaS Product — AI & Business Automation Platform',
      image: 'assets/project-saas.jpg',
      alt: 'SaaS Product — AI & Business Automation Platform infographic',
      containColor: true,
      bullets: [
        'Built and shipped a SaaS platform with WhatsApp Business API automation, AI support chatbots, customer loyalty tools, and a central client dashboard.',
        'Implemented RESTful APIs, role-based access control, automated workflow triggers, and real-time MongoDB storage for shared team inboxes and broadcast campaigns.',
      ],
      stack: 'React.js, Tailwind CSS, Node.js, Express.js, MongoDB, AI/LLM Integration',
      liveUrl: 'https://sass.prestigeintelligence.in',
      githubUrl: 'https://github.com/HritikRaushan-web',
    },
    {
      category: 'Live Production • Generative AI',
      title: 'AI Google Reviews (Starloop) — AI-Assisted Review Drafting Platform',
      image: 'assets/project-starloop.jpg',
      alt: 'Smartphone showing 5-star review drafting app beside a QR stand and analytics laptop',
      bullets: [
        'Built an AI-assisted Google review app using generative AI and prompt engineering so customers scanning QR/NFC links can draft and edit authentic reviews in seconds.',
        'Created business dashboards to track review trends, reply to customer feedback with AI help, and manage multiple store locations from one view.',
      ],
      stack: 'React.js, Tailwind CSS, Node.js, Express.js, MongoDB, Generative AI APIs, Prompt Engineering',
      liveUrl: 'https://aireview.prestigeintelligence.in',
      githubUrl: 'https://github.com/HritikRaushan-web',
    },
    {
      category: 'Deployed on Vercel • NFC/QR App',
      title: 'Smart Stand (Person-to-Person) — Smart NFC/QR Engagement App',
      image: 'assets/project-nfc.jpg',
      alt: 'Matte-black NFC and QR smart display stand next to a smartphone digital profile card',
      bullets: [
        'Built and deployed a smart NFC/QR web app on Vercel that lets users share digital profiles and business links with a single tap or scan.',
        'Designed mobile-first React components with fast client-side routing so pages load smoothly on any phone browser.',
      ],
      stack: 'React.js, Tailwind CSS, Node.js, Express.js, Vercel',
      liveUrl: 'https://person-to-person.vercel.app',
      githubUrl: 'https://github.com/HritikRaushan-web',
    },
  ];

  /* Subtle skill progress bar reveal on scroll */
  const progressBars = document.querySelectorAll('.progress-fill');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window && progressBars.length > 0) {
    progressBars.forEach((bar) => bar.classList.add('is-pending'));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    progressBars.forEach((bar) => observer.observe(bar));
  }

  /* Project detail modal */
  const modal = document.getElementById('project-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalBullets = document.getElementById('modal-bullets');
  const modalStack = document.getElementById('modal-stack');
  const modalGithub = document.getElementById('modal-github');
  const modalLive = document.getElementById('modal-live');
  const workItems = document.querySelectorAll('.work-item');
  let lastFocusedElement = null;

  function openProjectModal(index) {
    const project = projects[index];
    if (!project || !modal) return;

    lastFocusedElement = document.activeElement;
    modalImage.src = project.image;
    modalImage.alt = project.alt;
    modalImage.className = project.containColor ? 'img-contain-color' : 'cover-img';
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;

    modalBullets.innerHTML = '';
    project.bullets.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalBullets.appendChild(li);
    });

    modalStack.textContent = project.stack;
    if (modalLive) modalLive.href = project.liveUrl;
    if (modalGithub) modalGithub.href = project.githubUrl;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  workItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      const idx = Number(item.dataset.project);
      openProjectModal(idx);
    });

    item.addEventListener('keydown', (event) => {
      if (event.target.closest('a')) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const idx = Number(item.dataset.project);
        openProjectModal(idx);
      }
    });
  });

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeProjectModal);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProjectModal();
  });

  /* Copy email toast on footer email click */
  const emailLink = document.getElementById('email-link');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  if (emailLink && toast) {
    emailLink.addEventListener('click', async () => {
      const address = emailLink.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(address);
          toast.hidden = false;
          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toast.hidden = true;
          }, 2600);
        } catch {
          /* Allow default mailto behavior quietly */
        }
      }
    });
  }
})();
