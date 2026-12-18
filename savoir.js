/* Questions, cours, carnet, parcours, conseils, trophées, boutique, aide */

/* [quartier, question, [bonne réponse en premier], explication]. Ne jamais changer l'ordre : la mémoire des joueurs s'en sert. */
const QZ = [
[0,"Qui possède le site « banque.sah.info-client.web » ?",["info-client.web","banque.sah","La banque","On ne peut pas savoir"],"On lit le nom de domaine par la fin."],
[0,"Quel signe trahit le plus souvent un faux message ?",["Il crée une urgence et demande un secret","Il est court","Il arrive le matin","Il contient ton prénom"],"L'urgence sert à t'empêcher de réfléchir."],
[0,"Lequel est le plus solide ?",["cactus-pirogue-bouton-nuage","Tch@d2026","Azerty123!","M0nChien"],"La longueur et le hasard battent les symboles."],
[0,"À quoi sert la double vérification ?",["À bloquer un voleur qui a ton mot de passe","À retenir tes mots de passe","À accélérer la connexion","À chiffrer tes photos"],"Il faut deux preuves différentes."],
[0,"Pourquoi faire les mises à jour ?",["Elles corrigent des failles connues des pirates","Elles ajoutent de la mémoire","Elles effacent les virus","Elles changent le mot de passe"],"Une fois la correction publiée, la faille est connue de tous."],
[0,"Quels sont les trois piliers de la sécurité ?",["Confidentialité, intégrité, disponibilité","Vitesse, prix, qualité","Virus, antivirus, pare-feu","Mot de passe, mail, téléphone"],"Personne ne lit, personne ne modifie, et ça marche quand on en a besoin."],
[1,"Avec un décalage de 3, « B » devient ?",["E","D","F","Y"],"B, puis C, D, E."],
[1,"Pourquoi le code de César est-il faible ?",["Il n'y a que 25 décalages à essayer","Il est trop long","Il utilise des chiffres","Il est secret"],"On les essaie tous en une minute."],
[1,"Combien vaut 00001010 ?",["10","8","12","5"],"8 + 2."],
[1,"Combien de valeurs différentes tient un octet ?",["256","255","8","128"],"De 0 à 255, donc 256."],
[1,"Que vaut 0xFF en décimal ?",["255","256","15","16"],"1111 1111 : tous les bits allumés."],
[1,"Que vaut la lettre C en ASCII si A = 65 ?",["67","66","68","63"],"A 65, B 66, C 67."],
[3,"Quel port pour un site web sécurisé (HTTPS) ?",["443","80","22","53"],"80 est le web non chiffré."],
[3,"À quoi sert le port 22 ?",["À l'administration à distance chiffrée (SSH)","Au mail","Au DNS","Au web"],"On le réserve aux administrateurs."],
[3,"Quelle est la dernière règle d'un bon pare-feu ?",["Bloquer tout le reste","Autoriser tout le reste","Autoriser la nuit","Aucune"],"On n'ouvre que ce qui est utile."],
[3,"Quelle est la taille d'un bloc en /26 ?",["64 adresses","26 adresses","128 adresses","32 adresses"],"2 puissance (32 − 26) = 64."],
[3,"192.168.1.10/24 est voisine directe de ?",["192.168.1.200","192.168.2.10","192.169.1.10","10.0.0.10"],"Les trois premiers nombres doivent être identiques."],
[3,"À quoi sert le DNS ?",["À trouver l'adresse IP d'un nom de site","À chiffrer les pages","À bloquer les virus","À donner le Wi-Fi"],"C'est l'annuaire d'Internet."],
[6,"Vingt échecs puis une connexion réussie, à 3 h. C'est ?",["Un mot de passe probablement deviné","Un employé distrait","Une mise à jour","Normal"],"Le nombre, l'heure et la réussite finale vont ensemble."],
[6,"Pourquoi envoyer une copie des journaux sur un autre serveur ?",["Pour que le pirate ne puisse pas tout effacer","Pour gagner de la place","Pour aller plus vite","Pour les traduire"],"Un pirate efface souvent ses traces sur la machine touchée."],
[6,"Peut-on retrouver un fichier à partir de son empreinte ?",["Non, le calcul est à sens unique","Oui, avec la clé","Oui, avec Base64","Oui, en 24 heures"],"C'est un résumé, pas un coffre."],
[6,"À quoi sert Base64 ?",["À transporter des données sous forme de texte","À cacher un secret","À compresser","À signer"],"Tout le monde peut le décoder."],
[6,"Tu veux écrire un secret à Awa. Quelle clé utilises-tu ?",["La clé publique d'Awa","La clé privée d'Awa","Ta clé privée","Ta clé publique"],"Seule sa clé privée pourra l'ouvrir."],
[6,"Comment un site doit-il garder les mots de passe ?",["Hachés, avec un sel différent pour chacun","En texte simple","En Base64","Chiffrés avec une seule clé"],"Le sel empêche de casser toute la liste d'un coup."],
[8,"Quelle est la première action face à un rançongiciel ?",["Isoler les machines touchées du réseau","Payer","Réinstaller tout de suite","Prévenir la presse"],"On arrête d'abord la propagation."],
[8,"Pourquoi éviter d'éteindre une machine infectée ?",["Sa mémoire contient des preuves","Elle va exploser","Le virus se propage plus vite","Elle coûte cher"],"La mémoire vive s'efface à l'arrêt."],
[8,"Que dit la règle 3-2-1 ?",["3 copies, 2 supports, 1 hors ligne","3 mots de passe, 2 comptes, 1 PC","3 pare-feu, 2 routeurs, 1 switch","3 jours, 2 heures, 1 minute"],"La copie hors ligne ne peut pas être verrouillée à distance."],
[8,"Que veut dire « se déplacer latéralement » ?",["Passer d'une machine à une autre dans le réseau","Changer de pays","Copier un fichier","Changer d'écran"],"C'est ce que la séparation en zones empêche."],
[8,"MITRE ATT&CK, c'est ?",["Un catalogue public des techniques d'attaque","Un virus","Un pare-feu","Une école"],"Les défenseurs s'en servent pour mesurer ce qu'ils détectent."],
[8,"Après un incident, quel est le plus utile ?",["Écrire les causes et les corriger","Chercher un coupable","Oublier","Changer de logo"],"Sinon la même porte reste ouverte."],
[9,"Où placer un site web public ?",["Dans la DMZ","Avec les données sensibles","Sur le Wi-Fi invité","Dans les bureaux"],"Visible d'Internet, mais séparé du reste."],
[9,"Le moindre privilège, c'est ?",["Donner seulement les droits nécessaires","Donner les droits au plus ancien","Refuser tout","Un compte pour tous"],"Un compte volé fait alors peu de dégâts."],
[9,"Quelle alerte traiter d'abord ?",["Une attaque réussie sur un serveur critique","Une attaque bloquée","Un PC de test lent","Une imprimante en panne"],"Dégâts possibles × probabilité."],
[9,"Que veut dire « zéro confiance » ?",["Vérifier chaque accès, même depuis l'intérieur","Ne croire personne au bureau","Couper Internet","Interdire les téléphones"],"Être dans le réseau ne suffit plus."],
[9,"Un « faux positif », c'est ?",["Une alerte qui se déclenche sans vraie attaque","Une attaque ratée","Un virus caché","Un mauvais mot de passe"],"Trop de faux positifs fatiguent l'équipe."],
[9,"Avec quoi calcule-t-on un risque ?",["La probabilité et l'impact","Le prix et la taille","L'heure et le lieu","Le nombre de PC"],"C'est la base de toute décision de sécurité."],
/* --- suite --- */
[0,"Un ami t'écrit « clique vite, c'est toi sur cette vidéo ? ». Que fais-tu ?",["Je lui demande par un autre moyen s'il a envoyé ça","J'ouvre, c'est un ami","J'ouvre en navigation privée","Je transfère à mes contacts"],"Son compte est peut-être volé. On vérifie par un appel ou de vive voix."],
[0,"Où garder des dizaines de mots de passe différents ?",["Dans un gestionnaire de mots de passe","Dans un fichier sur le bureau","Dans les brouillons de mail","Sur un papier collé à l'écran"],"Il les chiffre tous derrière un seul mot de passe fort."],
[0,"Tu as tapé ton mot de passe sur un faux site. Première chose à faire ?",["Le changer tout de suite, depuis le vrai site","Attendre de voir","Éteindre le téléphone","Supprimer le message"],"Chaque minute compte. Ensuite, active la double vérification et préviens le service informatique."],
[0,"Quelle pièce jointe est la plus risquée ?",["facture.docm, qui demande d'activer les macros","Une photo attendue d'un collègue","Le programme d'un concert en PDF","Les horaires demandés à ton école"],"Une macro est un petit programme. Un document qui insiste pour l'activer est suspect."],
[0,"Sur le Wi-Fi gratuit d'un café, quelle habitude garder ?",["Vérifier le HTTPS et éviter les opérations sensibles","Désactiver le verrouillage","Partager son écran","Aucune, c'est sans risque"],"Sur un Wi-Fi ouvert, d'autres peuvent voir le trafic non chiffré."],
[0,"Que veut dire « ingénierie sociale » ?",["Manipuler une personne pour obtenir un accès","Construire un réseau social","Programmer un robot","Réparer un serveur"],"Le pirate attaque la confiance, pas la machine."],
[1,"Quel chiffrement protège aujourd'hui la plupart des données ?",["AES","César","Base64","Morse"],"AES est public, étudié depuis des années, et toujours solide."],
[1,"Combien vaut 10000001 ?",["129","128","130","65"],"128 + 1."],
[1,"Comment s'écrit 1010 en hexadécimal ?",["A","10","F","C"],"1010 vaut 10, et 10 s'écrit A."],
[1,"Combien de bits dans un octet ?",["8","4","16","10"],"Huit bits : de 0 à 255."],
[1,"Ajouter un bit à une clé solide, qu'est-ce que ça change ?",["Deux fois plus d'essais pour la deviner","Rien","Un essai de plus","Dix essais de plus"],"Chaque bit double le nombre de clés possibles."],
[1,"Que garantit le cadenas du navigateur ?",["La connexion avec ce site est chiffrée","Le site est honnête","Le site n'a aucune faille","Le site appartient à l'État"],"Un faux site peut aussi avoir un cadenas. Il faut lire l'adresse."],
[2,"Quelle commande affiche le dossier où tu te trouves ?",["pwd","cd","ls","whoami"],"pwd : « print working directory »."],
[2,"Quelle commande montre aussi les fichiers cachés ?",["ls -a","ls -h","cd -a","cat -a"],"Sous Linux, un fichier caché commence par un point."],
[2,"À quoi sert sudo ?",["À lancer une commande avec les droits administrateur","À supprimer un fichier","À changer de dossier","À se déconnecter"],"On l'utilise seulement quand c'est nécessaire."],
[2,"Que signifie r dans rwx ?",["Lire","Écrire","Exécuter","Renommer"],"r pour « read », w pour « write », x pour « execute »."],
[2,"Que veut dire chmod 600 sur un fichier ?",["Seul le propriétaire lit et écrit","Tout le monde lit","Le groupe exécute","Personne ne lit"],"6 pour le propriétaire, 0 pour le groupe, 0 pour les autres."],
[2,"Où Linux range-t-il la plupart des journaux ?",["/var/log","/home","/bin","/tmp"],"C'est le premier endroit où regarder après un problème."],
[2,"Que fait grep ?",["Il cherche un texte dans des lignes","Il copie un fichier","Il ferme un programme","Il crée un dossier"],"grep \"Failed\" auth.log garde les lignes qui contiennent Failed."],
[2,"Que fait le signe | entre deux commandes ?",["Il envoie le résultat de la première à la seconde","Il les sépare sans lien","Il supprime le résultat","Il lance la seconde avant"],"On l'appelle un « tube »."],
[2,"Pourquoi ne pas travailler tout le temps en root ?",["Une erreur ou un programme piégé aurait tous les droits","C'est plus lent","root n'a pas Internet","C'est payant"],"Avec un compte normal, les dégâts restent limités."],
[2,"Quelle commande suit un journal en direct ?",["tail -f","head","cat","touch"],"-f pour « follow », suivre."],
[2,"Que vaut rwxr-xr-x en chiffres ?",["755","777","644","750"],"7 = 4 + 2 + 1 et 5 = 4 + 1."],
[2,"Qui doit pouvoir lire une clé SSH privée ?",["Son propriétaire seulement","Tout le groupe","Tout le monde","Le fournisseur d'accès"],"On la met en 600. SSH refuse une clé trop ouverte."],
[3,"Quel appareil relie deux réseaux différents ?",["Un routeur","Un switch","Une imprimante","Un câble"],"Le switch relie les machines d'un même réseau."],
[3,"TCP ou UDP : lequel vérifie que tout est bien arrivé ?",["TCP","UDP","Les deux","Aucun"],"UDP va plus vite mais ne vérifie pas."],
[3,"Combien de machines peut-on adresser dans un /24 ?",["254","256","255","24"],"256 adresses, moins celle du réseau et celle de diffusion."],
[3,"192.168.1.10, c'est une adresse…",["Privée, pour un réseau local","Publique, unique au monde","De diffusion","IPv6"],"Les adresses en 10., 172.16 à 172.31 et 192.168. sont privées."],
[3,"Quel port utilise le DNS ?",["53","25","443","110"],"25 et 110 servent au mail."],
[3,"Que fait le DHCP ?",["Il donne une adresse IP automatiquement","Il chiffre le Wi-Fi","Il filtre les virus","Il traduit les noms de sites"],"C'est lui qui répond quand ton téléphone rejoint un Wi-Fi."],
[4,"Que donne len(\"port\") ?",["4","port","5","Une erreur"],"len compte les lettres : p, o, r, t."],
[4,"Quelles valeurs donne range(3) ?",["0, 1, 2","1, 2, 3","0, 1, 2, 3","3"],"On commence à zéro et on s'arrête avant 3."],
[4,"Quelle différence entre = et == ?",["= range une valeur, == compare","Aucune","== range une valeur, = compare","= est réservé au texte"],"Les confondre est l'erreur la plus fréquente."],
[4,"Comment Python sait-il quelles lignes sont dans la boucle ?",["Par leur décalage vers la droite","Par des accolades","Par leur couleur","Par un point final"],"Quatre espaces, c'est l'habitude."],
[4,"Que donne \"a,b,c\".split(\",\") ?",["Une liste : a, b, c","Le texte abc","3","Une erreur"],"split découpe un texte et rend une liste."],
[4,"Quel type associe un nom à un nombre d'échecs ?",["Un dictionnaire","Une chaîne","Un booléen","Un commentaire"],"compte[\"awa\"] = 3."],
[4,"À quoi sert une fonction ?",["À réutiliser un morceau de code sous un nom","À ralentir le programme","À cacher un fichier","À dessiner"],"On l'écrit une fois, on l'appelle autant qu'on veut."],
[4,"Pourquoi ne pas écrire un mot de passe dans un script ?",["Quiconque lit le script l'obtient","Le script devient lent","Python l'interdit","Il s'affiche mal"],"On le range dans une variable d'environnement ou un coffre."],
[4,"Que fait try / except ?",["Il gère une erreur sans arrêter le programme","Il répète une boucle","Il supprime un fichier","Il importe un module"],"Utile quand un fichier manque ou qu'un réseau ne répond pas."],
[4,"Que fait # au début d'une ligne Python ?",["La ligne devient un commentaire","La ligne est répétée","La ligne s'affiche en gras","La ligne est chiffrée"],"Python l'ignore. Les humains, non."],
[4,"Que vaut 17 % 5 ?",["2","3","3.4","85"],"C'est le reste de la division : 17 = 3 × 5 + 2."],
[4,"Que donne int(\"42\") + 1 ?",["43","421","42","Une erreur"],"int transforme le texte en nombre."],
[5,"Quelle est la meilleure défense contre l'injection SQL ?",["Les requêtes préparées","Un mot de passe long","Un site plus rapide","Un autre navigateur"],"La commande et les données ne se mélangent plus."],
[5,"Un site affiche un commentaire sans le protéger. Quel risque ?",["Du code s'exécute chez les visiteurs (XSS)","La base se vide toute seule","Le site ralentit","Aucun"],"On échappe toujours le texte avant de l'afficher."],
[5,"Où vérifier ce que l'utilisateur envoie ?",["Sur le serveur, toujours","Seulement dans le navigateur","Nulle part","Dans la base, une fois par an"],"On peut contourner le navigateur. Le serveur a le dernier mot."],
[5,"À quoi sert HttpOnly sur un cookie ?",["À empêcher JavaScript de le lire","À l'afficher en gras","À le rendre éternel","À le partager"],"Un script piégé ne peut plus voler la session."],
[5,"Avec quoi protéger les mots de passe des clients ?",["bcrypt ou Argon2","Base64","Rien, la base est privée","Un tableur"],"Ces calculs sont lents exprès, pour décourager les essais en masse."],
[5,"L'OWASP Top 10, c'est ?",["Une liste des grands risques des sites web","Un classement de sites","Un antivirus","Un langage"],"Une bonne feuille de route pour vérifier un site."],
[5,"En changeant le numéro dans l'adresse, un client voit la facture d'un autre. Que manque-t-il ?",["Un contrôle d'accès côté serveur","Un mot de passe plus long","Un certificat","Une sauvegarde"],"Être connecté ne donne pas le droit de tout voir."],
[5,"Pourquoi cacher les erreurs détaillées aux visiteurs ?",["Elles donnent des indices sur le système","Elles sont laides","Elles ralentissent le site","Elles coûtent cher"],"On les garde dans les journaux, pas à l'écran."],
[5,"Une attaque CSRF, c'est ?",["Faire agir ton navigateur connecté à ton insu","Deviner un mot de passe","Couper le réseau","Voler un ordinateur"],"Un jeton secret par formulaire et des cookies SameSite l'empêchent."],
[5,"Que faire d'une photo envoyée par un client ?",["La vérifier, la renommer, la ranger hors du site","L'exécuter","Garder son nom d'origine","La publier aussitôt"],"Le visiteur ne doit choisir ni le nom ni l'emplacement."],
[5,"Que fait HTTPS ?",["Il chiffre l'échange et prouve l'identité du site","Il bloque les virus","Il accélère la base","Il remplace les mots de passe"],"Il protège le trajet, pas le site lui-même."],
[5,"Une bibliothèque de ton site a une faille connue. Que fais-tu ?",["Je la mets à jour, puis je teste le site","Je la garde, elle marche","Je change de couleur","Je coupe les journaux"],"Les pirates lisent les mêmes annonces que toi."],
[6,"Pourquoi toutes les machines doivent-elles être à la même heure ?",["Pour remettre les événements dans l'ordre","Pour économiser du courant","Pour aller plus vite","Pour les mises à jour"],"Une enquête commence par une chronologie."],
[6,"À quoi sert un SIEM ?",["À rassembler les journaux et déclencher des alertes","À chiffrer les disques","À envoyer des mails","À gérer la paie"],"Il relie des indices venus de plusieurs machines."],
[6,"Quel calcul d'empreinte choisir aujourd'hui ?",["SHA-256","MD5","SHA-1","CRC32"],"MD5 et SHA-1 sont cassés : on peut fabriquer deux fichiers avec la même empreinte."],
[6,"Que prouve une signature numérique ?",["L'auteur et l'absence de modification","Que le message est secret","L'âge de l'auteur","Que le fichier est petit"],"Signer n'est pas chiffrer."],
[6,"Quelle connexion est la plus suspecte ?",["Depuis un pays inhabituel à 3 h du matin","Depuis le bureau à 9 h","Après une seule faute de frappe","Depuis l'ordinateur habituel"],"C'est l'écart avec l'habitude qui compte."],
[6,"Pourquoi noter qui a eu une preuve, et quand ?",["Pour montrer qu'elle n'a pas été modifiée","Pour faire joli","Pour la vendre","Pour l'effacer"],"On parle de « chaîne de conservation »."],
[7,"Dans le cloud, qui protège tes données et tes accès ?",["Toi, le client","Le fournisseur seulement","Personne","Le fabricant du téléphone"],"C'est vrai quel que soit le service loué."],
[7,"Qui remplace un disque en panne dans le centre du fournisseur ?",["Le fournisseur","Toi","Ton voisin","L'État"],"Le matériel est toujours de son côté."],
[7,"IaaS, c'est louer…",["Des machines et du réseau","Un logiciel prêt à l'emploi","Un employé","Un bâtiment entier"],"Tu installes et protèges tout ce qui est dedans."],
[7,"SaaS, c'est utiliser…",["Un logiciel en ligne prêt à l'emploi","Un serveur vide","Un câble","Un pare-feu matériel"],"Une messagerie en ligne, par exemple."],
[7,"Quelle erreur cloud est très fréquente ?",["Un stockage laissé public","Un nom trop long","Trop de sauvegardes","Un écran trop petit"],"Un seul réglage, et tout Internet peut lire."],
[7,"Comment traiter le compte principal du cloud ?",["Double vérification, et presque jamais utilisé","On l'utilise tous les jours","On le partage avec l'équipe","Avec un mot de passe court"],"Il peut tout faire, donc tout casser."],
[7,"Une clé d'accès a fuité sur GitHub. Première action ?",["La désactiver et en créer une autre","Supprimer le fichier et oublier","Attendre la facture","Renommer le projet"],"L'ancienne version reste dans l'historique. Seule la désactivation protège."],
[7,"Que veut dire 0.0.0.0/0 dans une règle de pare-feu ?",["Tout Internet","Personne","Ton réseau local","Un seul pays"],"À réserver aux services vraiment publics."],
[7,"Pourquoi sauvegarder dans une autre région ?",["Pour survivre à la panne d'un centre entier","Pour payer plus","Pour aller plus vite","Pour cacher les données"],"Incendie, inondation, coupure : cela arrive."],
[7,"Un conteneur, c'est ?",["Un programme emballé avec ce qu'il lui faut","Une machine physique","Un disque dur","Un mot de passe"],"Il tourne pareil partout, mais il faut aussi le mettre à jour."],
[7,"À quoi sert un rôle IAM ?",["À donner des droits précis pour une tâche","À donner tous les droits","À remplacer les sauvegardes","À décorer le compte"],"On l'enfile, on travaille, on le rend."],
[7,"Comment savoir qui a fait quoi dans un compte cloud ?",["Avec les journaux d'activité, s'ils sont activés","C'est impossible","En demandant au hasard","Avec la facture"],"On les active dès le premier jour."],
[8,"Quand coûte-t-il le moins cher d'arrêter une attaque ?",["Au début, dès le faux mail","Après la rançon","Le lendemain","C'est pareil"],"À chaque étape, les dégâts grandissent."],
[8,"Qu'est-ce qu'un indicateur de compromission ?",["Une trace connue d'une attaque, comme une adresse","Un mot de passe","Une sauvegarde","Un diplôme"],"On le partage entre équipes pour chercher la même attaque ailleurs."],
[8,"Comment savoir si une sauvegarde est bonne ?",["En la restaurant pour de vrai","En regardant son nom","En la pesant","On ne peut pas"],"Une sauvegarde jamais testée est un espoir, pas une sauvegarde."],
[8,"Le RTO, c'est ?",["Le temps maximal avant de repartir","Le nombre de virus","Le prix du serveur","Le nom d'un pare-feu"],"Combien de temps peut-on rester arrêté ?"],
[8,"Le RPO, c'est ?",["Ce qu'on accepte de perdre de données, en temps","Le nombre d'ordinateurs","Le port du DNS","Un type de virus"],"Une sauvegarde par nuit : jusqu'à 24 h de travail perdues."],
[8,"Pendant une crise, qui parle aux journalistes ?",["La personne désignée à l'avance","Chacun comme il veut","Le pirate","Le stagiaire"],"Une seule voix, des faits vérifiés."],
[9,"Que veut dire « défense en profondeur » ?",["Plusieurs protections différentes à la suite","Un seul très gros pare-feu","Des serveurs sous terre","Un mot de passe profond"],"Si une protection cède, la suivante tient."],
[9,"Qu'est-ce qu'un test d'intrusion ?",["Une attaque autorisée par écrit pour trouver les failles","Une attaque sans prévenir","Une panne","Un examen scolaire"],"Sans accord écrit, c'est un délit dans la plupart des pays."],
[9,"Tu remarques une faille sur le site d'une entreprise. Que fais-tu ?",["Je la signale en privé, sans l'exploiter","Je la publie tout de suite","Je la vends","J'entre pour vérifier les données"],"C'est la divulgation responsable."],
[9,"De quoi parle la norme ISO 27001 ?",["De la gestion de la sécurité dans une organisation","De la fabrication des câbles","Du dessin des logos","Du langage Python"],"Elle demande de connaître ses risques et de les suivre."],
[9,"À quoi sert un VLAN invités ?",["À donner Internet sans accès au réseau interne","À accélérer la base","À imprimer","À remplacer le pare-feu"],"Le visiteur navigue, et ne voit rien d'autre."],
[9,"Que fait une « équipe bleue » ?",["Elle défend et détecte","Elle attaque pour tester","Elle vend","Elle décore"],"L'équipe rouge attaque pour l'entraîner."]
];

/* ---------- cours : # titre de partie ; ` code ; - liste ; > à retenir ; reste = paragraphe ---------- */
const COURS = [
["Se protéger au quotidien", `
# Pourquoi on t'attaque
Beaucoup de gens pensent : « Je ne suis pas important, personne ne va me pirater. » C'est faux. La plupart des attaques ne visent personne en particulier. Un pirate envoie le même piège à des milliers de gens et attend que quelques-uns mordent.
Ton compte a de la valeur même s'il est vide. Il sert à piéger tes contacts, à demander de l'argent en ton nom, ou à ouvrir d'autres comptes.
# Les trois piliers
Toute la cybersécurité tient en trois mots. Prenons les notes d'une école.
- Confidentialité : seules les bonnes personnes lisent les notes.
- Intégrité : personne ne peut changer un 8 en 18.
- Disponibilité : le jour du conseil de classe, le fichier s'ouvre.
Chaque attaque casse au moins un de ces piliers. Chaque protection en défend au moins un.
# Lire une adresse
L'adresse d'un site se lit en deux temps. D'abord, va jusqu'à la première barre « / » après le nom. Ensuite, lis de droite à gauche.
\`https://compte.banque.sah/code
  propriétaire : banque.sah

https://banque.sah.client-info.web/code
  propriétaire : client-info.web\`
Dans le deuxième cas, « banque.sah » n'est qu'un décor placé devant. N'importe qui peut l'écrire.
> Le cadenas dit que la liaison est chiffrée. Il ne dit pas que le site est honnête.
# Les autres formes du piège
- Par SMS : un faux colis, une fausse amende, un faux gain.
- Par téléphone : un faux technicien qui te demande un code.
- La fraude au président : un faux patron exige un virement urgent et secret.
- Le faux fournisseur : « notre numéro de compte a changé ».
La défense est toujours la même : on arrête tout, et on vérifie par un autre chemin, avec un numéro qu'on connaissait déjà.
# Compter la force d'un mot de passe
Imaginons une machine qui essaie 10 milliards de mots de passe par seconde sur une liste volée et mal protégée.
\`8 lettres minuscules  environ 21 secondes
4 mots au hasard  environ 4 jours
5 mots au hasard  environ 90 ans
6 mots au hasard  environ 700 000 ans\`
Les mots sont tirés au sort dans une liste de 7 776 mots, comme avec des dés.
Quatre mots suffisent pour un site ordinaire, qui ralentit les essais. Pour ton mail et ton gestionnaire de mots de passe, prends-en cinq ou six.
# La double vérification
Elle ajoute une deuxième preuve : quelque chose que tu possèdes. Du moins bon au meilleur :
- Le code par SMS : mieux que rien, mais un numéro de téléphone peut être détourné.
- L'application de codes : bien meilleure, elle marche même sans réseau.
- La clé de sécurité ou la clé d'accès du téléphone : la plus solide, elle refuse de fonctionner sur un faux site.
Garde tes codes de secours sur papier. Sans eux, perdre ton téléphone peut te fermer ton propre compte.
# Si tu t'es fait avoir
Cela arrive aux meilleurs. Ce qui compte, c'est la vitesse.
- Change le mot de passe depuis le vrai site.
- Déconnecte tous les appareils depuis les réglages du compte.
- Active la double vérification.
- Si de l'argent est en jeu, appelle la banque ou l'opérateur tout de suite.
- Préviens tes contacts et le service informatique. Le dire vite protège les autres.
> Urgence, secret, adresse bizarre : deux signaux sur trois, et tu raccroches.
`],
["Binaire, chiffrement et empreintes", `
# Les bits et les octets
Un ordinateur ne connaît que deux états : 0 et 1. Huit bits forment un octet, qui va de 0 à 255. Chaque position vaut le double de celle de droite.
\`128  64  32  16   8   4   2   1\`
Pour écrire 77 en binaire, on pose la plus grande valeur possible, puis on continue avec le reste.
\`77 - 64 = 13    on allume 64
13 -  8 =  5    on allume 8
 5 -  4 =  1    on allume 4
 1 -  1 =  0    on allume 1

résultat : 0100 1101\`
# L'hexadécimal
Lire huit chiffres est pénible. On coupe donc l'octet en deux groupes de 4 bits, et chaque groupe devient un signe de 0 à F.
\`0100 1101
  4    D      donc 77 = 0x4D\`
Tu le verras partout : adresses MAC, couleurs, empreintes de fichiers.
# Du nombre à la lettre
Une table dit quel nombre correspond à quelle lettre. ASCII couvre l'anglais : A vaut 65, a vaut 97. Aujourd'hui on utilise UTF-8, qui ajoute toutes les langues. La lettre « é » y occupe deux octets.
# Chiffrer avec une seule clé
Dans le chiffrement symétrique, la même clé ferme et ouvre. AES est le plus utilisé : il protège ton Wi-Fi, ton téléphone et tes disques. Il est rapide et solide.
Il reste un problème : comment donner la clé à l'autre sans qu'un espion la voie ?
# Chiffrer avec deux clés
Le chiffrement asymétrique répond à cette question. Chaque personne a deux clés liées entre elles.
- La clé publique se donne à tout le monde. Elle ferme.
- La clé privée ne quitte jamais son propriétaire. Elle ouvre.
C'est plus lent. On s'en sert donc pour se mettre d'accord sur une clé AES, puis AES fait tout le travail. C'est exactement ce qui se passe avec HTTPS.
- D'abord, le site montre son certificat, signé par une autorité reconnue.
- Ensuite, les deux se mettent d'accord sur une clé secrète.
- Enfin, tout l'échange est chiffré, le plus souvent avec AES.
# Les empreintes
Une fonction de hachage résume n'importe quel fichier en une suite de taille fixe. Elle a trois qualités : le même fichier donne toujours la même empreinte, un signe changé la bouleverse, et on ne peut pas revenir en arrière.
On s'en sert pour vérifier un téléchargement, et pour garder des mots de passe sans les connaître. Dans ce deuxième cas, on ajoute un sel : une donnée au hasard, différente pour chaque compte. Deux personnes qui ont le même mot de passe ont alors deux empreintes différentes.
# Encoder, chiffrer, hacher
\`Encoder   Base64     tout le monde relit
Chiffrer  AES        relit qui a la clé
Hacher    SHA-256    personne ne relit\`
Confondre les trois est une erreur classique. Un mot de passe « protégé » en Base64 n'est pas protégé du tout.
> N'invente jamais ton propre chiffrement. Utilise les méthodes publiques, testées par des milliers d'experts.
`],
["Linux pour les défenseurs", `
# Pourquoi Linux
Une grande partie des serveurs d'Internet tourne sous Linux. Il est gratuit, ouvert, et tout peut se faire au clavier, donc s'automatiser. Un défenseur qui ne sait pas s'en servir travaille les yeux fermés.
# L'arbre des dossiers
Tout part d'un seul point, la racine, écrite « / ».
\`/home      dossiers des utilisateurs
/etc       fichiers de réglages
/var/log   journaux
/tmp       fichiers provisoires, ouvert à tous
/root      dossier de l'administrateur\`
Un chemin absolu part de la racine : /var/log/auth.log. Un chemin relatif part de l'endroit où tu es : log/auth.log. Deux raccourcis utiles : « . » est le dossier actuel, « .. » est celui du dessus.
# Lire et chercher
\`cat notes.txt  tout le fichier
less auth.log  page par page, q pour sortir
tail -n 20 auth.log  les 20 dernières lignes
tail -f auth.log  la suite en direct
grep "Failed" auth.log  les lignes avec Failed\`
Avec le tube |, on enchaîne. Cette ligne montre les adresses qui échouent le plus :
\`grep "Failed password" auth.log |
  grep -oE "([0-9]+\\.){3}[0-9]+" |
  sort | uniq -c | sort -nr | head\`
On garde les échecs, on extrait les adresses, on trie, on compte, on classe, on montre les premières. Chaque commande fait une seule chose, et la fait bien.
# Les droits
Chaque fichier a un propriétaire, un groupe, et trois séries de droits.
\`-rw-r-----  1 awa compta  812  paie.csv
 rw-  awa lit et écrit
 r--  le groupe compta lit
 ---  les autres : rien\`
Avec les chiffres : 4 pour lire, 2 pour écrire, 1 pour exécuter. Les réglages les plus courants : 644 pour un fichier ordinaire, 600 pour un secret, 755 pour un programme ou un dossier public, 700 pour un dossier privé.
# root et sudo
root peut tout faire, même détruire le système. On travaille donc avec un compte normal, et on ajoute sudo devant une commande précise quand il le faut. Chaque usage de sudo est noté dans les journaux.
# Programmes et services
\`ps aux                 programmes en cours
systemctl status ssh   état d'un service
ss -tuln               ports en écoute\`
Prends l'habitude de connaître l'état normal de ta machine. C'est comme cela qu'on remarque l'anormal.
# Durcir un serveur
Voici la liste qu'un professionnel suit sur une machine neuve.
- Mettre à jour : sudo apt update, puis sudo apt upgrade.
- Créer un compte à ton nom, et interdire la connexion directe de root.
- Se connecter en SSH avec une clé, pas avec un mot de passe.
- Fermer tous les ports, puis ouvrir seulement les utiles, avec ufw par exemple.
- Bloquer les essais répétés, avec fail2ban par exemple.
- Envoyer une copie des journaux vers une autre machine.
- Supprimer les services et les comptes inutiles.
> Un service arrêté ne peut pas être attaqué. Moins il y a de portes, moins il y a de serrures à surveiller.
`],
["Comprendre et défendre un réseau", `
# Les couches
On décrit un réseau en couches : chacune rend un service à celle du dessus. Le modèle OSI en compte sept.
\`7 Application    ce que tu utilises (web, mail)
6 Présentation   format, chiffrement
5 Session        ouverture du dialogue
4 Transport      TCP, UDP, ports
3 Réseau         adresses IP, routeurs
2 Liaison        adresses MAC, switchs
1 Physique       câbles, ondes\`
Quand une panne arrive, on remonte depuis le bas : le câble, puis la liaison, puis l'adresse, puis le port, puis l'application.
# Deux sortes d'adresses
L'adresse MAC est gravée dans la carte réseau et sert dans le quartier. L'adresse IP est donnée par le réseau et sert à traverser le monde. Certaines adresses IP sont privées et ne sortent jamais sur Internet.
\`10.0.0.0      à 10.255.255.255
172.16.0.0    à 172.31.255.255
192.168.0.0   à 192.168.255.255\`
# Découper un réseau
Prenons 192.168.10.70/26.
- Il reste 32 − 26 = 6 bits pour les machines, donc des blocs de 64 adresses.
- Les blocs commencent à 0, 64, 128 et 192. L'adresse .70 est dans le bloc 64.
- Adresse du réseau : .64. Adresse de diffusion : .127.
- Machines utilisables : de .65 à .126, soit 62.
Refais ce calcul jusqu'à ce qu'il devienne automatique. Il revient à chaque examen et à chaque entretien.
# Ports et connexions
Une adresse IP mène à une machine, un port mène à un service. Pour ouvrir une connexion TCP, les deux machines se saluent en trois temps.
\`SYN  Le client : je veux parler.
SYN-ACK  Le serveur : d'accord, tu m'entends ?
ACK  Le client : oui, on commence.\`
UDP ne salue pas et ne vérifie rien. Il est donc rapide, parfait pour la voix et la vidéo.
# DNS et DHCP
Le DHCP donne une adresse à chaque nouvelle machine, en quatre messages : Discover, Offer, Request, Acknowledge. Le DNS traduit un nom en adresse IP. Les deux sont discrets et vitaux : celui qui les contrôle envoie tout le monde où il veut.
# Le pare-feu
Il lit les règles de haut en bas et s'arrête à la première qui correspond. L'ordre compte donc autant que les règles.
\`1 autoriser  tous       vers web   443
2 autoriser  10.0.5.0/24 vers tous  22
3 bloquer    tous       vers tous  tous\`
Un pare-feu « à états » se souvient des conversations ouvertes : il laisse revenir la réponse à une demande que tu as faite, sans règle supplémentaire.
# VLAN, NAT et VPN
- Un VLAN sépare un même switch en plusieurs réseaux qui ne se voient pas.
- Le NAT permet à tout un réseau privé de sortir avec une seule adresse publique.
- Un VPN crée un tunnel chiffré vers un réseau distant.
# Le Wi-Fi
Utilise WPA3, ou WPA2 avec un mot de passe long. WEP et les réseaux ouverts sont à éviter. Mets les visiteurs sur un réseau à part.
> Bloque tout, puis ouvre seulement ce qui sert. Un bon réseau se décrit en quelques règles qu'on peut expliquer.
`],
["Python pour automatiser la défense", `
# Pourquoi Python
Une machine peut lire trois mille lignes de journal en une seconde. Python se lit presque comme du français, et il est déjà installé sur la plupart des Linux. C'est l'outil de tous les jours d'une équipe de sécurité.
# Les variables et leurs types
\`echecs = 3               nombre entier
taux = 0.25              nombre à virgule
nom = "karim"            texte
bloque = True            vrai ou faux\`
Le type compte : "7" + "3" donne "73", alors que 7 + 3 donne 10. int("7") transforme un texte en nombre, str(7) fait l'inverse.
# Décider
\`if echecs >= 10:
    print("Bloquer")
elif echecs >= 5:
    print("Surveiller")
else:
    print("Normal")\`
Python lit de haut en bas et s'arrête à la première condition vraie. Mets donc la plus stricte en premier.
# Répéter
\`for port in [22, 80, 443]:
    print("Je vérifie le port", port)\`
La boucle while, elle, tourne tant qu'une condition reste vraie. Vérifie toujours que cette condition peut devenir fausse, sinon le programme ne s'arrête jamais.
# Ranger les données
Une liste garde un ordre. Un dictionnaire associe un nom à une valeur. Un ensemble enlève les doublons.
\`suspects = ["karim", "admin2"]
compte = {"karim": 37, "awa": 1}
adresses = {"10.0.0.1", "10.0.0.9"}

suspects[0]       karim
compte["awa"]     1
len(adresses)     2\`
# Un vrai outil en onze lignes
Ce script compte les échecs de connexion par adresse, puis affiche celles qui insistent.
\`compte = {}
with open("auth.log") as fichier:
    for ligne in fichier:
        if "Failed password" in ligne:
            m = ligne.split()
            ip = m[m.index("from") + 1]
            n = compte.get(ip, 0)
            compte[ip] = n + 1

for ip, n in compte.items():
    if n >= 5:
        print(ip, n, "échecs")\`
Lis-le à voix haute. On prépare un dictionnaire vide. On ouvre le journal, qui se refermera tout seul grâce à with. Pour chaque ligne d'échec, on découpe les mots et on prend celui qui suit « from » : c'est l'adresse. On ajoute 1 à son compteur. À la fin, on montre les adresses qui en comptent 5 ou plus.
# Les fonctions
\`def niveau(echecs):
    if echecs >= 10:
        return "grave"
    return "normal"

print(niveau(37))\`
Une fonction porte un nom clair et fait une seule chose. Ton script devient lisible, et tu peux tester chaque morceau.
# Les bonnes habitudes
- Aucun mot de passe dans le code. On le lit avec os.environ.
- On prévoit les erreurs : un fichier absent, un réseau coupé.
- On garde l'historique avec git, pour pouvoir revenir en arrière.
- On explique le pourquoi dans les commentaires, pas le comment.
- On teste d'abord sur une copie des données.
> Commence petit : un script de dix lignes utilisé chaque jour vaut mieux qu'un grand projet jamais fini.
`],
["Protéger un site web", `
# Comment marche un site
Ton navigateur est le client. Il envoie une demande au serveur, qui interroge souvent une base de données, puis renvoie une page.
\`GET /produits  je veux lire
POST /commande  j'envoie des données\`
Le serveur répond par un numéro.
\`200  tout va bien
301  page déplacée
403  accès refusé
404  page introuvable
500  erreur du serveur\`
Retiens un point : tout ce qui vient du client peut être fabriqué. Le formulaire, l'adresse, les cookies, même le nom du navigateur.
# La règle d'or
On vérifie côté serveur, toujours. Le contrôle dans le navigateur aide l'utilisateur honnête, mais il se contourne en quelques secondes. Et on décrit ce qui est permis plutôt que ce qui est interdit : « un nombre de 1 à 120 » est plus sûr que « pas de symboles ».
# L'injection
Elle arrive quand les données du visiteur se mélangent à une commande. La réparation est simple et définitive : la requête préparée.
\`# dangereux : texte et commande mêlés
sql = "... WHERE nom = '" + nom + "'"

# sûr : la base reçoit deux choses
sql = "... WHERE nom = ?"
base.execute(sql, (nom,))\`
# Le XSS
Un visiteur écrit un commentaire qui contient du code. Si le site l'affiche tel quel, ce code s'exécute chez tous les autres. On échappe donc chaque texte avant de l'afficher : le signe < devient &lt; et le navigateur affiche un texte au lieu d'obéir. Les outils modernes le font souvent tout seuls, à condition de ne pas les contourner.
L'en-tête Content-Security-Policy ajoute une deuxième barrière : il dit quels scripts la page accepte.
# Le contrôle d'accès
C'est le premier risque du classement OWASP depuis 2021. Deux questions différentes se posent à chaque demande.
- Qui es-tu ? C'est l'authentification.
- As-tu le droit de voir ceci ? C'est l'autorisation.
Beaucoup de sites posent la première et oublient la seconde. Pour chaque page qui montre une donnée, vérifie qu'elle appartient à la personne connectée.
# Les sessions
Après la connexion, un cookie prouve qui tu es. Il faut le protéger comme une clé.
\`HttpOnly   JavaScript ne peut pas le lire
Secure     il voyage seulement en HTTPS
SameSite   les autres sites ne l'envoient pas\`
Contre le CSRF, où un site piégé fait agir ton navigateur à ta place, on ajoute un jeton secret dans chaque formulaire.
# Les mots de passe
Jamais en clair, jamais en Base64, jamais avec un simple SHA-256. On utilise bcrypt ou Argon2, qui sont lents exprès et ajoutent un sel. Et on limite le nombre d'essais.
# Avant la mise en ligne
- HTTPS partout, et mode debug coupé.
- Erreurs détaillées dans les journaux, pas à l'écran.
- Comptes d'origine supprimés, administration fermée au public.
- Bibliothèques à jour, secrets hors du code.
- Sauvegarde faite et restauration testée.
> Trois questions pour chaque champ : qui l'envoie, est-ce vérifié sur le serveur, et où va-t-il s'afficher ?
`],
["Lire les traces et prouver", `
# D'où viennent les journaux
- Le système : connexions, comptes créés, services arrêtés.
- Le réseau : pare-feu, DNS, VPN.
- Les applications : site web, base de données, messagerie.
- La sécurité : antivirus, contrôle d'accès.
Un journal utile répond à quatre questions : quand, qui, quoi, d'où.
# Lire une ligne
\`Dec 17 02:11:58 banque sshd[812]:
  Failed password for karim
  from 203.0.113.8 port 52144\`
- Quand : le 17 décembre, à 2 h 11.
- Où : la machine nommée « banque », service sshd.
- Quoi : un mot de passe refusé pour le compte karim.
- D'où : l'adresse 203.0.113.8.
Une ligne seule ne prouve rien. C'est la suite des lignes qui raconte une histoire.
# Les motifs à connaître
\`Devinette     des échecs, puis une réussite
Voyage        deux pays en dix minutes
Battement     un petit envoi à intervalle fixe
Fuite         un gros envoi vers l'inconnu
Installation  un compte admin créé la nuit
Nettoyage     un journal effacé\`
Le meilleur détecteur reste l'habitude. Si tu sais à quoi ressemble un mardi normal, l'anormal saute aux yeux.
# Relier les indices
Pour comparer des machines, il faut qu'elles soient à la même heure : c'est le rôle du protocole NTP. Ensuite, un SIEM rassemble tous les journaux et applique des règles.
\`SI   5 échecs en 2 minutes
ET   1 réussite depuis la même adresse
ALORS alerte : compte peut-être deviné\`
Une règle trop large crie tout le temps, et plus personne n'écoute. On l'ajuste, semaine après semaine.
# Prouver qu'un fichier n'a pas changé
On calcule son empreinte au départ, on la garde ailleurs, et on recompte plus tard.
\`sha256sum virements.csv > empreinte.txt
sha256sum -c empreinte.txt
virements.csv: OK\`
Compare toujours l'empreinte entière. Deux empreintes différentes peuvent commencer pareil.
# Signer
La signature ajoute l'identité. L'auteur calcule l'empreinte du fichier et la signe avec sa clé privée. Tout le monde peut vérifier avec sa clé publique. On sait alors deux choses : qui l'a envoyé, et que rien n'a bougé depuis.
# Garder une preuve propre
- On ne travaille jamais sur l'original, mais sur une copie.
- On calcule l'empreinte de la copie et de l'original, et on vérifie qu'elles sont identiques.
- On note qui a eu la preuve, quand, et pourquoi.
- On écrit ce qu'on fait au fur et à mesure, avec les heures.
> Une bonne enquête se relit comme une histoire : avec un début, des heures précises et des preuves que n'importe qui peut vérifier.
`],
["Sécuriser le cloud", `
# De quoi parle-t-on
Le cloud, ce sont des ordinateurs loués dans de grands centres, commandés par Internet, payés à l'usage. On peut créer cent machines en cinq minutes. Un pirate qui vole ton compte aussi.
# Trois façons de louer
\`IaaS  Tu gères le système, l'appli et les données. Le fournisseur gère le bâtiment et le matériel.
PaaS  Tu gères l'appli et les données. Le fournisseur gère le matériel et le système.
SaaS  Tu gères tes données et les accès. Le fournisseur gère tout le reste.\`
De IaaS à SaaS, tu as de moins en moins de choses à gérer. Mais un point ne change jamais : les données et les accès restent à toi.
# Les accès d'abord
Dans le cloud, l'identité est la vraie frontière. Ce système s'appelle IAM.
- Utilisateur : une personne, avec son propre compte.
- Groupe : des personnes qui ont le même travail.
- Rôle : des droits empruntés pour une tâche, puis rendus.
- Politique : le texte qui dit ce qui est permis, et sur quoi.
Trois règles évitent la plupart des accidents : double vérification pour tous, moindre privilège, et pas de clé permanente quand un rôle temporaire suffit. Le compte principal, celui de la création, se range au coffre dès le premier jour.
# Le stockage
Un dossier du cloud est privé ou public. Un seul réglage sépare les deux, et l'erreur est très fréquente.
- Bloque l'accès public pour tout le compte, puis ouvre les rares exceptions.
- Active le chiffrement et l'historique des versions.
- Range les données sensibles à part, avec leurs propres droits.
# Le réseau
Tu construis ton propre réseau privé. Les machines visibles d'Internet vont dans un sous-réseau public, les bases de données dans un sous-réseau privé. Un groupe de sécurité joue le rôle de pare-feu pour chaque machine.
\`Site web, port 443  ouvert à tout Internet
Site web, port 22  depuis le VPN seulement
Base de données  depuis le site seulement\`
# Journaux et factures
Active les journaux d'activité dès le départ : sans eux, impossible de savoir qui a fait quoi. Pose aussi une alerte de dépense. Une facture qui grimpe la nuit est souvent le premier signe d'un vol de clé.
# Les conteneurs
Un conteneur emballe un programme avec ce qu'il lui faut. Pour le garder sûr : une image de base officielle et à jour, aucun secret dedans, et jamais de droits root sans raison.
# Le vocabulaire d'AWS
Les noms changent selon le fournisseur, les idées restent. Chez Amazon, on les appelle ainsi :
\`EC2         machines virtuelles
S3          stockage de fichiers
RDS         bases de données
VPC         réseau privé
IAM         accès et droits
CloudTrail  journal d'activité
CloudWatch  mesures et alertes\`
> Avant de créer quoi que ce soit : qui y accède, depuis où, avec quels droits, et où est-ce noté ?
`],
["Attaques et gestion de crise", `
# L'histoire d'une attaque
Les attaques se ressemblent. Les connaître permet de deviner l'étape suivante.
\`1 Entrer          faux mail, faille
2 S'installer     rester après un redémarrage
3 Fouiller        où sont les données ?
4 Monter          devenir administrateur
5 Se déplacer     passer de machine en machine
6 Agir            voler, bloquer, détruire\`
Entre l'étape 1 et l'étape 6, il se passe souvent plusieurs jours. C'est ta fenêtre pour agir.
# Le rançongiciel
Il verrouille les fichiers et réclame de l'argent. Avant le verrouillage, il laisse des signes : une protection désactivée, des sauvegardes supprimées, un compte technique actif la nuit, des fichiers renommés en masse.
Payer ne garantit rien. La clé peut ne pas marcher, les données volées peuvent être publiées quand même, et l'argent finance l'attaque suivante.
# Les six étapes de la réponse
- Préparer : un plan écrit, des contacts, des sauvegardes testées.
- Détecter : comprendre ce qui se passe et jusqu'où.
- Contenir : arrêter la propagation.
- Éliminer : fermer la porte d'entrée, retirer ce que le pirate a laissé.
- Restaurer : repartir de copies saines, sous surveillance.
- Apprendre : écrire, corriger, partager.
# Contenir sans détruire
On coupe le réseau des machines touchées : câble débranché, Wi-Fi coupé, ou isolement par l'outil de sécurité. On évite de les éteindre, car la mémoire vive garde des preuves. On change les mots de passe des comptes utilisés par le pirate, depuis une machine saine.
# Les sauvegardes
La règle 3-2-1 : trois copies, deux supports différents, une hors ligne. Deux mesures aident à choisir le rythme.
\`RPO  Les données qu'on accepte de perdre. Avec une copie par nuit, jusqu'à 24 h de travail.
RTO  Le temps d'arrêt qu'on accepte. Si restaurer prend 6 h, tu ne peux pas promettre moins.\`
Et surtout : restaure pour de vrai, plusieurs fois par an. Beaucoup d'équipes découvrent le jour de la crise que leur copie est vide.
# Parler pendant la crise
Une seule personne parle à l'extérieur. Elle dit ce qui est vérifié, ce qu'on ne sait pas encore, et quand viendra la prochaine information. Dans beaucoup de pays, une fuite de données personnelles doit être déclarée aux autorités dans un délai court : le plan doit le prévoir.
# Après
On écrit un compte rendu sans chercher de coupable.
\`Ce qui s'est passé, heure par heure
Ce qui a bien marché
Ce qui a manqué
Trois actions, avec un nom et une date\`
> Une équipe qui punit les erreurs finit par ne plus les voir. Une équipe qui les raconte devient plus forte.
`],
["Concevoir, surveiller, décider", `
# Penser en risques
On ne peut pas tout protéger au même niveau. On classe donc : le risque, c'est la probabilité multipliée par les dégâts.
\`Probable et grave  à traiter en urgence
Probable, peu grave  à réduire
Rare et grave  à prévoir
Rare, peu grave  à accepter\`
Face à un risque, il y a quatre réponses : le réduire, le transférer (une assurance), l'éviter (arrêter l'activité) ou l'accepter. Accepter est un vrai choix, à condition de l'écrire et de le signer.
# La défense en profondeur
Chaque protection a des trous. On en met donc plusieurs, différentes, l'une derrière l'autre. Un mail piégé doit traverser le filtre du mail, l'attention de l'employé, les droits limités de son compte, la séparation du réseau et la surveillance. Il suffit que l'une tienne.
# Séparer
\`Internet
   |  pare-feu
Vitrine  site, mail, VPN
   |  pare-feu
Bureaux  postes des employés
   |  pare-feu
Coffre   bases, comptes, copies\`
Entre deux zones, seules quelques liaisons précises sont permises. Le « zéro confiance » va plus loin : même à l'intérieur, chaque demande est vérifiée, selon la personne, l'appareil et le contexte.
# Surveiller
Un SOC travaille souvent à trois niveaux. Le premier trie les alertes. Le deuxième enquête. Le troisième cherche ce que les outils n'ont pas vu et améliore les règles.
Deux chiffres disent si l'équipe progresse : le temps moyen pour détecter, et le temps moyen pour répondre.
# Gérer les failles
Chaque faille publique reçoit un numéro, son identifiant CVE, et souvent une note de gravité de 0 à 10, le score CVSS. La note ne suffit pas. Pose trois questions.
- Est-elle déjà exploitée par des pirates ?
- La machine est-elle visible depuis Internet ?
- Que contient cette machine ?
Une faille notée 7 sur un serveur exposé passe avant une faille notée 9 sur un PC débranché.
# Tester, avec autorisation
Un test d'intrusion est une attaque demandée par le propriétaire, avec un accord écrit : quelles machines, quelles dates, quelles limites. Sans cet accord, entrer dans un système est un délit dans la plupart des pays, même sans rien voler et même avec de bonnes intentions.
Si tu remarques une faille par hasard, tu t'arrêtes là. Tu la signales en privé au propriétaire, tu lui laisses le temps de corriger, et tu gardes une trace de ton message.
# Les métiers
- Analyste SOC : il surveille et trie. C'est une bonne porte d'entrée.
- Ingénieur sécurité : il construit les protections.
- Testeur d'intrusion : il attaque avec un contrat.
- Enquêteur numérique : il reconstitue ce qui s'est passé.
- Responsable des risques : il fait le lien avec la direction et la loi.
Tous commencent par les mêmes bases : réseau, systèmes, un peu de code, et savoir écrire clairement.
> Un expert n'est pas celui qui connaît toutes les attaques. C'est celui qui sait quoi protéger en premier, et qui peut l'expliquer simplement.
`]
];

/* ---------- parcours réel (ne pas changer l'ordre des cases déjà publiées) ---------- */
const PAL = [
["1. Les bases","Linux, réseau et habitudes saines. Compte 2 à 3 mois.",["Utiliser le terminal Linux sans souris pendant une semaine","Finir la série Bandit d'OverTheWire jusqu'au niveau 10","Savoir expliquer les 7 couches OSI sans notes","Activer la double vérification partout"]],
["2. Le réseau solide","La base de tout le reste, et le cœur de ta filière.",["Monter un réseau avec 3 VLAN dans Packet Tracer","Faire 50 exercices de sous-réseaux","Capturer et lire ton propre trafic avec Wireshark","Suivre un cours gratuit de Cisco Networking Academy"]],
["3. Programmer et automatiser","Un bon défenseur sait écrire ses petits outils.",["Écrire un script Python qui lit un journal et compte les échecs","Savoir faire des requêtes SQL simples","Mettre un premier projet propre sur GitHub","Programmer une sauvegarde automatique avec cron"]],
["4. Défendre et enquêter","Le métier d'analyste.",["Suivre un parcours de défense sur TryHackMe","Rédiger 5 comptes rendus d'incident d'une page","Installer un outil de surveillance comme Wazuh chez toi","Participer à un premier CTF","Monter un petit laboratoire avec VirtualBox"]],
["5. Prouver ton niveau","Ce qu'un recruteur regarde.",["Faire un stage réseau ou sécurité","Préparer une certification reconnue, comme CCNA ou Security+","Publier 10 comptes rendus de défis résolus","Présenter un sujet de sécurité devant ta classe","Créer un profil professionnel en ligne avec tes projets"]],
["6. Vers l'expert","Plusieurs années de pratique. Choisis une spécialité.",["Choisir : détection, cloud, audit ou gestion du risque","Continuer vers une licence, un master ou un cycle d'ingénieur","Aider un débutant à atteindre le palier 2"]]
];

/* ---------- carnet ---------- */
const GLO = [["Adresse IP","Le numéro d'une machine sur un réseau."],["Adresse MAC","Le numéro gravé dans une carte réseau, utile dans le réseau local."],["AES","La méthode de chiffrement la plus utilisée aujourd'hui."],["Antivirus","Programme qui cherche et bloque des logiciels dangereux connus."],["Argon2, bcrypt","Calculs lents faits pour protéger les mots de passe enregistrés."],["Authentification","Prouver qui on est."],["Autorisation","Avoir le droit de faire quelque chose."],["Base64","Une façon d'écrire des données en texte. Ce n'est pas une protection."],["Bit et octet","Un bit vaut 0 ou 1. Un octet compte 8 bits."],["Certificat","Document signé qui prouve l'identité d'un site."],["Chiffrement","Rendre un message illisible sans la clé."],["Clé privée","La moitié secrète d'une paire de clés. Elle ne se donne jamais."],["Clé publique","La moitié d'une paire de clés qu'on donne à tout le monde."],["Cloud","Ordinateurs loués et commandés par Internet."],["Conteneur","Programme emballé avec tout ce qu'il lui faut pour tourner."],["Cookie","Petit fichier qu'un site garde dans ton navigateur, par exemple pour se souvenir que tu es connecté."],["CSRF","Piège qui fait agir ton navigateur connecté sans que tu le saches."],["CTF","Concours légal où l'on résout des défis de sécurité."],["CVE","Numéro d'identité d'une faille publique."],["CVSS","Note de gravité d'une faille, de 0 à 10."],["DHCP","Service qui donne une adresse IP aux nouvelles machines."],["Disponibilité","Le service fonctionne quand on en a besoin."],["DMZ","Zone séparée pour les machines visibles depuis Internet."],["DNS","L'annuaire qui transforme un nom de site en adresse IP."],["Double vérification","Une deuxième preuve d'identité en plus du mot de passe."],["Empreinte (hash)","Résumé d'un fichier, à sens unique."],["Équipe bleue, équipe rouge","La bleue défend. La rouge attaque, avec autorisation, pour l'entraîner."],["Exfiltration","Faire sortir des données d'un réseau sans autorisation."],["Faille","Une faiblesse dans un logiciel ou une organisation."],["Faux positif","Une alerte qui se déclenche sans vraie attaque."],["Force brute","Essayer tous les mots de passe possibles."],["Gestionnaire de mots de passe","Coffre chiffré qui retient tes mots de passe à ta place."],["Hameçonnage","Faux message qui pousse à donner un secret."],["HTTPS","Version chiffrée du web."],["IAM","Gestion des identités et des droits, surtout dans le cloud."],["Injection SQL","Faille où le texte d'un visiteur change une commande de la base de données."],["Intégrité","Personne n'a modifié les données."],["Journal (log)","La liste horodatée de ce que fait une machine."],["Masque","Indique quelle partie d'une adresse IP désigne le réseau."],["Moindre privilège","Ne donner que les droits nécessaires."],["NAT","Partage d'une adresse publique entre plusieurs machines privées."],["Pare-feu","Filtre qui laisse passer ou bloque le trafic."],["Port","Numéro de porte d'un service sur une machine."],["Rançongiciel","Programme qui verrouille les fichiers et réclame de l'argent."],["Requête préparée","Commande où les données sont envoyées à part. Elle empêche l'injection SQL."],["root","Le compte administrateur de Linux, qui peut tout faire."],["RPO et RTO","Les données qu'on accepte de perdre, et le temps d'arrêt qu'on accepte."],["Sel","Donnée au hasard ajoutée à un mot de passe avant de le hacher."],["SIEM","Outil qui rassemble les journaux et déclenche des alertes."],["Signature numérique","Preuve de l'auteur d'un fichier et de l'absence de modification."],["SOC","Centre de surveillance de la sécurité."],["SSH","Accès à distance chiffré à une machine, sur le port 22."],["sudo","Commande Linux qui donne les droits administrateur le temps d'une commande."],["Switch","Appareil qui relie les machines d'un même réseau."],["TCP et UDP","TCP vérifie que tout arrive. UDP va plus vite, sans vérifier."],["Test d'intrusion","Attaque autorisée par écrit pour trouver les failles."],["VLAN","Réseau séparé créé à l'intérieur d'un même switch."],["VPN","Tunnel chiffré vers un réseau distant."],["XSS","Faille où le code d'un visiteur s'exécute chez les autres."],["Zéro confiance","Vérifier chaque accès, même à l'intérieur du réseau."]];

/* ---------- conseils du jour ---------- */
const TIPS = ["Verrouille ton téléphone avec un code de 6 chiffres au moins, pas avec un schéma facile à voir.","Avant de cliquer, appuie longtemps sur un lien : ton téléphone affiche la vraie adresse.","Active la double vérification sur WhatsApp. Elle empêche quelqu'un de prendre ton compte avec un simple SMS.","Le code reçu par SMS ne se donne à personne, même pas à un ami.","Une mise à jour repoussée trois fois, c'est trois semaines de portes ouvertes.","Regarde les autorisations de tes applis : une lampe torche n'a pas besoin de tes contacts.","Garde une copie de tes cours sur une clé USB débranchée. Une panne arrive toujours la veille de l'examen.","Ferme ta session sur les ordinateurs du cybercafé ou de l'école.","Un chargeur inconnu peut aussi transporter des données. Préfère ta propre prise.","Pour prêter ton téléphone, ouvre l'appli toi-même et reste à côté.","Télécharge tes applis depuis le magasin officiel, jamais depuis un lien reçu.","Note les codes de secours de ton mail sur papier, et range-les chez toi.","Si un message te met en colère ou te fait peur, attends dix minutes avant d'agir.","Change le mot de passe d'origine de ta box Wi-Fi. Il est souvent écrit sur Internet.","Apprends une commande Linux par jour. Dans un mois, tu en connais trente.","Explique une notion à quelqu'un. Si tu bloques, c'est que tu dois la revoir.","Fais un compte rendu de chaque exercice. C'est ce qu'un recruteur voudra lire.","Regarde qui est connecté à ton compte mail, dans ses réglages de sécurité.","Ne branche jamais une clé USB trouvée par terre.","Avant de vendre ton téléphone, retire tes comptes, puis remets-le à zéro.","Un bon mot de passe ne sert à rien si tu l'écris dans une conversation.","Les vrais concours ne te demandent pas de payer pour recevoir ton prix.","Utilise un compte normal sur ton PC, et garde l'administrateur pour les installations.","Lis un incident réel par semaine. Tu apprendras plus vite avec les erreurs des autres."];

/* ---------- trophées : [id, icône, nom, condition, test] ---------- */
const BADGES = [
["pas","flag","Premier pas","Termine une mission",s => Object.values(s.stars).some(n => n > 0)],
["parfait","star","Sans faute","Obtiens 3 étoiles dans une mission",s => Object.values(s.stars).some(n => n > 2)],
["ciel","star","Ciel étoilé","Réunis 30 étoiles",s => etoiles() >= 30],
["tout","star","Perfection","Réunis les 60 étoiles",s => etoiles() >= 60],
["un","bulb","Première lumière","Sécurise un bâtiment",s => nbSur() >= 1],
["cinq","home","Mi-chemin","Sécurise 5 bâtiments",s => nbSur() >= 5],
["dix","shieldok","Gardien","Sécurise toute la ville",s => nbSur() >= 10],
["enq","search","Affaire résolue","Découvre qui est le Scorpion",s => !!s.accuse],
["s3","flame","Trois jours","Joue 3 jours de suite",s => s.streak.best >= 3],
["s7","flame","Une semaine","Joue 7 jours de suite",s => s.streak.best >= 7],
["s30","flame","Un mois entier","Joue 30 jours de suite",s => s.streak.best >= 30],
["c10","bolt","Série de dix","Enchaîne 10 bonnes réponses",s => (s.rec.combo || 0) >= 10],
["r50","check","Bonne mémoire","Donne 50 bonnes réponses",s => s.tot.ok >= 50],
["r500","check","Mémoire d'éléphant","Donne 500 bonnes réponses",s => s.tot.ok >= 500],
["surv","heart","Survivant","Atteins 20 en mode Survie",s => (s.rec.surv || 0) >= 20],
["chr","clock","Éclair","Atteins 15 dans un chrono",s => Math.max(s.rec.bin || 0, s.rec.port || 0, s.rec.net || 0) >= 15],
["lec","book","Bon lecteur","Lis un cours en entier",s => coursLus() >= 1],
["bib","book","Bibliothécaire","Lis les 10 cours",s => coursLus() >= 10],
["mag","bag","Client fidèle","Achète 3 objets à la boutique",s => s.own.length >= 3],
["ter","pencil","Sur le terrain","Coche 5 exercices du parcours réel",s => Object.values(s.todo).filter(Boolean).length >= 5]
];

/* ---------- boutique et avatar ---------- */
const PEAU = ['#3f2216','#5a301d','#7a4429','#a3643f','#c98a5e','#e8b48c'];
const TENUE = ['#0f7a7f','#d81f48','#e2671f','#1f6487','#35505c','#7a3b2e','#f2b632','#2f3338'];
const FOND = ['#ffd98a','#8fd9d3','#ff9fb0','#a9d8ea','#f0b79b','#d9e2e3'];
const CHEV = ['#1c1311','#4a2a1a','#8d8680','#b5473a'];
const COIF = [['court','Cheveux courts',0],['ras','Rasé',0],['tresses','Tresses',0],['afro','Afro',0],['chignon','Chignon',0],['foulard','Foulard noué',0],['voile','Voile',0],['bonnet','Bonnet brodé',60],['casquette','Casquette',60],['turban','Turban',90],['casque','Casque audio',120],['chapeau','Chapeau de paille',120],['chantier','Casque de chantier',150]];
const ACCE = [['','Rien',0],['lunettes','Lunettes',0],['boucles','Boucles',0],['ecouteurs','Écouteurs',50],['soleil','Lunettes noires',80]];
const THEMES = [['nuit','Nuit turquoise',0,['#06464b','#0b6166','#ffd98a']],['matin','Plein soleil',0,['#ffd98a','#fff1cd','#0b6166']],['fort','Contraste fort',0,['#000000','#1c1c1c','#ffe14d']],['terre','Terre rouge',100,['#6f2417','#8a3424','#ffd98a']],['fleuve','Grand fleuve',100,['#0f4572','#195d96','#ffd98a']],['hibiscus','Hibiscus',150,['#8d1740','#a92a55','#ffe08f']]];

/* ---------- aide ---------- */
const AIDE = [
["Comment avancer dans la ville ?","Chaque bâtiment a deux missions, puis un duel contre le Scorpion. Gagne le duel pour sécuriser le bâtiment, rallumer ses fenêtres et ouvrir le suivant."],
["Comment gagner des étoiles ?","50 % de bonnes réponses donnent une étoile, 70 % deux, 90 % trois. Tu peux rejouer autant que tu veux : seul ton meilleur résultat compte, et les questions changent souvent."],
["À quoi servent les cauris ?","Ces coquillages servaient de monnaie autrefois. Ici, ils achètent des indices pendant les missions, et des tenues ou des ambiances à la boutique. Ils se gagnent en jouant, jamais avec de l'argent."],
["Comment marche la révision ?","Une carte réussie revient de plus en plus tard : 1 jour, 3 jours, 1 semaine, 2 semaines, puis 1 mois. Une carte ratée revient le lendemain. Dix cartes par jour suffisent."],
["C'est quoi l'enquête ?","Chaque duel gagné donne un indice sur l'identité du Scorpion. Avec les dix indices, tu peux accuser quelqu'un."],
["Le chrono me stresse. Je peux l'enlever ?","Oui. Dans Paramètres, partie Jeu, choisis « Lent » ou « Sans chrono »."],
["Ma progression est-elle gardée ?","Oui, sur cet appareil et sur ton compte Claude quand tu es en ligne. Tu peux aussi copier ta sauvegarde dans Paramètres."],
["Suis-je un expert quand j'ai fini le jeu ?","Le jeu t'apprend à comprendre. Le métier s'apprend en pratiquant : terminal, réseau, scripts, stage. Le menu « Parcours réel » te guide pas à pas."],
["Ai-je le droit d'essayer tout ça ?","Seulement sur tes propres machines, ou avec un accord écrit du propriétaire. Entrer ailleurs est un délit dans la plupart des pays, même pour aider."]
];
