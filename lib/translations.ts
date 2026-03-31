export const locales = ["fr", "nl", "en"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  nl: "NL",
  en: "EN",
};

export type Translations = typeof translations.fr;

export const translations = {
  fr: {
    nav: {
      services: "Services",
      projects: "Projets",
      about: "À propos",
      contact: "Contact",
      cta: "Demander un devis",
    },
    hero: {
      badge: "Construction & Rénovation à Bruxelles",
      headline: "Construire Bruxelles,\nProjet après Projet",
      subtitle:
        "Services experts en construction, rénovation et finition pour projets résidentiels et commerciaux à Bruxelles et en Brabant.",
      cta_primary: "Devis Gratuit",
      cta_secondary: "Voir Nos Projets",
    },
    stats: {
      years: "Années d'Expérience",
      projects: "Projets Réalisés",
      satisfaction: "Satisfaction Client",
      team: "Membres d'Équipe",
    },
    services: {
      badge: "Nos Services",
      title: "Solutions Complètes de Construction",
      subtitle:
        "De la fondation à la finition, nous offrons une gamme complète de services de construction et de rénovation adaptés à vos besoins.",
      items: [
        {
          title: "Construction Générale",
          description:
            "Constructions neuves de la fondation à la finition. Maisons résidentielles, appartements et bâtiments commerciaux construits selon les normes belges les plus élevées.",
        },
        {
          title: "Rénovation & Restauration",
          description:
            "Redonner vie au patrimoine architectural de Bruxelles. Rénovations complètes qui respectent le caractère de la ville tout en modernisant le confort.",
        },
        {
          title: "Finition Intérieure",
          description:
            "Travaux intérieurs haut de gamme : plâtrage, peinture, revêtements de sol et menuiserie sur mesure. Une exécution impeccable dans chaque détail.",
        },
        {
          title: "Plomberie & HVAC",
          description:
            "Installations complètes de plomberie, systèmes de chauffage central et solutions de ventilation modernes pour un habitat écoénergétique.",
        },
        {
          title: "Électricité",
          description:
            "Installations électriques complètes conformes au RGIE belge. Du câblage à l'intégration domotique.",
        },
        {
          title: "Gestion de Projet",
          description:
            "Coordination de projet de bout en bout. Nous gérons les délais, sous-traitants, permis et budgets pour que vous puissiez vous concentrer sur votre vision.",
        },
      ],
    },
    projects: {
      badge: "Nos Réalisations",
      title: "Projets en Vedette",
      subtitle:
        "Découvrez une sélection de nos projets récents à travers Bruxelles et sa région.",
      items: [
        { title: "Rénovation Maison de Maître", location: "Uccle, Bruxelles", type: "Résidentiel" },
        { title: "Aménagement Bureau Commercial", location: "Quartier Européen", type: "Commercial" },
        { title: "Restauration Appartement Art Déco", location: "Ixelles", type: "Restauration" },
        { title: "Villa Nouvelle Construction", location: "Tervuren", type: "Construction Neuve" },
        { title: "Intérieur Restaurant", location: "Saint-Gilles", type: "Commercial" },
        { title: "Maison de Ville Patrimoniale", location: "Sablon", type: "Restauration" },
      ],
      view_all: "Voir Tous les Projets",
    },
    process: {
      badge: "Notre Approche",
      title: "Un Processus Éprouvé",
      subtitle:
        "Notre approche systématique garantit que chaque projet est livré dans les délais, dans le budget et selon les plus hauts standards de qualité.",
      steps: [
        {
          title: "Consultation",
          description:
            "Nous visitons votre site, discutons de votre vision, évaluons l'envergure du projet et fournissons un devis détaillé — le tout gratuitement.",
        },
        {
          title: "Conception & Planification",
          description:
            "Notre équipe crée des plans détaillés, gère les demandes de permis et prépare un calendrier de projet complet.",
        },
        {
          title: "Construction",
          description:
            "Des artisans qualifiés exécutent les travaux avec précision. Mises à jour régulières et contrôle qualité strict à chaque étape.",
        },
        {
          title: "Livraison",
          description:
            "Inspection finale, documentation et remise des clés. Nous offrons une garantie et restons disponibles pour tout suivi.",
        },
      ],
    },
    testimonials: {
      badge: "Témoignages",
      title: "Ce Que Disent Nos Clients",
      items: [
        {
          quote:
            "BK Trade a transformé notre maison de ville des années 1920 en un foyer familial moderne tout en préservant tous les détails Art Déco d'origine. Un savoir-faire exceptionnel.",
          name: "Marie Dubois",
          role: "Propriétaire à Ixelles",
        },
        {
          quote:
            "Professionnels, fiables et toujours dans les délais. Ils ont géré la rénovation de nos 2000m² de bureaux sans un seul jour de retard.",
          name: "Thomas Verhoeven",
          role: "Gestionnaire Immobilier",
        },
        {
          quote:
            "De la consultation initiale à la livraison finale, l'équipe a été transparente sur les coûts et les délais. La qualité de leurs finitions est remarquable.",
          name: "Sophie Laurent",
          role: "Architecte",
        },
      ],
    },
    cta: {
      title: "Prêt à Lancer Votre Projet ?",
      subtitle:
        "Que vous planifiez une rénovation, une construction neuve ou un aménagement commercial, notre équipe est prête à donner vie à votre vision.",
      cta_primary: "Devis Gratuit",
      cta_secondary: "Appelez-Nous",
    },
    contact: {
      badge: "Contactez-Nous",
      title: "Prenez Contact",
      form: {
        name: "Nom",
        email: "Email",
        phone: "Téléphone",
        project_type: "Type de Projet",
        project_types: ["Rénovation", "Construction Neuve", "Commercial", "Intérieur", "Autre"],
        message: "Message",
        submit: "Envoyer le Message",
      },
      info: {
        address: "Adresse",
        phone: "Téléphone",
        email: "Email",
        hours: "Horaires",
      },
    },
    footer: {
      description:
        "Services experts en construction, rénovation et finition pour projets résidentiels et commerciaux à Bruxelles et en Brabant.",
      services_title: "Services",
      services: [
        "Rénovation Résidentielle",
        "Aménagement Commercial",
        "Finition Intérieure",
        "Construction Neuve",
        "Salle de Bain & Cuisine",
        "Peinture & Décoration",
      ],
      company_title: "Entreprise",
      company: ["À propos", "Projets", "Témoignages", "Contact"],
      contact_title: "Contact",
      rights: "Tous droits réservés.",
      made_in: "Fait à Bruxelles",
    },
  },

  nl: {
    nav: {
      services: "Diensten",
      projects: "Projecten",
      about: "Over Ons",
      contact: "Contact",
      cta: "Offerte Aanvragen",
    },
    hero: {
      badge: "Bouw & Renovatie in Brussel",
      headline: "Brussel Bouwen,\nProject na Project",
      subtitle:
        "Deskundige bouw-, renovatie- en afwerkingsdiensten voor residentiële en commerciële projecten in Brussel en Brabant.",
      cta_primary: "Gratis Offerte",
      cta_secondary: "Bekijk Onze Projecten",
    },
    stats: {
      years: "Jaar Ervaring",
      projects: "Afgeronde Projecten",
      satisfaction: "Klanttevredenheid",
      team: "Teamleden",
    },
    services: {
      badge: "Onze Diensten",
      title: "Complete Bouwoplossingen",
      subtitle:
        "Van fundering tot afwerking bieden wij een volledig gamma aan bouw- en renovatiediensten op maat van uw behoeften.",
      items: [
        {
          title: "Algemene Bouw",
          description:
            "Nieuwbouw van fundering tot afwerking. Woonhuizen, appartementen en commerciële gebouwen gebouwd volgens de hoogste Belgische normen.",
        },
        {
          title: "Renovatie & Restauratie",
          description:
            "Nieuw leven blazen in het architecturaal erfgoed van Brussel. Volledige renovaties die het karakter van de stad respecteren en moderniseren voor comfort.",
        },
        {
          title: "Interieurafwerking",
          description:
            "Hoogwaardige interieurwerken: bepleistering, schilderwerk, vloeren en maatwerk schrijnwerk. Vlekkeloze uitvoering in elk detail.",
        },
        {
          title: "Loodgieterij & HVAC",
          description:
            "Volledige loodgieterijinstallaties, centrale verwarmingssystemen en moderne ventilatieoplossingen voor energiezuinig wonen.",
        },
        {
          title: "Elektriciteit",
          description:
            "Volledige elektrische installaties conform het Belgisch AREI. Van bedrading tot smart home integratie.",
        },
        {
          title: "Projectbeheer",
          description:
            "End-to-end projectcoördinatie. Wij beheren timelines, onderaannemers, vergunningen en budgetten zodat u zich op uw visie kunt concentreren.",
        },
      ],
    },
    projects: {
      badge: "Ons Werk",
      title: "Uitgelichte Projecten",
      subtitle:
        "Ontdek een selectie van onze recente projecten doorheen Brussel en omgeving.",
      items: [
        { title: "Renovatie Herenhuis", location: "Ukkel, Brussel", type: "Residentieel" },
        { title: "Commerciële Kantoorinrichting", location: "Europese Wijk", type: "Commercieel" },
        { title: "Restauratie Art Deco Appartement", location: "Elsene", type: "Restauratie" },
        { title: "Nieuwbouw Villa", location: "Tervuren", type: "Nieuwbouw" },
        { title: "Restaurant Interieur", location: "Sint-Gillis", type: "Commercieel" },
        { title: "Erfgoed Herenhuis", location: "Zavel", type: "Restauratie" },
      ],
      view_all: "Bekijk Alle Projecten",
    },
    process: {
      badge: "Onze Aanpak",
      title: "Een Bewezen Proces",
      subtitle:
        "Onze systematische aanpak garandeert dat elk project op tijd, binnen budget en volgens de hoogste kwaliteitsnormen wordt opgeleverd.",
      steps: [
        {
          title: "Consultatie",
          description:
            "Wij bezoeken uw site, bespreken uw visie, beoordelen de omvang en bieden een gedetailleerde offerte — alles gratis.",
        },
        {
          title: "Ontwerp & Planning",
          description:
            "Ons team maakt gedetailleerde plannen, behandelt vergunningsaanvragen en bereidt een uitgebreid projectschema voor.",
        },
        {
          title: "Bouw",
          description:
            "Vakbekwame ambachtslieden voeren het werk uit met precisie. Regelmatige updates en strikte kwaliteitscontrole bij elke stap.",
        },
        {
          title: "Oplevering",
          description:
            "Eindinspectie, documentatie en sleuteloverdracht. Wij bieden garantie en blijven beschikbaar voor elke opvolging.",
        },
      ],
    },
    testimonials: {
      badge: "Getuigenissen",
      title: "Wat Onze Klanten Zeggen",
      items: [
        {
          quote:
            "BK Trade heeft ons herenhuis uit de jaren 1920 omgetoverd tot een modern gezinswoning met behoud van alle originele Art Deco details. Uitzonderlijk vakmanschap.",
          name: "Marie Dubois",
          role: "Eigenaar in Elsene",
        },
        {
          quote:
            "Professioneel, betrouwbaar en altijd op schema. Ze hebben onze kantoorenrenovatie van 2000m² beheerd zonder ook maar één dag vertraging.",
          name: "Thomas Verhoeven",
          role: "Vastgoedbeheerder",
        },
        {
          quote:
            "Van eerste consultatie tot finale oplevering was het team transparant over kosten en timing. De kwaliteit van hun afwerkingen is opmerkelijk.",
          name: "Sophie Laurent",
          role: "Architect",
        },
      ],
    },
    cta: {
      title: "Klaar Om Uw Project Te Starten?",
      subtitle:
        "Of u nu een renovatie, nieuwbouw of commerciële inrichting plant, ons team staat klaar om uw visie tot leven te brengen.",
      cta_primary: "Gratis Offerte",
      cta_secondary: "Bel Ons",
    },
    contact: {
      badge: "Contacteer Ons",
      title: "Neem Contact Op",
      form: {
        name: "Naam",
        email: "E-mail",
        phone: "Telefoon",
        project_type: "Projecttype",
        project_types: ["Renovatie", "Nieuwbouw", "Commercieel", "Interieur", "Anders"],
        message: "Bericht",
        submit: "Bericht Versturen",
      },
      info: {
        address: "Adres",
        phone: "Telefoon",
        email: "E-mail",
        hours: "Openingsuren",
      },
    },
    footer: {
      description:
        "Deskundige bouw-, renovatie- en afwerkingsdiensten voor residentiële en commerciële projecten in Brussel en Brabant.",
      services_title: "Diensten",
      services: [
        "Residentiële Renovatie",
        "Commerciële Inrichting",
        "Interieurafwerking",
        "Nieuwbouw",
        "Badkamer & Keuken",
        "Schilderwerk & Decoratie",
      ],
      company_title: "Bedrijf",
      company: ["Over Ons", "Projecten", "Getuigenissen", "Contact"],
      contact_title: "Contact",
      rights: "Alle rechten voorbehouden.",
      made_in: "Gemaakt in Brussel",
    },
  },

  en: {
    nav: {
      services: "Services",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      cta: "Get a Quote",
    },
    hero: {
      badge: "Construction & Renovation in Brussels",
      headline: "Building Brussels,\nOne Project at a Time",
      subtitle:
        "Expert construction, renovation, and finishing services for residential and commercial projects across Brussels and Brabant.",
      cta_primary: "Get a Free Quote",
      cta_secondary: "View Our Projects",
    },
    stats: {
      years: "Years Experience",
      projects: "Projects Completed",
      satisfaction: "Client Satisfaction",
      team: "Team Members",
    },
    services: {
      badge: "Our Services",
      title: "Comprehensive Construction Solutions",
      subtitle:
        "From foundation to finishing, we offer a complete range of construction and renovation services tailored to your needs.",
      items: [
        {
          title: "General Construction",
          description:
            "New builds from foundation to finishing. Residential homes, apartments, and commercial buildings built to the highest Belgian standards.",
        },
        {
          title: "Renovation & Restoration",
          description:
            "Breathing new life into Brussels' architectural heritage. Complete renovations that respect the city's character while modernizing for comfort.",
        },
        {
          title: "Interior Finishing",
          description:
            "Premium interior work including plastering, painting, flooring, and custom joinery. Flawless execution in every detail.",
        },
        {
          title: "Plumbing & HVAC",
          description:
            "Complete plumbing installations, central heating systems, and modern ventilation solutions for energy-efficient living.",
        },
        {
          title: "Electrical Work",
          description:
            "Full electrical installations compliant with Belgian RGIE/AREI regulations. From wiring to smart home integration.",
        },
        {
          title: "Project Management",
          description:
            "End-to-end project coordination. We manage timelines, subcontractors, permits, and budgets so you can focus on your vision.",
        },
      ],
    },
    projects: {
      badge: "Our Work",
      title: "Featured Projects",
      subtitle:
        "Discover a selection of our recent projects across Brussels and the surrounding region.",
      items: [
        { title: "Maison de Maître Renovation", location: "Uccle, Brussels", type: "Residential" },
        { title: "Commercial Office Fit-Out", location: "European Quarter", type: "Commercial" },
        { title: "Art Deco Apartment Restoration", location: "Ixelles", type: "Restoration" },
        { title: "New Build Villa", location: "Tervuren", type: "New Build" },
        { title: "Restaurant Interior", location: "Saint-Gilles", type: "Commercial" },
        { title: "Heritage Townhouse", location: "Sablon", type: "Restoration" },
      ],
      view_all: "View All Projects",
    },
    process: {
      badge: "How We Work",
      title: "Our Proven Process",
      subtitle:
        "Our systematic approach ensures every project is delivered on time, on budget, and to the highest quality standards.",
      steps: [
        {
          title: "Consultation",
          description:
            "We visit your site, discuss your vision, assess the scope, and provide a detailed estimate — all free of charge.",
        },
        {
          title: "Design & Planning",
          description:
            "Our team creates detailed plans, handles permit applications, and prepares a comprehensive project timeline.",
        },
        {
          title: "Construction",
          description:
            "Skilled craftsmen execute the work with precision. Regular updates and strict quality control at every stage.",
        },
        {
          title: "Handover",
          description:
            "Final inspection, documentation, and handover. We provide a warranty and remain available for any follow-up needs.",
        },
      ],
    },
    testimonials: {
      badge: "Testimonials",
      title: "What Our Clients Say",
      items: [
        {
          quote:
            "BK Trade transformed our 1920s townhouse into a modern family home while preserving all the original Art Deco details. Exceptional craftsmanship.",
          name: "Marie Dubois",
          role: "Homeowner in Ixelles",
        },
        {
          quote:
            "Professional, reliable, and always on schedule. They managed our 2000m² office renovation without a single day of delay.",
          name: "Thomas Verhoeven",
          role: "Property Manager",
        },
        {
          quote:
            "From initial consultation to final handover, the team was transparent about costs and timeline. The quality of their finishing work is outstanding.",
          name: "Sophie Laurent",
          role: "Architect",
        },
      ],
    },
    cta: {
      title: "Ready to Start Your Project?",
      subtitle:
        "Whether you're planning a renovation, new build, or commercial fit-out, our team is ready to bring your vision to life.",
      cta_primary: "Get a Free Quote",
      cta_secondary: "Call Us Now",
    },
    contact: {
      badge: "Contact Us",
      title: "Get In Touch",
      form: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        project_type: "Project Type",
        project_types: ["Renovation", "New Build", "Commercial", "Interior", "Other"],
        message: "Message",
        submit: "Send Message",
      },
      info: {
        address: "Address",
        phone: "Phone",
        email: "Email",
        hours: "Hours",
      },
    },
    footer: {
      description:
        "Expert construction, renovation, and finishing services for residential and commercial projects across Brussels and Brabant.",
      services_title: "Services",
      services: [
        "Residential Renovation",
        "Commercial Fit-Out",
        "Interior Finishing",
        "New Construction",
        "Bathroom & Kitchen",
        "Painting & Decorating",
      ],
      company_title: "Company",
      company: ["About", "Projects", "Testimonials", "Contact"],
      contact_title: "Contact",
      rights: "All rights reserved.",
      made_in: "Made in Brussels",
    },
  },
} as const;
