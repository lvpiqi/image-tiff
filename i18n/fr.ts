export default {
  nav: {
    title: "Image ↔ TIFF",
    pro: "PRO"
  },
  hero: {
    title: "Convertisseur Professionnel Image ↔ TIFF",
    subtitle: "Conversion bidirectionnelle haute qualité entre les formats JPG/PNG et TIFF. Sans perte, axé sur la confidentialité."
  },
  dropzone: {
    dragDrop: "Glissez-déposez des fichiers JPG, PNG ou TIFF ici, ou cliquez pour parcourir",
    dropHere: "Relâchez les fichiers pour commencer le traitement",
    formats: "JPG, PNG et TIFF",
    maxSize: "Max 50Mo par fichier"
  },
  queue: {
    title: "Fichiers en File d'Attente",
    convertAll: "Tout Convertir",
    converting: "Traitement...",
    download: "Télécharger le Résultat",
    ready: "Prêt",
    tiffOutput: "TIFF →"
  },
  features: {
    bidirectional: {
      title: "Bidirectionnel",
      desc: "Passez instantanément du TIFF d'archivage au JPG/PNG partageable avec un seul outil."
    },
    fast: {
      title: "Décodage Rapide",
      desc: "Décodeur haute performance gérant les algorithmes de compression TIFF complexes."
    },
    local: {
      title: "100% Local",
      desc: "Aucune donnée ne quitte votre appareil. Parfait pour le travail professionnel sensible."
    }
  },
  faq: {
    title: "Questions Fréquentes",
    jpgToTiff: {
      title: "FAQ JPG vers TIFF",
      q1: "La conversion JPG vers TIFF perd-elle en qualité?",
      a1: "Non. La conversion JPG vers TIFF est totalement sans perte - chaque pixel est préservé. Cependant, notez que JPG est déjà un format avec perte, donc la conversion ne restaurera pas la qualité originale.",
      q2: "Pourquoi convertir JPG en TIFF?",
      a2: "TIFF est le format standard pour l'impression et l'édition, supportant l'édition sans perte. Si vous devez éditer des images plusieurs fois dans Photoshop ou soumettre à des imprimeries, TIFF est le meilleur choix.",
      q3: "La taille du fichier augmentera-t-elle après JPG vers TIFF?",
      a3: "Oui, les fichiers TIFF sont généralement beaucoup plus grands que JPG car TIFF utilise un stockage non compressé. Un JPG de 1Mo pourrait devenir un TIFF de 10-20Mo après conversion."
    },
    pngToTiff: {
      title: "FAQ PNG vers TIFF",
      q1: "La conversion PNG vers TIFF est-elle sans perte?",
      a1: "Oui, 100% sans perte. PNG et TIFF sont tous deux des formats sans perte, donc aucune information de pixel n'est perdue pendant la conversion.",
      q2: "La transparence PNG sera-t-elle préservée?",
      a2: "Oui, nos fichiers TIFF générés supportent le format RGBA, donc le canal alpha (transparence) est entièrement préservé.",
      q3: "Quelle est la différence entre PNG et TIFF?",
      a3: "PNG est meilleur pour le web avec des fichiers plus petits. TIFF est le standard professionnel d'impression, supporte plus de modes couleur (comme CMJN), et est largement supporté par Photoshop, InDesign et autres logiciels professionnels."
    },
    tiffToJpg: {
      title: "FAQ TIFF vers JPG",
      q1: "Pourquoi produisons-nous PNG au lieu de JPG?",
      a1: "Pour assurer une qualité 100% sans perte, nous produisons le format PNG. JPG utilise une compression avec perte qui dégrade la qualité. Si vous avez besoin de JPG, vous pouvez convertir le PNG en JPG avec d'autres outils.",
      q2: "Quand dois-je convertir TIFF vers d'autres formats?",
      a2: "Quand vous devez afficher des images sur le web, envoyer par email, ou partager sur les réseaux sociaux, les fichiers TIFF sont trop volumineux. Convertir en PNG ou JPG réduit significativement la taille.",
      q3: "Quels formats de compression TIFF sont supportés?",
      a3: "Nous supportons non compressé, PackBits, LZW et JPEG-in-TIFF. La plupart des fichiers TIFF des appareils photo et scanners peuvent être convertis avec succès."
    },
    tiffToPng: {
      title: "FAQ TIFF vers PNG",
      q1: "La conversion TIFF vers PNG est-elle sans perte?",
      a1: "Oui, totalement sans perte. PNG utilise une compression sans perte, donc l'image convertie est identique pixel par pixel au TIFF original.",
      q2: "La taille du fichier changera-t-elle de TIFF à PNG?",
      a2: "Généralement plus petit. PNG utilise une compression sans perte efficace, tandis que les fichiers TIFF que nous traitons sont typiquement non compressés, donc les fichiers PNG sont généralement beaucoup plus petits.",
      q3: "Photoshop peut-il ouvrir le PNG converti?",
      a3: "Absolument. PNG est un format universel supporté par tous les logiciels d'édition d'images, incluant Photoshop, GIMP, Affinity Photo et plus."
    },
    general: {
      title: "Questions Générales",
      q1: "Ce convertisseur est-il vraiment gratuit?",
      a1: "Oui, 100% gratuit sans coûts cachés. Toutes les conversions se font dans votre navigateur - nous n'avons pas de coûts serveur.",
      q2: "Mes fichiers sont-ils téléchargés sur un serveur?",
      a2: "Non. Vos fichiers ne quittent jamais votre appareil. Tout le traitement se fait localement dans votre navigateur avec JavaScript, assurant une confidentialité totale.",
      q3: "Puis-je convertir plusieurs fichiers à la fois?",
      a3: "Oui! Vous pouvez glisser-déposer jusqu'à 20 fichiers à la fois. Cliquez sur \"Tout Convertir\" pour les traiter en lot. Chaque fichier peut faire jusqu'à 50Mo.",
      q4: "Ça fonctionne sur mobile?",
      a4: "Oui. Ce convertisseur fonctionne sur tous les navigateurs modernes, incluant Chrome, Safari et Firefox sur téléphones et tablettes."
    }
  },
  footer: {
    copyright: "© 2024 Image ↔ TIFF Pro. Tous droits réservés.",
    terms: "Conditions et Confidentialité"
  },
  modal: {
    title: "Conditions et Politique de Confidentialité",
    termsTitle: "Conditions d'Utilisation",
    terms: [
      "L'utilisation de ce service est à vos propres risques",
      "Vous êtes entièrement responsable de toutes les données traitées",
      "Vous acceptez de ne pas traiter de matériel illégal",
      "Vous pouvez utiliser ce service à des fins personnelles ou commerciales",
      "Nous nous réservons le droit de modifier ou d'interrompre le service",
      "Ce service est fourni \"tel quel\" sans garanties"
    ],
    privacyTitle: "Politique de Confidentialité",
    privacy: {
      dataCollectionLabel: "Collecte de Données",
      dataCollection: "Nous ne collectons, stockons ni transmettons aucune de vos données personnelles ou fichiers. Toutes les conversions sont effectuées localement dans votre navigateur.",
      fileProcessingLabel: "Traitement des Fichiers",
      fileProcessing: "Vos fichiers ne quittent jamais votre appareil. Tout le traitement est fait localement avec JavaScript.",
      cookiesLabel: "Cookies",
      cookies: "Ce site web n'utilise pas de cookies ni de technologies de suivi.",
      thirdPartyLabel: "Services Tiers",
      thirdParty: "Nous utilisons des CDN pour charger les polices et icônes, qui peuvent enregistrer des informations d'accès basiques."
    }
  }
};
