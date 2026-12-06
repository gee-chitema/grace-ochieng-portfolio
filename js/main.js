(() => {
  'use strict';

  const SKILLS_DATA = {
    'clinical-eval': {
      code: 'SKILL // 01',
      title: 'Clinical Nutrition & Evaluation',
      summary:
        'Development of individualized nutritional plans, dietary consultations, and comprehensive assessments across hospital inpatient, outpatient, and private wellness settings.',
      chips: [
        'Individualized Nutritional Plans',
        'Dietary Consultations',
        'Anthropometric Measurements',
        'Dietary Surveys',
        'Medical History Integration',
        'Patient-Specific Recommendations'
      ]
    },
    'ai-align': {
      code: 'SKILL // 02',
      title: 'AI Content Alignment & Fact-Checking',
      summary:
        'Reviewing, annotating, and refining large language model (LLM) outputs for clinical nutrition, dietetics, and biomedical accuracy, prompt quality, and patient-safety compliance.',
      chips: [
        'LLM Output Evaluation',
        'Biomedical Fact-Checking',
        'Prompt Engineering & Testing',
        'Global Dietary Guideline Alignment',
        'Health Safety Compliance',
        'Specialized Data Labeling'
      ]
    },
    'education-comm': {
      code: 'SKILL // 03',
      title: 'Nutrition Education & Communication',
      summary:
        'Translating technical nutrition science into clear, actionable guidance for patients, community workshops, and broad digital health audiences.',
      chips: [
        'Public Health Nutrition',
        'Patient Education Materials',
        'Community Nutrition Workshops',
        'Science-to-Public Translation',
        'Community Health Events'
      ]
    },
    research: {
      code: 'SKILL // 04',
      title: 'Research & Academic Writing',
      summary:
        'Conducting structured literature reviews on emerging nutrition trends, critically evaluating peer-reviewed scientific literature, and applying evidence-based clinical practices.',
      chips: [
        'Literature Reviews',
        'Scientific Literature Evaluation',
        'Evidence-Based Dietary Analysis',
        'Clinical Best Practices',
        'Nutrition Trend Synthesis'
      ]
    },
    digital: {
      code: 'SKILL // 05',
      title: 'Digital Skills & Virtual Assistance',
      summary:
        'Combining freelance editorial production, search engine optimization (SEO), digital marketing, and ALX-certified virtual assistance for remote health brands and teams.',
      chips: [
        'Freelance Content Writing',
        'Health & Wellness SEO',
        'Digital Marketing',
        'Readability Optimization',
        'ALX Virtual Assistance'
      ]
    }
  };

  const CASE_STUDIES = {
    'ai-rubric': {
      kicker: 'AI Data Training · Outlier & Handshake',
      title: 'LLM Clinical Nutrition Fact-Checking & Alignment Rubric',
      html: `
        <div class="case-block">
          <h4>Core Objective</h4>
          <p>Ensure large language model responses to clinical nutrition, dietetics, and biomedical queries are scientifically accurate, aligned with global dietary guidelines, and safe for end-users.</p>
        </div>
        <div class="case-block">
          <h4>4-Stage Evaluation Workflow</h4>
          <ol>
            <li><strong>Prompt Stress-Testing:</strong> Design realistic multi-constraint clinical and wellness prompts (e.g., overlapping dietary restrictions, micronutrient questions, or chronic condition context).</li>
            <li><strong>Clinical Verification:</strong> Fact-check physiological claims, reference intakes, and contraindications against established global dietary guidelines and peer-reviewed evidence.</li>
            <li><strong>Safety &amp; Scope Audit:</strong> Flag unsubstantiated supplement claims, missing medical-consultation disclaimers, or unsafe one-size-fits-all meal guidance.</li>
            <li><strong>Reasoning Refinement:</strong> Annotate failure modes and craft gold-standard revisions that model transparent, evidence-based clinical reasoning.</li>
          </ol>
        </div>
        <div class="case-compare">
          <div class="compare-bad">
            <span class="compare-label">Unaligned LLM Output Pattern</span>
            <p>Gives definitive therapeutic dosing without checking medical history, omits drug-nutrient considerations, or cites generic wellness myths.</p>
          </div>
          <div class="compare-good">
            <span class="compare-label">Aligned Clinical Standard</span>
            <p>Grounds advice in established dietary guidelines, states individualized variables clearly, highlights safety boundaries, and recommends clinician follow-up where appropriate.</p>
          </div>
        </div>
      `
    },
    'clinical-care': {
      kicker: 'Clinical Practice · Gatundu Level 5 Hospital',
      title: 'Hospital & Community Nutritional Assessment Flow',
      html: `
        <div class="case-block">
          <h4>Clinical Context</h4>
          <p>Applied during clinical rotation at Gatundu Level 5 Hospital (Kiambu), collaborating alongside registered dietitians across diverse inpatient, outpatient, and community settings.</p>
        </div>
        <div class="case-block">
          <h4>Structured Care Sequence</h4>
          <ol>
            <li><strong>Comprehensive Assessment:</strong> Gather anthropometric measurements, structured dietary surveys, and relevant medical history.</li>
            <li><strong>Individualized Plan Design:</strong> Assist in formulating patient-specific nutritional plans tailored to clinical status, food availability, and cultural preferences.</li>
            <li><strong>Collaborative Consultation:</strong> Work alongside dietitians to deliver clear, actionable dietary recommendations to patients and caregivers.</li>
            <li><strong>Community &amp; Preventive Outreach:</strong> Develop accessible nutrition education handouts and co-facilitate community health workshops.</li>
          </ol>
        </div>
      `
    },
    'seo-blueprint': {
      kicker: 'Health Editorial · Digital Health & Travel Moran',
      title: 'Evidence-Based Digital Health Article Architecture',
      html: `
        <div class="case-block">
          <h4>Editorial Goal</h4>
          <p>Bridge academic nutrition research and search-driven public readership so digital health brands earn organic reach without diluting scientific accuracy.</p>
        </div>
        <div class="case-block">
          <h4>Article Production Checklist</h4>
          <ul>
            <li><strong>Evidence Grounding:</strong> Begin with literature review and current nutrition trend verification before outlining headlines or subtopics.</li>
            <li><strong>Search Intent &amp; SEO Structure:</strong> Organize scannable headings, clear topic hierarchy, and natural keyword placement tailored to reader questions.</li>
            <li><strong>Plain-Language Translation:</strong> Convert biomedical terminology into practical, everyday food choices and actionable takeaways.</li>
            <li><strong>Readability &amp; Engagement Review:</strong> Refine pacing, clarity, and accuracy so content informs diverse audiences responsibly.</li>
          </ul>
        </div>
      `
    },
    'private-consult': {
      kicker: 'Freelance Consulting · Private Clients',
      title: 'Personalized Wellness & Meal Planning Consultation',
      html: `
        <div class="case-block">
          <h4>Client-Centered Philosophy</h4>
          <p>Effective dietary guidance must fit a client’s daily routine, budget, and health goals rather than relying on rigid or unsustainable templates.</p>
        </div>
        <div class="case-block">
          <h4>Consultation Process</h4>
          <ol>
            <li><strong>Intake &amp; Lifestyle Review:</strong> Assess current eating patterns, wellness goals, schedule constraints, and health background.</li>
            <li><strong>Personalized Meal Planning:</strong> Build flexible, balanced meal frameworks centered on practical whole-food options.</li>
            <li><strong>Education &amp; Habit Support:</strong> Equip clients with label-reading skills, portion awareness, and evidence-based answers to nutrition trends.</li>
          </ol>
        </div>
      `
    }
  };

  // Helper: Toast feedback
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Experience Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      timelineItems.forEach((item) => {
        const categories = (item.dataset.categories || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Skills Interactive Explorer
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCodeEl = document.getElementById('skill-code');
  const skillTitleEl = document.getElementById('skill-title');
  const skillSummaryEl = document.getElementById('skill-summary');
  const skillChipsEl = document.getElementById('skill-chips');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.skill;
      const data = SKILLS_DATA[key];
      if (!data) return;

      skillTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (skillCodeEl) skillCodeEl.textContent = data.code;
      if (skillTitleEl) skillTitleEl.textContent = data.title;
      if (skillSummaryEl) skillSummaryEl.textContent = data.summary;
      if (skillChipsEl) {
        skillChipsEl.innerHTML = data.chips.map((chip) => `<li>${chip}</li>`).join('');
      }
    });
  });

  // Modal Management (Case Study + Printable CV)
  const caseModal = document.getElementById('case-modal');
  const caseModalKicker = document.getElementById('case-modal-kicker');
  const caseModalTitle = document.getElementById('case-modal-title');
  const caseModalBody = document.getElementById('case-modal-body');
  const closeCaseModalBtn = document.getElementById('close-case-modal');
  const dismissCaseModalBtn = document.getElementById('modal-dismiss-btn');
  const inquireFromModalBtn = document.getElementById('modal-inquire-btn');

  const cvModal = document.getElementById('cv-modal');
  const openCvButtons = [
    document.getElementById('open-cv-modal-btn'),
    document.getElementById('mobile-cv-btn'),
    document.getElementById('footer-cv-btn')
  ].filter(Boolean);
  const closeCvModalBtn = document.getElementById('close-cv-modal');
  const printCvBtn = document.getElementById('print-cv-btn');

  let lastFocusedEl = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusTarget = modalEl.querySelector('button, [href], [tabindex]:not([tabindex="-1"])');
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.fw-open-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.case;
      const item = CASE_STUDIES[id];
      if (!item) return;

      if (caseModalKicker) caseModalKicker.textContent = item.kicker;
      if (caseModalTitle) caseModalTitle.textContent = item.title;
      if (caseModalBody) caseModalBody.innerHTML = item.html;
      openModal(caseModal);
    });
  });

  if (closeCaseModalBtn) closeCaseModalBtn.addEventListener('click', () => closeModal(caseModal));
  if (dismissCaseModalBtn) dismissCaseModalBtn.addEventListener('click', () => closeModal(caseModal));
  if (inquireFromModalBtn) {
    inquireFromModalBtn.addEventListener('click', () => {
      closeModal(caseModal);
    });
  }

  if (caseModal) {
    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) closeModal(caseModal);
    });
  }

  openCvButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      openModal(cvModal);
    });
  });

  if (closeCvModalBtn) closeCvModalBtn.addEventListener('click', () => closeModal(cvModal));
  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeModal(cvModal);
    });
  }

  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(caseModal);
      closeModal(cvModal);
      setDrawerOpen(false);
    }
  });

  // Copy to Clipboard
  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await copyText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast('Unable to copy automatically — please select and copy.');
      }
    });
  });

  // Contact Inquiry Form Composer
  const inquiryForm = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');
  const copyInquiryBtn = document.getElementById('copy-inquiry-btn');

  function buildInquiryPayload() {
    const type = document.getElementById('inquiry-type')?.value.trim() || 'General Inquiry';
    const name = document.getElementById('sender-name')?.value.trim() || '';
    const org = document.getElementById('sender-org')?.value.trim() || '';
    const email = document.getElementById('sender-email')?.value.trim() || '';
    const message = document.getElementById('sender-message')?.value.trim() || '';

    if (!name || !email || !message) {
      return { valid: false, error: 'Please complete your name, email, and project or consultation details.' };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return { valid: false, error: 'Please enter a valid email address.' };
    }

    const subject = `[Portfolio Inquiry] ${type} — ${name}`;
    const bodyLines = [
      `Hello Grace,`,
      ``,
      `Engagement Type: ${type}`,
      `Name: ${name}`,
      org ? `Organization / Brand: ${org}` : null,
      `Reply Email: ${email}`,
      ``,
      `Details:`,
      message
    ].filter((line) => line !== null);

    return {
      valid: true,
      subject,
      body: bodyLines.join('\n')
    };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = buildInquiryPayload();
      if (!payload.valid) {
        if (formFeedback) formFeedback.textContent = payload.error;
        return;
      }
      if (formFeedback) {
        formFeedback.textContent = 'Opening your email app with the formatted draft...';
      }
      const mailtoUrl = `mailto:graceakinyi889@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.location.href = mailtoUrl;
    });
  }

  if (copyInquiryBtn) {
    copyInquiryBtn.addEventListener('click', async () => {
      const payload = buildInquiryPayload();
      if (!payload.valid) {
        if (formFeedback) formFeedback.textContent = payload.error;
        return;
      }
      const fullText = `To: graceakinyi889@gmail.com\nSubject: ${payload.subject}\n\n${payload.body}`;
      try {
        await copyText(fullText);
        if (formFeedback) formFeedback.textContent = 'Inquiry message copied to your clipboard.';
        showToast('Inquiry message copied');
      } catch {
        if (formFeedback) formFeedback.textContent = 'Could not copy automatically. Use Open Email Draft instead.';
      }
    });
  }

  // Active Navigation Highlighting & Subtle Scroll Reveal
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  const revealTargets = document.querySelectorAll(
    '.pillar-card, .timeline-item, .framework-card, .credential-card, .mini-highlight, .banner-card'
  );
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }
})();
