const courses = [
  { name: "Automobile Engineering", image: "/images/image-8.jpg", icon: "01", description: "Explore vehicle systems, diagnostics, manufacturing and the future of mobility." },
  { name: "Artificial Intelligence", image: "/images/All Pictures/Picture5.jpg", icon: "02", description: "Build a foundation in intelligent systems, data and emerging technologies." },
  { name: "Cloud Computing and Big Data", image: "/images/image-7.jpg", icon: "03", description: "Learn the technologies that power modern applications and data platforms." },
  { name: "Civil Engineering", image: "/images/image-9.jpg", icon: "04", description: "Shape the built environment through practical engineering fundamentals." },
  { name: "Computer Science & Engineering", image: "/images/optimized/computer-lab.webp", icon: "05", description: "Develop problem-solving skills for software, systems and digital innovation." },
  { name: "Electronics & Communication Engineering", image: "/images/All Pictures/Picture14.jpg", icon: "06", description: "Discover electronics, communication systems and connected technologies." },
  { name: "Electrical & Electronics Engineering", image: "/images/All Pictures/Picture13.jpg", icon: "07", description: "Study electrical systems, machines, control and energy applications." },
  { name: "Mechanical Engineering", image: "/images/All Pictures/Picture2.jpg", icon: "08", description: "Turn ideas into working machines with design and manufacturing skills." },
  { name: "Mechatronics Engineering", image: "/images/All Pictures/Picture1.jpg", icon: "09", description: "Bring mechanical, electronic and computing systems together." },
  { name: "Printing Technology", image: "/images/All Pictures/Picture12.jpg", icon: "10", description: "Learn the processes and technologies behind modern print production." }
];

const departments = [
  "Automobile Engineering", "Civil Engineering", "Computer Science & Engineering",
  "Electronics & Communication Engineering", "Electrical & Electronics Engineering",
  "Mechanical Engineering", "Mechatronics Engineering", "Printing Technology",
  "Humanities", "Library", "Office", "Sports"
];

const facilities = [
  { id: "campus", title: "Campus", image: "/images/optimized/campus.webp", description: "A welcoming learning environment in the heart of Manipal." },
  { id: "library", title: "Library & learning spaces", image: "/images/image-6.jpg", description: "A dedicated place to read, research and support lifelong learning." },
  { id: "hostels", title: "Hostels", image: "/images/optimized/hostel.webp", description: "Residential life and a supportive community for students." },
  { id: "sports", title: "Sports", image: "/images/All Pictures/DSC00005.JPG", description: "Space to stay active, build confidence and play as a team." },
  { id: "workshops", title: "Workshops & laboratories", image: "/images/All Pictures/Picture1.jpg", description: "Students put engineering concepts into practice with equipment and hands-on projects." },
  { id: "events", title: "Campus events", image: "/images/optimized/skill-fest.webp", description: "Skill Fest brings students together to share ideas, learn and celebrate achievement." },
  { id: "career-readiness", title: "Career readiness", image: "/images/optimized/placements.webp", description: "Placement activities help students connect their learning with opportunities beyond campus." }
];

const campusHighlights = [
  { title: "Learning by making", label: "Workshops & projects", image: "/images/All Pictures/Picture1.jpg", href: "/facilities/#workshops" },
  { title: "Skills in action", label: "Skill Fest 2026", image: "/images/optimized/skill-fest.webp", href: "/facilities/#events" },
  { title: "Ready for what’s next", label: "Placement support", image: "/images/optimized/placements.webp", href: "/facilities/#career-readiness" }
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/", children: [
    { label: "About Us", href: "/about/#about-us" },
    { label: "Vision and Mission", href: "/about/#vision" },
    { label: "Governing Council", href: "/about/#governing-council" },
    { label: "President & Chairman", href: "/about/#leadership" }
  ] },
  { label: "Courses", href: "/courses/" },
  { label: "Admissions", href: "/admissions/" },
  { label: "Departments", href: "/academics/departments/" },
  { label: "Facilities", href: "/facilities/", children: [
    { label: "Campus", href: "/facilities/#campus" },
    { label: "Library", href: "/facilities/#library" },
    { label: "Hostels", href: "/facilities/#hostels" },
    { label: "Sports", href: "/facilities/#sports" }
  ] },
  { label: "News", href: "/news/" },
  { label: "Contact", href: "/contact/" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosure/" }
];

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const pages = {
  "/": { title: "Home", eyebrow: "A tradition of learning since 1985" },
  "/about": { title: "About the Polytechnic", eyebrow: "Learn with purpose" },
  "/courses": { title: "Courses", eyebrow: "Find your field" },
  "/admissions": { title: "Admissions", eyebrow: "Your next chapter starts here" },
  "/academics/departments": { title: "Departments", eyebrow: "Our academic community" },
  "/facilities": { title: "Campus & Facilities", eyebrow: "A place to learn and belong" },
  "/news": { title: "News & Notices", eyebrow: "Life at the Polytechnic" },
  "/contact": { title: "Contact Us", eyebrow: "We are here to help" },
  "/mandatory-disclosure": { title: "Mandatory Disclosure", eyebrow: "Institutional information" }
};
const page = pages[path] || pages["/"];
const isHome = path === "/";

function navMarkup(items) {
  return items.map(item => {
    const active = path === item.href.replace(/\/+$/, "") || (item.href !== "/" && path.indexOf(item.href.replace(/\/+$/, "")) === 0);
    const link = `<a class="nav-link${active ? " active" : ""}" href="${item.href}"${item.children ? ' aria-haspopup="true"' : ""}>${item.label}${item.children ? '<span class="chevron" aria-hidden="true">⌄</span>' : ""}</a>`;
    return `<li class="nav-item${item.children ? " has-dropdown" : ""}">${link}${item.children ? `<ul class="dropdown">${item.children.map(child => `<li><a href="${child.href}">${child.label}</a></li>`).join("")}</ul>` : ""}</li>`;
  }).join("");
}

function shell(content) {
  return `
    <div class="topbar"><div class="container topbar-inner">
      <span>Dr. T.M.A. Pai Foundation · Manipal, Karnataka</span>
      <div class="topbar-links"><a href="/admissions/">Admissions</a><a href="/contact/">Get in touch <span aria-hidden="true">↗</span></a></div>
    </div></div>
    <header class="site-header">
      <div class="container brand-row">
        <a class="brand" href="/" aria-label="Dr. T.M.A. Pai Polytechnic home">
          <img class="crest" src="/images/image-1.png" alt="Dr. T.M.A. Pai Polytechnic crest">
          <span class="brand-text"><strong>Dr. T.M.A. Pai Polytechnic</strong><small>Manipal · Udupi District · 576 104</small></span>
        </a>
        <div class="brand-approvals"><span>Approved by AICTE<br><b>New Delhi</b></span><i></i><span>Affiliated to DTE<br><b>Government of Karnataka</b></span></div>
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
      <nav class="main-nav" aria-label="Main navigation"><div class="container"><ul>${navMarkup(navItems)}</ul></div></nav>
    </header>
    <main id="main">${content}</main>
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-about"><a class="footer-brand" href="/"><img src="/images/image-1.png" alt=""><span>Dr. T.M.A. Pai Polytechnic</span></a><p>Technical education rooted in practice, purpose and community.</p></div>
        <div><h3>Explore</h3><a href="/about/">About us</a><a href="/courses/">Courses</a><a href="/admissions/">Admissions</a><a href="/academics/departments/">Departments</a></div>
        <div><h3>Discover</h3><a href="/facilities/">Campus & facilities</a><a href="/news/">News & notices</a><a href="/mandatory-disclosure/">Mandatory disclosure</a><a href="/contact/">Contact</a></div>
        <div><h3>Visit us</h3><p>Dr. T.M.A. Pai Polytechnic<br>Manipal, Udupi District<br>Karnataka 576 104, India</p><a class="footer-map" href="https://maps.google.com/?q=Dr+TMA+Pai+Polytechnic+Manipal" target="_blank" rel="noreferrer">Open directions <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="footer-bottom"><div class="container"><span>© <span id="year"></span> Dr. T.M.A. Pai Polytechnic</span><span>A unit of Dr. T.M.A. Pai Foundation, Manipal</span></div></div>
    </footer>
    <a class="back-top" href="#top" aria-label="Back to top">↑</a>`;
}

function pageIntro(title, kicker, description) {
  return `<section class="page-intro"><div class="container"><div class="breadcrumbs"><a href="/">Home</a><span>/</span><span>${title}</span></div><p class="eyebrow">${kicker}</p><h1>${title}</h1>${description ? `<p class="intro-copy">${description}</p>` : ""}</div></section>`;
}

function courseCards(list = courses) {
  return `<div class="course-grid">${list.map((course, index) => `<article class="course-card" id="${course.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}"><a href="/courses/#${course.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}" class="course-image"><img src="${course.image}" alt="" loading="lazy"><span class="course-number">${String(index + 1).padStart(2, "0")}</span><span class="card-arrow" aria-hidden="true">↗</span></a><div class="course-info"><p class="card-kicker">Diploma programme</p><h3><a href="/courses/#${course.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}">${course.name}</a></h3><p>${course.description}</p></div></article>`).join("")}</div>`;
}

function campusHighlightCards() {
  return `<div class="campus-highlights">${campusHighlights.map(item => `<a class="campus-highlight" href="${item.href}"><img src="${item.image}" alt="" loading="lazy"><span class="highlight-copy"><small>${item.label}</small><strong>${item.title}</strong></span><span class="highlight-arrow" aria-hidden="true">↗</span></a>`).join("")}</div>`;
}

function homePage() {
  return `
    <section class="home-hero"><div class="container hero-grid">
      <div class="hero-copy"><p class="eyebrow"><span class="eyebrow-mark"></span> ${page.eyebrow}</p>
        <h1>Learn by doing.<br><em>Build what’s next.</em></h1>
        <p class="hero-lede">A hands-on polytechnic education in the heart of Manipal—where curious minds grow into capable engineers.</p>
        <div class="hero-actions"><a class="button button-dark" href="/courses/">Explore our courses <span aria-hidden="true">↗</span></a><a class="text-link" href="/about/">Discover our story <span aria-hidden="true">→</span></a></div>
        <div class="hero-note"><span class="note-icon">✳</span><span><b>Practical learning, real possibilities.</b><small>AICTE approved · Affiliated to DTE, Karnataka</small></span></div>
      </div>
      <div class="hero-photo"><img src="/images/Hostel and Admission/IMG_2433.JPG" alt="Dr. T.M.A. Pai Polytechnic campus in Manipal"><div class="photo-caption"><span class="caption-dot"></span><span>Our campus<br><b>Manipal, Karnataka</b></span><span class="caption-arrow">↗</span></div><div class="photo-tag">Est.<br><b>1985</b></div></div>
    </div></section>
    <section class="trust-strip"><div class="container trust-inner"><span class="trust-label">A foundation for your future</span><div><b>10</b><span>Diploma programmes</span></div><i></i><div><b>1985</b><span>Established in Manipal</span></div><i></i><div><b>AICTE</b><span>Approved institution</span></div></div></section>
    <section class="section courses-preview"><div class="container"><div class="section-heading"><div><p class="eyebrow">Explore your options</p><h2>Find the work<br><em>you’re meant to do.</em></h2></div><a class="text-link" href="/courses/">All courses <span aria-hidden="true">→</span></a></div><div class="course-grid course-grid-featured">${courses.slice(0, 3).map((course, index) => `<article class="course-card"><a href="/courses/#${course.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}" class="course-image"><img src="${course.image}" alt="" loading="lazy"><span class="course-number">${String(index + 1).padStart(2, "0")}</span><span class="card-arrow" aria-hidden="true">↗</span></a><div class="course-info"><p class="card-kicker">Diploma programme</p><h3>${course.name}</h3><p>${course.description}</p></div></article>`).join("")}</div></div></section>
    <section class="section story-section"><div class="container story-grid"><div class="story-image"><img src="/images/optimized/student-learning.webp" alt="Students taking part in a hands-on learning activity" loading="lazy"><span class="image-stamp">Learning<br>that lasts</span></div><div class="story-copy"><p class="eyebrow">A legacy of learning</p><h2>Rooted in Manipal.<br><em>Ready for the world.</em></h2><p>Inspired by the vision of Dr. T.M.A. Pai, our polytechnic brings technical education close to the people and possibilities shaping our future.</p><p>Here, learning moves beyond the classroom—into workshops, projects and a community that helps every student find their way forward.</p><a class="button button-outline" href="/about/">Get to know us <span aria-hidden="true">↗</span></a></div></div></section>
    <section class="section campus-life-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">Beyond the classroom</p><h2>Learning is something<br><em>we do together.</em></h2></div><a class="text-link" href="/facilities/">Explore campus life <span aria-hidden="true">→</span></a></div>${campusHighlightCards()}</div></section>
    <section class="section news-preview"><div class="container"><div class="section-heading"><div><p class="eyebrow">From our campus</p><h2>There’s always<br><em>something happening.</em></h2></div><a class="text-link" href="/news/">All news & notices <span aria-hidden="true">→</span></a></div><div class="notice-row"><span class="notice-date">01</span><div><span class="notice-type">Admissions</span><h3>Explore diploma programmes at Dr. T.M.A. Pai Polytechnic</h3><p>Learn about our engineering programmes and the admissions process.</p></div><a href="/admissions/" aria-label="Learn about admissions">↗</a></div></div></section>
    <section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">Take the next step</p><h2>Make room for<br><em>what you can become.</em></h2></div><a class="button button-light" href="/admissions/">Admissions information <span aria-hidden="true">↗</span></a></div></section>`;
}

function aboutPage() {
  return `${pageIntro("About the Polytechnic", "A legacy of learning", "Dr. T.M.A. Pai Polytechnic is a technical education institution in Manipal, Karnataka, inspired by a belief in education as a force for individual and community growth.")}
    <section class="section article-section" id="about-us"><div class="container story-grid"><div class="story-image"><img src="/images/optimized/campus.webp" alt="The Polytechnic campus" loading="lazy"></div><div class="story-copy"><p class="eyebrow">About us</p><h2>Learning that connects<br><em>ideas with action.</em></h2><p>Established in 1985, Dr. T.M.A. Pai Polytechnic offers diploma education across a range of engineering disciplines. Our campus in Manipal provides a setting where students can develop practical skills, curiosity and confidence.</p><p>The Polytechnic is a unit of the Dr. T.M.A. Pai Foundation, Manipal, and is approved by AICTE, New Delhi, and affiliated to the Directorate of Technical Education, Government of Karnataka.</p></div></div></section>
    <section class="section values-section" id="vision"><div class="container values-grid"><div><p class="eyebrow">Our vision</p><h2>Empowering people<br><em>through education.</em></h2><p>To be a centre of technical learning that enables students to contribute meaningfully to society and the changing world of work.</p></div><div><p class="eyebrow">Our mission</p><h2>Skills. Character.<br><em>Opportunity.</em></h2><p>To provide accessible, practice-oriented technical education, nurture responsible citizens, and encourage lifelong learning and innovation.</p></div></div></section>
    <section class="section founder-section" id="governing-council"><div class="container founder-grid"><div class="founder-copy"><p class="eyebrow">Our foundation</p><h2>Education with<br><em>a larger purpose.</em></h2><p>The Polytechnic is part of the Dr. T.M.A. Pai Foundation, continuing a tradition of educational and community service in Manipal.</p><p>Institutional governance and leadership support the academic mission and the development of the Polytechnic community.</p><a class="text-link" href="/mandatory-disclosure/">Institutional information <span aria-hidden="true">→</span></a></div><div class="founder-portraits"><figure><img src="/images/image-2.jpg" alt="Founder Dr. T.M.A. Pai memorial" loading="lazy"><figcaption>Dr. T.M.A. Pai<br><small>Founder of Manipal</small></figcaption></figure><figure><img src="/images/image-5.png" alt="Dr. T.M.A. Pai" loading="lazy"><figcaption>Dr. T.M.A. Pai Foundation<br><small>Manipal</small></figcaption></figure></div></div></section>
    <section class="section leader-section" id="leadership"><div class="container leader-inner"><p class="eyebrow">Leadership & governance</p><h2>Guided by a commitment<br><em>to education.</em></h2><p>For current information on the Governing Council, President and Chairman, please contact the Polytechnic office.</p><a class="button button-dark" href="/contact/">Contact the office <span aria-hidden="true">↗</span></a></div></section>`;
}

function coursesPage() {
  return `${pageIntro("Courses", "Build practical skills", "Explore diploma programmes across engineering and emerging technology. Choose a subject that sparks your curiosity and start building your future.")}
    <section class="section"><div class="container">${courseCards()}</div></section>
    <section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">Interested in a programme?</p><h2>Let’s find your<br><em>next step.</em></h2></div><a class="button button-light" href="/admissions/">Admissions information <span aria-hidden="true">↗</span></a></div></section>`;
}

function admissionsPage() {
  const left = [courses[0], courses[3], courses[4], courses[5]];
  const right = [courses[7], courses[8], courses[9], courses[1], courses[2]];
  return `${pageIntro("Admissions", "Begin your journey", "Take your interest in technology and turn it into practical skills. Find programme details and contact the Polytechnic office for current admission guidance.")}
    <section class="section admission-section"><div class="container admission-banner"><div class="admission-heading"><img src="/images/image-1.png" alt="Polytechnic crest"><div><p class="admission-kicker">A Unit of Dr. T.M.A. Pai Foundation, Manipal</p><h2>Dr. T.M.A. Pai Polytechnic</h2><p class="admission-location">MANIPAL UDUPI DIST. 576 104</p><span>Approved by AICTE, New Delhi · Affiliated to DTE Govt. of Karnataka</span></div></div>
      <div class="admission-body"><div class="admission-list">${left.map(item => `<a href="/courses/#${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}"><span>↗</span>${item.name}</a>`).join("")}</div><div class="admission-seal"><span>Start here</span><b>Shape<br>what’s<br>next.</b><small>Admissions</small></div>      <div class="admission-list">${right.map(item => `<a href="/courses/#${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}"><span>↗</span>${item.name === "Cloud Computing and Big Data" ? "Cloud Computing & Big Data" : item.name}</a>`).join("")}</div></div>
      <div class="admission-bottom"><span>Explore your interests. Discover a practical path forward.</span><a href="/contact/">Ask the admissions office <span aria-hidden="true">↗</span></a></div>
    </div></section>
    <section class="section admission-help"><div class="container help-grid"><div><p class="eyebrow">Need guidance?</p><h2>We can help you<br><em>get started.</em></h2></div><div><p>Admission requirements and schedules can change. Please contact the Polytechnic office for the latest information about eligibility, application dates and required documents.</p><a class="button button-dark" href="/contact/">Contact the office <span aria-hidden="true">↗</span></a></div></div></section>`;
}

function departmentsPage() {
  return `${pageIntro("Departments", "Our academic community", "Meet the departments and services that make up life at Dr. T.M.A. Pai Polytechnic.")}
    <section class="section"><div class="container department-layout"><aside class="department-note"><p class="eyebrow">Learn together</p><h2>Expertise across<br><em>many disciplines.</em></h2><p>Our academic departments support practical learning, technical exploration and student development.</p><a class="text-link" href="/contact/">Connect with us <span aria-hidden="true">→</span></a></aside><div class="department-list">${departments.map((name, i) => `<a class="department-item" href="/courses/#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}"><span class="department-index">${String(i + 1).padStart(2, "0")}</span><span>${name}</span><span class="department-arrow" aria-hidden="true">↗</span></a>`).join("")}</div></div></section>`;
}

function facilitiesPage() {
  return `${pageIntro("Campus & Facilities", "A place to learn and belong", "Discover a campus community that supports learning, wellbeing and student life in Manipal.")}
    <section class="section"><div class="container facility-grid">${facilities.map((facility, i) => `<article class="facility-card" id="${facility.id}"><div class="facility-photo"><img src="${facility.image}" alt="${facility.title} at the Polytechnic" loading="lazy"><span>${String(i + 1).padStart(2, "0")}</span></div><div><p class="card-kicker">Campus life</p><h2>${facility.title}</h2><p>${facility.description}</p></div></article>`).join("")}</div></section>
    <section class="section campus-note"><div class="container campus-note-inner"><span class="note-icon">✳</span><p>For current details about campus access, hostel availability and facilities, please contact the Polytechnic office.</p><a class="text-link" href="/contact/">Get in touch <span aria-hidden="true">→</span></a></div></section>`;
}

function newsPage() {
  return `${pageIntro("News & Notices", "From our campus", "Updates, announcements and useful information for students, families and our wider community.")}
    <section class="section"><div class="container news-list"><article class="news-item"><div class="news-date"><span>01</span><small>Admissions</small></div><div><p class="eyebrow">Programme information</p><h2>Explore diploma programmes at Dr. T.M.A. Pai Polytechnic</h2><p>Discover the engineering and technology programmes offered at our Manipal campus.</p><a class="text-link" href="/courses/">Explore courses <span aria-hidden="true">→</span></a></div></article><article class="news-item"><div class="news-date"><span>02</span><small>Campus</small></div><div><p class="eyebrow">Visit us</p><h2>Find your way to our campus in Manipal</h2><p>We welcome prospective students and families to learn more about the Polytechnic.</p><a class="text-link" href="/contact/">Contact us <span aria-hidden="true">→</span></a></div></article></div></section>`;
}

function contactPage() {
  return `${pageIntro("Contact Us", "We would love to hear from you", "Get in touch with Dr. T.M.A. Pai Polytechnic for information about programmes, admissions and campus facilities.")}
    <section class="section"><div class="container contact-layout"><div class="contact-card"><p class="eyebrow">Visit the Polytechnic</p><h2>We’re in<br><em>Manipal.</em></h2><p>Dr. T.M.A. Pai Polytechnic<br>Manipal, Udupi District<br>Karnataka 576 104, India</p><a class="button button-dark" href="https://maps.google.com/?q=Dr+TMA+Pai+Polytechnic+Manipal" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a></div><div class="contact-image"><img src="/images/optimized/campus.webp" alt="Dr. T.M.A. Pai Polytechnic campus" loading="lazy"><div class="contact-caption">Dr. T.M.A. Pai Polytechnic <span>·</span> Manipal</div></div><div class="contact-details"><div><span>01</span><h3>Admissions & programmes</h3><p>For current eligibility, application dates and programme details, please contact the Polytechnic office.</p><a href="/admissions/">Admissions information ↗</a></div><div><span>02</span><h3>Institutional enquiries</h3><p>For general enquiries, visit the campus or use the directions link above to plan your visit.</p><a href="/mandatory-disclosure/">Institutional information ↗</a></div></div></div></section>`;
}

function disclosurePage() {
  const records = ["Institutional profile", "Approval & affiliation", "Courses offered", "Departments", "Campus facilities", "Contact information"];
  return `${pageIntro("Mandatory Disclosure", "Public information", "Institutional information for students, families and members of the public.")}
    <section class="section"><div class="container disclosure-layout"><div class="disclosure-intro"><p class="eyebrow">Institutional details</p><h2>Information about<br><em>our institution.</em></h2><p>Dr. T.M.A. Pai Polytechnic is a unit of the Dr. T.M.A. Pai Foundation, Manipal. The Polytechnic is approved by AICTE, New Delhi, and affiliated to DTE, Government of Karnataka.</p><p>For official documents and current records, please contact the Polytechnic office.</p><a class="button button-dark" href="/mandatory-disclosure/Mandatory-disclosure.pdf" target="_blank" rel="noopener noreferrer">Request information <span aria-hidden="true">↗</span></a></div><div class="disclosure-list">${records.map((item, index) => `<a href="${index === 2 ? "/courses/" : index === 3 ? "/academics/departments/" : index === 4 ? "/facilities/" : "/contact/"}"><span>${String(index + 1).padStart(2, "0")}</span><b>${item}</b><span aria-hidden="true">↗</span></a>`).join("")}</div></div></section>`;
}

const templates = {
  "/": homePage,
  "/about": aboutPage,
  "/courses": coursesPage,
  "/admissions": admissionsPage,
  "/academics/departments": departmentsPage,
  "/facilities": facilitiesPage,
  "/news": newsPage,
  "/contact": contactPage,
  "/mandatory-disclosure": disclosurePage
};

document.getElementById("app").innerHTML = shell((templates[path] || homePage)());
document.getElementById("year").textContent = String(new Date().getFullYear());

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !isOpen);
});

document.querySelectorAll(".has-dropdown > .nav-link").forEach(link => {
  link.addEventListener("click", event => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      const item = link.parentElement;
      if (!item.classList.contains("dropdown-open")) {
        event.preventDefault();
        item.classList.add("dropdown-open");
        link.setAttribute("aria-expanded", "true");
      }
    }
  });
});

const revealElements = document.querySelectorAll(
  ".section, .page-intro, .trust-strip, .cta-band"
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealElements.forEach(element => {
    element.classList.add("reveal-item");
    revealObserver.observe(element);
  });
  document.body.classList.add("reveal-ready");
}

let scrollFrame = 0;
window.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    document.body.classList.toggle("scrolled", window.scrollY > 24);
    scrollFrame = 0;
  });
}, { passive: true });
