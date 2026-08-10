export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; author?: string };

export type ArticleCategory =
  | "Produit"
  | "Tendances"
  | "Partenariat"
  | "Événement"
  | "Guide";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  /**
   * Meta description dédiée. Facultative : à défaut, l'`excerpt` est repris et
   * tronqué à 155 caractères. À renseigner quand la troncature coupe mal le sens.
   */
  metaDescription?: string;
  date: string;
  dateLabel: string;
  readTime: string;
  category: ArticleCategory;
  image?: string;
  featured?: boolean;
  blocks: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "mytdfrik-plateforme-gestion-demandes-clients",
    title:
      "TECHDIFRIK dévoile MyTDFRIK, sa nouvelle plateforme de gestion des demandes clients",
    excerpt:
      "Point d'entrée unique des sollicitations clients, MyTDFRIK centralise la soumission, le suivi et le traitement de chaque demande pour une relation client plus transparente et traçable.",
    date: "2026-05-28",
    dateLabel: "28 Mai 2026",
    readTime: "5 min",
    category: "Produit",
    image: "/images/actualites/mytdfrik-cover.webp",
    featured: true,
    blocks: [
      {
        type: "paragraph",
        text: "À mesure que TECHDIFRIK grandit, structurer durablement la relation client devient une priorité. Aujourd'hui, les demandes arrivent par de multiples canaux — appels, courriels, échanges informels — ce qui limite la traçabilité, ralentit le traitement et fragilise la qualité de service perçue. Pour y répondre, nous lançons MyTDFRIK, notre nouvelle plateforme web qui deviendra le point d'entrée unique et officiel de toutes les sollicitations de nos clients.",
      },
      {
        type: "heading",
        level: 2,
        text: "Qu'est-ce que MyTDFRIK ?",
      },
      {
        type: "paragraph",
        text: "MyTDFRIK est une plateforme web de gestion centralisée des demandes clients. Chaque sollicitation y suit un circuit clair et formalisé — soumission, qualification, affectation, traitement, clôture — afin que rien ne se perde et que chaque client sache, à tout instant, où en est sa demande. Le préfixe « My » traduit l'esprit du projet : offrir à chaque client un espace qui lui appartient.",
      },
      {
        type: "heading",
        level: 2,
        text: "Nos objectifs",
      },
      {
        type: "list",
        items: [
          "Renforcer la confiance grâce à la transparence et à la traçabilité du traitement de chaque demande",
          "Améliorer la fidélisation avec une qualité de service mesurable et un historique centralisé des échanges",
          "Industrialiser le traitement via un circuit clair, de la soumission jusqu'à la clôture",
          "Doter la Direction d'indicateurs de pilotage fiables pour orienter les décisions",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Les fonctionnalités de la première version",
      },
      {
        type: "list",
        items: [
          "Authentification sécurisée",
          "Création de demande guidée par catégorie : signalement de bug, panne, demande d'information, évolution ou réclamation",
          "Signalement de bugs structuré : produit concerné, comportement attendu et observé, étapes de reproduction, environnement, captures d'écran",
          "Suivi en temps réel par le client : statut courant, historique des actions et messagerie intégrée",
          "Notifications automatiques par courriel et dans l'application à chaque changement d'état",
          "Clôture du ticket assortie d'une évaluation de satisfaction (note et commentaire)",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Un cycle de vie maîtrisé et une priorisation objective",
      },
      {
        type: "paragraph",
        text: "Chaque demande suit un parcours formalisé — Nouvelle, En attente d'affectation, Affectée, En cours de traitement, En attente client, Résolue, Clôturée — garantissant la traçabilité de bout en bout. Une demande clôturée peut être rouverte en cas d'insatisfaction, déclenchant un nouveau cycle prioritaire.",
      },
      {
        type: "paragraph",
        text: "La priorité n'est jamais laissée à la seule appréciation du client. Inspirée des bonnes pratiques ITIL, MyTDFRIK calcule automatiquement une priorité initiale à partir de la catégorie et d'éléments factuels, que le gestionnaire valide ou ajuste lors de l'affectation. Un tri fiable, au service du respect des engagements.",
      },
      {
        type: "quote",
        text: "Notre ambition est simple : qu'aucune demande client ne se perde, et que chaque client puisse suivre la sienne en toute transparence.",
        author: "Département Développement, TECHDIFRIK",
      },
      {
        type: "heading",
        level: 2,
        text: "Et ensuite ?",
      },
      {
        type: "paragraph",
        text: "Actuellement en cours de développement, MyTDFRIK s'enrichira progressivement : notifications par SMS et WhatsApp Business, engagements de service (SLA) avec alertes, base de connaissances en libre-service, application mobile dédiée, intégration avec nos outils de comptabilité et de facturation, et tableaux de bord décisionnels avancés. Nous vous tiendrons informés des prochaines étapes du déploiement.",
      },
    ],
  },
  {
    slug: "cybersecurite-7-reflexes-proteger-entreprise",
    title: "Cybersécurité : 7 réflexes essentiels pour protéger votre entreprise",
    excerpt:
      "Les cyberattaques ne visent plus seulement les grands groupes. Voici sept mesures simples et concrètes pour réduire fortement les risques au sein de votre organisation.",
    date: "2026-05-31",
    dateLabel: "31 Mai 2026",
    readTime: "6 min",
    category: "Guide",
    blocks: [
      {
        type: "paragraph",
        text: "Phishing, rançongiciels, vols de données : les cybermenaces touchent désormais les entreprises de toutes tailles. Les PME sont même devenues des cibles privilégiées, car elles disposent souvent de défenses plus légères que les grandes structures. La bonne nouvelle : une grande partie des attaques peut être évitée avec quelques réflexes de base, sans budget colossal. En voici sept à mettre en place dès aujourd'hui.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Adoptez des mots de passe forts et uniques",
      },
      {
        type: "paragraph",
        text: "Un mot de passe long (au moins 12 caractères), différent pour chaque service, reste la première barrière. Pour ne pas avoir à les retenir, équipez vos équipes d'un gestionnaire de mots de passe. Bannissez définitivement les mots de passe par défaut et les « 123456 » encore trop répandus.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Activez l'authentification à deux facteurs (2FA)",
      },
      {
        type: "paragraph",
        text: "Même si un mot de passe est dérobé, la double authentification empêche l'accès au compte. Activez-la en priorité sur les e-mails, les outils comptables, les accès bancaires et les comptes administrateurs. C'est l'une des mesures les plus efficaces, et souvent gratuite.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Maintenez vos systèmes à jour",
      },
      {
        type: "paragraph",
        text: "La majorité des attaques exploitent des failles déjà connues et corrigées. Installez sans tarder les mises à jour de vos systèmes d'exploitation, navigateurs et logiciels métiers. Activez les mises à jour automatiques partout où c'est possible.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. Sauvegardez régulièrement vos données",
      },
      {
        type: "paragraph",
        text: "Appliquez la règle du 3-2-1 : trois copies de vos données, sur deux supports différents, dont une hors site (ou dans le cloud). Testez régulièrement la restauration : une sauvegarde qu'on ne sait pas restaurer ne sert à rien. C'est votre meilleure protection contre les rançongiciels.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. Formez vos équipes au phishing",
      },
      {
        type: "paragraph",
        text: "L'humain reste le maillon le plus visé. Apprenez à vos collaborateurs à repérer les e-mails frauduleux : expéditeur douteux, pièces jointes inattendues, sentiment d'urgence, fautes, liens suspects. En cas de doute, la règle est simple : ne pas cliquer, et vérifier par un autre canal.",
      },
      {
        type: "heading",
        level: 2,
        text: "6. Limitez les accès au strict nécessaire",
      },
      {
        type: "paragraph",
        text: "Appliquez le principe du moindre privilège : chaque personne n'accède qu'aux ressources dont elle a besoin. Supprimez immédiatement les comptes des collaborateurs qui partent, et réservez les droits d'administrateur à quelques personnes identifiées.",
      },
      {
        type: "heading",
        level: 2,
        text: "7. Préparez un plan de réponse aux incidents",
      },
      {
        type: "paragraph",
        text: "La question n'est pas de savoir si un incident surviendra, mais quand. Définissez à l'avance qui prévenir, comment isoler les machines touchées, où trouver les sauvegardes et comment communiquer. Un plan écrit, même simple, fait gagner un temps précieux le jour J.",
      },
      {
        type: "quote",
        text: "La cybersécurité n'est pas un produit que l'on achète une fois, mais une hygiène que l'on entretient au quotidien.",
      },
      {
        type: "paragraph",
        text: "Ces sept réflexes constituent un socle accessible à toutes les organisations. Pour aller plus loin — audit de sécurité, sécurisation de vos applications ou accompagnement de vos équipes — les experts de TECHDIFRIK sont à votre disposition.",
      },
    ],
  },
  {
    slug: "certiffne-mettre-facturation-conformite-dgi",
    title:
      "CertifFNE : mettez votre facturation en conformité avec la DGI, sans changer vos habitudes",
    excerpt:
      "Notre solution phare fait le lien entre vos logiciels de facturation et la plateforme FNE de la DGI. Tour d'horizon de ce que CertifFNE apporte concrètement à votre entreprise.",
    date: "2026-05-30",
    dateLabel: "30 Mai 2026",
    readTime: "4 min",
    category: "Produit",
    blocks: [
      {
        type: "paragraph",
        text: "Avec la généralisation de la Facture Normalisée Électronique (FNE), toutes les entreprises ivoiriennes doivent désormais transmettre leurs factures à la plateforme de la Direction Générale des Impôts (DGI). CertifFNE est l'interface qui relie vos logiciels de facturation existants à cette plateforme, pour vous mettre en conformité sans bouleverser vos processus.",
      },
      {
        type: "heading",
        level: 2,
        text: "Une conformité automatisée, sans rupture",
      },
      {
        type: "paragraph",
        text: "Plutôt que de remplacer vos outils, CertifFNE s'intègre à votre système de facturation actuel et se charge de la communication avec la plateforme FNE. Chaque facture est transmise et certifiée automatiquement, ce qui réduit le risque d'erreur et vous évite toute saisie manuelle supplémentaire.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ce que CertifFNE vous apporte",
      },
      {
        type: "list",
        items: [
          "Conformité totale avec les exigences de la DGI de Côte d'Ivoire",
          "Intégration rapide avec votre logiciel de facturation existant",
          "Synchronisation automatique et certification de chaque facture",
          "Service disponible en continu pour ne jamais bloquer votre activité",
          "Mises à jour suivant les évolutions réglementaires",
          "Un support dédié et un accompagnement local",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Un déploiement accompagné",
      },
      {
        type: "paragraph",
        text: "Notre équipe vous accompagne à chaque étape : analyse de votre système existant, configuration et intégration, tests de validation, puis formation de vos équipes et mise en production. L'objectif est simple : que la certification de vos factures devienne une formalité transparente.",
      },
      {
        type: "paragraph",
        text: "Vous souhaitez évaluer la compatibilité de CertifFNE avec votre logiciel ou planifier une démonstration ? Notre équipe est à votre disposition pour échanger sur votre contexte et vos besoins.",
      },
    ],
  },
  {
    slug: "masterclass-executive-ia-cybersecurite-2026-abidjan",
    title:
      "Masterclass Exécutive IA & Cybersécurité 2026 : Abidjan réunit les dirigeants africains",
    excerpt:
      "Du 1er au 11 juin, AISSA et la George Washington University organisent à Abidjan une masterclass exécutive dédiée à l'intelligence artificielle et à la cybersécurité, à destination des décideurs du continent.",
    date: "2026-05-29",
    dateLabel: "29 Mai 2026",
    readTime: "3 min",
    category: "Événement",
    blocks: [
      {
        type: "paragraph",
        text: "Du 1er au 11 juin 2026, Abidjan accueille la Masterclass Exécutive IA & Cybersécurité 2026, organisée par AISSA en partenariat avec la George Washington University (GWU). Répartie entre le Plateau, Cocody et Marcory, cette session de formation s'adresse aux cadres exécutifs et décideurs du continent, autour d'une promesse : « L'Intelligence Artificielle. La Cybersécurité. Transformez votre leadership. »",
      },
      {
        type: "heading",
        level: 2,
        text: "Un programme centré sur le leadership technologique",
      },
      {
        type: "paragraph",
        text: "La masterclass articule son contenu autour de quatre grands axes, pensés pour les dirigeants confrontés aux enjeux de la transformation numérique :",
      },
      {
        type: "list",
        items: [
          "La gouvernance de l'intelligence artificielle",
          "La cybersécurité stratégique",
          "La décision augmentée",
          "La transformation organisationnelle",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Une certification internationale",
      },
      {
        type: "paragraph",
        text: "À l'issue du programme, les participants reçoivent une certification délivrée par le Cyber Security & Privacy Research Institute de la GWU, signée par son directeur, le Pr. Lance Hoffman. Parmi les intervenants confirmés figurent notamment le Pr. Lance Hoffman (GWU), l'Ambassadeur Omar Arouna, le Dr. Pape Cissé et la Prof. Connie Uthoff. L'événement réunit par ailleurs plusieurs partenaires institutionnels et technologiques, dont l'ANSSI Côte d'Ivoire.",
      },
      {
        type: "heading",
        level: 2,
        text: "Abidjan, place forte de la tech africaine",
      },
      {
        type: "paragraph",
        text: "L'accueil d'un tel rendez-vous confirme la montée en puissance d'Abidjan comme carrefour technologique régional. Pour les entreprises ivoiriennes, l'IA et la cybersécurité ne sont plus des sujets lointains mais des leviers concrets de compétitivité et de confiance. Les informations et modalités d'inscription sont disponibles sur le site officiel de l'événement, aissa-event.com.",
      },
    ],
  },
  {
    slug: "generalisation-facture-normalisee-electronique-cote-divoire",
    title:
      "Facture Normalisée Électronique : la Côte d'Ivoire achève sa généralisation",
    excerpt:
      "Lancée par la DGI en janvier 2025 et déployée par phases jusqu'en septembre, la FNE met fin à la facture papier et marque une étape majeure de la digitalisation fiscale du pays.",
    date: "2026-05-26",
    dateLabel: "26 Mai 2026",
    readTime: "4 min",
    category: "Tendances",
    blocks: [
      {
        type: "paragraph",
        text: "Annoncée par la Direction Générale des Impôts (DGI) en décembre 2024 et entrée en vigueur dès janvier 2025, la Facture Normalisée Électronique (FNE) a achevé son déploiement à l'ensemble du tissu économique ivoirien au cours de l'année 2025. Elle remplace l'ancienne facture papier normalisée et impose la transmission dématérialisée des factures à l'administration fiscale.",
      },
      {
        type: "heading",
        level: 2,
        text: "Un déploiement par phases tout au long de 2025",
      },
      {
        type: "paragraph",
        text: "Pour laisser à chaque catégorie d'entreprise le temps de s'adapter, la DGI a échelonné l'obligation selon le régime fiscal :",
      },
      {
        type: "list",
        items: [
          "1er juin 2025 : grandes entreprises relevant du Régime du Réel Normal d'Imposition (RNI)",
          "1er juillet 2025 : PME relevant du Régime du Réel Simplifié (RSI)",
          "1er août 2025 : microentreprises relevant du Régime des Microentreprises (RMI)",
          "1er septembre 2025 : entrepreneurs individuels, notamment publics et municipaux",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Comment émettre une facture conforme",
      },
      {
        type: "paragraph",
        text: "La DGI a prévu plusieurs canaux pour s'adapter à la maturité technologique de chaque entreprise. Une facture peut être émise directement depuis le portail web de la plateforme FNE, depuis un logiciel de facturation ou un ERP connecté par API, ou encore via des terminaux de paiement électronique au point de vente.",
      },
      {
        type: "heading",
        level: 2,
        text: "Quelques secteurs restent exemptés",
      },
      {
        type: "paragraph",
        text: "L'obligation ne s'applique pas uniformément à tous les secteurs. En sont notamment dispensés la fourniture d'eau, d'électricité et de télécommunications, les compagnies aériennes, les pharmacies, les services postaux, les banques et assurances, ainsi que les stations-service pour la seule vente de carburant.",
      },
      {
        type: "heading",
        level: 2,
        text: "Un accélérateur de la transformation numérique",
      },
      {
        type: "paragraph",
        text: "Au-delà de l'enjeu fiscal — mieux mobiliser les recettes de l'État et lutter contre la fraude — la FNE pousse des milliers d'entreprises à moderniser leurs outils de gestion. C'est précisément le rôle de CertifFNE, notre solution qui fait le lien entre les logiciels de facturation existants et la plateforme de la DGI, pour mettre les entreprises en conformité sans bouleverser leurs habitudes.",
      },
    ],
  },
  {
    slug: "digitalisation-transforme-entreprises-ivoiriennes",
    title: "Comment la digitalisation transforme les entreprises ivoiriennes",
    excerpt:
      "Une analyse approfondie de l'impact de la transformation digitale sur le tissu économique local.",
    date: "2026-01-10",
    dateLabel: "10 Janvier 2026",
    readTime: "4 min",
    category: "Tendances",
    blocks: [
      {
        type: "paragraph",
        text: "La Côte d'Ivoire vit une accélération sans précédent de sa transformation numérique. Selon une étude récente, plus de 70 % des PME ivoiriennes ont entamé ou planifié un projet de digitalisation sur les douze derniers mois.",
      },
      {
        type: "heading",
        level: 2,
        text: "Les leviers de la transformation",
      },
      {
        type: "paragraph",
        text: "Trois facteurs principaux expliquent cette dynamique : la pression réglementaire fiscale (FNE, facturation électronique), l'amélioration de la connectivité dans les grandes villes, et la pression concurrentielle d'acteurs régionaux déjà digitalisés.",
      },
      {
        type: "heading",
        level: 2,
        text: "Les secteurs en pointe",
      },
      {
        type: "list",
        items: [
          "Le secteur bancaire, déjà très avancé sur la digitalisation des services aux particuliers",
          "Le négoce et la grande distribution, contraints par les exigences FNE",
          "La logistique et le transit, en forte croissance avec le e-commerce",
          "L'agro-industrie, qui modernise sa traçabilité et sa gestion des cultures",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Les défis qui restent",
      },
      {
        type: "paragraph",
        text: "Malgré ces avancées, plusieurs obstacles subsistent : le coût des solutions étrangères mal adaptées au contexte local, la pénurie de compétences techniques formées, et la résistance au changement dans certaines structures historiques.",
      },
      {
        type: "paragraph",
        text: "C'est précisément pour répondre à ces défis que TECHDIFRIK a été fondé : proposer des solutions pensées par et pour les entreprises ivoiriennes, accessibles financièrement et accompagnées d'un vrai support local.",
      },
    ],
  },
  {
    slug: "guide-conformite-fiscale-dgi",
    title: "Guide pratique : Se conformer aux exigences fiscales de la DGI",
    excerpt:
      "Tout ce que vous devez savoir pour assurer la conformité fiscale de votre entreprise.",
    date: "2025-12-28",
    dateLabel: "28 Décembre 2025",
    readTime: "7 min",
    category: "Guide",
    blocks: [
      {
        type: "paragraph",
        text: "La conformité fiscale est devenue un enjeu majeur pour les entreprises ivoiriennes. La généralisation de la facturation électronique normalisée (FNE) et l'intensification des contrôles imposent une rigueur nouvelle.",
      },
      {
        type: "heading",
        level: 2,
        text: "Étape 1 : Comprendre vos obligations",
      },
      {
        type: "paragraph",
        text: "Toutes les entreprises soumises à la TVA en Côte d'Ivoire doivent désormais certifier électroniquement leurs factures via la plateforme FNE de la DGI. Cette obligation s'applique quel que soit votre secteur d'activité ou la taille de votre structure.",
      },
      {
        type: "heading",
        level: 2,
        text: "Étape 2 : Choisir la bonne solution technique",
      },
      {
        type: "list",
        items: [
          "Vérifier la compatibilité avec votre logiciel de facturation actuel",
          "Évaluer le support et l'accompagnement proposés",
          "S'assurer que la solution est mise à jour avec les évolutions réglementaires",
          "Privilégier une solution avec un déploiement rapide pour limiter les ruptures",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Étape 3 : Former vos équipes",
      },
      {
        type: "paragraph",
        text: "L'outil ne fait pas tout. Vos équipes comptables et commerciales doivent comprendre les nouvelles procédures, les délais de certification, et savoir gérer les rejets éventuels.",
      },
      {
        type: "heading",
        level: 2,
        text: "Étape 4 : Anticiper les contrôles",
      },
      {
        type: "paragraph",
        text: "La DGI peut désormais croiser instantanément vos déclarations TVA avec les factures certifiées. Un écart inexpliqué déclenche un contrôle. Anticipez en maintenant une cohérence parfaite entre vos certifications, votre comptabilité et vos déclarations.",
      },
      {
        type: "quote",
        text: "La meilleure stratégie de conformité, c'est l'automatisation. Plus le processus est manuel, plus le risque d'erreur est élevé.",
      },
    ],
  },
  {
    slug: "5-tendances-tech-pme-2026",
    title: "Les 5 tendances tech à suivre en 2026 pour les PME",
    excerpt:
      "Intelligence artificielle, cloud, cybersécurité... Quelles technologies adopter cette année ?",
    date: "2025-12-15",
    dateLabel: "15 Décembre 2025",
    readTime: "6 min",
    category: "Tendances",
    blocks: [
      {
        type: "paragraph",
        text: "Chaque début d'année apporte son lot de prédictions technologiques. Voici notre sélection des cinq tendances qui auront un impact concret sur les PME ivoiriennes en 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. L'IA générative au service du métier",
      },
      {
        type: "paragraph",
        text: "Au-delà de l'effet de mode, l'IA générative arrive à maturité pour des cas d'usage concrets : rédaction de devis, génération de contrats, analyse de documents, support client. Les PME qui sauront intégrer ces outils dans leurs processus gagneront un avantage compétitif significatif.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Le cloud souverain africain",
      },
      {
        type: "paragraph",
        text: "Les offres de cloud hébergées sur le continent se multiplient. Pour les entreprises soumises à des contraintes de souveraineté ou de latence, c'est une alternative crédible aux géants américains.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. La cybersécurité accessible",
      },
      {
        type: "paragraph",
        text: "Les cyberattaques visant les PME africaines explosent. Heureusement, les solutions de protection deviennent plus abordables et plus simples à déployer. La cybersécurité n'est plus l'apanage des grands groupes.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. L'automatisation low-code",
      },
      {
        type: "paragraph",
        text: "Les plateformes low-code permettent désormais à des non-développeurs de créer des workflows complexes. Les services comptables, RH et commerciaux peuvent automatiser leurs tâches répétitives sans dépendre du service informatique.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. La conformité par défaut",
      },
      {
        type: "paragraph",
        text: "FNE, RGPD, normes sectorielles : la conformité devient un sujet permanent. Les solutions modernes intègrent la conformité dès leur conception (« compliance by design »), évitant aux entreprises d'avoir à s'en préoccuper en permanence.",
      },
      {
        type: "paragraph",
        text: "Notre conseil : ne cherchez pas à adopter les cinq tendances en même temps. Identifiez celle qui résout le problème le plus douloureux pour votre activité, et commencez par là.",
      },
    ],
  },
  {
    slug: "ivoire-tech-forum-2025-transformation-numerique",
    title:
      "Ivoire Tech Forum 2025 : Abidjan accélère sa transformation numérique",
    excerpt:
      "Du 9 au 11 juillet, la troisième édition du Salon Ivoire Tech a réuni l'écosystème numérique ivoirien à Abidjan, sous le thème « Le numérique au service de tous ».",
    date: "2025-07-16",
    dateLabel: "16 Juillet 2025",
    readTime: "4 min",
    category: "Tendances",
    blocks: [
      {
        type: "paragraph",
        text: "La troisième édition de l'Ivoire Tech Forum (Salon Ivoire Tech) s'est tenue du 9 au 11 juillet 2025 au Sofitel Hôtel Ivoire d'Abidjan, sous le Haut Patronage du Président de la République. Placée sous le thème « Le numérique au service de tous », elle a réuni entrepreneurs, institutions, investisseurs, étudiants et grand public autour de la transformation numérique de la Côte d'Ivoire.",
      },
      {
        type: "heading",
        level: 2,
        text: "Un rendez-vous majeur de l'écosystème",
      },
      {
        type: "paragraph",
        text: "Pendant trois jours, le forum a proposé conférences, expositions, démonstrations technologiques et rencontres B2B. L'objectif affiché par les organisateurs : accélérer la transformation numérique de l'économie ivoirienne et promouvoir une innovation inclusive, avec un accent particulier sur les startups et les technologies disruptives comme l'intelligence artificielle.",
      },
      {
        type: "heading",
        level: 2,
        text: "Le numérique au service de tous",
      },
      {
        type: "paragraph",
        text: "Le thème de cette édition traduit l'ambition portée par le ministère de la Transition numérique et de la Digitalisation : faire de la technologie un véritable levier de développement et d'amélioration du quotidien, accessible au plus grand nombre. Un message qui résonne avec la généralisation de services numériques structurants, de l'administration en ligne à la facturation électronique.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ce que cela signifie pour les entreprises",
      },
      {
        type: "paragraph",
        text: "Pour les entreprises ivoiriennes, ces dynamiques confirment une tendance de fond : la digitalisation n'est plus une option mais une condition de compétitivité et de conformité. C'est précisément la conviction qui guide TECHDIFRIK, et que nous mettons en pratique avec des solutions comme CertifFNE, pensées pour aider les entreprises locales à franchir ce cap sereinement.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article | undefined {
  return articles.find((a) => a.featured);
}

export function getRelatedArticles(currentSlug: string, limit = 3): Article[] {
  const current = getArticleBySlug(currentSlug);
  if (!current) return articles.slice(0, limit);
  return articles
    .filter((a) => a.slug !== currentSlug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 0 : 1;
      const bMatch = b.category === current.category ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return b.date.localeCompare(a.date);
    })
    .slice(0, limit);
}

export function getCategoriesWithCount(): Array<{
  name: "Tous" | ArticleCategory;
  count: number;
}> {
  const counts = new Map<ArticleCategory, number>();
  for (const article of articles) {
    counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
  }
  const orderedCategories: ArticleCategory[] = [
    "Produit",
    "Tendances",
    "Partenariat",
    "Événement",
    "Guide",
  ];
  return [
    { name: "Tous", count: articles.length },
    ...orderedCategories
      .filter((cat) => counts.has(cat))
      .map((cat) => ({ name: cat, count: counts.get(cat) ?? 0 })),
  ];
}
