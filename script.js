const projects = [
  {
    number:"PROJECT 01", title:"BOWAR", subtitle:"Website Pemesanan Komputer Warnet",
    image:"assets/Bowar.png",
    description:"Proyek website pemesanan komputer untuk kebutuhan operasional warnet. Proyek ini berfokus pada pemahaman kebutuhan sistem dan penyusunan dokumentasi.",
    goal:"Menyusun gambaran sistem pemesanan komputer warnet agar kebutuhan dan proses pengguna dapat dipahami dengan lebih terstruktur.",
    role:"Berkontribusi pada analisis kebutuhan sistem, dokumentasi proyek, penyusunan laporan, dan persiapan presentasi.",
    learning:"Memahami pentingnya menggali kebutuhan pengguna, mendokumentasikan proses, dan menyampaikan rancangan sistem.",
    tools:"Analisis kebutuhan sistem, dokumentasi proyek, laporan, dan presentasi."
  },
  {
    number:"PROJECT 02", title:"Smart Waste Management", subtitle:"Sistem Pemantauan Tempat Sampah Berbasis IoT",
    image:"assets/Smart Wastejpeg.png",
    description:"Konsep sistem pemantauan tempat sampah pintar yang memanfaatkan Internet of Things untuk memantau kondisi kapasitas tempat sampah.",
    goal:"Merancang konsep pemantauan yang membantu mengetahui kondisi tempat sampah melalui sensor dan konektivitas internet.",
    role:"Berkontribusi pada perancangan konsep, identifikasi kebutuhan sistem, arsitektur, serta alur kerja sistem.",
    learning:"Mengenal integrasi perangkat IoT, sensor, komunikasi MQTT, dashboard, dan penyimpanan data.",
    tools:"ESP32, Sensor Ultrasonik, WiFi, MQTT HiveMQ, Node-RED, dan Database."
  },
  {
    number:"PROJECT 03", title:"Penelitian Generative AI", subtitle:"Analisis Efektivitas Jenis Prompt untuk Menghasilkan Kode pada Generative AI",
    image:"assets/Generative AI.png",
    description:"Penelitian yang membahas efektivitas beberapa jenis prompt untuk menghasilkan kode menggunakan Generative AI.",
    goal:"Menganalisis perbedaan hasil dari Zero-shot, Instruction-based, Contextual, dan Contextual + RAG pada tugas pembuatan kode.",
    role:"Berkontribusi dalam penyusunan laporan penelitian, pengolahan data, dan analisis hasil penelitian.",
    learning:"Memahami proses penelitian, perbandingan jenis prompt, pengolahan data, dan interpretasi hasil analisis.",
    tools:"Zero-shot, Instruction-based, Contextual, Contextual + RAG, SPSS, dan NVivo 12."
  },
  {
    number:"PROJECT 04", title:"Analisis Kali Linux dan Ubuntu", subtitle:"Analisis Sistem Operasi Kali Linux dan Ubuntu",
    image:"assets/Kali linux.png",
    description:"Proyek analisis dan perbandingan dua sistem operasi Linux, yaitu Kali Linux dan Ubuntu.",
    goal:"Memahami karakteristik, fungsi, serta perbedaan penggunaan kedua sistem operasi sesuai kebutuhan.",
    role:"Berkontribusi pada dokumentasi teknis, pengumpulan informasi, analisis, dan penyusunan perbandingan.",
    learning:"Mengenal lingkungan Linux serta memahami bahwa pemilihan sistem operasi perlu disesuaikan dengan tujuan penggunaannya.",
    tools:"Kali Linux, Ubuntu, dokumentasi teknis, dan analisis perbandingan."
  },
  {
    number:"PROJECT 05", title:"Animal Tic Tac Arena", subtitle:"Game Design Document",
    image:"assets/Animal Tic tac toe.png",
    description:"Penyusunan dokumen rancangan permainan Animal Tic Tac Arena sebagai acuan konsep dan mekanisme game.",
    goal:"Mendefinisikan konsep permainan, aturan, karakter, kemampuan khusus, dan sistem peringkat secara terstruktur.",
    role:"Berkontribusi pada perancangan gameplay, aturan permainan, karakter, kemampuan khusus, dan sistem peringkat.",
    learning:"Memahami cara menerjemahkan ide permainan menjadi dokumen desain yang memiliki aturan dan alur yang jelas.",
    tools:"Game Design Document, gameplay design, character design, dan sistem peringkat."
  },
  {
    number:"PROJECT 06", title:"JIWA+", subtitle:"Perancangan Pengembangan Aplikasi Jiwa+",
    image:"assets/Jiwa+.png",
    description:"Proyek perancangan pengembangan aplikasi Jiwa+ dengan fokus pada analisis kondisi aplikasi dan kebutuhan penggunanya.",
    goal:"Mengidentifikasi permasalahan aplikasi dan merumuskan usulan solusi yang sesuai dengan kebutuhan pengguna.",
    role:"Berkontribusi pada analisis permasalahan aplikasi, penyusunan usulan solusi, dan identifikasi kebutuhan pengguna.",
    learning:"Melatih cara melihat sebuah aplikasi dari sudut pandang pengguna serta menghubungkan masalah dengan kebutuhan sistem.",
    tools:"Analisis aplikasi, identifikasi kebutuhan pengguna, dan perancangan solusi."
  },
  {
    number:"PROJECT 07", title:"Analisis Topologi Jaringan JN Gaming", subtitle:"Analisis Topologi Jaringan di Warnet JN Gaming",
    image:"assets/JN Gaming.png",
    description:"Analisis struktur jaringan komputer di lingkungan warnet JN Gaming dan hubungan komunikasi antarperangkat.",
    goal:"Memahami susunan topologi jaringan serta bagaimana perangkat saling terhubung dan bertukar data.",
    role:"Berkontribusi pada analisis komunikasi data, struktur topologi, dan hubungan antarperangkat.",
    learning:"Memahami konsep dasar topologi jaringan dan pentingnya struktur jaringan dalam mendukung konektivitas.",
    tools:"Komunikasi data, topologi jaringan, dan analisis hubungan antarperangkat."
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
  document.getElementById("modalImage").alt = `Dokumentasi ${p.title}`;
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
