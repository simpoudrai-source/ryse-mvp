// TYPES :
// STORY = inspiration (narrative)
// MICRO_TASK = action rapide (< 2 min)
// MINI_TASK = action moyenne (2-5 min)
// REFLECTION = question mentale / journaling
// FOCUS = exercice de recentrage
// MOMENTUM_BOOST = motivation rapide pour se lancer
// KNOWLEDGE_DROP = micro-connaissance (business, psychologie)
// CHALLENGE_EASY = petit défi accessible
// CHALLENGE_HARD = défi plus costaud
// SELF_DIAG = question fermée à choix multiples
// CHECKPOINT = palier de progression (feedback)
// INSIGHT = stats ou feedback personnalisé
// GUIDED_PATH = étape d'une séquence
// AUTO_MODE = arbre de décision simple

document.addEventListener('DOMContentLoaded', () => {
    const cardStack = document.getElementById('card-stack');
    const btnSkip = document.getElementById('btn-skip');
    const btnAction = document.getElementById('btn-action');
    const actionBar = document.querySelector('.action-bar');

    // Deep Dive Content Repository (French)
    const deepDives = {
        "dd_clarity": {
            subtitle: "Clarté & Priorités",
            longDescription: "La clarté est le super-pouvoir des performants. Savoir exactement quoi faire et pourquoi élimine 90% de la procrastination.",
            steps: [
                "Listez tout ce qui vous préoccupe.",
                "Identifiez LA tâche qui rendrait les autres inutiles (The One Thing).",
                "Bloquez 90 minutes pour cette tâche unique."
            ],
            tips: [
                "Si tout est prioritaire, rien ne l'est.",
                "Commencez par le plus dur (Eat the Frog)."
            ],
            resources: [
                { label: "Livre: The One Thing", type: "BOOK" }
            ]
        },
        "dd_discipline": {
            subtitle: "Discipline & Constance",
            longDescription: "La motivation vous fait démarrer, l'habitude vous fait continuer. La discipline n'est pas une punition, c'est un choix d'amour propre.",
            steps: [
                "Créez une routine de démarrage (morning routine).",
                "Ne négociez jamais avec vous-même une fois la décision prise.",
                "Utilisez la règle des 2 minutes pour lancer la machine."
            ],
            tips: [
                "La constance bat l'intensité.",
                "Ne brisez jamais la chaîne deux jours de suite."
            ]
        },
        "dd_stress": {
            subtitle: "Gestion du Stress",
            longDescription: "Le stress est une réaction physiologique, pas une fatalité. Vous pouvez pirater votre système nerveux pour retrouver le calme.",
            steps: [
                "Pratiquez la respiration en boîte (4-4-4-4).",
                "Sortez marcher sans téléphone pendant 10 minutes.",
                "Notez ce qui vous stresse pour l'externaliser."
            ],
            tips: [
                "Le calme est un super-pouvoir.",
                "L'action est l'antidote de l'anxiété."
            ]
        },
        "dd_deepwork": {
            subtitle: "Méthode Deep Work",
            longDescription: "Dans un monde distrait, la capacité à se concentrer intensément est l'atout le plus précieux. Produisez plus en moins de temps.",
            steps: [
                "Coupez toutes les notifications (Mode Avion).",
                "Définissez un objectif précis pour la session.",
                "Travaillez par blocs de 60 à 90 minutes."
            ],
            tips: [
                "Le multitâche est un mythe.",
                "Protégez votre attention comme votre compte en banque."
            ]
        },
        "dd_confidence": {
            subtitle: "Confiance en Soi",
            longDescription: "La confiance n'est pas innée, elle se construit par la preuve. Chaque petite promesse tenue envers vous-même renforce votre estime.",
            steps: [
                "Tenez une petite promesse aujourd'hui.",
                "Adoptez une posture de puissance (dos droit).",
                "Parlez-vous comme à un ami, pas un tyran."
            ],
            tips: [
                "L'action précède la confiance.",
                "Félécitez-vous pour les petits progrès."
            ]
        },
        "dd_anxiety": {
            subtitle: "Vaincre l'Overthinking",
            longDescription: "Trop penser tue l'action. L'analyse paralyse. Apprenez à passer du mental au mouvement pour dissiper le brouillard.",
            steps: [
                "Appliquez la règle des 5 secondes (5-4-3-2-1 Go).",
                "Faites une action imparfaite maintenant.",
                "Acceptez que vous ne pouvez pas tout contrôler."
            ],
            tips: [
                "Mieux vaut fait que parfait.",
                "L'incertitude est le prix de l'évolution."
            ]
        },
        "dd_productivity": {
            subtitle: "Productivité Intelligente (80/20)",
            longDescription: "Être occupé n'est pas être productif. Identifiez les 20% d'actions qui produisent 80% des résultats.",
            steps: [
                "Analysez votre to-do list.",
                "Supprimez ou déléguez le trivial.",
                "Concentrez toute votre énergie sur l'essentiel."
            ],
            tips: [
                "Travaillez moins, mais mieux.",
                "Dites NON plus souvent."
            ]
        },
        "dd_focus": {
            subtitle: "Maîtrise du Focus",
            longDescription: "Votre attention est votre ressource la plus rare. Ne la laissez pas être volée par des algorithmes ou des interruptions.",
            steps: [
                "Utilisez la technique Pomodoro.",
                "Créez un environnement sans distraction.",
                "Écoutez des bruits blancs ou binauraux."
            ],
            tips: [
                "Le flow demande 15 min d'immersion.",
                "Une distraction coûte 20 min de reconcentration."
            ]
        },
        "dd_organization": {
            subtitle: "Organisation Personnelle",
            longDescription: "Un esprit clair a besoin d'un système fiable. Votre cerveau est fait pour avoir des idées, pas pour les retenir.",
            steps: [
                "Adoptez une Inbox unique pour tout noter.",
                "Traitez vos notes une fois par jour.",
                "Préparez votre journée la veille au soir."
            ],
            tips: [
                "Chaque chose à sa place.",
                "La préparation évite la pression."
            ]
        },
        "dd_growth": {
            subtitle: "Mentalité de Croissance",
            longDescription: "L'échec n'est pas une fin, c'est une donnée. Adoptez l'état d'esprit que tout s'apprend et que l'effort est le chemin de la maîtrise.",
            steps: [
                "Remplacez 'Je ne sais pas' par 'J'apprends'.",
                "Voyez les obstacles comme des entraînements.",
                "Cherchez le feedback, même difficile."
            ],
            tips: [
                "Le talent est surcoté, l'effort est roi.",
                "Soyez 1% meilleur chaque jour."
            ]
        }
    };

    // Expanded Data Model
    const cards = [
        // --- ONBOARDING / INTRO ---
        {
            id: 'intro_1',
            type: 'STORY',
            category: 'MINDSET',
            title: 'L\'Effet Cumulé',
            description: 'Petits choix + Constance + Temps = DIFFÉRENCE RADICALE. Vous construisez votre futur une carte à la fois.',
            primaryActionLabel: 'Je suis prêt',
            impact: { dimension: 'Mind', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_discipline'
        },

        // --- SELF DIAGNOSIS ---
        {
            id: 'diag_mood',
            type: 'SELF_DIAG',
            category: 'CLARITY',
            title: 'État des Lieux',
            description: 'Comment vous sentez-vous maintenant ?',
            options: [
                { label: '🔥 Motivé', impact: { dimension: 'Spirit', value: 2 } },
                { label: '😫 Fatigué', impact: { dimension: 'Body', value: 1 } },
                { label: '🤯 Stressé', impact: { dimension: 'Mind', value: 1 } },
                { label: '😐 Neutre', impact: { dimension: 'Clarity', value: 1 } }
            ]
        },

        // --- MICRO TASKS (< 2 min) ---
        {
            id: 'mt_water',
            type: 'MICRO_TASK',
            category: 'DISCIPLINE',
            title: 'Hydratation',
            description: 'Buvez un grand verre d\'eau. Votre cerveau est à 73% d\'eau. Alimentez-le.',
            primaryActionLabel: 'Fait',
            impact: { dimension: 'Body', value: 1 }
        },
        {
            id: 'mt_breathe',
            type: 'MICRO_TASK',
            category: 'MINDSET',
            title: 'Respiration Carrée',
            description: 'Inspire 4s, Bloque 4s, Expire 4s, Bloque 4s. Faites-le 3 fois.',
            primaryActionLabel: 'Centré',
            impact: { dimension: 'Spirit', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_stress'
        },
        {
            id: 'mt_posture',
            type: 'MICRO_TASK',
            category: 'BODY',
            title: 'Posture',
            description: 'Redressez-vous. Épaules en arrière. Menton haut. Changez votre physiologie.',
            primaryActionLabel: 'Corrigé',
            impact: { dimension: 'Body', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_confidence'
        },
        {
            id: 'mt_declutter',
            type: 'MICRO_TASK',
            category: 'CLARITY',
            title: 'Déclic Digital',
            description: 'Fermez 3 onglets ou supprimez 3 vieilles photos maintenant.',
            primaryActionLabel: 'Nettoyé',
            impact: { dimension: 'Clarity', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_organization'
        },

        // --- FOCUS & DEEP WORK ---
        {
            id: 'focus_one',
            type: 'FOCUS',
            category: 'CLARITY',
            title: 'L\'Unique Chose',
            description: 'Quelle est la chose UNIQUE à faire aujourd\'hui pour rendre tout le reste plus facile ?',
            primaryActionLabel: 'Défini',
            impact: { dimension: 'Clarity', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_clarity'
        },
        {
            id: 'focus_pomodoro',
            type: 'FOCUS',
            category: 'DISCIPLINE',
            title: 'Session Focus',
            description: 'Lancez un timer de 25 minutes. Une seule tâche. Aucune distraction.',
            primaryActionLabel: 'Lancé',
            impact: { dimension: 'Discipline', value: 2 },
            hasDeepDive: true,
            deepDiveId: 'dd_focus'
        },

        // --- CHALLENGES ---
        {
            id: 'ch_deepwork',
            type: 'CHALLENGE_HARD',
            category: 'BUSINESS',
            title: 'Deep Work 60',
            description: '60 minutes de travail profond sur votre projet principal. Téléphone dans une autre pièce.',
            primaryActionLabel: 'Accepté',
            impact: { dimension: 'Business', value: 3 },
            hasDeepDive: true,
            deepDiveId: 'dd_deepwork'
        },
        {
            id: 'ch_no_phone',
            type: 'CHALLENGE_EASY',
            category: 'DISCIPLINE',
            title: 'Détox Dopamine',
            description: 'Pas de réseaux sociaux pendant les 2 prochaines heures.',
            primaryActionLabel: 'Go',
            impact: { dimension: 'Mind', value: 2 },
            hasDeepDive: true,
            deepDiveId: 'dd_focus'
        },

        // --- REFLECTION ---
        {
            id: 'ref_anxiety',
            type: 'REFLECTION',
            category: 'MINDSET',
            title: 'Audit d\'Anxiété',
            description: 'Qu\'est-ce qui vous inquiète ? Est-ce sous votre contrôle ? Si non, lâchez prise.',
            primaryActionLabel: 'Noté',
            impact: { dimension: 'Mind', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_anxiety'
        },
        {
            id: 'ref_8020',
            type: 'REFLECTION',
            category: 'BUSINESS',
            title: 'Analyse 80/20',
            description: 'Quelles sont les 20% d\'actions qui vous apportent 80% de résultats ?',
            primaryActionLabel: 'Identifié',
            impact: { dimension: 'Business', value: 2 },
            hasDeepDive: true,
            deepDiveId: 'dd_productivity'
        },
        {
            id: 'ref_growth',
            type: 'STORY',
            category: 'GROWTH',
            title: 'Échec = Donnée',
            description: 'Ne craignez pas l\'échec. Craignez de ne pas essayer. L\'échec est juste une information.',
            primaryActionLabel: 'Compris',
            impact: { dimension: 'Growth', value: 1 },
            hasDeepDive: true,
            deepDiveId: 'dd_growth'
        },
        {
            id: 'mt_text',
            type: 'MICRO_TASK',
            category: 'SOCIAL',
            title: 'Connexion Rapide',
            description: 'Envoyez un SMS "Je pense à toi" à quelqu\'un que vous appréciez. Sans agenda.',
            primaryActionLabel: 'Envoyé',
            impact: { dimension: 'Social', value: 1 }
        },

        // --- KNOWLEDGE DROPS ---
        {
            id: 'kd_pareto',
            type: 'KNOWLEDGE_DROP',
            category: 'BUSINESS',
            title: 'Loi de Pareto',
            description: '80% des résultats viennent de 20% des efforts. Identifiez votre top 20% aujourd\'hui.',
            primaryActionLabel: 'Compris',
            impact: { dimension: 'Business', value: 1 }
        },
        {
            id: 'kd_parkinson',
            type: 'KNOWLEDGE_DROP',
            category: 'BUSINESS',
            title: 'Loi de Parkinson',
            description: 'Le travail s\'étale pour remplir le temps disponible. Raccourcissez vos délais.',
            primaryActionLabel: 'Noté',
            impact: { dimension: 'Business', value: 1 }
        },
        {
            id: 'kd_dopamine',
            type: 'KNOWLEDGE_DROP',
            category: 'MINDSET',
            title: 'Détox Dopamine',
            description: 'Le scroll constant endort votre ambition. L\'ennui est le précurseur de la créativité.',
            primaryActionLabel: 'Noté',
            impact: { dimension: 'Mind', value: 1 }
        },
        {
            id: 'kd_sleep',
            type: 'KNOWLEDGE_DROP',
            category: 'BODY',
            title: 'Cycles de Sommeil',
            description: 'Se réveiller au milieu d\'un cycle rend groggy. Visez des multiples de 90 min (6h, 7h30, 9h).',
            primaryActionLabel: 'Appris',
            impact: { dimension: 'Body', value: 1 }
        },
        {
            id: 'kd_compound',
            type: 'KNOWLEDGE_DROP',
            category: 'BUSINESS',
            title: 'Intérêts Composés',
            description: 'S\'améliorer de 1% par jour vous rend 37x meilleur en un an. Constance > Intensité.',
            primaryActionLabel: 'D\'accord',
            impact: { dimension: 'Business', value: 1 }
        },

        // --- REFLECTION ---
        {
            id: 'ref_win',
            type: 'REFLECTION',
            category: 'MINDSET',
            title: 'Victoire d\'Hier',
            description: 'Quelle est la chose qui a fait avancer les choses hier ?',
            primaryActionLabel: 'Réfléchi',
            impact: { dimension: 'Mind', value: 1 }
        },
        {
            id: 'ref_blocker',
            type: 'REFLECTION',
            category: 'CLARITY',
            title: 'Blocage Actuel',
            description: 'Quel est le #1 obstacle sur votre route ? Nommez-le pour le dompter.',
            primaryActionLabel: 'Identifié',
            impact: { dimension: 'Clarity', value: 1 }
        },
        {
            id: 'ref_gratitude',
            type: 'REFLECTION',
            category: 'SPIRIT',
            title: 'Gratitude Simple',
            description: 'Identifiez un confort simple que vous avez (café, chaleur, silence).',
            primaryActionLabel: 'Reconnaissant',
            impact: { dimension: 'Spirit', value: 1 }
        },
        {
            id: 'ref_energy',
            type: 'REFLECTION',
            category: 'BODY',
            title: 'Audit d\'Énergie',
            description: 'Qui ou quoi draine votre énergie le plus cette semaine ?',
            primaryActionLabel: 'Audité',
            impact: { dimension: 'Clarity', value: 1 }
        },

        // --- CHALLENGES (EASY) ---
        {
            id: 'ch_easy_pushups',
            type: 'CHALLENGE_EASY',
            category: 'BODY',
            title: '10 Pompes',
            description: 'Faites 10 pompes maintenant. Activez la circulation.',
            primaryActionLabel: 'Fait',
            impact: { dimension: 'Body', value: 2 }
        },
        {
            id: 'ch_easy_read',
            type: 'CHALLENGE_EASY',
            category: 'MINDSET',
            title: '2 Pages',
            description: 'Lisez 2 pages d\'un livre non-fiction. Juste 2.',
            primaryActionLabel: 'Lu',
            impact: { dimension: 'Mind', value: 2 }
        },
        {
            id: 'ch_easy_plan',
            type: 'CHALLENGE_EASY',
            category: 'CLARITY',
            title: 'Planifier Demain',
            description: 'Notez vos 3 priorités pour demain.',
            primaryActionLabel: 'Planifié',
            impact: { dimension: 'Clarity', value: 2 }
        },
        {
            id: 'ch_easy_no_sugar',
            type: 'CHALLENGE_EASY',
            category: 'BODY',
            title: 'Zéro Sucre',
            description: 'Pas de dessert ou boisson sucrée pour le reste de la journée.',
            primaryActionLabel: 'Accepté',
            impact: { dimension: 'Body', value: 2 }
        },
        {
            id: 'ch_easy_silence',
            type: 'CHALLENGE_EASY',
            category: 'SPIRIT',
            title: '5 Min Silence',
            description: 'Asseyez-vous en silence pendant 5 minutes. Pas de téléphone.',
            primaryActionLabel: 'Terminé',
            impact: { dimension: 'Spirit', value: 2 }
        },

        // --- CHALLENGES (HARD) ---
        {
            id: 'ch_hard_cold',
            type: 'CHALLENGE_HARD',
            category: 'BODY',
            title: 'Douche Froide',
            description: 'Prenez une douche froide (ou finissez par 30s d\'eau froide).',
            primaryActionLabel: 'Vaincu',
            impact: { dimension: 'Body', value: 5 },
            hasDeepDive: true,
            deepDiveId: 'dd_stress'
        },
        {
            id: 'ch_hard_fast',
            type: 'CHALLENGE_HARD',
            category: 'BODY',
            title: 'Jeûne 16h',
            description: 'Ne mangez pas pendant 16h. Laissez votre digestion se reposer.',
            primaryActionLabel: 'Jeûné',
            impact: { dimension: 'Body', value: 5 }
        },
        {
            id: 'ch_hard_focus',
            type: 'CHALLENGE_HARD',
            category: 'BUSINESS',
            title: '60 Min Deep Work',
            description: '1h de focus pur. Téléphone dans une autre pièce. Une seule tâche.',
            primaryActionLabel: 'Focalisé',
            impact: { dimension: 'Business', value: 5 },
            hasDeepDive: true,
            deepDiveId: 'dd_deepwork'
        },
        {
            id: 'ch_hard_run',
            type: 'CHALLENGE_HARD',
            category: 'BODY',
            title: 'Courir 5k',
            description: 'Courez 5km. Le rythme ne compte pas. Finissez juste.',
            primaryActionLabel: 'Couru',
            impact: { dimension: 'Body', value: 5 }
        },
        {
            id: 'ch_hard_talk',
            type: 'CHALLENGE_HARD',
            category: 'SOCIAL',
            title: 'Conversation Difficile',
            description: 'Ayez cette conversation que vous évitez.',
            primaryActionLabel: 'Parlé',
            impact: { dimension: 'Social', value: 5 }
        },

        // --- STORIES ---
        {
            id: 'story_bamboo',
            type: 'STORY',
            category: 'MINDSET',
            title: 'Le Bambou Chinois',
            description: 'Il prend 5 ans pour sortir de terre, puis pousse de 30m en 5 semaines. Continuez d\'arroser.',
            primaryActionLabel: 'Persévérer',
            impact: { dimension: 'Spirit', value: 1 }
        },
        {
            id: 'story_roger',
            type: 'STORY',
            category: 'MINDSET',
            title: 'Le Mile en 4 Min',
            description: 'Tout le monde pensait que c\'était impossible jusqu\'à ce que Roger Bannister le fasse. La croyance vous limite.',
            primaryActionLabel: 'Croire',
            impact: { dimension: 'Mind', value: 1 }
        },
        {
            id: 'story_picasso',
            type: 'STORY',
            category: 'BUSINESS',
            title: 'La Serviette de Picasso',
            description: '"Ça m\'a pris 40 ans pour faire ça en 30 secondes." Valorisez votre expertise, pas juste votre temps.',
            primaryActionLabel: 'Valoriser',
            impact: { dimension: 'Business', value: 1 }
        },

        // --- MOMENTUM BOOST ---
        {
            id: 'mom_bed',
            type: 'MOMENTUM_BOOST',
            category: 'DISCIPLINE',
            title: 'Faire son Lit',
            description: 'Première tâche du jour accomplie. Commencez par une victoire.',
            primaryActionLabel: 'Fait',
            impact: { dimension: 'Discipline', value: 1 }
        },
        {
            id: 'mom_dress',
            type: 'MOMENTUM_BOOST',
            category: 'MINDSET',
            title: 'S\'Habiller Pro',
            description: 'Même à la maison, habillez-vous comme un pro. Ça change le mindset.',
            primaryActionLabel: 'Habillé',
            impact: { dimension: 'Mind', value: 1 }
        },
        {
            id: 'mom_music',
            type: 'MOMENTUM_BOOST',
            category: 'SPIRIT',
            title: 'Power Song',
            description: 'Jouez votre son préféré maintenant.',
            primaryActionLabel: 'Écouté',
            impact: { dimension: 'Spirit', value: 1 }
        },



        // --- CHECKPOINTS ---
        {
            id: 'cp_1',
            type: 'CHECKPOINT',
            category: 'GROWTH',
            title: 'Niveau Supérieur',
            description: 'Vous avez complété 10 cartes ! Vous prenez de l\'élan.',
            primaryActionLabel: 'Continuer',
            impact: { dimension: 'Growth', value: 0 }
        },
        {
            id: 'cp_2',
            type: 'CHECKPOINT',
            category: 'GROWTH',
            title: 'Roi de la Constance',
            description: 'La constance est la clé de tout succès. Continuez.',
            primaryActionLabel: 'En avant',
            impact: { dimension: 'Growth', value: 0 }
        },
        {
            id: 'cp_3',
            type: 'CHECKPOINT',
            category: 'GROWTH',
            title: 'À Mi-chemin',
            description: 'Vous déchirez tout. Prenez une respiration et continuez à pousser.',
            primaryActionLabel: 'Respirer',
            impact: { dimension: 'Growth', value: 0 }
        },
        {
            id: 'cp_4',
            type: 'CHECKPOINT',
            category: 'GROWTH',
            title: 'Zone de Génie',
            description: 'Vous opérez dans votre zone de génie.',
            primaryActionLabel: 'Flow',
            impact: { dimension: 'Growth', value: 0 }
        },
        {
            id: 'cp_5',
            type: 'CHECKPOINT',
            category: 'GROWTH',
            title: 'Maîtrise',
            description: 'La maîtrise est un voyage, pas une destination.',
            primaryActionLabel: 'Maîtriser',
            impact: { dimension: 'Growth', value: 0 }
        },

        // --- GUIDED PATH (Boost Discipline) ---
        {
            id: 'gp_disc_1',
            type: 'GUIDED_PATH',
            category: 'DISCIPLINE',
            title: 'Parcours Discipline (1/3)',
            description: 'La discipline, c\'est faire ce que vous détestez faire, mais le faire comme si vous l\'aimiez. - Tyson',
            primaryActionLabel: 'Suivant',
            impact: { dimension: 'Discipline', value: 1 }
        },
        {
            id: 'gp_disc_2',
            type: 'GUIDED_PATH',
            category: 'DISCIPLINE',
            title: 'Parcours Discipline (2/3)',
            description: 'Identifiez une petite habitude que vous voulez briser.',
            primaryActionLabel: 'Identifié',
            impact: { dimension: 'Discipline', value: 1 }
        },
        {
            id: 'gp_disc_3',
            type: 'GUIDED_PATH',
            category: 'DISCIPLINE',
            title: 'Parcours Discipline (3/3)',
            description: 'Engagez-vous à ne pas faire cette habitude pendant les prochaines 24 heures.',
            primaryActionLabel: 'Engagé',
            impact: { dimension: 'Discipline', value: 2 }
        },

        // --- AUTO MODE (Decision Tree) ---
        {
            id: 'auto_start',
            type: 'AUTO_MODE',
            category: 'CLARITY',
            title: 'Moment de Décision',
            description: 'Avez-vous un plan clair pour la prochaine heure ?',
            options: [
                { label: 'Oui', impact: { dimension: 'Clarity', value: 1 } },
                { label: 'Non', impact: { dimension: 'Clarity', value: 0 } } // Logic could be added to insert a planning card if No
            ]
        },

        // --- MINI TASKS (2-5 min) ---
        {
            id: 'mini_desk',
            type: 'MINI_TASK',
            category: 'CLARITY',
            title: 'Rangez Votre Bureau',
            description: 'Prenez 3 minutes pour organiser votre espace de travail physique. Espace clair, esprit clair.',
            primaryActionLabel: 'Organisé',
            impact: { dimension: 'Clarity', value: 2 },
            hasDeepDive: true,
            deepDive: {
                subtitle: "Désordre Physique = Désordre Mental",
                longDescription: "Un environnement propre réduit la charge cognitive et l'anxiété.",
                steps: [
                    "Retirez tout de votre bureau.",
                    "Nettoyez la surface.",
                    "Ne remettez que ce que vous utilisez MAINTENANT."
                ]
            }
        },
        {
            id: 'mini_stretch',
            type: 'MINI_TASK',
            category: 'BODY',
            title: 'Étirement Complet du Corps',
            description: 'Levez-vous. Touchez vos orteils. Atteignez le ciel. Tournez à gauche et à droite.',
            primaryActionLabel: 'Étiré',
            impact: { dimension: 'Body', value: 2 }
        },
        {
            id: 'mini_email',
            type: 'MINI_TASK',
            category: 'BUSINESS',
            title: 'Boîte de Réception Zéro (Léger)',
            description: 'Supprimez ou archivez 10 e-mails dont vous n\'avez pas besoin. 2 minutes.',
            primaryActionLabel: 'Nettoyé',
            impact: { dimension: 'Business', value: 2 }
        }
    ];

    let currentCard = null;
    let seenCardIds = new Set();
    let lastCardType = null;
    let isAnimating = false;

    // Progress State
    const progress = {
        Spirit: 0,
        Body: 0,
        Mind: 0,
        Social: 0,
        Business: 0,
        Clarity: 0,
        Discipline: 0,
        Growth: 0
    };

    function init() {
        // Initialize seen cards if needed (e.g. from local storage in future)
        selectNextCard();
        updateProgressUI();
        attachEventListeners();
    }

    function getWeakestDimension() {
        // Exclude Growth as it's a meta-metric
        const dimensions = ['Spirit', 'Body', 'Mind', 'Social', 'Business', 'Clarity', 'Discipline'];
        let minVal = Infinity;
        let weakest = null;

        dimensions.forEach(dim => {
            if (progress[dim] < minVal) {
                minVal = progress[dim];
                weakest = dim;
            }
        });
        return weakest;
    }

    function selectNextCard() {
        // 1. Filter candidates (not seen)
        let candidates = cards.filter(c => !seenCardIds.has(c.id));

        if (candidates.length === 0) {
            renderEmptyState();
            return;
        }

        // 2. Apply Rules

        // Rule: No consecutive CHALLENGE_HARD
        if (lastCardType === 'CHALLENGE_HARD') {
            const filtered = candidates.filter(c => c.type !== 'CHALLENGE_HARD');
            if (filtered.length > 0) candidates = filtered;
        }

        // Rule: Avoid same type twice if possible
        if (lastCardType) {
            const filtered = candidates.filter(c => c.type !== lastCardType);
            if (filtered.length > 0) candidates = filtered;
        }

        // 3. Prioritize Weakest Dimension
        const weakestDim = getWeakestDimension();
        const priorityCandidates = candidates.filter(c =>
            c.category && c.category.toUpperCase() === weakestDim.toUpperCase()
        );

        let finalSelection = null;

        if (priorityCandidates.length > 0) {
            // 50% chance to pick from priority to keep variety
            if (Math.random() > 0.5) {
                finalSelection = priorityCandidates[Math.floor(Math.random() * priorityCandidates.length)];
            }
        }

        if (!finalSelection) {
            finalSelection = candidates[Math.floor(Math.random() * candidates.length)];
        }

        // 4. Set State
        currentCard = finalSelection;
        seenCardIds.add(currentCard.id);
        lastCardType = currentCard.type;

        renderCard(currentCard);
    }

    function renderEmptyState() {
        cardStack.innerHTML = `
            <div class="card-placeholder" style="color:white; text-align:center; padding-top:50%;">
                <h2>Vous êtes à jour !</h2>
                <p>Beau travail aujourd'hui.</p>
                <button id="btn-reset" style="margin-top:20px; padding:10px 20px; background:var(--accent-color); border:none; border-radius:20px; color:white;">Réinitialiser la démo</button>
            </div>
        `;
        document.getElementById('btn-reset')?.addEventListener('click', () => {
            seenCardIds.clear();
            lastCardType = null;
            selectNextCard();
        });
        actionBar.classList.add('hidden');
    }

    function renderCard(cardData) {
        cardStack.innerHTML = '';
        actionBar.classList.remove('hidden');

        const card = document.createElement('div');
        card.className = `card card-type-${cardData.type.toLowerCase()}`;

        // Ensure it's visible and centered
        card.style.zIndex = '10';
        card.style.opacity = '1';
        card.style.transform = 'scale(1) translateY(0)';

        updateActionButtons(cardData);

        let contentHtml = `
            <div class="card-content">
                <span class="card-category">${cardData.category}</span>
                <span class="card-type-badge">${cardData.type.replace('_', ' ')}</span>
                <h2>${cardData.title}</h2>
                <p>${cardData.description}</p>
                ${cardData.hasDeepDive ? `
                    <button class="btn-explore" data-id="${cardData.id}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                        Explorer
                    </button>
                ` : ''}
            </div>
        `;

        // Handle SELF_DIAG or AUTO_MODE options
        if ((cardData.type === 'SELF_DIAG' || cardData.type === 'AUTO_MODE') && cardData.options) {
            contentHtml += `<div class="card-options">`;
            cardData.options.forEach((opt, i) => {
                contentHtml += `
                    <button class="option-btn" data-index="${i}">
                        ${opt.label}
                    </button>
                `;
            });
            contentHtml += `</div>`;
        } else {
            // Standard footer
            if (cardData.impact) {
                contentHtml += `
                    <div class="card-footer" style="margin-top:auto; opacity:0.6; font-size:0.8rem;">
                        +${cardData.impact.value} ${cardData.impact.dimension}
                    </div>
                `;
            }
        }

        card.innerHTML = contentHtml;
        cardStack.appendChild(card);

        // Attach listeners
        const optionBtns = card.querySelectorAll('.option-btn');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const optIndex = parseInt(btn.dataset.index);
                handleOptionSelect(cardData, optIndex);
            });
        });

        // Deep Dive Listener
        const exploreBtn = card.querySelector('.btn-explore');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openDeepDive(cardData);
            });
        }
    }

    function updateActionButtons(cardData) {
        console.log('Updating action buttons for:', cardData.title, cardData.type);
        if (cardData.type === 'SELF_DIAG' || cardData.type === 'AUTO_MODE') {
            console.log('Hiding action button');
            btnAction.style.display = 'none';
        } else {
            console.log('Showing action button');
            btnAction.style.display = 'flex';
        }
    }

    function handleOptionSelect(cardData, optIndex) {
        if (isAnimating) return;
        isAnimating = true;

        const selectedOpt = cardData.options[optIndex];

        // Apply impact
        if (selectedOpt.impact) {
            applyImpact(selectedOpt.impact);
        }

        // Animate and next
        const currentCardEl = cardStack.lastElementChild;
        currentCardEl.classList.add('swiping-right');

        setTimeout(() => {
            selectNextCard();
            isAnimating = false;
        }, 300);
    }

    function applyImpact(impact) {
        if (!impact) return;
        if (progress[impact.dimension] !== undefined) {
            progress[impact.dimension] += impact.value;
        } else {
            progress[impact.dimension] = impact.value;
        }
        updateProgressUI();
    }

    function handleAction(action) {
        if (isAnimating) return;
        const currentCardEl = cardStack.lastElementChild;
        if (!currentCardEl) return;

        isAnimating = true;

        if (action === 'skip') {
            currentCardEl.classList.add('swiping-left');
        } else {
            currentCardEl.classList.add('swiping-right');

            // Update Progress based on card data
            if (currentCard && currentCard.impact) {
                applyImpact(currentCard.impact);
            }
        }

        setTimeout(() => {
            selectNextCard();
            isAnimating = false;
        }, 300);
    }

    function updateProgressUI() {
        const totalCards = cards.length; // Total available
        const seenCount = seenCardIds.size;

        // Visual progress based on seen cards vs total
        const percent = Math.min(100, (seenCount / totalCards) * 100);

        const fill = document.querySelector('.progress-bar-mini .fill');
        if (fill) fill.style.width = `${percent}%`;

        renderDashboard();
    }

    function renderDashboard() {
        const dashboard = document.querySelector('.dashboard-overlay');
        if (!dashboard) return;

        // Only update content if dashboard is open or we want to keep it fresh
        // But re-rendering wipes the close handler if we are not careful.
        // Better to update values if structure exists, or re-render fully.
        // For MVP, re-render is fine but we need to re-attach listener.

        // Filter out zero values for cleaner UI? Or show all? Show all for now.
        const statsHtml = Object.entries(progress).map(([dim, val]) => `
            <div class="stat-row" style="display:flex; align-items:center; justify-content:space-between;">
                <span style="width:80px;">${dim}</span>
                <div class="stat-bar" style="flex:1; height:8px; background:#333; margin:0 15px; border-radius:4px; overflow:hidden;">
                    <div style="width:${Math.min(100, val * 5)}%; height:100%; background:var(--accent-color);"></div>
                </div>
                <span style="width:30px; text-align:right;">${val}</span>
            </div>
        `).join('');

        const content = dashboard.querySelector('.dashboard-content');
        if (content) {
            const grid = content.querySelector('.stats-grid');
            if (grid) grid.innerHTML = statsHtml;
        } else {
            // Initial render
            dashboard.innerHTML = `
                <div class="dashboard-content" style="padding: 40px; color: white; width:100%; max-width:400px;">
                    <h2>Votre Progression</h2>
                    <div class="stats-grid" style="display:grid; gap:15px; margin-top:20px;">
                        ${statsHtml}
                    </div>
                    <button id="close-dashboard" style="margin-top:40px; width:100%; padding:15px; background:#333; color:white; border:none; border-radius:12px;">Fermer</button>
                </div>
            `;
            document.getElementById('close-dashboard')?.addEventListener('click', () => {
                dashboard.classList.add('hidden');
            });
        }
    }

    function openDeepDive(cardData) {
        const overlay = document.getElementById('deep-dive-overlay');
        const body = document.getElementById('deep-dive-body');

        // Fetch content from global object if ID exists, otherwise fallback to cardData.deepDive (legacy support)
        let content = null;
        if (cardData.deepDiveId && deepDives[cardData.deepDiveId]) {
            content = deepDives[cardData.deepDiveId];
        } else if (cardData.deepDive) {
            content = cardData.deepDive;
        }

        if (!overlay || !body || !content) return;

        let html = `
            <div class="deep-dive-header">
                <span class="card-category" style="color:var(--accent-color);">${cardData.category}</span>
                <h2 style="font-size:2rem; margin-top:10px;">${cardData.title}</h2>
                <div class="deep-dive-subtitle">${content.subtitle || ''}</div>
            </div>
            <div class="deep-dive-text">
                ${content.longDescription || cardData.description}
            </div>
        `;

        if (content.steps) {
            html += `
                <div class="deep-dive-section">
                    <h3>Étapes d'Action</h3>
                    <ul class="deep-dive-list">
                        ${content.steps.map(step => `<li>${step}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        if (content.tips) {
            html += `
                <div class="deep-dive-section">
                    <h3>Conseils Pro</h3>
                    <ul class="deep-dive-list">
                        ${content.tips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        if (content.resources) {
            html += `
                <div class="deep-dive-section">
                    <h3>Ressources</h3>
                    ${content.resources.map(res => `
                        <a href="#" class="resource-link">
                            ${res.type === 'BOOK' ? '📚' : '🔗'} ${res.label}
                        </a>
                    `).join('')}
                </div>
            `;
        }

        body.innerHTML = html;
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.add('active');
        }, 10);
    }

    function closeDeepDive() {
        const overlay = document.getElementById('deep-dive-overlay');
        if (!overlay) return;

        overlay.classList.remove('active');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }

    function attachEventListeners() {
        btnSkip.onclick = () => handleAction('skip');
        btnAction.onclick = () => handleAction('complete');

        document.querySelector('.app-header').onclick = () => {
            const dashboard = document.querySelector('.dashboard-overlay');
            dashboard.classList.remove('hidden');
            renderDashboard();
        };

        document.getElementById('close-deep-dive').onclick = closeDeepDive;

        // Basic Swipe Logic (Touch)
        let startX = 0;
        let currentCard = null;

        cardStack.addEventListener('touchstart', (e) => {
            // Don't swipe if tapping a button
            if (e.target.closest('button')) return;

            currentCard = cardStack.lastElementChild;
            if (!currentCard) return;
            startX = e.touches[0].clientX;
            currentCard.style.transition = 'none';
        });

        cardStack.addEventListener('touchmove', (e) => {
            if (!currentCard) return;
            const currentX = e.touches[0].clientX;
            const diff = currentX - startX;
            currentCard.style.transform = `translateX(${diff}px) rotate(${diff * 0.05}deg)`;
        });

        cardStack.addEventListener('touchend', (e) => {
            if (!currentCard) return;
            const endX = e.changedTouches[0].clientX;
            const diff = endX - startX;

            currentCard.style.transition = 'transform 0.3s ease, opacity 0.3s ease';

            if (Math.abs(diff) > 100) {
                if (diff > 0) handleAction('complete');
                else handleAction('skip');
            } else {
                currentCard.style.transform = '';
            }
            currentCard = null;
        });
    }

    init();
});
