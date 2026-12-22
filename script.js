const projects = [
  {
    number:"PROJECT 01", title:"BOWAR", subtitle:"Internet Cafe PC Booking Website",
    image:"assets/Bowar.png",
    description:"A computer booking website project designed for internet cafe operational needs. This project focused on understanding system requirements and preparing structured documentation.",
    goal:"To map out an internet cafe PC booking system so user requirements and workflows can be understood in a structured manner.",
    role:"Contributed to system requirements analysis, project documentation, report writing, and presentation preparation.",
    learning:"Learned the importance of eliciting user requirements, documenting workflows, and presenting system designs clearly.",
    tools:"System Requirements Analysis, Project Documentation, Reporting, and Presentation."
  },
  {
    number:"PROJECT 02", title:"Smart Waste Management", subtitle:"IoT-Based Trash Bin Monitoring System",
    image:"assets/Smart Wastejpeg.png",
    description:"A smart waste bin monitoring system concept utilizing the Internet of Things (IoT) to track bin fill levels in real time.",
    goal:"To design a monitoring concept that tracks waste capacity through sensors and internet connectivity.",
    role:"Contributed to concept design, system requirements identification, system architecture, and workflow mapping.",
    learning:"Gained familiarity with IoT device integration, sensors, MQTT communication, dashboards, and data storage.",
    tools:"ESP32, Ultrasonic Sensor, WiFi, HiveMQ MQTT, Node-RED, and Database."
  },
  {
    number:"PROJECT 03", title:"Generative AI Research", subtitle:"Effectiveness Analysis of Prompt Types for Code Generation in Generative AI",
    image:"assets/Generative Prompt AI.png",
    description:"A research study examining the effectiveness of different prompt engineering techniques for generating code using Generative AI.",
    goal:"To analyze output differences among Zero-shot, Instruction-based, Contextual, and Contextual + RAG prompts in code generation tasks.",
    role:"Contributed to research report writing, data processing, and analytical interpretation of results.",
    learning:"Understood the research methodology, prompt comparison frameworks, data processing, and result interpretation.",
    tools:"Zero-shot, Instruction-based, Contextual, Contextual + RAG, SPSS, and NVivo 12."
  },
  {
    number:"PROJECT 04", title:"Kali Linux & Ubuntu Analysis", subtitle:"Operating System Analysis and Comparison of Kali Linux and Ubuntu",
    image:"assets/Kali linux.png",
    description:"An analytical and comparative study of two Linux distributions: Kali Linux and Ubuntu.",
    goal:"To understand the characteristics, core functions, and use-case differences of both operating systems.",
    role:"Contributed to technical documentation, information gathering, analysis, and comparative evaluation.",
    learning:"Explored Linux environments and learned how operating system selection depends on specific operational goals.",
    tools:"Kali Linux, Ubuntu, Technical Documentation, and Comparative Analysis."
  },
  {
    number:"PROJECT 05", title:"Animal Tic Tac Arena", subtitle:"Game Design Document",
    image:"assets/Animal Tic tac toe.png",
    description:"Authored the Game Design Document (GDD) for Animal Tic Tac Arena as a blueprint for game concepts and mechanics.",
    goal:"To define the game concept, core rules, characters, special abilities, and ranking system in a structured format.",
    role:"Contributed to gameplay design, rule mechanics, character concepts, special abilities, and ranking system design.",
    learning:"Learned how to translate game ideas into a structured design document with clear rules and user flows.",
    tools:"Game Design Document, Gameplay Design, Character Design, and Ranking System."
  },
  {
    number:"PROJECT 06", title:"JIWA+", subtitle:"Jiwa+ Application Development Design",
    image:"assets/Janji jiwa.png",
    description:"An application development design project for Jiwa+, focusing on analyzing existing app conditions and user needs.",
    goal:"To identify usability and functional pain points and formulate proposed solutions aligned with user needs.",
    role:"Contributed to application issue analysis, solution proposals, and user requirements identification.",
    learning:"Practiced evaluating an application from the user's perspective and connecting pain points to system requirements.",
    tools:"Application Analysis, User Requirements Identification, and Solution Design."
  },
  {
    number:"PROJECT 07", title:"JN Gaming Network Topology", subtitle:"Network Topology Analysis at JN Gaming Internet Cafe",
    image:"assets/JN Gaming.png",
    description:"An analysis of the computer network infrastructure and device-to-device communication at JN Gaming internet cafe.",
    goal:"To understand the network topology layout and how devices interconnect and exchange data.",
    role:"Contributed to data communication analysis, topology structure mapping, and inter-device relationship analysis.",
    learning:"Grasped fundamental network topology concepts and the role of structured network design in reliable connectivity.",
    tools:"Data Communication, Network Topology, and Inter-Device Relationship Analysis."
  }
];

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = [...document.querySelectorAll(".nav-link")];
const modal = document.getElementById("projectModal");
const toTop = document.getElementById("toTop");

menuToggle.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.innerHTML = opened ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

navItems.forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
}));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

function openProject(index) {
  const p = projects[index];
  if (!p) return;
  document.getElementById("modalNumber").textContent = p.number;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSubtitle").textContent = p.subtitle;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = `${p.title} documentation`;
  document.getElementById("modalDescription").textContent = p.description;
  document.getElementById("modalGoal").textContent = p.goal;
  document.getElementById("modalRole").textContent = p.role;
  document.getElementById("modalLearning").textContent = p.learning;
  document.getElementById("modalTools").textContent = p.tools;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => openProject(Number(card.dataset.project)));
});
document.getElementById("modalClose").addEventListener("click", closeProject);
document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 500);
}, {passive:true});
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

if (window.lucide) lucide.createIcons();