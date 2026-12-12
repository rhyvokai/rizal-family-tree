const familyData = {
  parents: [
    {
      id: "francisco",
      role: "Father",
      name: "Francisco Mercado Rizal",
      nickname: 'Known as "Don Kikoy"',
      years: "May 11, 1818 – January 5, 1898",
      image: "images/francisco.jpg",
      spouse: "Teodora Alonso Realonda (married June 28, 1848)",
      legacy: "Cultivated prosperous farmlands in Calamba and instilled a deep sense of dignity, independence, and diligence in his children.",
      chronicle: [
        "Born in Biñan, Laguna, Francisco Mercado was the youngest of thirteen children of Juan Mercado and Cirila Alejandro. He studied Latin and Philosophy at the Colegio de San Jose in Manila before moving to Calamba to become a tenant-farmer of the Dominican-owned hacienda.",
        "Hardworking, quiet, and strong-willed, Don Francisco became one of Calamba's most respected citizens and served as Cabeza de Barangay. José Rizal fondly described him in his memoirs as 'a model of fathers.'",
        "In his later years, he endured severe persecution and eviction from his Calamba lands by Spanish authorities due to his son's reformist writings. He passed away in Manila in January 1898, a little over a year after José's execution."
      ]
    },
    {
      id: "teodora",
      role: "Mother",
      name: "Teodora Alonso Realonda",
      nickname: 'Known as "Doña Lolay"',
      years: "November 8, 1826 – August 16, 1911",
      image: "images/teodora.jpg",
      spouse: "Francisco Mercado Rizal",
      legacy: "José Rizal's very first teacher, who nurtured his love for poetry, literature, mathematics, and moral courage.",
      chronicle: [
        "Born in Manila and educated at the prestigious Colegio de Santa Rosa, Doña Teodora was a woman of remarkable intellect, literary culture, and business acumen. She managed the family's agricultural enterprises, flour mill, and home store in Calamba.",
        "She taught young José how to read, write, and pray, famously imparting the moral lesson of the Moth and the Flame. She suffered unjust imprisonment for two and a half years on fabricated charges, walking 50 kilometers from Calamba to Santa Cruz—an injustice that deeply awakened José's nationalist consciousness.",
        "After Philippine independence from Spain, the American colonial government offered her a life pension, which she patriotically declined, stating that her family had never fought for money."
      ]
    }
  ],
  children: [
    {
      id: "saturnina",
      role: "1st Child (Eldest)",
      name: "Saturnina Rizal",
      nickname: 'Nickname: "Neneng"',
      years: "1850 – 1913",
      image: "images/saturnina.jpg",
      spouse: "Manuel Timoteo Hidalgo of Tanauan, Batangas",
      legacy: "Acted as a second mother to José and helped finance his education in Europe.",
      chronicle: [
        "As the eldest of the Rizal siblings, Saturnina studied at La Concordia College in Manila and took on a maternal role in raising her younger brothers and sisters.",
        "Together with her husband Manuel Hidalgo, she frequently sent financial support and updates from home while José was studying in Spain. In 1909, she published Pascual Poblete's Tagalog translation of Noli Me Tángere."
      ]
    },
    {
      id: "paciano",
      role: "2nd Child (Only Brother)",
      name: "Paciano Rizal",
      nickname: 'Nickname: "Uto" / General Paciano',
      years: "1851 – 1930",
      image: "images/paciano.jpg",
      spouse: "Severina Decena (common-law partner)",
      legacy: "José's closest confidant, financial benefactor, and later a Brigadier General in the Philippine Revolution.",
      chronicle: [
        "Ten years older than José, Paciano acted as a second father and mentor. A former student and close friend of the martyred Father José Burgos, Paciano introduced young José to early nationalist ideals and advised him to use the surname 'Rizal' to avoid Spanish suspicion.",
        "He secretly funded José's studies in Europe from his farm income. Following José's execution in December 1896, Paciano joined Emilio Aguinaldo's revolutionary forces, rising to the rank of General in Laguna before retiring to a quiet agricultural life in Los Baños."
      ]
    },
    {
      id: "narcisa",
      role: "3rd Child",
      name: "Narcisa Rizal",
      nickname: 'Nickname: "Sisa"',
      years: "1852 – 1939",
      image: "images/narcisa.jpg",
      spouse: "Antonio Lopez (teacher and musician)",
      legacy: "Located José Rizal's unmarked grave in Paco Cemetery and preserved family memories.",
      chronicle: [
        "A talented teacher and musician, Narcisa was fiercely loyal to her brother José and pawned her jewelry to help fund his European travels.",
        "After José's execution on December 30, 1896, Spanish authorities hid his burial site. Narcisa tirelessly searched cemeteries across Manila until she discovered fresh earth at Paco Cemetery, bribing the gravedigger to place a plaque marked 'RPJ' (José's initials in reverse) to safeguard his remains."
      ]
    },
    {
      id: "olympia",
      role: "4th Child",
      name: "Olympia Rizal",
      nickname: 'Nickname: "Ypia"',
      years: "1855 – 1887",
      image: "images/olympia.jpg",
      spouse: "Silvestre Ubaldo (telegraph operator)",
      legacy: "Served as José's confidante regarding his early romance with Segunda Katigbak.",
      chronicle: [
        "Olympia studied at La Concordia College, where she became close friends with Segunda Katigbak—José's first love—making Olympia the frequent intermediary between the two.",
        "She married Silvestre Ubaldo, a telegraph operator in Manila. Tragically, she died of childbirth complications in September 1887 while José was abroad."
      ]
    },
    {
      id: "lucia",
      role: "5th Child",
      name: "Lucia Rizal",
      nickname: "Lucia Mercado Rizal",
      years: "1857 – 1919",
      image: "images/lucia.jpg",
      spouse: "Mariano Herbosa of Calamba",
      legacy: "Endured colonial persecution alongside her family when her husband was denied a Catholic burial.",
      chronicle: [
        "Lucia married Mariano Herbosa of Calamba. When Mariano died of cholera in 1889, the local Spanish friars refused him a Christian burial solely because he was José Rizal's brother-in-law.",
        "This incident prompted Rizal to write his scathing essay 'Una Profanación' (A Profanation) in La Solidaridad, exposing friar abuses in the Philippines."
      ]
    },
    {
      id: "maria",
      role: "6th Child",
      name: "Maria Rizal",
      nickname: 'Nickname: "Biang"',
      years: "1859 – 1945",
      image: "images/maria.jpg",
      spouse: "Daniel Faustino Cruz of Biñan, Laguna",
      legacy: "Recipient of many of José's most personal letters, including his plans to marry Josephine Bracken.",
      chronicle: [
        "Maria was one of José's closest confidantes among his sisters. It was to Maria that José confided his desire to marry Josephine Bracken despite the initial reservations of their family.",
        "Her son, Mauricio Cruz, later studied under José during his exile in Dapitan."
      ]
    },
    {
      id: "jose",
      role: "7th Child (National Hero)",
      name: "Dr. José Protacio Rizal",
      nickname: 'Nickname: "Pepe"',
      years: "June 19, 1861 – December 30, 1896",
      image: "images/jose.jpg",
      spouse: "Josephine Bracken (common-law wife in Dapitan)",
      legacy: "Philippine National Hero, polymath, ophthalmologist, and author of Noli Me Tángere and El Filibusterismo.",
      featured: true,
      chronicle: [
        "Born in Calamba, Laguna, José Rizal was a brilliant polymath—physician, novelist, poet, sculptor, linguist, and leading voice of the Propaganda Movement in Spain.",
        "Through his landmark novels Noli Me Tángere (1887) and El Filibusterismo (1891), he exposed the systemic abuses of Spanish colonial rule and awakened Filipino national identity.",
        "Exiled to Dapitan in 1892, he established a school, hospital, and community water system. Arrested in 1896 and convicted of rebellion, sedition, and conspiracy, he was executed by firing squad at Bagumbayan (now Luneta) on December 30, 1896, becoming the enduring symbol of Philippine freedom."
      ]
    },
    {
      id: "concepcion",
      role: "8th Child",
      name: "Concepción Rizal",
      nickname: 'Nickname: "Concha"',
      years: "1862 – 1865",
      image: "images/concepcion.jpg",
      spouse: "None (died in childhood)",
      legacy: "Her passing at age three caused José Rizal's very first deep sorrow.",
      chronicle: [
        "Born a year after José, Concepción was his favorite playmate during their early childhood in Calamba.",
        "She died of illness in 1865 at only three years old. Rizal later wrote in his memoirs: 'When I was four years old, I lost my little sister Concha, and then for the first time I shed tears caused by love and grief.'"
      ]
    },
    {
      id: "josefa",
      role: "9th Child",
      name: "Josefa Rizal",
      nickname: 'Nickname: "Panggoy"',
      years: "1865 – 1945",
      image: "images/josefa.jpg",
      spouse: "Unmarried",
      legacy: "Served as President of the Women's Chapter of the Katipunan.",
      chronicle: [
        "Despite living with epilepsy throughout her life, Josefa was fiercely patriotic. After José's execution, she joined the Katipunan alongside her sister Trinidad and was elected president of its women's section.",
        "She remained unmarried and lived out her later years with Trinidad, passing away in 1945 at the age of 80."
      ]
    },
    {
      id: "trinidad",
      role: "10th Child",
      name: "Trinidad Rizal",
      nickname: 'Nickname: "Trining"',
      years: "1868 – 1951",
      image: "images/trinidad.jpg",
      spouse: "Unmarried",
      legacy: "Custodian of the alcohol lamp containing Rizal's final poem, 'Mi Último Adiós'.",
      chronicle: [
        "On the eve of his execution on December 29, 1896, José gave Trinidad an alcohol cooking stove (cocinilla), whispering in English so the guards would not understand: 'There is something inside.'",
        "Inside the lamp, Trinidad and her sisters found the folded manuscript of 'Mi Último Adiós' (My Last Farewell). A member of the Katipunan, Trinidad outlived all of her siblings, passing away in 1951."
      ]
    },
    {
      id: "soledad",
      role: "11th Child (Youngest)",
      name: "Soledad Rizal",
      nickname: 'Nickname: "Choleng"',
      years: "1870 – 1929",
      image: "images/soledad.jpg",
      spouse: "Pantaleon Quintero of Calamba",
      legacy: "Considered the best-educated among Rizal's sisters and became a respected teacher.",
      chronicle: [
        "The youngest of the eleven Rizal children, Soledad studied at La Concordia College and became a dedicated educator.",
        "José wrote her thoughtful letters praising her dedication to teaching while advising her to always set a noble moral example for her students and family."
      ]
    }
  ]
};

// Generates an elegant vintage SVG placeholder if a local image isn't added yet
function getFallbackAvatar(name) {
  const initials = name
    .replace("Dr. ", "")
    .split(" ")
    .slice(0, 2)
    .map(part => part[0])
    .join("");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <rect width="300" height="300" fill="#dfd3c3"/>
      <circle cx="150" cy="115" r="52" fill="#b89f82"/>
      <path d="M60 275 C60 205, 240 205, 240 275" fill="#b89f82"/>
      <text x="150" y="290" font-family="Georgia, serif" font-size="22" fill="#4a3b32" text-anchor="middle">${initials}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createMemberCard(member) {
  const card = document.createElement("article");
  card.className = `member-card ${member.featured ? "featured-hero" : ""}`;
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Read chronicle of ${member.name}`);

  const fallback = getFallbackAvatar(member.name);

  card.innerHTML = `
    <div class="portrait-frame">
      <img src="${member.image}" alt="${member.name}" onerror="this.onerror=null;this.src='${fallback}';" />
    </div>
    <span class="birth-order">${member.role}</span>
    <h3>${member.name}</h3>
    <p class="card-years">${member.years}</p>
    <span class="read-cue">View Chronicle &rarr;</span>
  `;

  card.addEventListener("click", () => openModal(member, fallback));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(member, fallback);
    }
  });

  return card;
}

// Render Tree
const parentsContainer = document.getElementById("parents-container");
const childrenContainer = document.getElementById("children-container");

familyData.parents.forEach(parent => {
  parentsContainer.appendChild(createMemberCard(parent));
});

familyData.children.forEach(child => {
  childrenContainer.appendChild(createMemberCard(child));
});

// Modal Logic
const modal = document.getElementById("chronicle-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalBackdrop = document.getElementById("modal-backdrop");

function openModal(member, fallback) {
  const modalImg = document.getElementById("modal-img");
  modalImg.src = member.image;
  modalImg.alt = member.name;
  modalImg.onerror = function () {
    this.onerror = null;
    this.src = fallback;
  };

  document.getElementById("modal-badge").textContent = member.role;
  document.getElementById("modal-years").textContent = member.years;
  document.getElementById("modal-name").textContent = member.name;
  document.getElementById("modal-nickname").textContent = member.nickname;
  document.getElementById("modal-spouse").textContent = member.spouse;
  document.getElementById("modal-legacy").textContent = member.legacy;

  const chronicleDiv = document.getElementById("modal-chronicle");
  chronicleDiv.innerHTML = member.chronicle.map(p => `<p>${p}</p>`).join("");

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});