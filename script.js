/* =========================================================
   MARC EVENT — TRILINGUAL I18N (FR / EN / ES), THEME TOGGLE & BOOKING
   ========================================================= */

const WHATSAPP_NUMBER = "50937148406";

const translations = {
  fr: {
    brand_tagline: "L'Art de Sublimer Vos Moments",
    nav_about: "À propos",
    nav_gallery: "Galerie",
    nav_events: "Événements",
    nav_donations: "Dons",
    nav_contact: "Contact",
    theme_dark: "Nuit",
    theme_light: "Jour",
    hero_badge: "Agence Événementielle & Production",
    hero_title: "Créons Ensemble des Expériences Inoubliables",
    hero_desc: "De la conception scénique à la coordination complète, Marc Event transforme vos galas, concerts, conférences et célébrations privées en moments d'exception.",
    hero_cta_events: "Événements à venir",
    hero_cta_contact: "Nous Contacter",
    stat_events: "Événements Réalisés",
    stat_guests: "Participants Satisfaits",
    stat_passion: "Engagement & Rigueur",
    about_kicker: "Identité & Vision",
    about_title: "À Propos de Nous",
    who_title: "Qui Sommes-Nous ?",
    who_text: "Marc Event est une agence spécialisée dans la planification, la production et la gestion d'événements culturels, corporatifs et sociaux. Nous allions créativité, rigueur logistique et élégance pour offrir des prestations sur mesure.",
    mission_title: "Notre Mission",
    mission_text: "Offrir à chaque client et chaque spectateur une expérience immersive, fluide et mémorable en valorisant les talents locaux, la culture et l'excellence organisationnelle à chaque étape.",
    objectives_title: "Nos Objectifs",
    obj_1: "Élever les standards de la production événementielle en Haïti et à l'international.",
    obj_2: "Créer des plateformes de rencontre entre artistes, entrepreneurs et public.",
    obj_3: "Garantir une sécurité, une ponctualité et une hospitalité irréprochables.",
    team_title: "Présentation de l’Équipe",
    team_subtitle: "Des professionnels passionnés dédiés à la réussite de chaque projet.",
    role_ceo: "Fondateur & Directeur Général",
    bio_ceo: "Stratège événementiel et directeur artistique avec plus de 8 ans d'expérience dans la production de grands rassemblements.",
    role_ops: "Directeur des Opérations & Logistique",
    bio_ops: "Expert en coordination terrain, gestion des prestataires, accueil VIP et respect strict des chronogrammes.",
    role_tech: "Responsable Technique & Scénographie",
    bio_tech: "Spécialiste son, lumière, design de scène et intégration audiovisuelle haute définition.",
    role_comm: "Chargé de Communication & Relations Presse",
    bio_comm: "Pilote l'image de marque, les partenariats sponsors, la billetterie et la couverture médiatique.",
    gallery_kicker: "Réalisations & Retours",
    gallery_title: "Galerie d’Événements Réalisés",
    gallery_desc: "Découvrez nos productions passées accompagnées de nos analyses professionnelles, des avis des participants et des échos de la presse.",
    filter_all: "Tous",
    filter_gala: "Galas & Prestige",
    filter_concert: "Concerts & Culture",
    filter_corp: "Conférences",
    tag_completed: "Réalisé",
    pro_note_label: "Commentaire Professionnel :",
    gal_1_pro: "Scénographie sur mesure pour 450 invités VIP, acoustique calibrée et service protocolaire synchronisé à la minute près.",
    gal_1_user: "« Une organisation impeccable du tapis rouge jusqu'au dernier morceau. L'ambiance était magique ! » — R. Desrosiers, Participant",
    gal_1_press: "Journal Le Nouvelliste / Presse Culturelle : « Marc Event signe l'une des soirées les plus élégantes et mieux structurées de la saison. »",
    gal_2_pro: "Gestion de foule de plus de 2 500 spectateurs, double scène rotative réduisant les temps de pause entre artistes à 7 minutes.",
    gal_2_user: "« Zéro attente à l'entrée, son cristallin et sécurité rassurante. Vivement la prochaine édition ! » — M. Toussaint, Spectatrice",
    gal_2_press: "Radio Télé Caraïbes (Chronique Culture) : « Une maîtrise technique rare qui confirme le professionnalisme de l'équipe Marc Event. »",
    gal_3_pro: "Production hybride avec diffusion en direct, traduction simultanée et espaces de networking interactifs pour 600 jeunes entrepreneurs.",
    gal_3_user: "« Chaque panel a commencé à l'heure exacte. J'ai noué des contacts précieux grâce à l'espace B2B. » — J. Baptiste, Participant",
    gal_3_press: "Mag Haïti Économie : « Un modèle d'organisation corporative au service de l'innovation. »",
    events_kicker: "Billetterie & Agenda",
    events_title: "Événements à Venir",
    events_desc: "Consultez nos prochains rendez-vous, découvrez les flyers officiels et réservez votre place en quelques clics.",
    view_flyer: "Voir le Flyer",
    btn_buy_ticket: "Réserver ma place / Acheter un ticket",
    don_kicker: "Soutenir l'Excellence",
    don_title: "Dons & Partenariats",
    don_desc: "Si vous aimez Marc Event et son travail, faites un don pour supporter l’équipe et contribuer au rayonnement de nos projets culturels et communautaires.",
    don_choose_amount: "Choisissez le montant de votre soutien",
    don_selected_label: "Montant sélectionné :",
    don_methods_title: "Moyens de contribution disponibles",
    copy: "Copier",
    btn_confirm_don: "Confirmer mon don via WhatsApp",
    sponsor_box_title: "Associez Votre Marque à Nos Événements",
    sponsor_box_text: "Bénéficiez d'une visibilité premium sur nos supports officiels, nos scènes, nos campagnes digitales et nos espaces VIP.",
    btn_become_sponsor: "Devenir Sponsor Officiel",
    contact_kicker: "Parlons de Votre Projet",
    contact_title: "Contactez Marc Event",
    contact_direct: "Coordonnées Directes",
    contact_sub: "Disponible pour l'organisation d'événements, la billetterie et les partenariats officiels.",
    phone_label: "Téléphone & WhatsApp",
    location_label: "Zone d'intervention",
    form_name: "Nom complet",
    form_phone: "Téléphone / Email",
    form_subject: "Objet de votre demande",
    opt_event: "Organiser un événement",
    opt_sponsor: "Devenir Sponsor Officiel",
    opt_ticket: "Information Billetterie / VIP",
    opt_press: "Presse & Médias",
    form_message: "Message",
    form_submit: "Envoyer sur WhatsApp (+509 37 14 8406)",
    footer_sponsors: "Sponsors Officiels :",
    footer_about: "Excellence, créativité et rigueur au service de vos événements.",
    footer_nav: "Navigation",
    footer_contact_title: "Contact Rapide",
    footer_follow: "Suivez-Nous",
    footer_rights: "Tous droits réservés.",
    modal_ticket_title: "Réservation de Ticket",
    modal_buyer_name: "Votre nom complet",
    modal_tier: "Catégorie",
    modal_qty: "Quantité",
    modal_pay: "Moyen de paiement souhaité",
    modal_confirm: "Finaliser la réservation sur WhatsApp"
  },

  en: {
    brand_tagline: "The Art of Elevating Your Moments",
    nav_about: "About Us",
    nav_gallery: "Gallery",
    nav_events: "Events",
    nav_donations: "Donate",
    nav_contact: "Contact",
    theme_dark: "Dark",
    theme_light: "Light",
    hero_badge: "Event Planning & Production Agency",
    hero_title: "Let's Create Unforgettable Experiences Together",
    hero_desc: "From stage design to full-scale coordination, Marc Event turns your galas, concerts, conferences, and private celebrations into extraordinary moments.",
    hero_cta_events: "Upcoming Events",
    hero_cta_contact: "Contact Us",
    stat_events: "Completed Events",
    stat_guests: "Happy Attendees",
    stat_passion: "Commitment & Precision",
    about_kicker: "Identity & Vision",
    about_title: "About Us",
    who_title: "Who We Are",
    who_text: "Marc Event is a premier agency specializing in planning, producing, and managing cultural, corporate, and social events. We combine creativity, logistical rigor, and elegance to deliver tailored experiences.",
    mission_title: "Our Mission",
    mission_text: "To provide every client and guest with an immersive, seamless, and memorable experience while showcasing local talent, culture, and organizational excellence at every step.",
    objectives_title: "Our Objectives",
    obj_1: "Raise event production standards in Haiti and internationally.",
    obj_2: "Build meaningful platforms connecting artists, entrepreneurs, and audiences.",
    obj_3: "Guarantee impeccable safety, punctuality, and VIP hospitality.",
    team_title: "Meet Our Team",
    team_subtitle: "Passionate professionals dedicated to the success of every project.",
    role_ceo: "Founder & Chief Executive Officer",
    bio_ceo: "Event strategist and artistic director with over 8 years of experience producing large-scale gatherings.",
    role_ops: "Director of Operations & Logistics",
    bio_ops: "Expert in on-site coordination, vendor management, VIP hospitality, and strict schedule execution.",
    role_tech: "Technical & Stage Design Lead",
    bio_tech: "Specialist in sound engineering, lighting, stage architecture, and HD audiovisual integration.",
    role_comm: "Communications & Press Relations Manager",
    bio_comm: "Leads brand identity, official sponsorships, ticketing operations, and media coverage.",
    gallery_kicker: "Portfolio & Reviews",
    gallery_title: "Past Events Gallery",
    gallery_desc: "Explore our completed productions alongside professional insights, attendee feedback, and press coverage.",
    filter_all: "All",
    filter_gala: "Galas & Prestige",
    filter_concert: "Concerts & Culture",
    filter_corp: "Conferences",
    tag_completed: "Completed",
    pro_note_label: "Professional Review:",
    gal_1_pro: "Bespoke stage design for 450 VIP guests, calibrated acoustics, and protocol service synchronized to the minute.",
    gal_1_user: "“Flawless organization from the red carpet to the final song. The atmosphere was magical!” — R. Desrosiers, Attendee",
    gal_1_press: "Le Nouvelliste / Cultural Press: “Marc Event delivers one of the most elegant and well-structured evenings of the season.”",
    gal_2_pro: "Crowd management for over 2,500 attendees with a dual rotating stage reducing artist changeovers to 7 minutes.",
    gal_2_user: "“Zero waiting at the gate, crystal-clear sound, and reassuring security. Can't wait for the next one!” — M. Toussaint, Guest",
    gal_2_press: "Radio Télé Caraïbes: “Rare technical mastery confirming the professionalism of the Marc Event team.”",
    gal_3_pro: "Hybrid production with live streaming, simultaneous translation, and interactive B2B networking zones for 600 young entrepreneurs.",
    gal_3_user: "“Every panel started right on time. I made valuable connections in the B2B lounge.” — J. Baptiste, Participant",
    gal_3_press: "Haïti Économie Mag: “A benchmark in corporate organization driving innovation.”",
    events_kicker: "Ticketing & Schedule",
    events_title: "Upcoming Events",
    events_desc: "Browse our upcoming dates, view official flyers, and book your tickets in just a few clicks.",
    view_flyer: "View Flyer",
    btn_buy_ticket: "Book Seat / Buy Ticket",
    don_kicker: "Support Excellence",
    don_title: "Donations & Partnerships",
    don_desc: "If you love Marc Event and our work, make a donation to support the team and help expand our cultural and community initiatives.",
    don_choose_amount: "Choose your contribution amount",
    don_selected_label: "Selected amount:",
    don_methods_title: "Available contribution methods",
    copy: "Copy",
    btn_confirm_don: "Confirm Donation via WhatsApp",
    sponsor_box_title: "Partner Your Brand With Our Events",
    sponsor_box_text: "Gain premium visibility across our official flyers, stage screens, digital campaigns, and VIP lounges.",
    btn_become_sponsor: "Become an Official Sponsor",
    contact_kicker: "Let's Discuss Your Project",
    contact_title: "Contact Marc Event",
    contact_direct: "Direct Contact Details",
    contact_sub: "Available for event planning, ticket reservations, and official sponsorships.",
    phone_label: "Phone & WhatsApp",
    location_label: "Service Area",
    form_name: "Full Name",
    form_phone: "Phone / Email",
    form_subject: "Inquiry Subject",
    opt_event: "Plan an Event",
    opt_sponsor: "Become an Official Sponsor",
    opt_ticket: "Ticketing / VIP Inquiry",
    opt_press: "Press & Media",
    form_message: "Message",
    form_submit: "Send via WhatsApp (+509 37 14 8406)",
    footer_sponsors: "Official Sponsors:",
    footer_about: "Excellence, creativity, and precision dedicated to your events.",
    footer_nav: "Navigation",
    footer_contact_title: "Quick Contact",
    footer_follow: "Follow Us",
    footer_rights: "All rights reserved.",
    modal_ticket_title: "Ticket Reservation",
    modal_buyer_name: "Your Full Name",
    modal_tier: "Ticket Tier",
    modal_qty: "Quantity",
    modal_pay: "Preferred Payment Method",
    modal_confirm: "Complete Booking on WhatsApp"
  },

  es: {
    brand_tagline: "El Arte de Sublimar Tus Momentos",
    nav_about: "Nosotros",
    nav_gallery: "Galería",
    nav_events: "Eventos",
    nav_donations: "Donaciones",
    nav_contact: "Contacto",
    theme_dark: "Noche",
    theme_light: "Día",
    hero_badge: "Agencia de Eventos y Producción",
    hero_title: "Creemos Juntos Experiencias Inolvidables",
    hero_desc: "Desde el diseño escénico hasta la coordinación integral, Marc Event transforma tus galas, conciertos, conferencias y celebraciones privadas en momentos excepcionales.",
    hero_cta_events: "Próximos Eventos",
    hero_cta_contact: "Contáctanos",
    stat_events: "Eventos Realizados",
    stat_guests: "Asistentes Satisfechos",
    stat_passion: "Compromiso y Rigor",
    about_kicker: "Identidad y Visión",
    about_title: "Sobre Nosotros",
    who_title: "¿Quiénes Somos?",
    who_text: "Marc Event es una agencia especializada en la planificación, producción y gestión de eventos culturales, corporativos y sociales. Combinamos creatividad, rigor logístico y elegancia.",
    mission_title: "Nuestra Misión",
    mission_text: "Brindar a cada cliente y espectador una experiencia inmersiva, fluida y memorable, destacando el talento local, la cultura y la excelencia organizativa en cada etapa.",
    objectives_title: "Nuestros Objetivos",
    obj_1: "Elevar los estándares de producción de eventos en Haití e internacionalmente.",
    obj_2: "Crear plataformas de encuentro entre artistas, emprendedores y público.",
    obj_3: "Garantizar seguridad, puntualidad y hospitalidad VIP impecables.",
    team_title: "Presentación del Equipo",
    team_subtitle: "Profesionales apasionados dedicados al éxito de cada proyecto.",
    role_ceo: "Fundador y Director General",
    bio_ceo: "Estratega de eventos y director artístico con más de 8 años de experiencia en grandes producciones.",
    role_ops: "Directora de Operaciones y Logística",
    bio_ops: "Experta en coordinación en terreno, gestión de proveedores, atención VIP y cumplimiento estricto de horarios.",
    role_tech: "Responsable Técnico y Escenografía",
    bio_tech: "Especialista en sonido, iluminación, diseño de escenarios e integración audiovisual HD.",
    role_comm: "Encargada de Comunicación y Prensa",
    bio_comm: "Dirige la imagen de marca, patrocinios oficiales, boletería y cobertura mediática.",
    gallery_kicker: "Realizaciones y Reseñas",
    gallery_title: "Galería de Eventos Realizados",
    gallery_desc: "Descubre nuestras producciones pasadas junto con comentarios profesionales, opiniones de participantes y reseñas de prensa.",
    filter_all: "Todos",
    filter_gala: "Galas y Prestigio",
    filter_concert: "Conciertos y Cultura",
    filter_corp: "Conferencias",
    tag_completed: "Realizado",
    pro_note_label: "Comentario Profesional:",
    gal_1_pro: "Escenografía a medida para 450 invitados VIP, acústica calibrada y protocolo sincronizado al minuto.",
    gal_1_user: "« Organización impecable desde la alfombra roja hasta el cierre. ¡Ambiente mágico! » — R. Desrosiers, Participante",
    gal_1_press: "Diario Le Nouvelliste / Prensa Cultural: « Marc Event firma una de las veladas más elegantes y estructuradas de la temporada. »",
    gal_2_pro: "Gestión de público de más de 2,500 espectadores con doble escenario giratorio reduciendo pausas a 7 minutos.",
    gal_2_user: "« Cero espera en la entrada, sonido cristalino y excelente seguridad. » — M. Toussaint, Espectadora",
    gal_2_press: "Radio Télé Caraïbes: « Un dominio técnico excepcional que confirma el profesionalismo de Marc Event. »",
    gal_3_pro: "Producción híbrida con transmisión en vivo, traducción simultánea y networking B2B para 600 jóvenes emprendedores.",
    gal_3_user: "« Cada panel comenzó puntual. Hice contactos valiosos en el espacio B2B. » — J. Baptiste, Participante",
    gal_3_press: "Mag Haïti Économie: « Un modelo de organización corporativa al servicio de la innovación. »",
    events_kicker: "Boletería y Agenda",
    events_title: "Próximos Eventos",
    events_desc: "Consulta nuestras próximas fechas, mira los flyers oficiales y reserva tu lugar en pocos clics.",
    view_flyer: "Ver Flyer",
    btn_buy_ticket: "Reservar lugar / Comprar ticket",
    don_kicker: "Apoya la Excelencia",
    don_title: "Donaciones y Patrocinios",
    don_desc: "Si te gusta Marc Event y su trabajo, haz una donación para apoyar al equipo e impulsar nuestros proyectos culturales y comunitarios.",
    don_choose_amount: "Elige el monto de tu apoyo",
    don_selected_label: "Monto seleccionado:",
    don_methods_title: "Métodos de contribución disponibles",
    copy: "Copiar",
    btn_confirm_don: "Confirmar donación por WhatsApp",
    sponsor_box_title: "Asocia Tu Marca a Nuestros Eventos",
    sponsor_box_text: "Obtén visibilidad premium en nuestros flyers oficiales, pantallas de escenario, campañas digitales y zonas VIP.",
    btn_become_sponsor: "Convertirse en Patrocinador Oficial",
    contact_kicker: "Hablemos de Tu Proyecto",
    contact_title: "Contacta a Marc Event",
    contact_direct: "Datos de Contacto Directo",
    contact_sub: "Disponible para organización de eventos, boletería y patrocinios oficiales.",
    phone_label: "Teléfono y WhatsApp",
    location_label: "Zona de cobertura",
    form_name: "Nombre completo",
    form_phone: "Teléfono / Correo",
    form_subject: "Asunto de tu consulta",
    opt_event: "Organizar un evento",
    opt_sponsor: "Convertirse en Patrocinador Oficial",
    opt_ticket: "Información de Boletería / VIP",
    opt_press: "Prensa y Medios",
    form_message: "Mensaje",
    form_submit: "Enviar por WhatsApp (+509 37 14 8406)",
    footer_sponsors: "Patrocinadores Oficiales:",
    footer_about: "Excelencia, creatividad y rigor al servicio de tus eventos.",
    footer_nav: "Navegación",
    footer_contact_title: "Contacto Rápido",
    footer_follow: "Síguenos",
    footer_rights: "Todos los derechos reservados.",
    modal_ticket_title: "Reserva de Ticket",
    modal_buyer_name: "Tu nombre completo",
    modal_tier: "Categoría",
    modal_qty: "Cantidad",
    modal_pay: "Método de pago preferido",
    modal_confirm: "Finalizar reserva en WhatsApp"
  }
};

let currentLang = localStorage.getItem("marcEventLang") || "fr";
let selectedDonationAmount = 10;
let activeEventTitle = "";
let activeEventPrice = "";

/* ================= LANGUAGE SWITCHER ================= */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("marcEventLang", lang);
  document.documentElement.lang = lang;

  const dict = translations[lang] || translations.fr;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  updateThemeButtonLabel();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* ================= DARK / LIGHT THEME TOGGLE ================= */
const themeToggleBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function updateThemeButtonLabel() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const dict = translations[currentLang] || translations.fr;
  themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  themeLabel.textContent = isDark ? dict.theme_light : dict.theme_dark;
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("marcEventTheme", theme);
  updateThemeButtonLabel();
}

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

/* ================= MOBILE NAVIGATION ================= */
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");

mobileMenuBtn.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

/* ================= GALLERY CATEGORY FILTER ================= */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll(".gallery-card").forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

/* ================= DONATION AMOUNT SELECTOR ($10 - $30 - $50 à X) ================= */
const amountButtons = document.querySelectorAll(".amount-btn");
const customAmountInput = document.getElementById("customAmountInput");
const selectedAmountDisplay = document.getElementById("selectedAmountDisplay");

function updateSelectedAmount(val) {
  const num = parseFloat(val);
  selectedDonationAmount = !isNaN(num) && num > 0 ? num : 10;
  selectedAmountDisplay.textContent = `$${selectedDonationAmount} USD`;
}

amountButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    amountButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    customAmountInput.value = "";
    updateSelectedAmount(btn.dataset.amount);
  });
});

customAmountInput.addEventListener("input", () => {
  amountButtons.forEach((b) => b.classList.remove("active"));
  updateSelectedAmount(customAmountInput.value);
});

function copyText(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    const originalHTML = btnEl.innerHTML;
    btnEl.innerHTML = '<i class="fa-solid fa-check"></i> OK';
    setTimeout(() => {
      btnEl.innerHTML = originalHTML;
    }, 1500);
  });
}

function confirmDonationWhatsApp() {
  const msg = `Bonjour Marc Event ! Je souhaite soutenir l'équipe avec un don de $${selectedDonationAmount} USD (Zelle / MonCash / Natcash).`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

/* ================= BECOME OFFICIAL SPONSOR REFERRAL ================= */
const becomeSponsorBtn = document.getElementById("becomeSponsorBtn");
const contactSubject = document.getElementById("contactSubject");

becomeSponsorBtn.addEventListener("click", () => {
  contactSubject.value = "sponsor";
});

/* ================= TICKET & FLYER MODALS ================= */
const ticketModal = document.getElementById("ticketModal");
const flyerModal = document.getElementById("flyerModal");

function openTicketModal(eventTitle, priceInfo) {
  activeEventTitle = eventTitle;
  activeEventPrice = priceInfo;
  document.getElementById("modalEventName").textContent = eventTitle;
  document.getElementById("modalEventPrice").textContent = priceInfo;
  ticketModal.classList.add("open");
  ticketModal.setAttribute("aria-hidden", "false");
}

function closeTicketModal() {
  ticketModal.classList.remove("open");
  ticketModal.setAttribute("aria-hidden", "true");
}

document.getElementById("ticketForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const buyer = document.getElementById("buyerName").value.trim();
  const tier = document.getElementById("ticketTier").value;
  const qty = document.getElementById("ticketQty").value;
  const method = document.getElementById("ticketPayMethod").value;

  const msg = `Bonjour Marc Event ! Je souhaite réserver ${qty} ticket(s) [${tier}] pour "${activeEventTitle}" (${activeEventPrice}). Nom : ${buyer} | Paiement : ${method}.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  closeTicketModal();
});

function openFlyerModal(title, dateStr, address, price) {
  document.getElementById("flyerModalTitle").textContent = title;
  document.getElementById("flyerModalDate").textContent = dateStr;
  document.getElementById("flyerModalAddress").textContent = address;
  document.getElementById("flyerModalPrice").querySelector("strong").textContent = price;

  const bookBtn = document.getElementById("flyerBookBtn");
  bookBtn.onclick = () => {
    closeFlyerModal();
    openTicketModal(title, price);
  };

  flyerModal.classList.add("open");
  flyerModal.setAttribute("aria-hidden", "false");
}

function closeFlyerModal() {
  flyerModal.classList.remove("open");
  flyerModal.setAttribute("aria-hidden", "true");
}

window.addEventListener("click", (e) => {
  if (e.target === ticketModal) closeTicketModal();
  if (e.target === flyerModal) closeFlyerModal();
});

/* ================= CONTACT FORM SUBMISSION ================= */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const phone = document.getElementById("senderPhone").value.trim();
  const subjectText = contactSubject.options[contactSubject.selectedIndex].text;
  const message = document.getElementById("senderMessage").value.trim();

  const fullMsg = `Bonjour Marc Event,\nNom : ${name}\nContact : ${phone}\nObjet : ${subjectText}\nMessage : ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMsg)}`, "_blank");
});

/* ================= INIT ================= */
const savedTheme = localStorage.getItem("marcEventTheme") || "light";
setTheme(savedTheme);
applyLanguage(currentLang);