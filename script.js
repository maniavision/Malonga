// Expertise Modal Functionality
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const navLinks = document.querySelectorAll('.nav-link');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        });
    });
}

const expertiseData = {
    fr: {
        ohada: {
            title: "Droit OHADA",
            content: `
                <p>Le Cabinet intervient sur l'ensemble des problématiques liées au droit harmonisé des affaires applicables dans les 17 pays membres de l'OHADA.</p>

                <h3>Notre approche</h3>
                <ul>
                    <li>Accompagnement des entreprises locales et internationales dans l'espace OHADA</li>
                    <li>Structuration d'implantations et opérations courantes</li>
                    <li>Gestion des contentieux transfrontaliers</li>
                    <li>Réseau solide de partenaires au Gabon, Cameroun, Bénin, Sénégal et Côte d'Ivoire</li>
                    <li>Défense des intérêts dans les litiges régionaux</li>
                </ul>

                <h3>Exemple concret</h3>
                <p>Conseil à une multinationale pour la structuration de filiales en Afrique centrale ; défense réussie d'un client dans un litige transfrontalier relatif à l'exécution d'un contrat de distribution régionale.</p>
            `
        },
        societes: {
            title: "Droit des sociétés",
            content: `
                <p>Nous conseillons et accompagnons nos clients à toutes les étapes de la vie sociale.</p>

                <h3>Nos interventions</h3>
                <ul>
                    <li>Constitution de sociétés ou succursales</li>
                    <li>Obtention des agréments nécessaires</li>
                    <li>Rédaction des statuts et secrétariat juridique</li>
                    <li>Tenue des assemblées et modifications statutaires</li>
                    <li>Opérations de fusion-acquisition</li>
                    <li>Gestion des contentieux entre actionnaires</li>
                </ul>

                <h3>Cas concret</h3>
                <p>Accompagnement d'une société d'assurance lors d'une opération de due diligence préalable à une fusion, ayant permis une sécurisation optimale de la transaction et la préservation des intérêts des actionnaires minoritaires.</p>
            `
        },
        commercial: {
            title: "Droit commercial",
            content: `
                <p>Notre cabinet assure une veille juridique permanente pour garantir à ses clients les informations les plus actualisées en matière de droit commercial.</p>

                <h3>Nos services</h3>
                <ul>
                    <li>Négociation et rédaction de contrats commerciaux</li>
                    <li>Contrats de prestation de services, sous-traitance, distribution, franchise</li>
                    <li>Baux commerciaux et conventions</li>
                    <li>Recouvrement des créances impayées</li>
                    <li>Injonction de payer et saisie conservatoire</li>
                    <li>Procédures de recouvrement adaptées</li>
                </ul>

                <h3>Exemple</h3>
                <p>Recouvrement d'un portefeuille de créances de plus de 1,5 milliard FCFA pour une banque régionale, avec un taux de succès de 92 % en moins de six mois.</p>
            `
        },
        travail: {
            title: "Droit du travail et protection sociale",
            content: `
                <p>Le Cabinet accompagne entreprises et particuliers tant en conseil qu'en contentieux social.</p>

                <h3>Nos domaines d'expertise</h3>
                <ul>
                    <li>Rédaction de contrats (CDD, CDI, expatriation)</li>
                    <li>Procédures de licenciement</li>
                    <li>Négociations collectives</li>
                    <li>Audit social</li>
                    <li>Gestion des accidents du travail</li>
                    <li>Contentieux devant les juridictions sociales</li>
                </ul>

                <h3>Réalisation marquante</h3>
                <p>Négociation d'un accord collectif ayant permis d'éviter un mouvement social et de préserver la continuité d'activité pour un acteur majeur de la distribution.</p>
            `
        },
        penal: {
            title: "Droit pénal général et des affaires",
            content: `
                <p>Notre approche rigoureuse du droit pénal couvre la prévention des risques et la défense en matière pénale.</p>

                <h3>Nos domaines d'intervention</h3>
                <ul>
                    <li>Droit pénal général (infractions contre les personnes et les biens)</li>
                    <li>Droit pénal des affaires (escroquerie, abus de biens sociaux)</li>
                    <li>Corruption et cybercriminalité</li>
                    <li>Défense au stade de l'enquête et en audience</li>
                    <li>Exécution des jugements</li>
                </ul>

                <h3>Résultat notable</h3>
                <p>Obtention d'un non-lieu pour une société poursuivie pour fraude fiscale, suite à la démonstration de l'absence d'intention frauduleuse lors de l'instruction.</p>
            `
        },
        mines: {
            title: "Mines, pétrole & gaz",
            content: `
                <p>Grâce à une expertise sectorielle reconnue, le cabinet intervient dans la structuration et la sécurisation des opérations.</p>

                <h3>Nos services</h3>
                <ul>
                    <li>Acquisitions et cessions d'actifs</li>
                    <li>Gestion d'actifs et audits de conformité</li>
                    <li>Gestion des contentieux miniers et pétroliers</li>
                    <li>Obtention de titres miniers</li>
                    <li>Résolution de litiges post-production</li>
                    <li>Protection des investissements</li>
                </ul>

                <h3>Succès</h3>
                <p>Accompagnement d'une société pétrolière pour l'obtention de titres miniers et la résolution de litiges post-production, aboutissant à la protection de ses investissements et à la sauvegarde de plusieurs centaines d'emplois.</p>
            `
        },
        immobilier: {
            title: "Immobilier",
            content: `
                <p>Nous conseillons nos clients dans l'acquisition, la cession et le transfert d'actifs immobiliers, en veillant à la conformité avec la législation locale.</p>

                <h3>Nos interventions</h3>
                <ul>
                    <li>Acquisition et cession d'actifs immobiliers</li>
                    <li>Transfert de propriété</li>
                    <li>Conformité à la législation locale</li>
                    <li>Sécurisation des transactions</li>
                    <li>Financement bancaire</li>
                </ul>

                <h3>Expérience</h3>
                <p>Sécurisation juridique de la cession d'un ensemble immobilier de 10 000 m² à Brazzaville, permettant à l'acquéreur d'obtenir un financement bancaire majeur.</p>
            `
        },
        contentieux: {
            title: "Contentieux",
            content: `
                <p>Le Cabinet Hérold MALONGA élabore des stratégies contentieuses efficaces et personnalisées, en privilégiant toujours la défense proactive des intérêts de ses clients.</p>

                <h3>Nos compétences</h3>
                <ul>
                    <li>Défense devant toutes juridictions (judiciaires, arbitrales)</li>
                    <li>Modes alternatifs de règlement des litiges</li>
                    <li>Stratégies contentieuses personnalisées</li>
                    <li>Taux de réussite élevé dans les litiges complexes</li>
                    <li>Approche proactive de la défense</li>
                </ul>

                <p>Notre savoir-faire dans le règlement de litiges complexes atteste de notre capacité à défendre efficacement les intérêts de nos clients dans tous les contextes contentieux.</p>
            `
        }
    },
    en: {
        ohada: {
            title: "OHADA Law",
            content: `
                <p>The Firm handles all issues related to harmonized business law applicable in the 17 OHADA member countries.</p>

                <h3>Our Approach</h3>
                <ul>
                    <li>Support for local and international companies in the OHADA area</li>
                    <li>Structuring of establishments and current operations</li>
                    <li>Management of cross-border litigation</li>
                    <li>Solid network of partners in Gabon, Cameroon, Benin, Senegal and Côte d'Ivoire</li>
                    <li>Defense of interests in regional disputes</li>
                </ul>

                <h3>Concrete Example</h3>
                <p>Advisory to a multinational for the structuring of subsidiaries in Central Africa; successful defense of a client in cross-border litigation relating to the execution of a regional distribution contract.</p>
            `
        },
        societes: {
            title: "Corporate Law",
            content: `
                <p>We advise and support our clients at all stages of corporate life.</p>

                <h3>Our Services</h3>
                <ul>
                    <li>Formation of companies or branches</li>
                    <li>Obtaining necessary approvals</li>
                    <li>Drafting of bylaws and corporate secretarial services</li>
                    <li>Holding meetings and statutory amendments</li>
                    <li>Merger and acquisition operations</li>
                    <li>Management of disputes between shareholders</li>
                </ul>

                <h3>Case Study</h3>
                <p>Support of an insurance company during a due diligence operation prior to a merger, ensuring optimal transaction security and preservation of minority shareholders' interests.</p>
            `
        },
        commercial: {
            title: "Commercial Law",
            content: `
                <p>Our firm ensures continuous legal monitoring to guarantee our clients the most up-to-date information on commercial law.</p>

                <h3>Our Services</h3>
                <ul>
                    <li>Negotiation and drafting of commercial contracts</li>
                    <li>Service agreements, subcontracting, distribution, franchise contracts</li>
                    <li>Commercial leases and agreements</li>
                    <li>Recovery of unpaid debts</li>
                    <li>Payment orders and conservatory seizures</li>
                    <li>Adapted recovery procedures</li>
                </ul>

                <h3>Example</h3>
                <p>Recovery of a debt portfolio of more than 1.5 billion FCFA for a regional bank, with a success rate of 92% in less than six months.</p>
            `
        },
        travail: {
            title: "Labor Law and Social Protection",
            content: `
                <p>The Firm supports companies and individuals both in advisory and social litigation.</p>

                <h3>Our Areas of Expertise</h3>
                <ul>
                    <li>Drafting of contracts (fixed-term, permanent, expatriation)</li>
                    <li>Dismissal procedures</li>
                    <li>Collective bargaining</li>
                    <li>Social audits</li>
                    <li>Management of workplace accidents</li>
                    <li>Litigation before social courts</li>
                </ul>

                <h3>Notable Achievement</h3>
                <p>Negotiation of a collective agreement that prevented social unrest and preserved business continuity for a major distribution player.</p>
            `
        },
        penal: {
            title: "General and Business Criminal Law",
            content: `
                <p>Our rigorous approach to criminal law covers risk prevention and defense in criminal matters.</p>

                <h3>Our Areas of Intervention</h3>
                <ul>
                    <li>General criminal law (offenses against persons and property)</li>
                    <li>Business criminal law (fraud, corporate asset misuse)</li>
                    <li>Corruption and cybercrime</li>
                    <li>Defense at investigation stage and in court</li>
                    <li>Execution of judgments</li>
                </ul>

                <h3>Notable Result</h3>
                <p>Obtaining a dismissal for a company prosecuted for tax fraud, following demonstration of the absence of fraudulent intent during the investigation.</p>
            `
        },
        mines: {
            title: "Mining, Oil & Gas",
            content: `
                <p>Thanks to recognized sectoral expertise, the firm intervenes in structuring and securing operations.</p>

                <h3>Our Services</h3>
                <ul>
                    <li>Asset acquisitions and disposals</li>
                    <li>Asset management and compliance audits</li>
                    <li>Management of mining and petroleum litigation</li>
                    <li>Obtaining mining titles</li>
                    <li>Resolution of post-production disputes</li>
                    <li>Investment protection</li>
                </ul>

                <h3>Success</h3>
                <p>Support of an oil company for obtaining mining titles and resolving post-production disputes, resulting in the protection of its investments and the safeguarding of several hundred jobs.</p>
            `
        },
        immobilier: {
            title: "Real Estate",
            content: `
                <p>We advise our clients in the acquisition, disposal and transfer of real estate assets, ensuring compliance with local legislation.</p>

                <h3>Our Services</h3>
                <ul>
                    <li>Acquisition and disposal of real estate assets</li>
                    <li>Property transfer</li>
                    <li>Compliance with local legislation</li>
                    <li>Transaction security</li>
                    <li>Bank financing</li>
                </ul>

                <h3>Experience</h3>
                <p>Legal security of the disposal of a 10,000 m² real estate complex in Brazzaville, enabling the buyer to obtain major bank financing.</p>
            `
        },
        contentieux: {
            title: "Litigation",
            content: `
                <p>Hérold MALONGA Law Firm develops effective and personalized litigation strategies, always favoring the proactive defense of its clients' interests.</p>

                <h3>Our Skills</h3>
                <ul>
                    <li>Defense before all courts (judicial, arbitration)</li>
                    <li>Alternative dispute resolution methods</li>
                    <li>Personalized litigation strategies</li>
                    <li>High success rate in complex disputes</li>
                    <li>Proactive defense approach</li>
                </ul>

                <p>Our expertise in resolving complex disputes attests to our ability to effectively defend our clients' interests in all litigation contexts.</p>
            `
        }
    }
};

// Get current language from translations.js
function getCurrentLanguage() {
    // Try to get from window.currentLang first (set by translations.js)
    if (typeof window.currentLang !== 'undefined') {
        return window.currentLang;
    }
    // Fall back to localStorage
    const savedLang = localStorage.getItem("preferred-language");
    if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
        return savedLang;
    }
    // Default to French
    return 'fr';
}

// Initialize modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('expertiseModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) {
        return;
    }
    
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    const expertiseCards = document.querySelectorAll('.expertise-card');

    // Open modal when clicking on expertise card or button
    expertiseCards.forEach(card => {
        const btn = card.querySelector('.expertise-btn');
        const expertise = card.dataset.expertise;
        
        if (!btn) {
            return;
        }
        
        const openModal = (e) => {
            e.preventDefault();
            const lang = getCurrentLanguage();
            const data = expertiseData[lang] && expertiseData[lang][expertise];
            if (data) {
                modalBody.innerHTML = `
                    <h2 class="modal-title">${data.title}</h2>
                    <div class="modal-description">${data.content}</div>
                `;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                console.error('Expertise data not found for:', lang, expertise);
            }
        };

        btn.addEventListener('click', openModal);
        card.addEventListener('click', (e) => {
            // Only trigger if clicking the card itself, not the button
            if (e.target === card || card.contains(e.target) && !btn.contains(e.target)) {
                openModal(e);
            }
        });
    });

    // Close modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // About Cabinet Modal Functionality
    const aboutCabinetModal = document.getElementById('aboutCabinetModal');
    if (aboutCabinetModal) {
        const aboutCabinetOverlay = aboutCabinetModal.querySelector('.modal-overlay');
        const aboutCabinetClose = aboutCabinetModal.querySelector('.modal-close');
        const aboutCabinetBtn = document.querySelector('.about-cabinet .expertise-btn');

        if (aboutCabinetBtn) {
            const openAboutModal = (e) => {
                e.preventDefault();
                aboutCabinetModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            };

            const closeAboutModal = () => {
                aboutCabinetModal.classList.remove('active');
                document.body.style.overflow = '';
            };

            aboutCabinetBtn.addEventListener('click', openAboutModal);

            if (aboutCabinetOverlay) {
                aboutCabinetOverlay.addEventListener('click', closeAboutModal);
            }

            if (aboutCabinetClose) {
                aboutCabinetClose.addEventListener('click', closeAboutModal);
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && aboutCabinetModal.classList.contains('active')) {
                    closeAboutModal();
                }
            });
        }
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Add animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation
    document.querySelectorAll('.expertise-card, .value-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile menu toggle (if needed in future)
    // This is a placeholder for mobile menu functionality
    const createMobileMenu = () => {
        const nav = document.querySelector('.nav');
        if (window.innerWidth <= 768 && nav) {
            // Mobile menu logic here if needed
        }
    };

    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                companyName: document.getElementById('companyName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            const submitBtn = contactForm.querySelector('[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (data.success) {
                    alert('Votre message a été envoyé avec succès! Nous vous répondrons dans les 24 heures.');
                    contactForm.reset();
                } else {
                    alert('Une erreur est survenue. Veuillez réessayer.');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                alert('Erreur lors de l\'envoi. Veuillez vérifier votre connexion et réessayer.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    // Initialize modal content with current language
    if (typeof window.updateAboutCabinetModal === 'function') {
        window.updateAboutCabinetModal();
    }
});

const aboutCabinetModalData = {
    fr: {
        domainesTitle: "Domaines d'intervention",
        domainesContent: "Nous conseillons et défendons une clientèle variée : entreprises privées, entités publiques, particuliers, groupes internationaux, fonds d'investissement, établissements financiers, sociétés commerciales, dirigeants et actionnaires.",
        domainesItems: [
            "Droit des affaires : création de sociétés, fusions-acquisitions, partenariats stratégiques",
            "Secteur énergie : négociation de contrats, gestion de litiges liés aux ressources naturelles",
            "Finance et banque : conformité réglementaire, structuration de financements",
            "Télécommunications : autorisations administratives, protection des données",
            "Droit immobilier : acquisitions, baux, contentieux locatifs",
            "Droit public : marchés publics, relations avec les administrations",
        ],
        clientsTitle: "Nos clients",
        clientsContent: "Nous accompagnons aussi bien des acteurs locaux que des partenaires internationaux. Nos interventions couvrent des missions telles que la défense dans des contentieux commerciaux, le conseil en structuration d'investissements ou la représentation devant les juridictions.",
        missionsTitle: "Missions principales",
        missionsItems: [
            "Assistance juridique et contentieuse : gestion de litiges, résolution amiable ou judiciaire",
            "Représentation : devant les autorités administratives et judiciaires",
            "Conseil et rédaction d'actes : élaboration de contrats, protocoles d'accord",
            "Veille et audit juridique : analyse des risques, suivi réglementaire",
        ],
        politiquesTitle: "Politiques du Cabinet",
        facturationTitle: "Facturation",
        facturationContent: "Nous pratiquons des honoraires transparents, adaptés à la nature de chaque mission : taux horaire ou forfait. Un devis estimatif est systématiquement proposé, précisé par une lettre de mission qui détaille l'intervention et le mode de calcul des honoraires. Selon les cas, un honoraire de résultat peut compléter la rémunération. Une provision est demandée à l'ouverture du dossier.",
        relationTitle: "Relation client",
        relationContent: "Notre approche repose sur l'écoute active et la compréhension des besoins. Nous investissons dans la communication et la formation continue pour garantir un suivi efficace des dossiers et proposer des solutions innovantes. La relation de confiance est au cœur de notre démarche, favorisée par la transparence et la qualité de l'information.",
    },
    en: {
        domainesTitle: "Areas of Intervention",
        domainesContent: "We advise and defend a diverse clientele: private companies, public entities, individuals, international groups, investment funds, financial institutions, commercial companies, executives and shareholders.",
        domainesItems: [
            "Business Law: company formation, mergers & acquisitions, strategic partnerships",
            "Energy Sector: contract negotiation, management of natural resource disputes",
            "Finance and Banking: regulatory compliance, financing structuring",
            "Telecommunications: administrative authorizations, data protection",
            "Real Estate Law: acquisitions, leases, rental disputes",
            "Public Law: public procurement, relations with administrations",
        ],
        clientsTitle: "Our Clients",
        clientsContent: "We work with both local actors and international partners. Our interventions cover missions such as defense in commercial disputes, advice on investment structuring or representation before the courts.",
        missionsTitle: "Main Missions",
        missionsItems: [
            "Legal and litigation assistance: dispute management, amicable or judicial resolution",
            "Representation: before administrative and judicial authorities",
            "Advice and drafting of documents: drafting of contracts, cooperation agreements",
            "Legal monitoring and audit: risk analysis, regulatory monitoring",
        ],
        politiquesTitle: "Firm Policies",
        facturationTitle: "Billing",
        facturationContent: "We practice transparent fees, adapted to the nature of each mission: hourly rate or fixed fee. An estimated quote is systematically provided, specified by an engagement letter that details the intervention and the method of calculating fees. In some cases, a success fee may supplement the compensation. A deposit is requested when the file is opened.",
        relationTitle: "Client Relations",
        relationContent: "Our approach is based on active listening and understanding of needs. We invest in communication and continuous training to ensure effective case management and propose innovative solutions. The trust relationship is at the heart of our approach, fostered by transparency and information quality.",
    }
};

function updateAboutCabinetModal() {
    const data = aboutCabinetModalData[window.currentLang] || aboutCabinetModalData.fr;
    const modalDescription = document.querySelector('.modal-description');
    
    if (!modalDescription) return;
    
    modalDescription.innerHTML = `
        <h3>${data.domainesTitle}</h3>
        <p>${data.domainesContent}</p>
        <ul>
            ${data.domainesItems.map(item => `<li>${item}</li>`).join('')}
        </ul>
        
        <h3>${data.clientsTitle}</h3>
        <p>${data.clientsContent}</p>
        
        <h3>${data.missionsTitle}</h3>
        <ul>
            ${data.missionsItems.map(item => `<li>${item}</li>`).join('')}
        </ul>
        
        <h3>${data.politiquesTitle}</h3>
        <h4 style="font-weight: 600; margin-top: 16px;">${data.facturationTitle}</h4>
        <p>${data.facturationContent}</p>
        
        <h4 style="font-weight: 600; margin-top: 16px;">${data.relationTitle}</h4>
        <p>${data.relationContent}</p>
    `;
}

window.updateAboutCabinetModal = updateAboutCabinetModal;