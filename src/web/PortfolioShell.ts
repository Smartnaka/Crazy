import {
  ABOUT_PARAGRAPHS,
  EXPERIENCE_TIMELINE,
  FEATURED_PROJECTS,
  PHILOSOPHY_PRINCIPLES,
  PROFILE,
  SKILL_CATEGORIES,
  TOPOLOGY_NODES,
} from '../data/portfolioData.ts';
import {iconSvg, type IconName} from '../icons.ts';
import type {ProjectItem, TopologyNode} from '../types.ts';

interface PortfolioShellCallbacks {
  onSelectTopologyNode: (nodeId: string) => void;
  onSimulateFlow: () => void;
  onEnterSpatialMode: () => Promise<void>;
  onExitSpatialMode: () => void;
}

const CATEGORY_ICONS: Record<string, IconName> = {
  backend: 'server',
  database: 'database',
  infrastructure: 'terminal',
  mobile: 'smartphone',
  payments: 'creditCard',
};

export class PortfolioShell {
  private readonly root: HTMLElement;
  private readonly callbacks: PortfolioShellCallbacks;
  private selectedNodeId = TOPOLOGY_NODES[0].id;
  private activeProject: ProjectItem | null = null;
  private flowTimer: number | null = null;

  constructor(root: HTMLElement, callbacks: PortfolioShellCallbacks) {
    this.root = root;
    this.callbacks = callbacks;
  }

  mount(): void {
    this.root.innerHTML = this.renderHtml();
    this.bindEvents();
    this.renderTopologyInspector(TOPOLOGY_NODES[0]);
  }

  setSpatialModeActive(active: boolean): void {
    document.body.classList.toggle('spatial-active', active);
    const webBtn = document.getElementById('mode-overview-btn');
    const xrBtn = document.getElementById('mode-spatial-btn');
    webBtn?.classList.toggle('active', !active);
    xrBtn?.classList.toggle('active', active);
  }

  syncSelectedNode(nodeId: string): void {
    const node = TOPOLOGY_NODES.find((item) => item.id === nodeId);
    if (!node) return;
    this.selectedNodeId = node.id;
    this.renderTopologyInspector(node);
  }

  private renderHtml(): string {
    return `
      <div class="spatial-hud" role="region" aria-label="Spatial mode controls">
        <button id="exit-spatial-btn" type="button" class="btn btn-secondary">
          ${iconSvg('x', 'icon-svg-sm')}
          <span>Return to Web Portfolio</span>
        </button>
        <span class="spatial-hud-hint">Click or drag spatial cards · Select nodes to inspect</span>
      </div>

      <div id="portfolio-shell" class="bg-grid-pattern">
        ${this.renderHeader()}
        <main>
          ${this.renderHero()}
          ${this.renderAbout()}
          ${this.renderSkills()}
          ${this.renderProjects()}
          ${this.renderPhilosophy()}
          ${this.renderExperience()}
          ${this.renderContact()}
        </main>
        ${this.renderFooter()}
      </div>

      ${this.renderProjectModal()}
    `;
  }

  private renderHeader(): string {
    return `
      <header class="site-header">
        <div class="container header-inner">
          <a href="#top" class="brand-wordmark">${PROFILE.name}</a>

          <nav class="primary-nav" aria-label="Primary navigation">
            <a href="#about" class="nav-link">About</a>
            <a href="#skills" class="nav-link">Skills</a>
            <a href="#projects" class="nav-link">Projects</a>
            <a href="#philosophy" class="nav-link">Philosophy</a>
            <a href="#experience" class="nav-link">Experience</a>
          </nav>

          <div class="header-actions">
            <a href="#contact" class="btn btn-primary">Let's Talk</a>
            <button
              id="mobile-menu-toggle"
              type="button"
              class="mobile-menu-btn"
              aria-expanded="false"
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
            >
              ${iconSvg('menu')}
            </button>
          </div>
        </div>

        <nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile navigation">
          <a href="#about" class="nav-link mobile-nav-link">About</a>
          <a href="#skills" class="nav-link mobile-nav-link">Skills</a>
          <a href="#projects" class="nav-link mobile-nav-link">Projects</a>
          <a href="#philosophy" class="nav-link mobile-nav-link">Philosophy</a>
          <a href="#experience" class="nav-link mobile-nav-link">Experience</a>
          <a href="#contact" class="nav-link mobile-nav-link">Contact</a>
        </nav>
      </header>
    `;
  }

  private renderHero(): string {
    return `
      <section id="top" class="hero-section">
        <div class="container">
          <div class="mode-bar">
            <div class="segmented-control" role="tablist" aria-label="Portfolio view mode">
              <button
                id="mode-overview-btn"
                type="button"
                role="tab"
                aria-selected="true"
                class="segmented-btn active"
              >
                ${iconSvg('terminal', 'icon-svg-sm')}
                <span>Editorial Overview</span>
              </button>
              <button
                id="mode-spatial-btn"
                type="button"
                role="tab"
                aria-selected="false"
                class="segmented-btn"
              >
                ${iconSvg('box', 'icon-svg-sm')}
                <span>Spatial XR View</span>
              </button>
            </div>
          </div>

          <div class="hero-grid">
            <div class="hero-left">
              <div class="identity-row">
                <div class="portrait-frame">
                  <img
                    src="${PROFILE.portrait}"
                    alt="Portrait of ${PROFILE.name}"
                    referrerpolicy="no-referrer"
                  />
                </div>
                <div class="identity-meta">
                  <h2 class="identity-name">${PROFILE.name}</h2>
                  <div class="identity-role">
                    <span>${PROFILE.title}</span>
                    <span aria-hidden="true">·</span>
                    <span>${PROFILE.location}</span>
                    <span aria-hidden="true">·</span>
                    <span class="availability-inline">
                      ${iconSvg('check', 'icon-svg-sm')}
                      <span>${PROFILE.availability}</span>
                    </span>
                  </div>
                </div>
              </div>

              <h1 class="hero-headline">
                I build backend systems, ${iconSvg('layers', 'icon-svg-inline')} APIs and financial infrastructure that solve real-world problems.
              </h1>

              <p class="hero-supporting">
                ${PROFILE.supporting}
              </p>

              <div class="hero-cta-row">
                <a href="#projects" class="btn btn-accent">
                  <span>View Projects</span>
                  ${iconSvg('arrowUpRight', 'icon-svg-sm')}
                </a>
                <a href="#contact" class="btn btn-secondary">
                  <span>Let's Talk</span>
                </a>
                <button id="hero-xr-btn" type="button" class="btn btn-secondary">
                  ${iconSvg('compass', 'icon-svg-sm')}
                  <span>Explore 3D Architecture</span>
                </button>
              </div>

              <div class="hero-dock" aria-label="Primary developer profiles">
                <a
                  href="${PROFILE.links.github}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dock-link"
                >
                  ${iconSvg('github', 'icon-svg-sm')}
                  <span>GitHub</span>
                </a>
                <a
                  href="${PROFILE.links.linkedin}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dock-link"
                >
                  ${iconSvg('linkedin', 'icon-svg-sm')}
                  <span>LinkedIn</span>
                </a>
                <a href="mailto:${PROFILE.email}" class="dock-link">
                  ${iconSvg('mail', 'icon-svg-sm')}
                  <span>Email</span>
                </a>
                <a
                  href="${PROFILE.links.twitter}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dock-link"
                >
                  ${iconSvg('twitter', 'icon-svg-sm')}
                  <span>X / Twitter</span>
                </a>
              </div>
            </div>

            <div class="topology-panel" aria-label="Interactive payment infrastructure diagram">
              <div class="topology-header">
                <div>
                  <h3 class="topology-title">Payment &amp; Fraud Pipeline Topology</h3>
                  <p class="topology-subtitle">Select any node to inspect request guarantees</p>
                </div>
                <button id="simulate-flow-btn" type="button" class="btn btn-secondary">
                  ${iconSvg('play', 'icon-svg-sm')}
                  <span>Trace Flow</span>
                </button>
              </div>

              <div class="topology-canvas-wrap">
                <svg
                  viewBox="0 0 520 225"
                  class="topology-svg"
                  role="img"
                  aria-label="Interactive backend architecture graph showing API Gateway, Idempotency and Fraud, Paystack Gateway, Webhook Worker, PostgreSQL Ledger, and Redis State"
                >
                  <!-- Connection edges -->
                  <path id="edge-1" class="topo-edge" d="M 134 52 L 194 52" />
                  <path id="edge-2" class="topo-edge" d="M 326 52 L 386 52" />
                  <path id="edge-3" class="topo-edge" d="M 448 80 L 448 136" />
                  <path id="edge-4" class="topo-edge" d="M 386 164 L 326 164" />
                  <path id="edge-5" class="topo-edge" d="M 194 164 L 134 164" />
                  <path id="edge-6" class="topo-edge" d="M 260 80 L 260 136" />
                  <path id="edge-7" class="topo-edge" d="M 72 80 L 72 136" />

                  ${this.renderSvgNode('gateway', 10, 24, 'API Gateway', 'Edge · Auth')}
                  ${this.renderSvgNode('idempotency', 194, 24, 'Idempotency', 'Fraud Check')}
                  ${this.renderSvgNode('paystack', 386, 24, 'Paystack API', 'Settlement')}
                  ${this.renderSvgNode('redis', 10, 136, 'Redis Cache', 'Locks · Rate')}
                  ${this.renderSvgNode('ledger', 194, 136, 'Postgres Ledger', 'ACID Truth')}
                  ${this.renderSvgNode('webhook', 386, 136, 'Webhook Worker', 'HMAC Verify')}
                </svg>
              </div>

              <div id="topology-inspector" class="topology-inspector" aria-live="polite"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderSvgNode(
    id: string,
    x: number,
    y: number,
    label: string,
    sub: string
  ): string {
    const selectedClass = id === this.selectedNodeId ? ' selected' : '';
    return `
      <g
        class="topo-node${selectedClass}"
        data-node-id="${id}"
        tabindex="0"
        role="button"
        aria-label="Inspect ${label}"
      >
        <rect class="topo-node-rect" x="${x}" y="${y}" width="124" height="56" rx="8" />
        <text class="topo-node-label" x="${x + 12}" y="${y + 24}">${label}</text>
        <text class="topo-node-sub" x="${x + 12}" y="${y + 42}">${sub}</text>
      </g>
    `;
  }

  private renderAbout(): string {
    return `
      <section id="about" class="section-block">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">About</span>
            <h2 class="section-title">Engineering dependable infrastructure behind the interface.</h2>
          </div>

          <div class="about-grid">
            <div class="about-prose">
              ${ABOUT_PARAGRAPHS.map((para) => `<p>${para}</p>`).join('')}
            </div>

            <div class="about-focus-list" aria-label="Core engineering focus areas">
              <div class="about-focus-item">
                <span class="about-focus-label">Backend Architecture</span>
                <span class="about-focus-area">NestJS · Node.js</span>
              </div>
              <div class="about-focus-item">
                <span class="about-focus-label">Payment Systems</span>
                <span class="about-focus-area">Paystack · Webhooks</span>
              </div>
              <div class="about-focus-item">
                <span class="about-focus-label">API Development</span>
                <span class="about-focus-area">REST · Contracts</span>
              </div>
              <div class="about-focus-item">
                <span class="about-focus-label">Database Design</span>
                <span class="about-focus-area">PostgreSQL · ACID</span>
              </div>
              <div class="about-focus-item">
                <span class="about-focus-label">System Reliability</span>
                <span class="about-focus-area">Idempotency · Redis</span>
              </div>
              <div class="about-focus-item">
                <span class="about-focus-label">Fraud Prevention</span>
                <span class="about-focus-area">Auth · Verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderSkills(): string {
    return `
      <section id="skills" class="section-block">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Technical Stack</span>
            <h2 class="section-title">Tools chosen for clarity, type safety, and operational predictability.</h2>
          </div>

          <div class="skills-table">
            ${SKILL_CATEGORIES.map((category) => {
              const icon = CATEGORY_ICONS[category.id] ?? 'terminal';
              const skillsHtml = category.skills
                .map(
                  (skill, idx) => `
                  <span class="skill-item">
                    <span>${skill}</span>
                    ${
                      idx < category.skills.length - 1
                        ? '<span class="skill-sep" aria-hidden="true">/</span>'
                        : ''
                    }
                  </span>
                `
                )
                .join('');
              return `
                <div class="skills-row">
                  <div class="skills-cat-title">
                    ${iconSvg(icon, 'icon-svg-sm')}
                    <span>${category.title}</span>
                  </div>
                  <p class="skills-cat-summary">${category.summary}</p>
                  <div class="skills-list">${skillsHtml}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  private renderProjects(): string {
    return `
      <section id="projects" class="section-block">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Featured Projects</span>
            <h2 class="section-title">Selected systems across mobility, business finance, commerce, and wayfinding.</h2>
            <p class="section-lead">Each project is structured around real user workflows, clear data models, and defensive backend integration.</p>
          </div>

          <div class="projects-grid">
            ${FEATURED_PROJECTS.map(
              (project) => `
              <article class="project-card">
                <div class="project-media">
                  <img
                    src="${project.image}"
                    alt="${project.imageAlt}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
                  />
                  <div class="project-media-fallback">
                    ${iconSvg('layers')}
                    <span>${project.title}</span>
                  </div>
                </div>

                <div class="project-body">
                  <span class="project-kicker">${project.category}</span>
                  <h3 class="project-title">${project.title}</h3>
                  <p class="project-desc">${project.description}</p>
                  <div class="project-stack">${project.stack.join(' · ')}</div>

                  <div class="project-actions">
                    <button
                      type="button"
                      class="btn btn-secondary view-project-btn"
                      data-project-id="${project.id}"
                    >
                      <span>View Project</span>
                      ${iconSvg('arrowUpRight', 'icon-svg-sm')}
                    </button>

                    <div class="project-ext-links">
                      <a
                        href="${project.liveUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-link"
                      >
                        <span>Live Demo</span>
                        ${iconSvg('arrowUpRight', 'icon-svg-sm')}
                      </a>
                      <a
                        href="${project.githubUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-link"
                      >
                        ${iconSvg('github', 'icon-svg-sm')}
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  private renderPhilosophy(): string {
    return `
      <section id="philosophy" class="section-block">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Engineering Philosophy</span>
            <h2 class="section-title">How I Think About Engineering</h2>
          </div>

          <div class="philosophy-grid">
            ${PHILOSOPHY_PRINCIPLES.map(
              (principle) => `
              <div class="philosophy-item">
                <span class="philosophy-num">${principle.number}</span>
                <h3 class="philosophy-title">${principle.title}</h3>
                <p class="philosophy-desc">${principle.description}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  private renderExperience(): string {
    return `
      <section id="experience" class="section-block">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Experience &amp; Activities</span>
            <h2 class="section-title">Building products, developer communities, and resilient APIs.</h2>
          </div>

          <div class="timeline">
            ${EXPERIENCE_TIMELINE.map(
              (item) => `
              <div class="timeline-row">
                <div class="timeline-period">${item.period}</div>
                <div class="timeline-content">
                  <h3 class="timeline-role">${item.role}</h3>
                  <div class="timeline-org">${item.organization}</div>
                  <p class="timeline-summary">${item.summary}</p>
                  <div class="timeline-focus">${item.focus.join(' · ')}</div>
                </div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  private renderContact(): string {
    return `
      <section id="contact" class="section-block">
        <div class="container">
          <div class="contact-grid">
            <div>
              <div class="section-header">
                <span class="section-kicker">Contact</span>
                <h2 class="section-title">Have something interesting to build?</h2>
                <p class="section-lead">
                  I’m interested in backend engineering opportunities, fintech products and collaborations involving real-world technical problems.
                </p>
              </div>

              <div class="contact-links">
                <a href="mailto:${PROFILE.email}" class="contact-link-row">
                  <span class="contact-link-left">
                    ${iconSvg('mail', 'icon-svg-sm')}
                    <span>Email</span>
                  </span>
                  <span class="contact-link-handle">${PROFILE.email}</span>
                </a>
                <a
                  href="${PROFILE.links.linkedin}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link-row"
                >
                  <span class="contact-link-left">
                    ${iconSvg('linkedin', 'icon-svg-sm')}
                    <span>LinkedIn</span>
                  </span>
                  <span class="contact-link-handle">/in/smartnakamoura</span>
                </a>
                <a
                  href="${PROFILE.links.github}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link-row"
                >
                  <span class="contact-link-left">
                    ${iconSvg('github', 'icon-svg-sm')}
                    <span>GitHub</span>
                  </span>
                  <span class="contact-link-handle">@smartnakamoura</span>
                </a>
                <a
                  href="${PROFILE.links.twitter}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link-row"
                >
                  <span class="contact-link-left">
                    ${iconSvg('twitter', 'icon-svg-sm')}
                    <span>X / Twitter</span>
                  </span>
                  <span class="contact-link-handle">@smartnakamoura</span>
                </a>
              </div>
            </div>

            <form id="contact-form" class="contact-form" novalidate>
              <div class="form-field">
                <label for="contact-name" class="form-label">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  class="form-input"
                  placeholder="Your name"
                  required
                />
              </div>

              <div class="form-field">
                <label for="contact-email" class="form-label">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  class="form-input"
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div class="form-field">
                <label for="contact-message" class="form-label">Project or Inquiry</label>
                <textarea
                  id="contact-message"
                  name="message"
                  class="form-textarea"
                  placeholder="Share context on the backend system, fintech product, or role..."
                  required
                ></textarea>
              </div>

              <div id="contact-feedback" class="form-feedback" role="status" aria-live="polite"></div>

              <button type="submit" class="btn btn-accent">
                ${iconSvg('send', 'icon-svg-sm')}
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  private renderFooter(): string {
    const year = new Date().getFullYear();
    return `
      <footer class="site-footer">
        <div class="container footer-inner">
          <span>© ${year} ${PROFILE.name} · ${PROFILE.title}</span>
          <span>Backend Systems · Fintech Infrastructure · Nigeria</span>
        </div>
      </footer>
    `;
  }

  private renderProjectModal(): string {
    return `
      <div
        id="project-modal-backdrop"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div class="modal-dialog">
          <div class="modal-header">
            <div>
              <div id="modal-project-category" class="project-kicker"></div>
              <h3 id="modal-project-title" class="project-title"></h3>
            </div>
            <button
              id="modal-close-btn"
              type="button"
              class="modal-close"
              aria-label="Close project details"
            >
              ${iconSvg('x', 'icon-svg-sm')}
            </button>
          </div>

          <img id="modal-project-image" class="modal-image" src="" alt="" referrerpolicy="no-referrer" />
          <p id="modal-project-desc" class="project-desc"></p>

          <div>
            <div class="section-kicker" style="margin-bottom: 0.5rem;">Architecture &amp; Engineering Notes</div>
            <ul id="modal-project-notes" class="modal-list"></ul>
          </div>

          <div id="modal-project-stack" class="project-stack"></div>

          <div class="project-actions">
            <a
              id="modal-live-link"
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              <span>Live Demo</span>
              ${iconSvg('arrowUpRight', 'icon-svg-sm')}
            </a>
            <a
              id="modal-github-link"
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
            >
              ${iconSvg('github', 'icon-svg-sm')}
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    mobileToggle?.addEventListener('click', () => {
      const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer?.classList.toggle('open', !expanded);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle?.setAttribute('aria-expanded', 'false');
        mobileDrawer?.classList.remove('open');
      });
    });

    document
      .getElementById('mode-spatial-btn')
      ?.addEventListener('click', () => void this.callbacks.onEnterSpatialMode());
    document
      .getElementById('hero-xr-btn')
      ?.addEventListener('click', () => void this.callbacks.onEnterSpatialMode());
    document
      .getElementById('exit-spatial-btn')
      ?.addEventListener('click', () => this.callbacks.onExitSpatialMode());
    document
      .getElementById('mode-overview-btn')
      ?.addEventListener('click', () => this.callbacks.onExitSpatialMode());

    document.querySelectorAll<SVGGElement>('.topo-node').forEach((el) => {
      const selectHandler = () => {
        const nodeId = el.dataset.nodeId;
        if (!nodeId) return;
        this.syncSelectedNode(nodeId);
        this.callbacks.onSelectTopologyNode(nodeId);
      };
      el.addEventListener('click', selectHandler);
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectHandler();
        }
      });
    });

    document
      .getElementById('simulate-flow-btn')
      ?.addEventListener('click', () => this.runFlowSimulation());

    document
      .querySelectorAll<HTMLButtonElement>('.view-project-btn')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const project = FEATURED_PROJECTS.find(
            (item) => item.id === btn.dataset.projectId
          );
          if (project) this.openProjectModal(project);
        });
      });

    const backdrop = document.getElementById('project-modal-backdrop');
    const closeBtn = document.getElementById('modal-close-btn');
    closeBtn?.addEventListener('click', () => this.closeProjectModal());
    backdrop?.addEventListener('click', (event) => {
      if (event.target === backdrop) this.closeProjectModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.activeProject) {
        this.closeProjectModal();
      }
    });

    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    form?.addEventListener('submit', (event) => this.handleContactSubmit(event, form));
  }

  private renderTopologyInspector(node: TopologyNode): void {
    document.querySelectorAll<SVGGElement>('.topo-node').forEach((el) => {
      el.classList.toggle('selected', el.dataset.nodeId === node.id);
    });

    const container = document.getElementById('topology-inspector');
    if (!container) return;

    container.innerHTML = `
      <div class="inspector-head">
        <span class="inspector-node-name">${node.label}</span>
        <span class="inspector-protocol">${node.protocol}</span>
      </div>
      <p class="inspector-desc">${node.summary}</p>
      <ul class="inspector-guarantees">
        ${node.guarantees.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <pre class="code-snippet"><code>${this.escapeHtml(node.samplePayload)}</code></pre>
    `;
  }

  private runFlowSimulation(): void {
    this.callbacks.onSimulateFlow();
    if (this.flowTimer !== null) {
      window.clearInterval(this.flowTimer);
      this.flowTimer = null;
    }

    const sequence = ['gateway', 'idempotency', 'paystack', 'webhook', 'ledger', 'redis'];
    let step = 0;

    document.querySelectorAll('.topo-edge').forEach((edge) => {
      edge.classList.add('topo-edge-active');
    });

    const advance = () => {
      const nodeId = sequence[step];
      this.syncSelectedNode(nodeId);
      this.callbacks.onSelectTopologyNode(nodeId);
      step += 1;
      if (step >= sequence.length && this.flowTimer !== null) {
        window.clearInterval(this.flowTimer);
        this.flowTimer = null;
        window.setTimeout(() => {
          document.querySelectorAll('.topo-edge').forEach((edge) => {
            edge.classList.remove('topo-edge-active');
          });
        }, 1200);
      }
    };

    advance();
    this.flowTimer = window.setInterval(advance, 850);
  }

  private openProjectModal(project: ProjectItem): void {
    this.activeProject = project;
    const backdrop = document.getElementById('project-modal-backdrop');
    const title = document.getElementById('modal-project-title');
    const category = document.getElementById('modal-project-category');
    const img = document.getElementById('modal-project-image') as HTMLImageElement | null;
    const desc = document.getElementById('modal-project-desc');
    const notes = document.getElementById('modal-project-notes');
    const stack = document.getElementById('modal-project-stack');
    const liveLink = document.getElementById('modal-live-link') as HTMLAnchorElement | null;
    const githubLink = document.getElementById('modal-github-link') as HTMLAnchorElement | null;

    if (category) category.textContent = project.category;
    if (title) title.textContent = project.title;
    if (img) {
      img.src = project.image;
      img.alt = project.imageAlt;
    }
    if (desc) desc.textContent = project.description;
    if (notes) {
      notes.innerHTML = project.architectureFocus
        .map((note) => `<li>${note}</li>`)
        .join('');
    }
    if (stack) stack.textContent = project.stack.join(' · ');
    if (liveLink) liveLink.href = project.liveUrl;
    if (githubLink) githubLink.href = project.githubUrl;

    backdrop?.classList.add('open');
    document.getElementById('modal-close-btn')?.focus();
  }

  private closeProjectModal(): void {
    this.activeProject = null;
    document.getElementById('project-modal-backdrop')?.classList.remove('open');
  }

  private handleContactSubmit(event: SubmitEvent, form: HTMLFormElement): void {
    event.preventDefault();
    const feedback = document.getElementById('contact-feedback');
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!feedback) return;

    if (!name || !email.includes('@') || !message) {
      feedback.className = 'form-feedback visible error';
      feedback.textContent = 'Please provide your name, a valid email address, and a brief note.';
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    feedback.className = 'form-feedback visible success';
    feedback.innerHTML = `Message prepared for ${this.escapeHtml(PROFILE.name)}. <a href="${mailtoHref}" style="color:inherit;text-decoration:underline;margin-left:4px;">Open in your mail client</a>.`;
    form.reset();
  }

  private escapeHtml(raw: string): string {
    return raw
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }
}
