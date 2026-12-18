/* Contenu du jeu : quartiers, missions, leçons, enquête, défis */

const CH = [
  { id: 'mairie', n: 'La mairie', lv: 'Niveau zéro', col: '#9a4424', ally: 'maire', d: 'Faux messages et mots de passe : les pièges de tous les jours.' },
  { id: 'hopital', n: "L'hôpital", lv: 'Débutant', col: '#0b6b6e', ally: 'doc', d: 'Codes secrets, binaire et chiffrement.' },
  { id: 'machines', n: 'La salle des machines', lv: 'Débutant', col: '#2a4a56', ally: 'linux', d: 'Linux : commandes, fichiers et droits.' },
  { id: 'antenne', n: "L'antenne réseau", lv: 'Intermédiaire', col: '#8a5614', ally: 'reseau', d: 'Ports, pare-feu et sous-réseaux.' },
  { id: 'univ', n: "L'université", lv: 'Intermédiaire', col: '#7a3b2e', ally: 'prof', d: 'Python pour automatiser la défense.' },
  { id: 'marche', n: 'Le marché en ligne', lv: 'Confirmé', col: '#8e1f3f', ally: 'march', d: 'Protéger un site web et ses clients.' },
  { id: 'banque', n: 'La banque', lv: 'Confirmé', col: '#7d5a12', ally: 'banque', d: 'Lire les traces et prouver une modification.' },
  { id: 'nuage', n: 'La station cloud', lv: 'Avancé', col: '#1f6487', ally: 'nuage', d: 'Accès, stockage et responsabilités dans le cloud.' },
  { id: 'centrale', n: 'La centrale électrique', lv: 'Avancé', col: '#35505c', ally: 'centr', d: 'Reconstituer une attaque et gérer une crise.' },
  { id: 'tour', n: 'La tour de défense', lv: "Vers l'expert", col: '#063a40', ally: 'chef', d: 'Concevoir un réseau solide et diriger la surveillance.' }
];
const GR = ['Recrue', 'Veilleur', 'Éclaireur', 'Analyste junior', 'Analyste', 'Analyste confirmé', 'Enquêteur', 'Enquêteur en chef', 'Ingénieur défense', 'Architecte', 'Gardien de Sahelia'];

/* ---------- les 20 missions ; les leçons : [icône, titre, texte, exemple] ---------- */
const MI = [
{ id: 'phish', ch: 0, t: 'La boîte aux pièges', s: 'Repère les faux messages',
  say: [['chef', "Bienvenue, {nom}. Je suis Maïmouna, cheffe de la défense de Sahelia. Cette nuit, un pirate a pris le contrôle de la ville."], ['scorp', "Pas besoin de forcer vos portes. Un seul clic d'un employé me suffit."], ['maire', "Mes équipes reçoivent des messages étranges depuis hier. On ne sait plus lesquels ouvrir."], ['chef', "Trie la boîte de réception avant que quelqu'un clique."]],
  les: [['mail', "L'hameçonnage", "Un faux message qui imite quelqu'un de confiance pour te voler un mot de passe ou de l'argent. C'est la première porte d'entrée des pirates."],
    ['search', "Lis l'adresse par la fin", "Le vrai propriétaire d'un site est écrit juste avant la première barre « / ». À Sahelia, les sites officiels finissent par .sah.", 'banque.sah/compte\n  propriétaire : banque.sah\n\nbanque.sah.verif.web/compte\n  propriétaire : verif.web'],
    ['bolt', 'Les trois signaux', "L'urgence (« dans 1 heure »), la demande d'un secret (code, mot de passe, carte) et l'adresse bizarre. Deux signaux sur trois : c'est presque toujours un piège."],
    ['check', 'Le bon réflexe', "Ne réponds pas au message. Appelle la personne ou ouvre toi-même le vrai site, avec l'adresse que tu connais déjà."]],
  real: "Regarde l'adresse complète de l'expéditeur de tes 10 derniers messages." },
{ id: 'pass', ch: 0, t: 'Le coffre du maire', s: 'Construis un mot de passe solide',
  say: [['maire', "Mon mot de passe ? Le nom de mon chien, Rex. Facile à retenir, non ?"], ['scorp', "Facile à trouver aussi. Merci pour la photo de Rex sur votre page publique."], ['chef', "Aide le maire à choisir un secret que personne ne peut deviner."]],
  les: [['lock', 'La longueur gagne', "Chaque signe en plus multiplie le nombre d'essais nécessaires. Quatre mots tirés au hasard valent mieux qu'un mot court avec des symboles.", 'Rex2026!              faible\ngirafe-tuile-orage-citron  solide'],
    ['user', 'Rien de personnel', "Prénom, date de naissance, club, quartier, animal : c'est ce qu'un pirate essaie en premier."],
    ['key', 'Un compte, un mot de passe', "Si un site se fait voler sa liste, tes autres comptes restent protégés. Un gestionnaire de mots de passe les retient pour toi."],
    ['shieldok', 'La double vérification', "Un code ou une clé en plus du mot de passe. Même avec ton mot de passe, le voleur reste dehors."]],
  real: "Active la double vérification sur ton mail principal : c'est lui qui permet de réinitialiser tous tes autres comptes." },
{ id: 'cesar', ch: 1, t: "L'ordonnance brouillée", s: "Décode les messages de l'hôpital",
  say: [['scorp', "J'ai brouillé tous les messages de l'hôpital. Vos ambulances tournent en rond."], ['doc', "Des patients attendent et nous ne pouvons plus lire une seule consigne."], ['chef', "Il utilise de vieux codes par décalage. Tourne la roue jusqu'à ce que le texte redevienne lisible."]],
  les: [['again', 'Le code de César', "On décale chaque lettre du même nombre. Il n'y a que 25 décalages possibles : c'est très faible.", 'décalage 3\nA devient D\nB devient E\nBAC devient EDF'],
    ['key', 'Le code de Vigenère', "Le décalage change selon une clé. Avec une clé de 3 lettres, il y a 3 roues à régler, chacune pour une lettre sur trois."],
    ['shield', "La leçon pour aujourd'hui", "Un bon chiffrement reste sûr même si tout le monde connaît la méthode : seule la clé est secrète. On utilise AES, jamais un code inventé soi-même."]],
  real: "Écris sur papier un message codé en César pour un ami, sans lui donner le décalage, et regarde en combien de temps il le casse." },
{ id: 'bits', ch: 1, t: 'Le moniteur en binaire', s: 'Parle la langue des machines',
  say: [['doc', "Le moniteur du bloc n'affiche plus que des 0 et des 1. Je soigne des gens, pas des machines !"], ['chef', "Huit interrupteurs, huit valeurs. Réponds-lui dans sa langue."]],
  les: [['server', 'Huit interrupteurs', "Un octet, c'est 8 bits. On additionne les valeurs de ceux qui sont allumés.", '128 64 32 16 8 4 2 1\n  0  1  0  0 1 1 0 1\n\n64 + 8 + 4 + 1 = 77'],
    ['text', 'Les lettres sont des nombres', "Dans le code ASCII, A vaut 65, B vaut 66, et ainsi de suite. Le nombre 77 est donc la lettre M."],
    ['code', "L'hexadécimal", "Un raccourci : chaque groupe de 4 bits devient un seul signe, de 0 à 9 puis de A (10) à F (15).", '0100 1101\n   4    D\n\n77 s\'écrit 4D']],
  real: "Convertis de tête les quatre nombres de l'adresse IP de ton téléphone en binaire." },
{ id: 'cmd', ch: 2, t: 'Le serveur muet', s: 'Assemble les bonnes commandes Linux',
  say: [['linux', "Je suis Djibrine. Les serveurs de la ville tournent sous Linux. Le pirate a coupé les écrans et les souris."], ['scorp', "Sans vos jolis boutons, vous êtes perdus."], ['linux', "Il reste le clavier. Assemble les bonnes commandes pour reprendre la main."]],
  les: [['code', "La forme d'une commande", "Toujours dans le même ordre : le nom de la commande, ses options, puis ce sur quoi elle travaille.", 'tail   -n 20    auth.log\nnom    option   fichier'],
    ['folder', 'Se déplacer', "pwd dit où tu es, ls montre ce qu'il y a, cd change de dossier. Sous Linux, tout part de la racine, écrite « / ».", '/home     les utilisateurs\n/etc      les réglages\n/var/log  les journaux\n/tmp      le provisoire'],
    ['search', 'Lire et chercher', "cat affiche un fichier, tail montre la fin, grep garde seulement les lignes qui contiennent un mot."],
    ['right', 'Relier les commandes', "Le signe | envoie le résultat d'une commande à la suivante. Le signe > écrit le résultat dans un fichier.", 'ps aux | grep ssh\nls > liste.txt']],
  real: "Ouvre le terminal de ton Linux et tape pwd, ls -la, puis cd /var/log et ls. Tu viens de visiter les journaux de ta machine." },
{ id: 'perm', ch: 2, t: 'Les clés du serveur', s: 'Remets les bons droits sur les fichiers',
  say: [['linux', "Il a ouvert tous les dossiers à tout le monde. N'importe qui peut lire les clés de la ville."], ['chef', "Sous Linux, chaque fichier a trois groupes de droits. Remets de l'ordre."]],
  les: [['lock', 'Trois droits', "r pour lire, w pour écrire, x pour exécuter. Un tiret veut dire que le droit est absent."],
    ['user', 'Trois groupes de personnes', "D'abord le propriétaire, puis son groupe, puis tous les autres. Toujours dans cet ordre.", '-rw-r-----\n rw-  propriétaire : lit et écrit\n r--  groupe : lit\n ---  autres : rien'],
    ['server', 'Les chiffres', "r vaut 4, w vaut 2, x vaut 1. On additionne pour chaque groupe.", 'rw- = 4 + 2 = 6\nr-- = 4\n--- = 0\n\nchmod 640 rapport.txt']],
  real: "Crée un fichier secret.txt, fais chmod 600 dessus, puis vérifie avec ls -l." },
{ id: 'fw', ch: 3, t: 'La porte de la ville', s: 'Filtre les paquets au pare-feu',
  say: [['scorp', "Votre antenne a 65 535 portes. J'essaie toutes les poignées."], ['reseau', "Ici Zenaba. Je n'arrive plus à suivre, les paquets arrivent de partout."], ['chef', "Tu tiens le pare-feu. Lis la règle, regarde chaque paquet, puis laisse passer ou bloque."]],
  les: [['wifi', 'Le port', "Une machine a 65 535 ports, comme des portes numérotées. Chacune correspond à un service.", '443   site sécurisé (HTTPS)\n22    administration (SSH)\n53    annuaire (DNS)\n3389  bureau à distance'],
    ['shield', 'Le pare-feu', "Il regarde d'où vient le paquet et quel port il vise, puis applique les règles de haut en bas. La première qui correspond gagne."],
    ['x', 'Tout bloquer, sauf', "La dernière règle est toujours « le reste est bloqué ». On n'ouvre que ce qui est utile."]],
  real: "Dans Cisco Packet Tracer, crée une liste d'accès (ACL) qui n'autorise que le port 443 vers un serveur." },
{ id: 'sub', ch: 3, t: 'Le quartier perdu', s: 'Retrouve qui habite le même réseau',
  say: [['reseau', "Il a mélangé les adresses. Les secours sonnent à la mauvaise porte."], ['chef', "Retrouve quelles machines sont vraiment voisines, sinon l'aide n'arrivera nulle part."]],
  les: [['map', 'Le masque', "/24 veut dire que les 24 premiers bits désignent le quartier. Les 8 bits qui restent désignent la maison.", '192.168.10 . 70  /24\n quartier    maison'],
    ['copy', 'La taille du bloc', "De /24 à /30, la taille du bloc est 2 puissance (32 moins le masque).", '/26 : 2^6 = 64 adresses\nblocs : .0  .64  .128  .192\n.70 est dans le bloc .64'],
    ['shield', "Pourquoi c'est utile", "Deux machines du même bloc se parlent directement. Sinon, elles passent par un routeur, et c'est là qu'on peut filtrer."]],
  real: "Refais trois découpages en sous-réseaux sur papier, puis vérifie-les dans Packet Tracer avec un ping." },
{ id: 'trace', ch: 4, t: 'Dans la tête de la machine', s: 'Prédis ce que le programme affiche',
  say: [['prof', "Trois mille lignes de journal par nuit. Aucun humain ne peut tout lire. Un programme, si."], ['scorp', "Mes robots ne dorment jamais, professeur."], ['prof', "Alors apprends à lire du Python. Suis chaque ligne comme si tu étais la machine."]],
  les: [['folder', 'La variable', "Une boîte avec un nom. Le signe = range une valeur dedans.", 'echecs = 0\nechecs = echecs + 1\nprint(echecs)   # affiche 1'],
    ['again', 'La boucle', "for répète les lignes décalées pour chaque élément de la liste.", 'for port in [22, 443]:\n    print(port)'],
    ['help', 'La condition', "if choisit. == compare deux valeurs, alors que = en range une.", 'if echecs >= 5:\n    print("Alerte")\nelse:\n    print("Calme")'],
    ['book', 'Compter à partir de zéro', "Le premier élément d'une liste ou d'un texte porte le numéro 0.", 'nom = "port"\nnom[0]    # p\nlen(nom)  # 4']],
  real: "Installe Python ou ouvre un éditeur en ligne, et fais afficher les nombres de 1 à 10." },
{ id: 'script', ch: 4, t: "Réparer l'alarme", s: 'Remets le script dans le bon ordre',
  say: [['prof', "Mon script d'alarme est en morceaux. Le pirate a mélangé les lignes."], ['chef', "Remets-les dans l'ordre. En Python, le décalage des lignes a un sens."]],
  les: [['right', 'Le décalage', "Les lignes décalées vers la droite appartiennent à la ligne qui finit par « : » juste au-dessus."],
    ['copy', 'Préparer, répéter, conclure', "Presque tous les scripts suivent ce plan : on prépare un compteur, on parcourt le journal, on affiche le résultat.", 'echecs = 0\nfor ligne in journal:\n    ...\nprint(echecs)'],
    ['search', 'Chasser les erreurs', "Les plus fréquentes : un « : » oublié, = à la place de ==, un nombre collé à un texte, un mot de passe écrit dans le code."]],
  real: "Écris un script qui lit un fichier texte et compte les lignes qui contiennent un mot." },
{ id: 'revue', ch: 5, t: 'Relire le code du marché', s: 'Trouve la ligne dangereuse et répare-la',
  say: [['march', "Halimé, du marché en ligne. Hier, des clients ont vu les commandes des autres !"], ['scorp', "Votre site croit tout ce qu'on lui écrit. C'est touchant."], ['chef', "Relis le code. Trouve la ligne dangereuse, puis choisis la bonne réparation."]],
  les: [['user', 'Ne fais jamais confiance', "Tout ce qui vient du visiteur peut être faux : formulaires, adresses, cookies, fichiers. Le serveur doit toujours vérifier."],
    ['server', "L'injection SQL", "Si on colle le texte du visiteur dans une commande, il peut en changer le sens. Une requête préparée sépare la commande et les données.", 'sql = "... WHERE nom = ?"\nbase.execute(sql, (nom,))'],
    ['text', "L'échappement", "Un commentaire affiché sans protection peut contenir du code (faille XSS). On transforme les signes spéciaux pour qu'ils restent du texte."],
    ['key', "Le contrôle d'accès", "Être connecté ne suffit pas. À chaque demande, le serveur vérifie que cette donnée appartient bien à cette personne."]],
  real: "Prends une de tes pages web et note, pour chaque champ, ce que le serveur vérifie vraiment." },
{ id: 'blinde', ch: 5, t: 'Blinder le marché', s: 'Règle le panneau de sécurité du site',
  say: [['march', "Le site remarche, mais j'ai peur de le rouvrir."], ['chef', "Avant d'ouvrir une boutique, on vérifie les serrures. Règle le panneau de sécurité."]],
  les: [['lock', 'HTTPS partout', "Il chiffre l'échange et prouve l'identité du site. Attention : un faux site peut aussi avoir un cadenas."],
    ['gift', 'Le cookie de session', "Il prouve que tu es connecté. Celui qui le vole prend ta place.", 'HttpOnly  invisible pour JavaScript\nSecure    envoyé en HTTPS seulement\nSameSite  pas envoyé par d\'autres sites'],
    ['eye', 'En dire le moins possible', "Erreurs détaillées, versions, dossiers ouverts : tout ce que le site raconte aide celui qui attaque."],
    ['clock', 'Limiter les essais', "Bloquer ou ralentir après quelques échecs arrête les robots qui devinent les mots de passe."]],
  real: "Ouvre un site que tu as créé et vérifie trois choses : HTTPS, pages d'erreur discrètes, mises à jour faites." },
{ id: 'logs', ch: 6, t: 'Nuit à la banque', s: 'Trouve les traces du pirate',
  say: [['scorp', "La banque dort. Moi, je travaille."], ['banque', "Salma, directrice. Des virements sont partis cette nuit et personne n'a rien vu."], ['chef', "Tout ce qu'il fait laisse une ligne dans les journaux. Touche seulement les lignes suspectes."]],
  les: [['book', 'Le journal (log)', "Le carnet de bord d'une machine : quand, qui, quoi, d'où.", '02:12  karim  connexion réussie\n       203.0.113.8'],
    ['eye', "Ce qui doit t'alerter", "Beaucoup d'échecs puis une réussite. Une heure ou un pays inhabituel. Un nouveau compte administrateur. Un journal effacé."],
    ['user', 'Le piège', "Un seul échec de connexion est normal. Accuser tout le monde fatigue l'équipe et cache la vraie attaque."]],
  real: "Sur ton Linux, ouvre l'application Journaux et repère tes propres connexions." },
{ id: 'hash', ch: 6, t: 'Le fichier truqué', s: 'Prouve quel fichier a changé',
  say: [['banque', "Un de nos fichiers a été modifié. D'un seul chiffre, peut-être."], ['chef', "Compare les empreintes. Elles ne mentent pas."]],
  les: [['search', "L'empreinte (hash)", "Un calcul qui résume un fichier en une suite fixe de signes. Un seul signe changé donne une empreinte totalement différente, et on ne peut pas revenir en arrière."],
    ['text', "Encoder n'est pas protéger", "Base64 transforme des données en texte pour les transporter. Tout le monde peut les relire : ce n'est pas un secret.", 'Bonjour  ->  Qm9uam91cg=='],
    ['key', 'Deux clés', "Chacun a une clé publique, qu'il donne, et une clé privée, qu'il garde. On chiffre avec la clé publique du destinataire. On signe avec sa propre clé privée."]],
  real: "Quand tu télécharges un système comme Linux Mint, compare l'empreinte SHA-256 avec celle du site officiel." },
{ id: 'resp', ch: 7, t: 'Qui garde quoi ?', s: 'Partage les responsabilités du cloud',
  say: [['nuage', "Yaya, station cloud. Tout le monde croit que le fournisseur s'occupe de tout."], ['scorp', "Et moi, j'adore quand tout le monde croit la même chose."], ['nuage', "Dis-moi qui doit faire quoi. C'est dans ce flou qu'il se glisse."]],
  les: [['cloud', "Le cloud, c'est quoi ?", "Des ordinateurs loués dans de grands centres, qu'on commande par Internet et qu'on paie à l'usage."],
    ['home', 'Trois façons de louer', "IaaS : tu loues le terrain et les murs, tu fais le reste. PaaS : la maison est construite, tu apportes tes meubles. SaaS : tout est prêt, tu utilises.", 'IaaS  machine virtuelle\nPaaS  plateforme pour ton appli\nSaaS  messagerie en ligne'],
    ['share', 'La responsabilité partagée', "Le fournisseur protège les bâtiments et le matériel. Toi, tu protèges toujours tes données, tes accès et tes réglages."]],
  real: "Pour un service en ligne que tu utilises, liste ce que le fournisseur protège et ce qui dépend de toi." },
{ id: 'iam', ch: 7, t: 'Les 214 clés', s: "Donne à chacun juste ce qu'il faut",
  say: [['nuage', "J'ai trouvé 214 clés d'accès. Certaines ouvrent toute la ville."], ['chef', "Donne à chacun juste ce qu'il faut, et repère les réglages dangereux."]],
  les: [['key', 'Le moindre privilège', "Chaque personne et chaque programme reçoit les droits nécessaires, rien de plus, et seulement le temps qu'il faut."],
    ['user', 'Utilisateur, groupe, rôle', "Un utilisateur est une personne. Un groupe rassemble des personnes. Un rôle est un costume de droits qu'on enfile pour une tâche, puis qu'on rend."],
    ['eye', 'Les erreurs qui coûtent cher', "Un stockage laissé public, une clé permanente oubliée, un compte principal sans double vérification, un port d'administration ouvert à tous.", '0.0.0.0/0 = tout Internet']],
  real: "Fais la liste des applis qui ont accès à ton compte mail ou à ton compte GitHub, et retire celles que tu n'utilises plus." },
{ id: 'order', ch: 8, t: "Reconstituer l'attaque", s: "Remets les indices dans l'ordre",
  say: [['scorp', "La centrale sera noire avant l'aube."], ['centr', "Ngarta, centrale électrique. J'ai des indices partout et aucune histoire qui tient debout."], ['chef', "Range-les du premier au dernier. On saura par où il est entré et ce qu'il prépare."]],
  les: [['right', "Les étapes d'une attaque", "Entrer, s'installer, fouiller, obtenir plus de droits, se déplacer, puis agir : voler, bloquer ou détruire."],
    ['clock', "Plus tôt, mieux c'est", "Chaque étape est une chance de le stopper. Le voir au moment du faux mail coûte beaucoup moins cher qu'à la dernière étape."],
    ['book', 'MITRE ATT&CK', "Un grand catalogue public des techniques observées. Les équipes de défense s'en servent pour vérifier ce qu'elles savent détecter."]],
  real: "Lis un rapport public d'incident et note les étapes de l'attaque en cinq lignes." },
{ id: 'crise', ch: 8, t: "La centrale s'éteint", s: 'Prends les bonnes décisions',
  say: [['scorp', "Vos fichiers sont verrouillés. Payez avant le lever du soleil."], ['centr', "Deux quartiers n'ont plus de lumière. On attend tes ordres."], ['chef', "Tu diriges la cellule de crise. Chaque décision a des conséquences."]],
  les: [['right', 'Les étapes de la réponse', "Préparer, détecter, contenir, éliminer, restaurer, puis tirer les leçons."],
    ['x', "Contenir d'abord", "On débranche du réseau les machines touchées. On évite de les éteindre : leur mémoire contient des preuves."],
    ['copy', 'La règle 3-2-1', "Trois copies des données, sur deux supports différents, dont une hors ligne."]],
  real: "Applique 3-2-1 à tes propres projets : une copie sur ton PC, une en ligne, une sur une clé USB débranchée." },
{ id: 'zones', ch: 9, t: 'Construire la forteresse', s: 'Place chaque machine dans la bonne zone',
  say: [['chef', "La ville tient bon. Maintenant, on reconstruit pour qu'il ne puisse plus jamais passer d'un bâtiment à l'autre."], ['reseau', "Dis-moi où brancher chaque machine, et je tire les câbles."]],
  les: [['map', 'Séparer en zones', "Si tout est dans le même réseau, une seule machine piratée donne accès à tout. On sépare et on filtre entre les zones."],
    ['flag', 'La DMZ', "La zone vitrine : les machines qui doivent parler à Internet. On suppose qu'elles seront attaquées un jour."],
    ['shieldok', 'La défense en profondeur', "Plusieurs protections différentes, l'une derrière l'autre. Si une cède, la suivante tient."]],
  real: "Dans Packet Tracer, sépare un petit réseau en trois VLAN : bureaux, serveurs, invités." },
{ id: 'soc', ch: 9, t: 'La nuit du Scorpion', s: 'Dirige la salle de surveillance',
  say: [['scorp', "Cette nuit, j'attaque tout à la fois. Tu ne pourras pas tout regarder."], ['chef', "Il a raison : choisis. À chaque vague, traite d'abord l'alerte la plus grave. Toute la ville compte sur toi, {nom}."]],
  les: [['bolt', 'Le tri des alertes', "Gravité = dégâts possibles × probabilité que ce soit vrai. Une attaque réussie passe avant une tentative bloquée."],
    ['search', 'Le contexte décide', "La même alerte est banale sur un PC de test et grave sur le serveur des comptes."],
    ['eye', 'Le SOC', "Le centre de surveillance. C'est un des premiers métiers accessibles en cybersécurité."]],
  real: "Suis un parcours gratuit d'analyste SOC et tiens un carnet avec une alerte expliquée par jour." }
];

/* ---------- duels et enquête ---------- */
const DUEL = [
  ["Alors c'est toi, la nouvelle recrue ? Voyons ce que tu as appris.", "Un bâtiment. Il m'en reste neuf."],
  ["Tu lis mes codes. Mais sais-tu vraiment comment ils marchent ?", "Gardez votre hôpital. Lui, je ne voulais pas le casser."],
  ["Le clavier ne te fait pas peur. Dommage.", "Djibrine range toujours ses clés au même endroit. Il n'a pas changé."],
  ["Tu as fermé mes portes. J'en connais d'autres.", "Cette antenne, je pourrais la dessiner les yeux fermés."],
  ["Un script contre moi ? J'en écrivais avant toi.", "Lisez donc mes commentaires. Personne ne les lit jamais."],
  ["Cette faille avait deux ans. Deux ans !", "Demandez à la mairie pourquoi personne n'a réparé."],
  ["Tu me prends pour un voleur ? Compte bien l'argent.", "Vérifiez les comptes. Il ne manque rien."],
  ["Un vieux compte oublié, et toute la ville s'ouvre.", "Vous ne fermez jamais rien derrière ceux qui partent."],
  ["Tu gardes la tête froide. Moi aussi, autrefois.", "Je n'ai jamais voulu qu'un malade paie pour ça."],
  ["Te voilà chez moi. Montre-moi ce que vaut un gardien.", "Tu as gagné. Maintenant, vous lirez mon rapport."]
];
const INDICE = [
  ["Le vieux modèle", "Les faux messages copient un modèle de courrier que la mairie n'utilise plus depuis deux ans."],
  ["Le livret", "Le code des messages vient du livret de formation des techniciens de la ville."],
  ["Le dossier intact", "Il a ouvert tous les dossiers, sauf un, qu'il a seulement lu : celui des plaintes du personnel."],
  ["La porte évitée", "Il n'a jamais essayé le port de maintenance. Il savait déjà qu'il était fermé."],
  ["Le commentaire", "Dans son script, une ligne : « Signalé trois fois. Personne ne répond. »"],
  ["Le rapport oublié", "La faille du marché était décrite dans un rapport vieux de deux ans. Personne ne l'avait ouvert."],
  ["L'argent rendu", "Les virements sont tous partis vers un compte bloqué de la ville. Il n'a pas gardé un franc."],
  ["Le compte jamais fermé", "Il est entré avec un ancien compte, resté actif : « tour-maintenance »."],
  ["L'appel anonyme", "Dix minutes avant la coupure, une voix a prévenu l'hôpital : « Allumez le générateur. »"],
  ["Le dernier message", "« Maintenant, vous lirez mon rapport. »"]
];
const SUSPECT = [
  ['nadir', "A travaillé six ans à la tour. Parti il y a deux ans, après une dispute.", null],
  ['brahim', "Répare les ordinateurs de la ville. Son entreprise est couverte de dettes.", "Il avait besoin d'argent. Or le Scorpion a tout rendu : relis l'indice « L'argent rendu »."],
  ['ines', "Enquête sur les pannes de Sahelia. Arrivée en ville cette année.", "Elle n'était pas à Sahelia il y a deux ans. Relis l'indice « Le vieux modèle »."],
  ['banque', "Dirige la banque. Connaît tous les virements de la ville.", "Elle n'a jamais suivi la formation des techniciens ni travaillé à la tour. Relis « Le livret » et « Le compte jamais fermé »."]
];
const FIN = [
  ['nadir', "J'ai signalé ces failles trois fois. On m'a demandé de me taire, puis de partir."],
  ['chef', "Tes rapports étaient justes, Nadir. Mais tu as mis des vies en danger pour avoir raison."],
  ['nadir', "J'ai prévenu l'hôpital. Je croyais tout contrôler. C'était faux."],
  ['maire', "Et nous, nous n'avons pas lu. C'est aussi notre faute. La mairie répondra désormais à chaque signalement."],
  ['chef', "Retiens ceci, {nom} : trouver une faille ne donne pas le droit de s'en servir. On la signale par écrit, à la bonne personne, et on ne touche à rien sans autorisation."],
  ['chef', "Sahelia est en sécurité. Merci, Gardien."]
];

/* ---------- la mairie ---------- */
const MSG = [
["Banque de Sahelia <alerte@banque.sah.verif.web>","Compte bloqué dans 1 heure","Votre compte sera fermé. Confirmez votre code secret maintenant.","https://banque.sah.verif.web/code",1,"Le vrai propriétaire est « verif.web », pas la banque. Et une banque ne demande jamais ton code secret."],
["Banque de Sahelia <info@banque.sah>","Votre relevé de décembre","Votre relevé est disponible dans votre espace client, à l'adresse habituelle.","",0,"Adresse officielle, aucune urgence, aucun lien à suivre, aucun secret demandé."],
["Directeur <directeur.mairie@boite-perso.web>","Virement urgent et confidentiel","Je suis en réunion. Fais un virement de 900 000 F tout de suite et n'en parle à personne.","",1,"C'est la « fraude au président » : adresse personnelle, urgence et secret. On vérifie toujours par téléphone."],
["Service informatique <support@mairie.sah>","Coupure prévue samedi","Les serveurs seront arrêtés samedi de 22 h à minuit. Vous n'avez rien à faire.","",0,"Adresse interne correcte et rien à cliquer : c'est une simple information."],
["Livraison Express <colis@livraison-sah.web>","Frais de 500 F à payer","Votre colis est bloqué. Payez 500 F avec votre carte pour le recevoir.","https://livraison-sah.web/payer",1,"Petite somme, gros piège : le but est de voler le numéro de carte. L'adresse n'est pas en .sah."],
["École centrale <secretariat@ecole.sah>","Calendrier des examens","Le calendrier est affiché au secrétariat et sur le site de l'école.","https://ecole.sah/examens",0,"Le lien mène bien à ecole.sah et on ne te demande rien de secret."],
["Ressources humaines <rh@rnairie.sah>","Augmentation de salaire","Ouvrez la pièce jointe et activez les macros pour voir votre nouveau salaire.","salaires_2026.docm",1,"Regarde bien : « rnairie », avec r et n, imite « mairie ». Et un fichier qui demande d'activer les macros peut lancer un programme."],
["Moussa <moussa@mairie.sah>","Compte rendu de la réunion","Comme promis ce matin, le compte rendu est dans le dossier partagé de l'équipe.","",0,"Un collègue, un sujet attendu, et pas de demande étrange."],
["SaheliaPay <gain@saheliapay-cadeau.web>","Vous avez gagné 250 000 F","Envoyez le code reçu par SMS pour débloquer votre gain.","",1,"Le code reçu par SMS ouvre ton compte. Le donner, c'est donner ta clé. Et on ne gagne pas à un jeu auquel on n'a pas joué."],
["Support technique <aide@mairie.sah.support-pc.web>","Votre mot de passe expire","Cliquez ici dans les 10 minutes pour garder le même mot de passe.","https://mairie.sah.support-pc.web",1,"Lis par la fin : le site appartient à « support-pc.web ». L'urgence est là pour t'empêcher de réfléchir."],
["SaheliaPay <service@saheliapay.sah>","Nouvelle connexion à votre compte","Connexion depuis votre téléphone habituel. Si ce n'est pas vous, ouvrez l'application.","",0,"On te renvoie vers l'application officielle, sans lien ni demande de code."],
["Bibliothèque <contact@biblio.sah>","Livre à rendre","Le livre emprunté est à rendre avant vendredi.","",0,"Message banal, adresse officielle, aucune donnée demandée."],
["Hôpital de Sahelia <rdv@hopital.sah>","Rappel de rendez-vous","Vous avez rendez-vous lundi à 9 h. Pour le déplacer, appelez le numéro affiché à l'accueil.","",0,"Adresse officielle, aucune demande de secret, aucune urgence."],
["SaheliaDrive <partage@saheliadrive.dossier.web>","Un document vous attend","Connectez-vous avec votre mot de passe de messagerie pour voir « Primes_2026 ».","https://saheliadrive.dossier.web",1,"Le site appartient à « dossier.web ». Il veut ton mot de passe de messagerie, avec un document alléchant comme appât."],
["Zara <zara@mairie.sah>","Photo de l'équipe","Voici la photo prise hier à la fête du service.","photo_equipe.jpg",0,"Collègue connue, événement réel, simple image. Rien ne cloche."],
["Impôts de Sahelia <remboursement@impots-sah.web>","Vous avez droit à 84 500 F","Donnez votre numéro de carte pour recevoir votre remboursement aujourd'hui.","https://impots-sah.web/carte",1,"Une administration ne demande pas un numéro de carte par mail, et son adresse finirait par .sah."],
["Compagnie des eaux <compta@eau-sah.web>","Nouveau numéro de compte","Merci de payer nos prochaines factures sur ce nouveau compte.","",1,"Changement de compte et adresse différente : c'est le piège du faux fournisseur. On rappelle le vrai fournisseur au numéro déjà connu."],
["Club de sport <tournoi@club.sah>","Inscription au tournoi","Les inscriptions se font samedi au stade, avec ta carte de membre.","",0,"Rien à cliquer, rien à payer en ligne, adresse officielle."],
["Service informatique <support@mairie.sah>","Nouvelle règle de sécurité","À partir de lundi, la double vérification est obligatoire. Passez au bureau 4 pour l'activer.","",0,"On te demande de venir en personne, pas de donner un code."],
["Un ancien camarade <ami@boite-perso.web>","C'est toi sur cette vidéo ?","Regarde vite avant qu'ils la suppriment !","https://video-choc.web",1,"Curiosité et urgence : le lien mène à un site inconnu. Demande à ton ami par un autre moyen."]
];
const PW = [
["Quel mot de passe résiste le plus longtemps ?",["girafe-tuile-orage-citron","Gazelle2026!","P@ssw0rd","soleil19"],"Quatre mots au hasard font un secret très long. Remplacer « a » par « @ » est la première astuce que les pirates essaient."],
["Le maire veut un seul mot de passe pour tout. Que lui dis-tu ?",["Un mot de passe différent par compte, rangés dans un gestionnaire","D'accord, s'il est très long","D'accord, s'il le change chaque semaine","De les noter dans ses mails"],"Si un seul site est piraté, le même mot de passe ouvre tous les autres comptes. Le gestionnaire évite d'avoir à les retenir."],
["Quelle protection arrête un voleur qui connaît déjà ton mot de passe ?",["La double vérification","Un mot de passe avec un symbole","Un antivirus","La navigation privée"],"Il lui manque le deuxième élément : ton téléphone ou ta clé de sécurité."],
["Un inconnu au téléphone dit être du support et demande ton code à 6 chiffres. Que fais-tu ?",["Je raccroche et j'appelle le support au numéro officiel","Je donne seulement 3 chiffres","Je le donne s'il connaît mon nom","Je l'envoie plutôt par SMS"],"Ton nom est facile à trouver. Un vrai support ne demande jamais ce code."],
["Combien de mots tirés au hasard pour ton compte le plus important ?",["Cinq ou six","Un seul, très rare","Deux","Le nombre n'a pas d'importance"],"Chaque mot tiré d'une grande liste multiplie les essais par plusieurs milliers."],
["Où garder les codes de secours de la double vérification ?",["Notés sur papier, rangés en lieu sûr","Dans la même boîte mail","En photo sur un réseau social","Nulle part"],"Si tu perds ton téléphone, ces codes sont ta seule porte d'entrée. Ils doivent rester loin de tes comptes."]
];
const MAIRE = [
 { p: "Né en 1971, chien Rex, supporter du Gazelle FC, habite Les Palmiers.", bad: ["Rex","1971","Gazelle","Palmiers"] },
 { p: "Née en 1985, fille Amina, aime le thé, vit rue du Marché.", bad: ["Amina","1985","Thé","Marché"] },
 { p: "Née en 1990, chat Simba, joue de la kora, adore le rouge.", bad: ["Simba","1990","Kora","Rouge"] },
 { p: "Né en 1964, trois enfants dont Moussa, ancien soldat, pêche au fleuve.", bad: ["Moussa","1964","Soldat","Fleuve"] }
];
const MOTS = ["tambour","virgule","cactus","lanterne","pirogue","bouton","nuage","marteau","sable","trompette","écharpe","moulin","plume","radeau","volcan","pastèque","girafe","tuile","orage","citron","valise","clavier"];

/* ---------- l'hôpital ---------- */
const SECRETS = ["ENVOYER L AMBULANCE AU PONT NORD","LE GENERATEUR EST DANS LA CAVE","TRANSFERER LES PATIENTS AU BATIMENT B","LE MEDECIN DE GARDE EST AU MARCHE","OUVRIR LA PORTE DU BLOC NUMERO DEUX","LES POCHES DE SANG SONT EN ROUTE","DEUX INFIRMIERES DE PLUS AU SERVICE UN","LA CLE DE LA PHARMACIE EST A L ACCUEIL"];
const SECRETV = ["ALERTE LE SCORPION VISE LA BANQUE","ALERTE COUPEZ LE RESEAU DE LA CENTRALE","ALERTE LES SAUVEGARDES SONT AU PORT","ALERTE CHANGEZ TOUS LES MOTS DE PASSE","ALERTE LE FAUX MEDECIN EST A L ACCUEIL"];
const CLES = ["CLE","SOL","MIL","BEC","ROI","LAC"];

/* ---------- la salle des machines : g but, a réponse, alt autres ordres valables, x intrus, o résultat ---------- */
const CMD = [
 { n: 1, g: "Affiche le dossier où tu te trouves.", a: ["pwd"], x: ["cd","ls","whoami"], o: "/home/agent", w: "pwd veut dire « print working directory » : affiche le dossier de travail." },
 { n: 1, g: "Affiche le nom du compte que tu utilises.", a: ["whoami"], x: ["pwd","who","ls"], o: "agent", w: "whoami se lit « who am I » : qui suis-je ?" },
 { n: 1, g: "Entre dans le dossier des journaux, /var/log.", a: ["cd","/var/log"], x: ["ls","/etc","cat"], o: "agent@sahelia:/var/log$", w: "cd veut dire « change directory ». Les journaux se trouvent presque toujours dans /var/log." },
 { n: 1, g: "Affiche le contenu du fichier notes.txt.", a: ["cat","notes.txt"], x: ["rm","mkdir","cd"], o: "Changer le code de la porte nord.", w: "cat affiche un fichier en entier. Attention : rm, lui, le supprime sans corbeille." },
 { n: 1, g: "Crée un dossier nommé preuves.", a: ["mkdir","preuves"], x: ["rm","touch","cd"], o: "(rien ne s'affiche : c'est bon signe)", w: "mkdir crée un dossier. touch, lui, crée un fichier vide." },
 { n: 2, g: "Liste tous les fichiers, même cachés, avec les détails.", a: ["ls","-la"], x: ["-r","cd","rm"], o: "-rw-------  agent   812  .cle_secrete\n-rw-r--r--  agent  2204  notes.txt", w: "-l donne les détails, -a montre les fichiers cachés, ceux qui commencent par un point." },
 { n: 2, g: "Affiche les 20 dernières lignes de auth.log.", a: ["tail","-n 20","auth.log"], alt: [["tail","auth.log","-n 20"]], x: ["head","-f"], o: "02:11:58  Failed password for karim\n02:12:03  Accepted password for karim", w: "tail montre la fin d'un fichier, head montre le début." },
 { n: 2, g: "Suis le fichier auth.log en direct.", a: ["tail","-f","auth.log"], alt: [["tail","auth.log","-f"]], x: ["-n 20","cat","head"], o: "(chaque nouvelle ligne apparaît toute seule)", w: "-f veut dire « follow » : suivre. On l'utilise pendant une attaque pour voir ce qui arrive." },
 { n: 2, g: "Garde seulement les lignes de auth.log qui contiennent « Failed ».", a: ["grep","\"Failed\"","auth.log"], x: ["cat","cd","-c"], o: "02:11  Failed password for karim from 203.0.113.8", w: "grep cherche un texte, puis affiche les lignes trouvées." },
 { n: 2, g: "Vois la place libre sur les disques, en unités faciles à lire.", a: ["df","-h"], x: ["du","-l","ps"], o: "/dev/sda1   50G   41G   9G   82%   /", w: "df montre l'espace des disques. -h veut dire « human readable ». Un disque plein peut arrêter un serveur." },
 { n: 2, g: "Copie rapport.txt dans le dossier sauvegarde.", a: ["cp","rapport.txt","sauvegarde/"], x: ["mv","rm","cat"], o: "(rien ne s'affiche : c'est bon signe)", w: "cp copie. mv déplacerait le fichier, et l'original disparaîtrait de son dossier." },
 { n: 2, g: "Réserve cle_privee à son propriétaire, en lecture et écriture.", a: ["chmod","600","cle_privee"], x: ["777","644","chown"], o: "-rw-------  agent  cle_privee", w: "6 = lire + écrire pour le propriétaire, 0 pour le groupe, 0 pour les autres." },
 { n: 3, g: "Compte les lignes de auth.log qui contiennent « Failed ».", a: ["grep","-c","\"Failed\"","auth.log"], alt: [["grep","\"Failed\"","-c","auth.log"],["grep","\"Failed\"","auth.log","-c"]], x: ["-v","cat"], o: "37", w: "-c veut dire « count » : compter. 37 échecs en une nuit, c'est une alerte." },
 { n: 3, g: "Trouve tous les fichiers .sh dans /tmp.", a: ["find","/tmp","-name","\"*.sh\""], x: ["grep","-type d"], o: "/tmp/.cache/nettoie.sh", w: "/tmp est ouvert à tous : un script inconnu caché là mérite une enquête." },
 { n: 3, g: "Cherche « ssh » parmi les programmes en cours.", a: ["ps aux","|","grep","ssh"], x: [">","find"], o: "root   812   /usr/sbin/sshd", w: "Le signe | envoie la liste des programmes à grep, qui garde les lignes avec « ssh »." },
 { n: 3, g: "Écris la liste des fichiers dans liste.txt.", a: ["ls",">","liste.txt"], x: ["|","<","cat"], o: "(le résultat est dans liste.txt)", w: "> envoie le résultat dans un fichier. S'il existait déjà, il est remplacé. >> ajoute à la fin." },
 { n: 3, g: "Vois quels ports sont en écoute sur la machine.", a: ["ss","-tuln"], x: ["ping","ps","-la"], o: "tcp  LISTEN  0.0.0.0:22\ntcp  LISTEN  0.0.0.0:443", w: "Chaque port ouvert est une porte. Si tu ne sais pas à quoi il sert, cherche, puis ferme-le." },
 { n: 3, g: "Vérifie si le service ssh fonctionne.", a: ["systemctl","status","ssh"], x: ["stop","restart","kill"], o: "ssh.service   active (running)", w: "status regarde sans rien changer. stop et restart agissent sur le service." },
 { n: 3, g: "Mets à jour la liste des paquets (Debian, Ubuntu, Mint).", a: ["sudo","apt","update"], x: ["install","remove","ls"], o: "14 paquets peuvent être mis à jour.", w: "update rafraîchit la liste, upgrade installe les nouvelles versions. Il faut sudo, car cela touche tout le système." },
 { n: 3, g: "Calcule l'empreinte SHA-256 de mint.iso.", a: ["sha256sum","mint.iso"], x: ["cat","md5","chmod"], o: "9f3c1e…a07b  mint.iso", w: "On compare ensuite cette empreinte avec celle du site officiel. Si un seul signe diffère, on jette le fichier." }
];
/* droits : [question, [choix], pourquoi] */
const PERMQ = [
["Que veut dire -rw-rw-r-- ? Qui peut modifier ce fichier ?",["Le propriétaire et son groupe","Le propriétaire seulement","Tout le monde","Personne"],"rw- pour le propriétaire, rw- pour le groupe, r-- pour les autres, qui peuvent seulement lire."],
["Le fichier motsdepasse.conf est en 777. Quel est le problème ?",["Tout le monde peut le lire et le modifier","Il est trop gros","Personne ne peut l'ouvrir","Il est caché"],"777 donne tous les droits à tous. C'est presque toujours une erreur."],
["Un dossier est en 700. Qui peut y entrer ?",["Son propriétaire seulement","Son groupe","Tout le monde","Personne"],"7 pour le propriétaire, 0 pour tous les autres. Le compte root, lui, passe toujours."],
["Un script refuse de se lancer : il est en rw-r--r--. Que manque-t-il ?",["Le droit d'exécution, x","Le droit de lecture","Un mot de passe","Un nom plus court"],"chmod u+x script.sh ajoute ce droit au propriétaire."]
];

/* ---------- l'université ---------- */
const PY = [
 { n: 1, c: "x = 5\nx = x + 3\nprint(x)", a: "8", x: ["5","53","x"], w: "On range 5, puis on remplace par 5 + 3." },
 { n: 1, c: "essais = 0\nfor i in range(4):\n    essais = essais + 1\nprint(essais)", a: "4", x: ["3","0","5"], w: "range(4) fait quatre tours : 0, 1, 2, 3. On ajoute 1 à chaque tour." },
 { n: 1, c: "age = 17\nif age >= 18:\n    print(\"Entrez\")\nelse:\n    print(\"Refusé\")", a: "Refusé", x: ["Entrez","17","Rien"], w: "17 n'est pas supérieur ou égal à 18, donc on passe par else." },
 { n: 1, c: "ports = [22, 53, 443]\nprint(len(ports))", a: "3", x: ["2","443","518"], w: "len donne le nombre d'éléments de la liste." },
 { n: 1, c: "print(\"7\" + \"3\")", a: "73", x: ["10","7 3","Une erreur"], w: "Entre guillemets, ce sont des textes. + les colle au lieu de les additionner." },
 { n: 2, c: "ville = \"Sahelia\"\nprint(ville[0])", a: "S", x: ["a","Sahelia","0"], w: "On compte à partir de zéro : la première lettre porte le numéro 0." },
 { n: 2, c: "total = 0\nfor n in [2, 3, 5]:\n    total += n\nprint(total)", a: "10", x: ["5","235","30"], w: "total += n veut dire total = total + n. 2 + 3 + 5 = 10." },
 { n: 2, c: "ligne = \"02:11 echec karim\"\nprint(\"echec\" in ligne)", a: "True", x: ["echec","False","1"], w: "in répond à la question « est-ce dedans ? » par True ou False." },
 { n: 2, c: "ligne = \"02:11 echec karim\"\nmots = ligne.split()\nprint(mots[2])", a: "karim", x: ["echec","02:11","2"], w: "split coupe aux espaces : mots[0] est 02:11, mots[1] est echec, mots[2] est karim." },
 { n: 2, c: "ports = {\"ssh\": 22, \"https\": 443}\nprint(ports[\"ssh\"])", a: "22", x: ["ssh","443","2"], w: "Un dictionnaire associe un nom à une valeur. On demande celle de « ssh »." },
 { n: 3, c: "n = 0\nfor r in [\"ok\", \"echec\", \"echec\"]:\n    if r == \"echec\":\n        n += 1\nprint(n)", a: "2", x: ["3","1","0"], w: "On ajoute 1 seulement quand r vaut « echec », donc deux fois." },
 { n: 3, c: "def double(n):\n    return n * 2\nprint(double(double(3)))", a: "12", x: ["6","9","33"], w: "L'intérieur d'abord : double(3) donne 6, puis double(6) donne 12." },
 { n: 3, c: "ips = {\"10.0.0.1\", \"10.0.0.1\", \"10.0.0.9\"}\nprint(len(ips))", a: "2", x: ["3","1","0"], w: "Avec des accolades et sans deux-points, c'est un ensemble : il ne garde pas les doublons. Parfait pour compter des adresses différentes." },
 { n: 3, c: "compte = {}\nfor nom in [\"awa\", \"ali\", \"awa\"]:\n    compte[nom] = compte.get(nom, 0) + 1\nprint(compte[\"awa\"])", a: "2", x: ["1","3","awa"], w: "get(nom, 0) donne 0 si le nom est nouveau. « awa » passe deux fois." },
 { n: 3, c: "niveau = 8\nif niveau > 5 and niveau < 8:\n    print(\"Moyen\")\nelif niveau >= 8:\n    print(\"Grave\")", a: "Grave", x: ["Moyen","8","Rien"], w: "8 n'est pas inférieur à 8, donc la première condition est fausse. La seconde est vraie." }
];
const PARS = [
 { t: "Compter les échecs dans un journal", l: ["echecs = 0","for ligne in journal:","    if \"echec\" in ligne:","        echecs = echecs + 1","print(echecs)"], w: "On prépare le compteur, on parcourt, on teste, on ajoute, puis on affiche une seule fois à la fin." },
 { t: "Décider s'il faut bloquer", l: ["def decision(n):","    if n >= 5:","        return \"Bloquer\"","    return \"Surveiller\"","print(decision(7))"], w: "La fonction se définit avant d'être utilisée. Si n atteint 5, elle s'arrête au premier return." },
 { t: "Afficher les comptes qui échouent", l: ["with open(\"auth.log\") as fichier:","    for ligne in fichier:","        mots = ligne.split()","        if mots[1] == \"echec\":","            print(mots[2])"], w: "On ouvre, on lit ligne par ligne, on découpe, on teste le deuxième mot, on affiche le troisième." },
 { t: "Refuser un mot de passe trop court", l: ["def assez_long(mdp):","    if len(mdp) < 12:","        return False","    return True","print(assez_long(\"cactus-pirogue-nuage\"))"], w: "Trop court : False. Sinon, on arrive au dernier return : True." },
 { t: "Compter les échecs par personne", l: ["compte = {}","for nom in echecs:","    if nom not in compte:","        compte[nom] = 0","    compte[nom] += 1"], w: "Le dictionnaire commence vide. Un nouveau nom part de 0, puis chaque passage ajoute 1." }
];
const BUG = [
 { q: "Le programme refuse de démarrer.", c: ["code = input(\"Code : \")","if code = \"4821\":","    print(\"Ouvert\")"], k: 1, w: "Pour comparer, il faut ==. Un seul = range une valeur." },
 { q: "Le programme refuse de démarrer.", c: ["ports = [22, 80, 443]","for p in ports","    print(p)"], k: 1, w: "Il manque « : » à la fin de la ligne for." },
 { q: "Il s'arrête avec une erreur au moment d'afficher.", c: ["total = 12","total = total + 1","print(\"Alertes : \" + total)"], k: 2, w: "On ne colle pas un texte et un nombre. Il faut str(total), ou print(\"Alertes :\", total)." },
 { q: "À partir de 5 échecs, il faut bloquer. À 5 exactement, rien ne se passe.", c: ["echecs = 5","if echecs > 5:","    print(\"Bloquer\")"], k: 1, w: "« À partir de 5 » s'écrit >= 5. Avec >, la valeur 5 passe à travers." },
 { q: "Il marche, mais la cheffe refuse de le publier.", c: ["import envoyer","MOT_DE_PASSE = \"Gazelle2026\"","envoyer.alerte(MOT_DE_PASSE)"], k: 1, w: "Un mot de passe écrit dans le code est lu par tous ceux qui ont le fichier. On le range dans une variable d'environnement ou un coffre." },
 { q: "Le compteur affiche toujours 1.", c: ["for ligne in journal:","    echecs = 0","    echecs = echecs + 1","print(echecs)"], k: 1, w: "Le compteur est remis à zéro à chaque tour. Il faut le préparer avant la boucle." }
];

/* ---------- le marché : c code, k ligne dangereuse, f réparations (la bonne en premier) ---------- */
const REV = [
 { t: "La recherche d'un client", c: ["nom = request.form[\"nom\"]","sql = \"SELECT * FROM clients WHERE nom = '\" + nom + \"'\"","reponse = base.execute(sql)","return afficher(reponse)"], k: 1, f: ["Utiliser une requête préparée, avec ? à la place du nom","Mettre le nom en majuscules","Cacher le message d'erreur"], w: "Le texte du visiteur est collé dans la commande SQL et peut en changer le sens. Avec une requête préparée, la base le traite comme une simple donnée." },
 { t: "Les avis des clients", c: ["avis = request.form[\"avis\"]","page = \"<h2>Avis du client</h2>\"","page = page + \"<p>\" + avis + \"</p>\"","return page"], k: 2, f: ["Échapper le texte avant de l'afficher, avec html.escape(avis)","Limiter l'avis à 500 signes","Afficher l'avis en gris"], w: "Un avis qui contient du code serait exécuté chez tous les visiteurs (faille XSS). Échappé, il reste du texte." },
 { t: "La création de compte", c: ["nom = request.form[\"nom\"]","mdp = request.form[\"mdp\"]","base.ajouter(nom, mdp)","return \"Compte créé\""], k: 2, f: ["Enregistrer une empreinte salée, avec bcrypt ou Argon2","Enregistrer le mot de passe en Base64","Enregistrer le mot de passe à l'envers"], w: "Ici le mot de passe est enregistré tel quel. Si la base fuit, tous les comptes sont perdus." },
 { t: "L'envoi d'une photo", c: ["fichier = request.files[\"photo\"]","nom = fichier.filename","fichier.save(\"site/images/\" + nom)","return \"Merci !\""], k: 2, f: ["Vérifier le type, donner un nouveau nom et ranger hors du site","Demander une photo plus petite","Remercier par mail"], w: "Le visiteur choisit le nom et le contenu du fichier, qui arrive directement dans le site. Il pourrait déposer un programme à la place d'une photo." },
 { t: "Le démarrage du site", c: ["app = creer_site()","charger_reglages(app)","app.run(debug=True)"], k: 2, f: ["Couper le mode debug sur le site en ligne","Changer le port","Ajouter un message d'accueil"], w: "Le mode debug montre le code et les erreurs aux visiteurs. Il sert seulement pendant le développement." },
 { t: "Le paiement", c: ["import paiement","CLE = \"9f31-cle-du-marche\"","paiement.connecter(CLE)"], k: 1, f: ["Lire la clé dans une variable d'environnement ou un coffre","Renommer la variable","Mettre la clé en commentaire"], w: "Une clé écrite dans le code part avec chaque copie du projet, et reste dans l'historique même après suppression." },
 { t: "L'affichage d'une facture", c: ["qui = session[\"client\"]","facture = base.lire(request.args[\"numero\"])","return afficher(facture)"], k: 2, f: ["Vérifier que facture.client == qui avant d'afficher","Cacher le numéro de facture","Demander un numéro plus long"], w: "On sait qui est connecté, mais on ne vérifie jamais que la facture lui appartient. En changeant le numéro, il verrait celles des autres." }
];
const PAN = [
["Forcer HTTPS sur toutes les pages",1,"Sans HTTPS, les échanges circulent en clair."],
["Afficher les erreurs complètes aux visiteurs",0,"Les erreurs détaillées décrivent ton système à celui qui attaque."],
["Bloquer 15 minutes après 5 échecs de connexion",1,"Les robots qui devinent les mots de passe abandonnent."],
["Laisser JavaScript lire le cookie de session",0,"Un script piégé pourrait voler la session. On active HttpOnly."],
["Envoyer le cookie seulement en HTTPS (Secure)",1,"Le cookie ne circule jamais en clair."],
["Ouvrir la page d'administration à tout Internet",0,"On la limite au réseau interne ou au VPN."],
["Installer les mises à jour de sécurité automatiquement",1,"Une faille connue est attaquée très vite."],
["Garder le compte « admin » d'origine",0,"Les comptes et mots de passe d'origine sont les premiers essayés."],
["Exiger la double vérification pour les administrateurs",1,"Un mot de passe volé ne suffit plus."],
["Montrer la liste des fichiers des dossiers",0,"Un visiteur trouverait des sauvegardes ou des fichiers oubliés."],
["Envoyer l'en-tête Content-Security-Policy",1,"Il limite les scripts que la page accepte d'exécuter."],
["Garder l'ancienne version du site en ligne",0,"Plus personne ne la met à jour : c'est une porte oubliée."]
];
const VAL = [
["Champ « âge ». Quelle règle poser sur le serveur ?",["Un nombre entier entre 0 et 120","N'importe quel texte","Tout sauf les chiffres","Au moins 8 signes"],"On décrit ce qui est accepté, et on refuse le reste."],
["Un commentaire va s'afficher pour tout le monde. Que faire avant ?",["Échapper les signes < > & et les guillemets","Le mettre en majuscules","Le traduire","Rien"],"Le navigateur affiche alors du texte, au lieu d'exécuter du code."],
["Un client connecté veut changer son mot de passe. Que demander en plus ?",["Son mot de passe actuel, ou une double vérification","La date du jour","Sa couleur préférée","Rien, il est connecté"],"Si quelqu'un emprunte une session ouverte, il ne peut pas voler le compte."],
["Combien de temps garder une session sur un ordinateur partagé ?",["Peu de temps, avec déconnexion automatique","Pour toujours","Un an","Jusqu'à la prochaine panne"],"La personne suivante ne doit pas tomber sur ton compte ouvert."],
["Le site envoie un lien pour réinitialiser un mot de passe. Comment doit-il être ?",["Unique, imprévisible et valable peu de temps","Toujours le même","Valable un an","Construit avec la date de naissance"],"Un lien devinable ou éternel devient une clé pour le pirate."],
["Deux essais de connexion sur trois viennent d'un robot. Quelle mesure aide ?",["Limiter le nombre d'essais par minute","Cacher le bouton","Changer la police","Supprimer les journaux"],"Un humain ne le remarque pas, un robot perd tout son intérêt."]
];

/* ---------- la banque ---------- */
const LOG = [
 { t: "Accès au système des virements", l: [["22:04  awa     connexion réussie   bureau 12",0],["22:09  awa     déconnexion",0],["02:11  karim   échec mot de passe  203.0.113.8",1],["02:11  karim   échec mot de passe  203.0.113.8",1],["02:12  karim   échec mot de passe  203.0.113.8",1],["02:12  karim   connexion réussie   203.0.113.8",1],["06:30  sauvegarde automatique terminée",0]], w: "Trois échecs puis une réussite, à 2 h du matin, depuis une adresse extérieure : le mot de passe de Karim a été deviné." },
 { t: "Serveur des comptes", l: [["08:01  fatime  connexion réussie  bureau 3",0],["08:02  oumar   échec mot de passe  bureau 7",0],["08:02  oumar   connexion réussie  bureau 7",0],["03:40  système  nouveau compte « admin2 » créé",1],["03:41  admin2  ajouté au groupe Administrateurs",1],["03:44  admin2  journal de sécurité effacé",1],["09:15  fatime  changement de mot de passe",0]], w: "Un compte administrateur créé à 3 h 40 qui efface le journal : un pirate s'installe. L'échec unique d'Oumar est une simple faute de frappe." },
 { t: "Trafic Internet du poste de Zara", l: [["10:00  consulte  banque.sah  12 Ko",0],["10:05  envoie 1 Ko  vers  198.51.100.77",1],["10:06  envoie 1 Ko  vers  198.51.100.77",1],["10:07  envoie 1 Ko  vers  198.51.100.77",1],["10:08  consulte  meteo.sah  80 Ko",0],["10:31  mise à jour du système  maj.sah",0],["23:50  envoie 4 Go  vers  198.51.100.77",1]], w: "Un petit envoi chaque minute, réglé comme une horloge, puis 4 Go à 23 h 50 vers la même adresse inconnue : le poste obéit à un pirate et des données sortent." },
 { t: "Boîte mail du comptable", l: [["09:00  connexion réussie  Sahelia",0],["09:12  message envoyé à fournisseur@eau.sah",0],["09:20  connexion réussie  pays inconnu, à 6 000 km",1],["09:22  règle créée : cacher les mails avec « banque »",1],["11:00  réunion ajoutée à l'agenda",0],["12:30  déconnexion  Sahelia",0]], w: "On ne parcourt pas 6 000 km en 20 minutes. La règle qui cache les mails sert à ce que le comptable ne voie pas l'alerte de sa banque." },
 { t: "Accès au dossier clients", l: [["14:02  hassan     ouvre 3 fiches",0],["14:20  mariam     ouvre 5 fiches",0],["14:31  stagiaire  ouvre 2 fiches",0],["19:48  stagiaire  ouvre 4 812 fiches",1],["19:55  stagiaire  copie vers une clé USB",1],["20:10  alarme du bâtiment activée",0]], w: "Personne ne lit 4 812 fiches en quelques minutes. Ce compte copie toute la base : soit il est volé, soit c'est une fuite interne." },
 { t: "Pare-feu de l'antenne", l: [["01:58  autorisé  10.0.2.14  port 443",0],["02:00  bloqué    203.0.113.40  port 21",1],["02:00  bloqué    203.0.113.40  port 22",1],["02:00  bloqué    203.0.113.40  port 23",1],["02:01  autorisé  10.0.5.7  port 22",0],["02:04  autorisé  10.0.2.30  port 53",0]], w: "La même adresse extérieure essaie des portes à la suite : c'est un balayage de ports. 10.0.5.7 vient du bureau des administrateurs, c'est normal." },
 { t: "Visites sur le site du marché", l: [["11:02  GET  /accueil         200",0],["11:03  GET  /panier          200",0],["11:04  GET  /admin           403",1],["11:04  GET  /sauvegarde.zip  404",1],["11:04  GET  /.env            404",1],["11:05  GET  /produits        200",0],["11:06  POST /commande        200",0]], w: "Quelqu'un cherche des pages cachées : l'administration, une sauvegarde oubliée, un fichier de réglages. 403 veut dire refusé, 404 introuvable. Ici, rien n'est sorti." }
];

/* ---------- la station cloud : [contexte, tâche, 0 fournisseur ou 1 nous, pourquoi] ---------- */
const RESP = [
["Machine virtuelle louée (IaaS)","Garder les bâtiments et les disques",0,"Le matériel et les locaux sont toujours au fournisseur."],
["Machine virtuelle louée (IaaS)","Mettre à jour Linux sur la machine",1,"En IaaS, tout ce qui est dans la machine est à toi, système compris."],
["Machine virtuelle louée (IaaS)","Régler le pare-feu de la machine",1,"Le fournisseur donne l'outil. Les règles, c'est toi qui les écris."],
["Machine virtuelle louée (IaaS)","Remplacer un serveur physique en panne",0,"Tu ne le remarques souvent même pas."],
["Machine virtuelle louée (IaaS)","Choisir qui a accès à nos données",1,"Les accès sont toujours ta responsabilité, quel que soit le service."],
["Machine virtuelle louée (IaaS)","Sauvegarder nos données",1,"Le fournisseur garde ses machines en marche. Il ne devine pas quelles données tu veux récupérer."],
["Messagerie en ligne (SaaS)","Corriger une faille du logiciel",0,"En SaaS, le logiciel entier est géré par le fournisseur."],
["Messagerie en ligne (SaaS)","Activer la double vérification des employés",1,"Le bouton existe, mais c'est à toi d'appuyer dessus."],
["Messagerie en ligne (SaaS)","Fermer le compte d'un employé parti",1,"Le fournisseur ne sait pas qui a quitté la ville."],
["Messagerie en ligne (SaaS)","Assurer le courant et le réseau du centre",0,"C'est la base de ce que tu loues."],
["Plateforme pour notre appli (PaaS)","Corriger le code de notre appli",1,"La plateforme fait tourner ton code. Ses erreurs restent les tiennes."],
["Plateforme pour notre appli (PaaS)","Mettre à jour le système de la plateforme",0,"En PaaS, le système est géré pour toi."]
];
const IAM = [
["Un stagiaire doit lire les fichiers du dossier « rapports ».",["Lecture seule, dossier rapports","Administrateur","Lecture et écriture, partout","Lecture seule, partout"],"Il lit, et seulement là où c'est utile."],
["Un script de sauvegarde dépose des fichiers chaque nuit.",["Écriture dans le dossier sauvegardes, rien d'autre","Lecture et suppression, partout","Administrateur, seulement la nuit","Écriture, partout"],"Si quelqu'un vole ce script, il ne peut ni lire ni effacer le reste."],
["Une développeuse corrige le site pendant une semaine.",["Accès au projet du site, qui expire dans 7 jours","Accès à tous les projets","Accès permanent au projet","Le compte du directeur"],"Un accès temporaire se referme tout seul. Les accès oubliés sont les préférés des pirates."],
["Un comptable externe vérifie les factures.",["Lecture seule des factures, avec double vérification","Écriture sur les factures","Accès à toute la base","Une clé partagée par mail"],"Un contrôleur regarde. Il n'a pas besoin de modifier."],
["Une appli doit lire une seule base de données.",["Un rôle temporaire, limité à la lecture de cette base","La clé permanente de l'administrateur","Un compte avec tous les droits","Aucun contrôle, c'est une machine"],"Les programmes aussi suivent le moindre privilège."],
["Le compte principal du cloud, celui qui peut tout faire. À qui le donner ?",["À personne au quotidien : on le range, avec double vérification","À toute l'équipe","Au stagiaire le plus rapide","À un script"],"On s'en sert pour deux ou trois opérations rares. Le reste du temps, il dort au coffre."]
];
const AUD = [
 { t: "Contrôle du compte cloud de la mairie", l: [["Stockage « factures » : accès public",1],["Stockage « images-du-site » : accès public",0],["Compte principal : sans double vérification",1],["Journaux d'activité : activés, gardés 1 an",0],["Clé d'accès créée il y a 1 100 jours",1],["Sauvegardes : chaque nuit, autre région",0]], w: "Des images de site peuvent être publiques, des factures jamais. Une clé vieille de trois ans a eu mille occasions de fuir." },
 { t: "Contrôle du réseau cloud", l: [["Port 22 ouvert à 0.0.0.0/0",1],["Port 443 ouvert à 0.0.0.0/0",0],["Base de données : réseau privé",0],["Compte d'un employé parti en mars : actif",1],["Rôle du site web : Administrateur",1],["Alerte de dépense : activée",0]], w: "Un site public a besoin du port 443. Le port 22, lui, ne doit jamais être ouvert au monde entier. Et un site n'a pas besoin d'être administrateur." },
 { t: "Contrôle de la station", l: [["Stockage : chiffrement activé",0],["Clé d'accès écrite dans le code du site",1],["Double vérification : tous les administrateurs",0],["Journaux d'activité : désactivés",1],["Base de données : adresse publique, sans filtre",1],["Comptes inutilisés : fermés après 30 jours",0]], w: "Sans journaux, tu ne sauras jamais ce qui s'est passé. Une base de données n'a aucune raison d'être visible depuis Internet." }
];

/* ---------- la centrale ---------- */
const ORD = [
 { t: "La panne de la centrale", e: ["Un employé ouvre la pièce jointe d'une fausse facture.","Son ordinateur contacte un serveur inconnu toutes les minutes.","Son compte se connecte à 14 autres machines de la centrale.","Les sauvegardes en ligne sont supprimées.","Tous les fichiers sont verrouillés et une rançon est demandée."], w: "Les sauvegardes sont supprimées juste avant le verrouillage, pour t'obliger à payer. C'est pour cela qu'il faut une copie hors ligne." },
 { t: "Le faux fournisseur", e: ["Une comptable reçoit un lien vers une fausse page de connexion.","Elle y tape son mot de passe.","Quelqu'un ouvre sa boîte mail depuis un autre pays.","Une règle cache les mails de la banque.","Un faux numéro de compte est envoyé et l'argent part."], w: "Avec la double vérification, le mot de passe volé à l'étape 2 n'aurait pas suffi pour l'étape 3." },
 { t: "Le site de l'école", e: ["Le site n'est plus mis à jour depuis 8 mois.","À 2 h 14, des demandes étranges visent une page ancienne.","Un fichier inconnu apparaît dans le dossier du site.","La base des notes est lue en entier.","La liste des élèves est mise en vente."], w: "La faille était connue et déjà corrigée : une simple mise à jour aurait tout empêché." },
 { t: "L'ordinateur perdu", e: ["Un technicien oublie son ordinateur non chiffré dans un taxi.","Quelqu'un y trouve le mot de passe d'accès à distance.","Une connexion à distance a lieu dimanche à 23 h.","Un nouveau compte administrateur est créé.","L'antivirus du serveur principal est désactivé."], w: "Chiffrer le disque aurait rendu l'ordinateur perdu inutile pour le voleur." },
 { t: "La clé oubliée", e: ["Une développeuse publie par erreur une clé d'accès avec son code.","Un robot trouve la clé trois minutes plus tard.","La clé sert à créer 40 machines dans le cloud.","La facture de la ville explose.","L'équipe désactive la clé et supprime les machines."], w: "Des robots cherchent ces clés en permanence. Un coffre à secrets et une alerte de dépense auraient tout changé." }
];
const CRI = [
 [
 ["03:10. Douze ordinateurs de la centrale affichent une demande de rançon. Les autres marchent encore. Ta première décision ?",[["Débrancher du réseau les machines touchées, sans les éteindre",1,"L'attaque ne se propage plus, et la mémoire des machines garde des preuves."],["Éteindre toute la centrale immédiatement",.4,"L'attaque s'arrête, mais toute la ville est dans le noir et les preuves en mémoire sont perdues."],["Lancer un antivirus et attendre le résultat",0,"Pendant l'analyse, 40 autres machines sont verrouillées."]]],
 ["03:40. Le pirate réclame 50 millions. Le directeur veut payer pour aller vite.",[["Déconseiller le paiement et vérifier l'état des sauvegardes",1,"Payer ne garantit rien et finance la prochaine attaque. La copie hors ligne est intacte."],["Négocier un prix plus bas",.3,"Tu perds trois heures. Le pirate sait maintenant que vous êtes prêts à payer."],["Payer tout de suite",0,"L'argent part. La clé reçue ne rouvre que la moitié des fichiers."]]],
 ["04:30. Qui préviens-tu ?",[["La direction, les autorités compétentes et les services touchés, avec des faits vérifiés",1,"L'hôpital reste sur son générateur. L'aide arrive."],["Seulement ton équipe, pour éviter la panique",.3,"L'hôpital découvre la coupure tout seul. La confiance est abîmée."],["Les réseaux sociaux, en nommant un coupable",0,"Le nom était faux. Le pirate, lui, sait que vous l'avez vu."]]],
 ["06:00. Les sauvegardes hors ligne sont bonnes. Comment restaures-tu ?",[["Trouver et fermer la porte d'entrée, réinstaller proprement, puis restaurer",1,"Les systèmes repartent sains et le pirate ne peut pas revenir."],["Restaurer tout de suite par-dessus les machines infectées",.2,"Deux heures plus tard, tout est de nouveau verrouillé."],["Supprimer seulement le message de rançon",0,"Le pirate est toujours à l'intérieur."]]],
 ["Trois jours plus tard, la lumière est revenue. Que fais-tu ?",[["Écrire ce qui s'est passé, corriger les causes et tester les sauvegardes",1,"La prochaine attaque du même type échouera."],["Renvoyer l'employé qui a ouvert le mail",.1,"Plus personne n'osera signaler une erreur. La prochaine attaque sera vue trop tard."],["Passer à autre chose, tout remarche",.1,"La même porte est encore ouverte."]]]
 ],
 [
 ["09:00. Une liste de 3 000 clients de la centrale circule sur Internet. Ta première décision ?",[["Vérifier que la liste est vraie et chercher d'où elle vient",1,"Dix lignes comparées : elle est vraie, et elle vient du portail des clients."],["Dire que c'est faux, sans vérifier",0,"À midi, des clients prouvent le contraire. Plus personne ne vous croit."],["Attendre que ça passe",.1,"La liste est copiée 200 fois dans la journée."]]],
 ["10:30. Le portail montre encore les fiches à qui change le numéro dans l'adresse.",[["Couper cette page, garder les journaux et corriger le contrôle d'accès",1,"La fuite s'arrête, et les journaux disent quelles fiches ont été lues."],["Laisser la page et surveiller",.2,"400 fiches de plus sortent pendant que vous regardez."],["Effacer les journaux pour cacher l'erreur",0,"Vous ne saurez jamais qui est touché, et cacher une fuite aggrave tout."]]],
 ["12:00. Que dis-tu aux clients ?",[["Ce qui a fuité, ce que vous faites, et comment se protéger",1,"Les clients se méfient des faux appels. Beaucoup remercient la clarté."],["« Un incident sans gravité »",.2,"La presse publie la vérité deux heures après."],["Rien, pour ne pas faire peur",0,"Des escrocs appellent les clients avant vous."]]],
 ["15:00. Les mots de passe volés étaient hachés avec un sel. Que décides-tu ?",[["Obliger quand même tout le monde à en changer",1,"Un mot de passe faible peut être retrouvé même haché. Mieux vaut tous les changer."],["Ne rien faire, ils étaient hachés",.3,"Les mots de passe faibles sont retrouvés en une nuit."],["Envoyer de nouveaux mots de passe par mail",.1,"Un mail n'est pas un coffre. On envoie plutôt un lien à durée courte."]]],
 ["Une semaine après. Comment éviter la suite ?",[["Tester le contrôle d'accès de chaque page et faire relire le code",1,"Deux autres pages avaient la même faille. Elles sont corrigées."],["Punir la dernière personne arrivée",.1,"La faille, elle, est toujours là."],["Changer le nom du portail",0,"Le code est le même. La faille aussi."]]]
 ]
];

/* ---------- la tour ---------- */
const ZN = [["Vitrine (DMZ)","Visible depuis Internet",'flag'],["Bureaux","Postes des employés",'user'],["Coffre","Données et comptes sensibles",'lock'],["Invités","Internet seulement",'wifi']];
const ZI = [
["Site web public de la mairie",0,"Tout Internet doit le voir, donc on le met en vitrine, séparé du reste."],["Serveur qui reçoit les mails d'Internet",0,"Il parle avec des inconnus toute la journée : en DMZ."],["Passerelle d'accès à distance (VPN)",0,"Elle est le point d'entrée depuis Internet, donc exposée et surveillée."],
["Ordinateur du comptable",1,"C'est un poste de travail. Il accède à la paie seulement par des règles précises."],["Imprimante du secrétariat",1,"Elle sert aux employés. Elle ne doit surtout pas être visible depuis Internet."],["Ordinateur de l'accueil",1,"Poste d'employé, avec des droits limités."],
["Base de données des patients",2,"Données très sensibles : seules quelques machines ont le droit de lui parler."],["Serveur des comptes et mots de passe",2,"Qui le contrôle contrôle toute la ville. C'est la machine la plus protégée."],["Serveur de paie",2,"Salaires et comptes bancaires : au coffre."],["Serveur de sauvegardes",2,"C'est une cible favorite des rançongiciels. On l'isole, avec une copie hors ligne."],
["Téléphone d'un visiteur",3,"On ne connaît pas son état. Il a Internet, et rien d'autre."],["Télé connectée de la salle d'attente",3,"Ces objets sont rarement mis à jour. On les tient loin des données."],["Ordinateur d'un conférencier",3,"Machine inconnue : Internet seulement."]
];
const SOC = [
[["Serveur des comptes : nouveau compte administrateur créé à 3 h","2 000 essais de mot de passe bloqués sur le site public","Un employé a échoué une fois à se connecter"],"L'attaque sur le serveur des comptes a déjà réussi. Les 2 000 essais sont bloqués : on les regarde ensuite."],
[["Les fichiers de l'hôpital changent de nom, 300 par minute","L'antivirus a supprimé un fichier suspect sur un PC","Le certificat du site expire dans 20 jours"],"300 fichiers renommés par minute, c'est un rançongiciel en action. Chaque seconde compte."],
[["4 Go envoyés de la base des clients vers une adresse inconnue","Un balayage de ports vient d'Internet","Une clé USB branchée à l'accueil"],"Des données sortent en ce moment même. Les balayages de ports sont permanents sur Internet."],
[["Le compte du directeur connecté depuis deux pays en 10 minutes","Un mail piège signalé, personne n'a cliqué","Un serveur de test utilise 95 % de son processeur"],"Un compte puissant est sans doute volé. Le mail piège a été signalé à temps : bravo aux employés."],
[["La protection de la centrale électrique vient d'être désactivée","Une imprimante hors ligne","Dix mails publicitaires reçus"],"Désactiver la protection est souvent la dernière étape avant l'attaque, et ici des vies en dépendent."],
[["Une faille grave, déjà exploitée ailleurs, touche votre passerelle VPN","Une faille moyenne sur un PC sans réseau","Un mot de passe expire demain"],"Faille grave, exploitée par des pirates et visible depuis Internet : les trois critères de l'urgence."],
[["Un poste contacte chaque minute un serveur pirate connu","Un visiteur se trompe de mot de passe Wi-Fi","Une mise à jour attend un redémarrage"],"Ce poste est déjà sous contrôle du pirate. On l'isole tout de suite."],
[["Les sauvegardes viennent d'être supprimées par un compte technique","Le site public est lent","Un employé demande un nouvel accès"],"Supprimer les sauvegardes annonce presque toujours un rançongiciel. Il faut bloquer ce compte immédiatement."],
[["Le compte d'un administrateur parti il y a un mois vient de se connecter","Un PC attend une mise à jour depuis 5 jours","Un visiteur demande le Wi-Fi"],"Ce compte aurait dû être fermé. Quelqu'un d'autre s'en sert, avec tous les droits."],
[["Un fichier inconnu apparaît dans le site public, puis le serveur appelle l'extérieur","Un robot visite le site","Une page renvoie une erreur 404"],"Le fichier inconnu suivi d'un appel vers l'extérieur montre que le site est déjà piraté. Le reste est le bruit normal d'Internet."],
[["Le stockage « dossiers-patients » vient de passer en accès public","Un employé a changé son mot de passe","La facture cloud a baissé de 2 %"],"Des données de santé sont visibles par tout Internet. On referme d'abord, on cherche la cause ensuite."],
[["Trois personnes ont ouvert la même pièce jointe piégée","Un écran ne s'allume plus","Une sauvegarde a pris 4 minutes de plus"],"Il faut isoler ces trois postes avant que l'attaque avance."]
];
