
/* ==========================================================
   WEBSITE CONTENT
========================================================== */

// CONTACT FORM SETTINGS
const EMAILJS = {
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
};

const CONTACT_EMAIL = "sagniksengupta12@gmail.com";

const GITHUB_PROFILE = "https://github.com/sagnik-exe-code";


// ==========================================================
// SKILLS
// ==========================================================

const SKILLS = [

  {
    title: "Programming",
    icon: "code-2",
    items: ["Python", "JavaScript", "SQL"]
  },

  {
    title: "Data analytics",
    icon: "line-chart",
    items: [
      "Data Cleaning",
      "Data Exploration",
      "Data Visualization",
      "Exploratory Data Analysis",
      "Excel"
    ]
  },

  {
    title: "Business intelligence",
    icon: "layout-dashboard",
    items: ["Power BI", "Tableau"]
  },

  {
    title: "AI and machine learning",
    icon: "brain-circuit",
    items: [
      "Machine Learning",
      "Generative AI",
      "AI Agents"
    ]
  },

  {
    title: "Web development",
    icon: "globe",
    items: [
      "HTML",
      "CSS",
      "React",
      "Node.js"
    ]
  }

];


// ==========================================================
// PROJECTS
// Replace repository URLs when your GitHub repositories
// are ready.
// ==========================================================

const PROJECTS = [

  // PROJECT 1: BANKING ANALYTICS

  {
    id: "banking",

    title: "Banking Analytics",

    thumb: "assets/images/banking.png",

    repo: null,

    tech: [
      "Data Analytics",
      "Business Analysis"
    ],

    summary:
      "Analyze banking data to understand customer activity, account patterns and financial performance, and turn the findings into useful business insights.",

    objectives: [

      "Explore customer, account and transaction data",

      "Identify patterns in banking activity and customer behaviour",

      "Summarize key performance indicators to support business decisions"

    ],

    highlights: [
      "Customer analysis",
      "Transaction trends",
      "Banking KPIs",
      "Business insights"
    ],

    files: [
      "Banking Analytics project folder"
    ]

  },


  // PROJECT 2: E-COMMERCE ANALYTICS

  {
    id: "ecommerce",

    title: "E-Commerce Sales & Customer Analysis",

    thumb: "assets/images/ecommerce.png",

    repo: null,

    tech: [
      "Data Analytics",
      "Sales Analysis"
    ],

    summary:
      "Explore e-commerce sales and customer data to understand revenue trends, product performance and purchasing behaviour.",

    objectives: [

      "Analyze sales, orders, revenue and product performance",

      "Understand customer purchasing patterns and segment behaviour",

      "Identify sales trends and opportunities for business improvement"

    ],

    highlights: [
      "Sales performance",
      "Customer behaviour",
      "Product analysis",
      "Revenue trends"
    ],

    files: [
      "E Commerce Sales Customer Analysis project folder"
    ]

  },


  // PROJECT 3: HEALTHCARE ANALYTICS

  {
    id: "healthcare",

    title: "Healthcare Analytics",

    thumb: "assets/images/healthcare.png",

    repo: null,

    tech: [
      "Data Analytics",
      "Healthcare Analysis"
    ],

    summary:
      "Use healthcare data to examine patient and operational patterns and present information that can help improve service planning and decision-making.",

    objectives: [

      "Explore patient and healthcare service data",

      "Review operational patterns and healthcare performance indicators",

      "Present findings through clear summaries and visual analysis"

    ],

    highlights: [
      "Patient analysis",
      "Healthcare trends",
      "Operational insights",
      "Performance indicators"
    ],

    files: [
      "Healthcare Analytics Project folder"
    ]

  },


  // PROJECT 4: RETAIL ANALYTICS

  {
    id: "retail",

    title: "Retail Sales & Inventory Analysis",

    thumb: "assets/images/retail.png",
    repo: null,

    tech: [
      "Data Analytics",
      "Retail Analysis"
    ],

    summary:
      "Analyze retail sales and inventory information to understand product demand, sales performance and stock-related patterns.",

    objectives: [

      "Evaluate sales performance across products and categories",

      "Review inventory levels and stock movement patterns",

      "Identify trends that can support inventory and sales planning"

    ],

    highlights: [
      "Retail sales trends",
      "Inventory analysis",
      "Product performance",
      "Stock planning"
    ],

    files: [
      "Retail Sales Inventory Analysis project folder"
    ]

  }

];


// ==========================================================
// EXPERIENCE AND EDUCATION
// ==========================================================

const TIMELINE = [

  {
    title: "Full-Stack Developer",

    org: "Contentstack, Virar",

    meta: "6-month internship",

    period: null,

    points: []
  },

  {
    title: "B.E. Artificial Intelligence & Data Science",

    org: "MCT's Rajiv Gandhi Institute of Technology (RGIT), Mumbai",

    meta: "Expected graduation: 2027",

    period: null,

    points: []
  }

];


// ==========================================================
// CERTIFICATIONS
// ==========================================================

const CERTIFICATES = [

  {
    title: "AI for All: From Basics to GenAI Practice",

    issuer: "NVIDIA",

    date: "December 12, 2026",

    url: "assets/certificates/ai-for-all-nvidia.pdf",

    image: "assets/certificates/ai-for-all-nvidia-thumb.png"
  },

  {
    title: "Deloitte Australia – Data Analytics Job Simulation",

    issuer: "Deloitte Australia",

    platform: "Forage",

    date: "December 10, 2026",

    url: "assets/certificates/deloitte-data-analytics-job-simulation.pdf",

    image: "assets/certificates/deloitte-data-analytics-job-simulation-thumb.png"
  },

  {
    title: "Clean, Transform, and Load Data in Power BI",

    issuer: "Microsoft Learn",

    date: "December 6, 2026",

    url: "assets/certificates/microsoft-clean-transform-load-power-bi.pdf",

    image: "assets/certificates/microsoft-clean-transform-load-power-bi-thumb.png"
  },

  {
    title: "Introduction to Generative AI and Agents",

    issuer: "Microsoft Learn",

    date: "December 6, 2026",

    url: "assets/certificates/microsoft-intro-generative-ai-agents.pdf",

    image: "assets/certificates/microsoft-intro-generative-ai-agents-thumb.png"
  }

];


// ==========================================================
// ENGINE
// DO NOT CHANGE BELOW UNLESS NECESSARY
// ==========================================================

document.documentElement.classList.add("js");

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  Array.from(root.querySelectorAll(selector));


// HTML ELEMENT CREATOR

function h(tag, attrs = {}, ...children) {

  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {

    if (value === null || value === undefined || value === false) {
      continue;
    }

    if (key === "class") {
      el.className = value;
    }

    else if (key === "text") {
      el.textContent = value;
    }

    else if (key.startsWith("on")) {
      el.addEventListener(key.slice(2), value);
    }

    else {
      el.setAttribute(key, value === true ? "" : value);
    }

  }

  for (const child of children.flat()) {

    if (
      child === null ||
      child === undefined ||
      child === false
    ) {
      continue;
    }

    el.append(
      child.nodeType
        ? child
        : document.createTextNode(child)
    );

  }

  return el;

}


// ICON GENERATOR

const icon = (name) =>
  h("i", {
    "data-lucide": name,
    "aria-hidden": "true"
  });


// TECHNOLOGY BADGES

const badges = (list) =>

  h(
    "ul",
    {
      class: "badges",
      "aria-label": "Technologies"
    },

    list.map((technology) =>

      h("li", {
        class: "badge",
        text: technology
      })

    )

  );


// REFRESH ICONS

const refreshIcons = () => {

  if (window.lucide) {
    window.lucide.createIcons();
  }

};


// ==========================================================
// RENDER SKILLS
// ==========================================================

function renderSkills() {

  const grid = $("#skillsGrid");

  SKILLS.forEach((skill) => {

    grid.append(

      h(
        "article",
        {
          class: "skill-card reveal"
        },

        h(
          "div",
          {
            class: "skill-icon"
          },
          icon(skill.icon)
        ),

        h("h3", {
          text: skill.title
        }),

        badges(skill.items)

      )

    );

  });

}


// ==========================================================
// PROJECT GITHUB BUTTON
// ==========================================================

function repoButton(project, small) {

  const hasRepo = Boolean(project.repo);

  const label = hasRepo
    ? "View repository"
    : "GitHub profile";

  const link = h(

    "a",

    {
      class: "btn btn-ghost" + (small ? " btn-sm" : ""),

      href: hasRepo
        ? project.repo
        : GITHUB_PROFILE,

      target: "_blank",

      rel: "noopener noreferrer",

      "aria-label": hasRepo
        ? `${project.title}: GitHub repository`
        : `${project.title}: repository link not added yet, opens GitHub profile`

    },

    h("svg", {}),

    label

  );


  const svg = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );

  svg.setAttribute("class", "ico");

  svg.setAttribute("aria-hidden", "true");


  const use = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "use"
  );

  use.setAttribute("href", "#i-github");

  svg.append(use);

  link.replaceChild(svg, link.firstChild);

  return link;

}


// ==========================================================
// RENDER PROJECTS
// ==========================================================

function renderProjects() {

  const grid = $("#projectsGrid");

  PROJECTS.forEach((project) => {

    const viewBtn = h(

      "button",

      {
        class: "btn btn-primary",

        type: "button",

        "aria-haspopup": "dialog",

        onclick: (event) =>
          openProject(project, event.currentTarget)

      },

      icon("eye"),

      "View project"

    );


    grid.append(

      h(

        "article",

        {
          class: "project-card reveal"
        },


        h(

          "div",

          {
            class: "project-thumb"
          },

          h("img", {

            src: project.thumb,

            alt: `${project.title} thumbnail`,

            loading: "lazy",

            width: 640,

            height: 360

          })

        ),


        h(

          "div",

          {
            class: "project-body"
          },


          h("h3", {
            text: project.title
          }),


          h("p", {
            text: project.summary
          }),


          badges(project.tech),


          h(

            "ul",

            {
              class: "objectives",
              "aria-label": "Key highlights"
            },

            project.highlights.map((highlight) =>

              h("li", {
                text: highlight
              })

            )

          ),


          h(

            "div",

            {
              class: "project-actions"
            },

            repoButton(project),

            viewBtn

          )

        )

      )

    );

  });

}


// ==========================================================
// PROJECT DETAILS POPUP
// ==========================================================

const dialog = $("#projectDialog");

let lastTrigger = null;


function openProject(project, trigger) {

  lastTrigger = trigger;

  const body = $("#dlgBody");


  body.replaceChildren(

    h(

      "div",

      {
        class: "dlg-hero"
      },

      h("img", {
        src: project.thumb,
        alt: ""
      })

    ),


    h(

      "div",

      {
        class: "dlg-content"
      },


      h("h3", {
        id: "dlgTitle",
        text: project.title
      }),


      h("p", {
        class: "muted",
        text: project.summary
      }),


      badges(project.tech),


      h("h4", {
        text: "Key highlights"
      }),


      h(

        "ul",

        {
          class: "badges"
        },

        project.highlights.map((highlight) =>

          h("li", {
            class: "badge",
            text: highlight
          })

        )

      ),


      h("h4", {
        text: "Project objectives"
      }),


      h(

        "ul",

        {
          class: "objectives"
        },

        project.objectives.map((objective) =>

          h("li", {
            text: objective
          })

        )

      ),


      h("h4", {
        text: "Project files"
      }),


      h(

        "ul",

        {
          class: "file-list"
        },

        project.files.map((file) =>

          h(

            "li",

            {},

            icon("file-text"),

            file

          )

        )

      ),


      h(

        "div",

        {
          class: "project-actions",
          style: "margin-top:22px"
        },

        repoButton(project)

      )

    )

  );


  refreshIcons();

  dialog.showModal();

}


// CLOSE PROJECT POPUP

function closeProject() {

  dialog.close();

}


$("#dlgClose").addEventListener(
  "click",
  closeProject
);


dialog.addEventListener("click", (event) => {

  if (event.target === dialog) {
    closeProject();
  }

});


dialog.addEventListener("close", () => {

  if (lastTrigger) {
    lastTrigger.focus();
  }

});


// ==========================================================
// EXPERIENCE TIMELINE
// ==========================================================

function renderTimeline() {

  const list = $("#timeline");

  TIMELINE.forEach((item) => {

    list.append(

      h(

        "li",

        {
          class: "tl-item reveal"
        },


        h("h3", {
          text: item.title
        }),


        h("p", {
          class: "tl-org",
          text: item.org
        }),


        (item.meta || item.period) &&

        h("p", {

          class: "tl-meta",

          text: [
            item.meta,
            item.period
          ].filter(Boolean).join(" | ")

        }),


        item.points && item.points.length

          ? h(

              "ul",

              {},

              item.points.map((point) =>

                h("li", {
                  text: point
                })

              )

            )

          : null

      )

    );

  });

}


// ==========================================================
// CERTIFICATIONS
// ==========================================================

function renderCerts() {

  const grid = $("#certGrid");

  CERTIFICATES.forEach((certificate) => {

    const button = certificate.url

      ? h(

          "a",

          {

            class: "btn btn-ghost btn-sm",

            href: certificate.url,

            target: "_blank",

            rel: "noopener noreferrer",

            "aria-label":
              `View certificate: ${certificate.title}`

          },

          icon("award"),

          "View certificate"

        )

      : h(

          "button",

          {

            class: "btn btn-ghost btn-sm",

            type: "button",

            disabled: true,

            title: "Certificate link will be added soon"

          },

          icon("award"),

          "Link coming soon"

        );


    grid.append(

      h(

        "article",

        {
          class: "cert-card reveal"
        },


        h(

          "div",

          {
            class: "cert-thumb"
          },

          h("img", {

            src: certificate.image,

            alt: `${certificate.title} certificate`,

            loading: "lazy",

            width: 400,

            height: 300

          })

        ),


        h(

          "div",

          {
            class: "cert-body"
          },


          h("h3", {
            text: certificate.title
          }),


          certificate.issuer &&

          h("p", {
            text: `Issued by ${certificate.issuer}`
          }),


          certificate.platform &&

          h("p", {
            text: `Platform: ${certificate.platform}`
          }),


          certificate.date &&

          h("p", {
            text: `Issued ${certificate.date}`
          }),


          h("div", {
            class: "cert-spacer"
          }),


          button

        )

      )

    );

  });

}


// ==========================================================
// NAVIGATION
// ==========================================================

function setupNav() {

  const toggle = $("#navToggle");

  const links = $("#navLinks");


  const setOpen = (open) => {

    links.classList.toggle("open", open);

    toggle.setAttribute(
      "aria-expanded",
      String(open)
    );

    toggle.setAttribute(
      "aria-label",
      open ? "Close menu" : "Open menu"
    );

  };


  toggle.addEventListener("click", () => {

    setOpen(
      toggle.getAttribute("aria-expanded") !== "true"
    );

  });


  $$(".nav-link").forEach((link) => {

    link.addEventListener("click", () => {
      setOpen(false);
    });

  });


  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      setOpen(false);
    }

  });


  const navLinks = $$(".nav-link");


  const sections = navLinks

    .map((link) =>
      $(link.getAttribute("href"))
    )

    .filter(Boolean);


  const setActive = () => {

    const y = window.scrollY + 120;

    let current = sections[0];


    sections.forEach((section) => {

      if (section.offsetTop <= y) {
        current = section;
      }

    });


    if (
      window.innerHeight + window.scrollY >=
      document.body.scrollHeight - 4
    ) {

      current = sections[sections.length - 1];

    }


    navLinks.forEach((link) => {

      const active =
        link.getAttribute("href") === "#" + current.id;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "true");
      }

      else {
        link.removeAttribute("aria-current");
      }

    });

  };


  window.addEventListener(
    "scroll",
    setActive,
    { passive: true }
  );

  window.addEventListener("resize", setActive);

  setActive();

}


// ==========================================================
// SCROLL REVEAL ANIMATION
// ==========================================================

function setupReveal() {

  const items = $$(".reveal");


  if (!("IntersectionObserver" in window)) {

    items.forEach((item) => {
      item.classList.add("in");
    });

    return;

  }


  const observer = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("in");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }

  );


  items.forEach((item) => {
    observer.observe(item);
  });

}


// ==========================================================
// BACK TO TOP
// ==========================================================

function setupToTop() {

  const button = $("#toTop");


  window.addEventListener("scroll", () => {

    button.hidden = window.scrollY < 600;

  }, { passive: true });


  button.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


// ==========================================================
// EMAILJS CONTACT FORM
// ==========================================================

function emailJsConfigured() {

  return window.emailjs &&

    ![
      EMAILJS.publicKey,
      EMAILJS.serviceId,
      EMAILJS.templateId
    ].some((value) =>
      !value || value.startsWith("YOUR_")
    );

}


function setupForm() {

  const form = $("#contactForm");

  const status = $("#formStatus");

  const button = $("#sendBtn");

  const buttonLabel = $("span", button);


  const rules = {

    from_name: (value) =>

      value.trim().length < 2
        ? "Enter your full name."
        : "",


    from_email: (value) =>

      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ""
        : "Enter a valid email address.",


    subject: (value) =>

      value.trim().length < 3
        ? "Enter a subject."
        : "",


    message: (value) =>

      value.trim().length < 10
        ? "Write a message of at least 10 characters."
        : ""

  };


  const say = (type, message) => {

    status.className = "form-status " + type;

    status.textContent = message;

  };


  if (emailJsConfigured()) {

    window.emailjs.init({
      publicKey: EMAILJS.publicKey
    });

  }


  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    let firstBad = null;


    Object.keys(rules).forEach((name) => {

      const field = form.elements[name];

      const message = rules[name](field.value);


      $("#err-" + name).textContent = message;

      field.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
      );


      if (message && !firstBad) {
        firstBad = field;
      }

    });


    if (firstBad) {

      firstBad.focus();

      say(
        "err",
        "Fix the highlighted fields and send again."
      );

      return;

    }


    if (!emailJsConfigured()) {

      say(
        "info",
        "The contact form is not connected yet. Email me directly at " +
        CONTACT_EMAIL + "."
      );

      return;

    }


    button.disabled = true;

    buttonLabel.textContent = "Sending...";

    say("info", "Sending your message...");


    try {

      await window.emailjs.sendForm(

        EMAILJS.serviceId,

        EMAILJS.templateId,

        form

      );


      say(
        "ok",
        "Message sent. I will reply to " +
        form.elements.from_email.value.trim() + "."
      );

      form.reset();

    }


    catch (error) {

      console.warn("EmailJS error:", error);

      say(
        "err",
        "The message could not be sent. Try again, or email me at " +
        CONTACT_EMAIL + "."
      );

    }


    finally {

      button.disabled = false;

      buttonLabel.textContent = "Send message";

    }

  });

}


// ==========================================================
// INITIALIZE WEBSITE
// ==========================================================

function init() {

  renderSkills();

  renderProjects();

  renderTimeline();

  renderCerts();


  $("#year").textContent = new Date().getFullYear();


  refreshIcons();

  setupNav();

  setupReveal();

  setupToTop();

  setupForm();

}


// START WEBSITE

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    init
  );

}

else {

  init();

}
