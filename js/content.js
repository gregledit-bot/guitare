/* Contenu pédagogique : modules, leçons, accords, bibliothèque, conseils.
   Pour ajouter une leçon ou une chanson, c'est ici. */
/* ======================= CONTENU ======================= */
const MODULES=[
 {id:"m1",t:"Installer les bases",d:"Connaître l'instrument, bien s'asseoir, accorder, et faire sonner les cordes à vide avec la main droite."},
 {id:"m2",t:"Main gauche et premières notes",d:"Poser les doigts au bon endroit, apprendre les notes des cordes 1 à 3 et lire une tablature."},
 {id:"m3",t:"Pouce et doigts ensemble",d:"Jouer basse et mélodie en même temps, premiers accords et premiers arpèges."},
 {id:"m4",t:"Faire de la musique",d:"Gamme, rythme, un vrai morceau du répertoire et la suite du chemin."},
 {id:"m5",t:"Chansons : jouer et chanter",d:"Ton objectif : jouer Riptide en entier, puis chanter en jouant, puis apprendre d'autres chansons. À mener en parallèle du parcours classique dès que tu as fait les leçons 1 à 8."},
 {id:"m6",t:"Deuxième chanson : Perfect",d:"La balade d'Ed Sheeran, à alterner avec Riptide : un jour l'une, un jour l'autre. Lente, en 3 temps, avec la même famille d'accords. Commence-la après la leçon C2 (accords Am, G, C)."}
];
const SONG_MOD="m5", SONG_MODS=["m5","m6"];

const LESSONS=[
/* ---------- MODULE 1 ---------- */
{id:"l1",m:"m1",t:"Connaître sa guitare",min:10,
 goal:"Savoir nommer les parties de la guitare et les 6 cordes, et lire la tablature des cordes à vide.",
 body:`<p>La guitare classique a des <b>cordes en nylon</b> : les trois aiguës sont en nylon pur, les trois graves sont filées de métal. Le manche est plus large que sur une guitare folk, ce qui laisse de la place aux doigts.</p>
<ul><li><b>Tête et mécaniques</b> : on y tourne les clés pour accorder.</li><li><b>Sillet</b> : la petite pièce blanche entre la tête et le manche.</li><li><b>Manche et frettes</b> : les barrettes métalliques. L'espace entre deux frettes s'appelle une <b>case</b>.</li><li><b>Rosace</b> : le décor autour de la bouche. La main droite joue entre la rosace et le chevalet.</li></ul>
<p>Les cordes sont numérotées de <b>1 (la plus fine, en bas)</b> à <b>6 (la plus grosse, en haut)</b> : Mi aigu ①, Si ②, Sol ③, Ré ④, La ⑤, Mi grave ⑥. Moyen mnémotechnique de la grave à l'aiguë : <i>Mi La Ré Sol Si Mi</i>.</p>
<p><b>La tablature</b> dessine les 6 cordes. La ligne du <b>haut</b> est la corde 1 (aiguë), celle du bas la corde 6. Un chiffre indique la case à jouer ; <b>0 = corde à vide</b>. Les lettres à gauche (e B G D A E) sont les noms anglais : E = Mi, B = Si, G = Sol, D = Ré, A = La.</p>`,
 widget:"strings",
 ex:[{t:"Écoute les 6 cordes avec les boutons ci-dessus, puis joue chacune de ta guitare en disant son nom à voix haute."},
     {t:"Joue les cordes à vide de la plus grave à la plus aiguë, puis dans l'autre sens.",tab:"6:0 5:0 4:0 3:0 2:0 1:0 | 1:0 2:0 3:0 4:0 5:0 6:0",bpm:60},
     {t:"Les yeux fermés, touche une corde au hasard et devine son numéro."}],
 tips:["Range ta guitare à portée de main, hors de son étui si la pièce n'est ni trop sèche ni trop chaude : on joue plus souvent quand elle est visible."]},

{id:"l2",m:"m1",t:"S'asseoir comme un guitariste classique",min:10,
 goal:"Trouver une position stable et détendue que tu pourras tenir 20 minutes sans douleur.",
 body:`<p>La posture classique place la guitare haut et près du corps pour que les deux mains travaillent sans se tordre.</p>
<ol><li>Chaise <b>sans accoudoirs</b>, assis au bord de l'assise, dos droit mais pas raide.</li>
<li>Pied gauche surélevé de 12 à 15 cm (repose-pied, pile de livres) <b>ou</b> un support/coussin posé sur la cuisse gauche.</li>
<li>Le creux de la guitare repose sur la <b>cuisse gauche</b>, la caisse touche le torse, la tête de la guitare arrive environ à hauteur d'épaule ou des yeux.</li>
<li>L'avant-bras droit se pose sur le haut de la caisse, au niveau du chevalet. La main droite tombe naturellement au-dessus des cordes, entre rosace et chevalet.</li>
<li>Épaules basses, la main gauche ne soutient pas le manche : la guitare tient toute seule.</li></ol>`,
 ex:[{t:"Installe-toi et vérifie dans un miroir : manche qui monte en diagonale, épaules au même niveau."},
     {t:"Lâche la main gauche : la guitare doit rester en place grâce à la cuisse, au torse et au bras droit."},
     {t:"Tiens la position 2 minutes en respirant calmement, puis note où tu sens des tensions."}],
 tips:["Si tu as un coussin ergonomique ou un support, il évite de tordre le bassin avec le repose-pied, c'est souvent plus confortable sur la durée."]},

{id:"l3",m:"m1",t:"Accorder sa guitare",min:10,
 goal:"Accorder seul ta guitare en moins de 2 minutes, avant chaque séance.",
 body:`<p>Une guitare désaccordée rend tout faux, même quand tu joues juste. Prends l'habitude d'accorder à <b>chaque</b> séance.</p>
<ul><li><b>Accordeur à pince</b> sur la tête ou <b>application</b> sur téléphone : joue une corde, l'aiguille indique si la note est trop basse (♭) ou trop haute (♯).</li>
<li>Tourne la clé doucement. Si c'est trop haut, <b>redescends en dessous puis remonte</b> vers la note : la corde tient mieux.</li>
<li>Les cordes nylon neuves se détendent beaucoup pendant une à deux semaines : c'est normal de réaccorder souvent.</li></ul>
<p><b>Vérification à l'oreille</b> : la corde 6 jouée en case 5 donne la même note que la corde 5 à vide. Pareil pour 5→4 et 4→3 (case 5). Exception : la corde 3 en <b>case 4</b> donne la corde 2 à vide. Puis la corde 2 en case 5 donne la corde 1.</p>`,
 widget:"strings",
 ex:[{t:"Accorde les 6 cordes avec un accordeur ou une appli (Mi La Ré Sol Si Mi)."},
     {t:"Compare chaque corde au son de référence ci-dessus : les deux sons doivent se fondre sans « battement »."},
     {t:"Fais la vérification des cases 5 (et 4 sur la corde 3) et corrige ce qui frotte.",tab:"6:5 5:0 | 5:5 4:0 | 4:5 3:0 | 3:4 2:0 | 2:5 1:0",bpm:50}],
 tips:["Accorde toujours en remontant vers la note : la mécanique se bloque mieux et l'accord tient plus longtemps."]},

{id:"l4",m:"m1",t:"La main droite : p, i, m, a",min:10,
 goal:"Connaître les noms des doigts de la main droite et trouver la position de repos.",
 body:`<p>En guitare classique, les doigts de la main droite portent des lettres venues de l'espagnol :</p>
<ul><li><b>p</b> (pulgar) = pouce, joue surtout les cordes graves 4-5-6</li><li><b>i</b> (índice) = index</li><li><b>m</b> (medio) = majeur</li><li><b>a</b> (anular) = annulaire</li></ul>
<p>L'auriculaire ne joue presque jamais. La main gauche, elle, utilise des <b>chiffres</b> : 1 = index, 2 = majeur, 3 = annulaire, 4 = auriculaire.</p>
<p><b>Position</b> : poignet légèrement arrondi, pas cassé. Les doigts sont souplement courbés comme si tu tenais une balle. Le pouce est <b>en avant des doigts</b> (vers le manche) pour ne pas se cogner avec l'index. Joue avec la pulpe au début ; les ongles pourront venir plus tard.</p>`,
 ex:[{t:"Position « plantée » : pose p sur la corde 6, i sur la 3, m sur la 2, a sur la 1. Relâche, repose. 10 fois.",tab:"6:0+3:0+2:0+1:0/pima*2 | 6:0+3:0+2:0+1:0/pima*2"},
     {t:"Vérifie que ton pouce et ton index forment un petit « X » sans se toucher quand ils jouent."},
     {t:"Coupe les ongles de la main gauche très court : ils ne doivent pas toucher la touche quand tu appuies."}],
 tips:["Ongles main droite : si tu veux essayer, garde-les courts et bien limés (1 à 2 mm au-delà de la pulpe), sinon joue en pulpe : c'est très bien pour débuter."]},

{id:"l5",m:"m1",t:"Le buté (apoyando) avec i et m",min:15,
 goal:"Produire un son plein et régulier en alternant i et m en butée sur les cordes à vide.",
 body:`<p>Dans le <b>buté</b>, le doigt traverse la corde et vient <b>se poser sur la corde voisine</b> plus grave. Le son est fort et rond. C'est souvent le premier geste qu'on apprend parce qu'il donne un repère physique.</p>
<ul><li>Le mouvement part de l'articulation de la <b>base</b> du doigt, la main reste immobile.</li><li><b>Alterne toujours</b> i et m : jamais deux fois le même doigt d'affilée.</li><li>Pendant qu'un doigt joue, l'autre se prépare déjà au-dessus de la corde.</li></ul>`,
 ex:[{t:"Corde 1 à vide, i-m en butée, notes régulières sur le métronome.",tab:"1:0/i 1:0/m 1:0/i 1:0/m | 1:0/i 1:0/m 1:0/i 1:0/m",bpm:60},
     {t:"Même exercice sur la corde 2, puis sur la corde 3.",tab:"2:0/i 2:0/m 2:0/i 2:0/m | 3:0/i 3:0/m 3:0/i 3:0/m",bpm:60},
     {t:"Change de corde sans t'arrêter : 4 notes par corde, de la 1 à la 3 et retour.",tab:"1:0/i 1:0/m 1:0/i 1:0/m | 2:0/i 2:0/m 2:0/i 2:0/m | 3:0/i 3:0/m 3:0/i 3:0/m | 2:0/i 2:0/m 2:0/i 2:0/m",bpm:70}],
 tips:["Écoute si i et m sonnent pareil : le but est qu'on ne puisse pas deviner quel doigt joue."]},

{id:"l6",m:"m1",t:"Le pincé (tirando)",min:15,
 goal:"Jouer en pincé sans toucher la corde voisine, puis deux cordes à la fois.",
 body:`<p>Dans le <b>pincé</b>, le doigt passe <b>au-dessus</b> de la corde voisine et finit sa course vers la paume. C'est le geste le plus utilisé en guitare classique : il permet de laisser sonner les autres cordes (arpèges, accords).</p>
<ul><li>Pose le doigt sur la corde, appuie légèrement, puis relâche en tirant vers la paume.</li><li>La main ne bouge pas, seul le doigt travaille.</li><li>Garde le doigt détendu : la corde « s'échappe » sous la pulpe.</li></ul>`,
 ex:[{t:"Corde 1 en pincé, alternance i-m.",tab:"1:0/i 1:0/m 1:0/i 1:0/m | 1:0/i 1:0/m 1:0/i 1:0/m",bpm:60},
     {t:"Cordes 2 et 3 en même temps avec m et i (une double note).",tab:"3:0+2:0/im 3:0+2:0/im 3:0+2:0/im 3:0+2:0/im",bpm:60},
     {t:"Trois cordes ensemble avec i, m, a : la base de l'accord plaqué.",tab:"3:0+2:0+1:0/ima*2 3:0+2:0+1:0/ima*2",bpm:60}],
 tips:["Pour sentir la différence, joue 4 notes butées puis 4 pincées : le butée sonne plus fort, le pincé plus léger."]},

{id:"l7",m:"m1",t:"Le pouce p sur les basses",min:15,
 goal:"Faire sonner les cordes graves au pouce avec un geste ample, puis alterner pouce et doigts.",
 body:`<p>Le pouce joue les <b>basses</b> (cordes 4, 5, 6). Il reste presque tendu et bouge depuis sa <b>base</b>, près du poignet, et non depuis la dernière phalange.</p>
<ul><li>Le geste va vers le bas et un peu vers l'avant, en pincé : le pouce ne s'appuie pas sur la corde d'en dessous.</li><li>Le pouce reste en avant des doigts pour ne pas se croiser avec i.</li></ul>`,
 ex:[{t:"Pouce sur les cordes 6, 5, 4 à vide.",tab:"6:0/p 6:0/p 5:0/p 5:0/p | 4:0/p 4:0/p 5:0/p 5:0/p",bpm:60},
     {t:"Alterne pouce et index : p sur la 6, i sur la 3.",tab:"6:0/p 3:0/i 6:0/p 3:0/i | 5:0/p 3:0/i 5:0/p 3:0/i",bpm:60},
     {t:"Pouce et m en même temps (basse + note aiguë).",tab:"6:0+2:0/pm*2 5:0+2:0/pm*2 | 4:0+1:0/pa*2 6:0+1:0/pa*2",bpm:60}],
 tips:["Pose la main en position plantée (p sur la 6, i m a sur 3 2 1) avant chaque exercice : c'est ton point de départ."]},

/* ---------- MODULE 2 ---------- */
{id:"l8",m:"m2",t:"Position de la main gauche",min:15,
 goal:"Appuyer une note propre, sans grésillement, avec un minimum de force.",
 body:`<p>Les doigts de la main gauche sont numérotés <b>1 (index) à 4 (auriculaire)</b>. En <b>1re position</b>, chaque doigt s'occupe d'une case : doigt 1 en case 1, doigt 2 en case 2, etc.</p>
<ul><li><b>Pouce derrière le manche</b>, à peu près au milieu, en face du doigt 2. Il ne dépasse pas au-dessus.</li><li>Appuie avec le <b>bout du doigt</b>, juste <b>derrière la frette</b> (côté corps de la guitare) : c'est là qu'il faut le moins de force.</li><li>Doigts arrondis comme des marteaux, poignet droit, coude détendu.</li><li>Si ça grésille : rapproche le doigt de la frette plutôt que d'appuyer plus fort.</li></ul>`,
 ex:[{t:"Sur la corde 1, joue chaque case avec son doigt (1-2-3-4) en i-m, puis redescends.",tab:"1:1/i 1:2/m 1:3/i 1:4/m | 1:4/i 1:3/m 1:2/i 1:1/m",bpm:50},
     {t:"Test de pression : appuie une note puis relâche jusqu'à ce qu'elle grésille, puis remets juste assez de force pour qu'elle sonne."},
     {t:"Même exercice sur la corde 2.",tab:"2:1/i 2:2/m 2:3/i 2:4/m | 2:4/i 2:3/m 2:2/i 2:1/m",bpm:50}],
 tips:["Le bout des doigts fait mal la première ou les deux premières semaines : c'est normal. Fais plusieurs petites séances plutôt qu'une longue."]},

{id:"l9",m:"m2",t:"Les notes de la corde 1 : Mi, Fa, Sol",min:15,
 goal:"Jouer Mi, Fa et Sol sur la corde 1 en les nommant.",
 body:`<p>Sur la corde 1 en première position :</p>
<ul><li><b>Mi</b> = corde à vide (0)</li><li><b>Fa</b> = case 1, doigt 1</li><li><b>Sol</b> = case 3, doigt 3</li></ul>
<p>Garde le doigt 1 posé quand tu joues le Sol : ça stabilise la main et c'est plus rapide pour revenir.</p>`,
 ex:[{t:"Monte et descends : Mi Fa Sol Fa Mi, en alternant i-m.",tab:"1:0/i 1:1/m 1:3/i 1:1/m | 1:0/i*4",bpm:60},
     {t:"Petit motif à répéter : Sol Fa Mi Fa / Sol Sol Sol.",tab:"1:3/i 1:1/m 1:0/i 1:1/m | 1:3/i 1:3/m 1:3/i*2",bpm:66},
     {t:"Dis le nom de chaque note à voix haute en la jouant (on retient bien plus vite)."}],
 tips:["Sur la partition, ces trois notes se lisent : Mi sur le 4e interligne, Fa sur la 5e ligne, Sol juste au-dessus de la portée."]},

{id:"l10",m:"m2",t:"Corde 2 : Si, Do, Ré",min:15,
 goal:"Jouer les notes de la corde 2 et enchaîner avec la corde 1 sur une vraie mélodie.",
 body:`<p>Sur la corde 2 :</p>
<ul><li><b>Si</b> = corde à vide</li><li><b>Do</b> = case 1, doigt 1</li><li><b>Ré</b> = case 3, doigt 3</li></ul>
<p>Avec la corde 1, tu as maintenant six notes qui se suivent : <b>Si Do Ré Mi Fa Sol</b>. Assez pour jouer <i>Au clair de la lune</i>.</p>`,
 ex:[{t:"Gamme Si → Sol en montant et en descendant.",tab:"2:0/i 2:1/m 2:3/i 1:0/m 1:1/i 1:3/m | 1:1/i 1:0/m 2:3/i 2:1/m 2:0/i*2",bpm:60},
     {t:"Au clair de la lune (chanson traditionnelle).",tab:"2:1/i 2:1/m 2:1/i 2:3/m | 1:0/i*2 2:3/m*2 | 2:1/i 1:0/m 2:3/i 2:3/m | 2:1/i*4 | 2:1/m 2:1/i 2:1/m 2:3/i | 1:0/m*2 2:3/i*2 | 2:1/m 1:0/i 2:3/m 2:3/i | 2:1/m*4",bpm:80}],
 tips:["Chante la mélodie avant de la jouer : si tu l'entends dans ta tête, tes doigts trouvent plus facilement les notes."]},

{id:"l11",m:"m2",t:"Corde 3 : Sol, La",min:15,
 goal:"Ajouter Sol et La sur la corde 3 et jouer Frère Jacques en entier.",
 body:`<p>Sur la corde 3 :</p>
<ul><li><b>Sol</b> = corde à vide</li><li><b>La</b> = case 2, doigt 2</li></ul>
<p>Avec les cordes 1 et 2, tu as une <b>gamme de Sol</b> presque complète. <i>Frère Jacques</i> utilise les trois cordes ; la basse Ré à la fin est la corde 4 à vide, jouée au pouce.</p>`,
 ex:[{t:"Gamme Sol → Ré : Sol La Si Do Ré, aller-retour.",tab:"3:0/i 3:2/m 2:0/i 2:1/m | 2:3/i*2 2:1/m 2:0/i 3:2/m | 3:0/i*4",bpm:60},
     {t:"Frère Jacques (traditionnel). Les croches de la ligne 5 sont deux fois plus rapides.",tab:"3:0/i 3:2/m 2:0/i 3:0/m | 3:0/i 3:2/m 2:0/i 3:0/m | 2:0/i 2:1/m 2:3/i*2 | 2:0/m 2:1/i 2:3/m*2 | 2:3/i*.5 1:0/m*.5 2:3/i*.5 2:1/m*.5 2:0/i 3:0/m | 2:3/i*.5 1:0/m*.5 2:3/i*.5 2:1/m*.5 2:0/i 3:0/m | 3:0/i 4:0/p 3:0/i*2 | 3:0/m 4:0/p 3:0/m*2",bpm:80}],
 tips:["Quand une mélodie bloque à un endroit, isole les 2 notes difficiles et répète-les 10 fois, puis remets-les dans le morceau."]},

{id:"l12",m:"m2",t:"Lire le rythme et la partition",min:15,
 goal:"Compter les temps, reconnaître ronde, blanche, noire, croche, et jouer en mesure avec le métronome.",
 body:`<p><b>Les durées</b> (en 4/4) :</p>
<ul><li>Ronde = 4 temps · Blanche = 2 temps · Noire = 1 temps · Croche = ½ temps (on compte « 1 et 2 et »).</li><li>Un point après une note ajoute la moitié de sa durée (blanche pointée = 3 temps).</li></ul>
<p><b>La mesure</b> : 4/4 = 4 noires par mesure, 3/4 = 3 noires (valse). Compte à voix haute « 1 2 3 4 » en jouant.</p>
<p><b>La partition de guitare</b> s'écrit en clé de sol mais <b>sonne une octave plus bas</b> que ce qui est écrit. Les doigtés sont notés : p i m a pour la main droite, 1 2 3 4 pour la main gauche, et un chiffre entouré (① à ⑥) pour la corde.</p>
<p>La tablature donne les cases mais pas toujours le rythme : utilise-la avec la partition ou un enregistrement.</p>`,
 ex:[{t:"Corde 1 à vide : 4 noires, 2 blanches, 1 ronde, puis 8 croches. Compte à voix haute.",tab:"1:0/i 1:0/m 1:0/i 1:0/m | 1:0/i*2 1:0/m*2 | 1:0/i*4 | 1:0/i*.5 1:0/m*.5 1:0/i*.5 1:0/m*.5 1:0/i*.5 1:0/m*.5 1:0/i*.5 1:0/m*.5",bpm:70},
     {t:"Mesure à 3 temps : basse au pouce sur le 1, puis deux accords de 3 cordes (valse).",tab:"6:0/p 3:0+2:0+1:0/ima 3:0+2:0+1:0/ima | 5:0/p 3:0+2:0+1:0/ima 3:0+2:0+1:0/ima",bpm:80},
     {t:"Reprends Au clair de la lune en comptant les temps à voix haute."}],
 tips:["Le métronome ne sert pas à aller vite : il sert à jouer régulier. Commence toujours lentement."]},

{id:"l13",m:"m2",t:"L'araignée (exercice chromatique)",min:10,
 goal:"Échauffer et rendre indépendants les 4 doigts de la main gauche, synchronisés avec i-m.",
 body:`<p>Cet exercice classique sert d'<b>échauffement</b> à chaque séance. Un doigt par case, de la corde 6 à la corde 1, cases 1-2-3-4.</p>
<ul><li>Garde les doigts <b>près des cordes</b>, même quand ils ne jouent pas.</li><li>Main droite : alternance i-m (ou p sur les cordes graves si tu préfères).</li><li>Commence très lent ; augmente de 4 BPM seulement quand c'est propre 3 fois de suite.</li></ul>`,
 ex:[{t:"Montée de la corde 6 à la corde 1.",tab:"6:1/i 6:2/m 6:3/i 6:4/m | 5:1/i 5:2/m 5:3/i 5:4/m | 4:1/i 4:2/m 4:3/i 4:4/m | 3:1/i 3:2/m 3:3/i 3:4/m | 2:1/i 2:2/m 2:3/i 2:4/m | 1:1/i 1:2/m 1:3/i 1:4/m",bpm:60},
     {t:"Descente en sens inverse (4-3-2-1 sur chaque corde, de la 1 à la 6).",tab:"1:4/i 1:3/m 1:2/i 1:1/m | 2:4/i 2:3/m 2:2/i 2:1/m | 3:4/i 3:3/m 3:2/i 3:1/m | 4:4/i 4:3/m 4:2/i 4:1/m | 5:4/i 5:3/m 5:2/i 5:1/m | 6:4/i 6:3/m 6:2/i 6:1/m",bpm:60},
     {t:"Variante 1-3-2-4 sur chaque corde (plus difficile).",tab:"6:1/i 6:3/m 6:2/i 6:4/m | 5:1/i 5:3/m 5:2/i 5:4/m | 4:1/i 4:3/m 4:2/i 4:4/m",bpm:50}],
 tips:["Note ton meilleur tempo propre dans le champ « Mon tempo » : c'est le meilleur indicateur de progrès technique."]},

/* ---------- MODULE 3 ---------- */
{id:"l14",m:"m3",t:"Basses à vide et mélodie",min:15,
 goal:"Jouer une basse au pouce et une note aiguë en même temps, puis en alternance.",
 body:`<p>C'est ce qui rend la guitare classique si riche : <b>une seule personne joue la basse et la mélodie</b>. Le pouce s'occupe des cordes graves pendant que i et m chantent en haut.</p>
<ul><li>Les deux notes simultanées doivent partir <b>exactement ensemble</b>.</li><li>La mélodie doit être un peu plus forte que la basse : c'est elle qu'on écoute.</li></ul>`,
 ex:[{t:"Basse + mélodie ensemble (corde 6 + notes de la corde 1).",tab:"6:0+1:0/pi 1:1/m 6:0+1:3/pi 1:1/m | 5:0+1:0/pi 2:3/m 5:0+2:1/pi*2",bpm:60},
     {t:"Alternance basse / aigu : la basse sonne pendant que la mélodie avance.",tab:"6:0/p 1:0/i 6:0/p 1:1/m | 5:0/p 1:3/i 5:0/p 1:1/m | 4:0/p 1:0/i 4:0/p 2:3/m | 6:0/p 2:1/i*3",bpm:66},
     {t:"Joue Au clair de la lune en ajoutant la basse 5 (La à vide) ou 4 (Ré à vide) sur le premier temps de chaque mesure."}],
 tips:["Si les deux notes ne partent pas ensemble, joue d'abord la basse seule puis la mélodie seule, puis superpose très lentement."]},

{id:"l15",m:"m3",t:"Premier morceau : l'Ode à la joie",min:20,
 goal:"Jouer en entier le thème de l'Ode à la joie (Beethoven), régulier et sans arrêt.",
 body:`<p>Le thème de la 9e symphonie de Beethoven n'utilise que <b>Do, Ré, Mi, Fa, Sol</b> sur les cordes 1 et 2, des notes que tu connais déjà.</p>
<p>Sur la mesure 4 (et 8), la première note est une <b>noire pointée</b> (1 temps ½) suivie d'une croche : « Mi—— Ré | Ré ».</p>
<p>Méthode : apprends 2 mesures à la fois, puis enchaîne 4, puis tout le morceau. Quand c'est solide, ajoute une basse au pouce (corde 5 case 3 = Do, ou corde 4 à vide = Ré) sur le premier temps.</p>`,
 ex:[{t:"Mesures 1 à 4.",tab:"1:0/i 1:0/m 1:1/i 1:3/m | 1:3/i 1:1/m 1:0/i 2:3/m | 2:1/i 2:1/m 2:3/i 1:0/m | 1:0/i*1.5 2:3/m*.5 2:3/i*2",bpm:72},
     {t:"Mesures 5 à 8 (presque pareil, mais finit sur Do).",tab:"1:0/i 1:0/m 1:1/i 1:3/m | 1:3/i 1:1/m 1:0/i 2:3/m | 2:1/i 2:1/m 2:3/i 1:0/m | 2:3/i*1.5 2:1/m*.5 2:1/i*2",bpm:72},
     {t:"Joue les 8 mesures d'affilée sans t'arrêter, même s'il y a une fausse note.",bpm:90}],
 tips:["Enregistre-toi au téléphone une fois le morceau appris : tu entendras des choses que tu ne remarques pas en jouant."]},

{id:"l16",m:"m3",t:"Premiers accords : Mi mineur et La mineur",min:15,
 goal:"Poser Em et Am proprement et passer de l'un à l'autre en 4 temps.",
 chords:["Em","Am"],
 body:`<p>Un <b>accord</b>, c'est plusieurs notes jouées ensemble. Dans les diagrammes, les cordes sont verticales (la 6 à gauche), les cases horizontales ; les chiffres dans les ronds sont les doigts de la main gauche. <b>o</b> = corde à vide, <b>x</b> = corde à ne pas jouer.</p>
<ul><li><b>Em</b> (Mi mineur) : doigts 2 et 3 en case 2 sur les cordes 5 et 4. On joue les 6 cordes.</li><li><b>Am</b> (La mineur) : doigt 1 case 1 corde 2, doigts 2 et 3 case 2 cordes 4 et 3. On ne joue pas la corde 6.</li></ul>
<p>Pour passer de Em à Am, les doigts 2 et 3 descendent <b>ensemble</b> d'une corde, puis le 1 se pose.</p>`,
 ex:[{t:"Plaque Em au pouce (glisse p sur les cordes, 4 temps), puis Am. Vérifie que chaque corde sonne.",tab:"6:0+5:2+4:2+3:0+2:0+1:0/p*4 | 5:0+4:2+3:2+2:1+1:0/p*4",bpm:60},
     {t:"Changements Em ↔ Am : 4 temps chacun, sans t'arrêter entre les deux.",bpm:60},
     {t:"Changements en 2 temps quand c'est fluide.",bpm:70}],
 tips:["Pour vérifier un accord, joue les cordes une par une : celle qui sonne mal te dit quel doigt corriger."]},

{id:"l17",m:"m3",t:"Les arpèges p-i-m-a et p-a-m-i",min:15,
 goal:"Jouer les arpèges de base régulièrement sur Em et Am.",
 body:`<p>Un <b>arpège</b> égrène les notes d'un accord une par une. C'est le cœur de la technique de main droite classique ; le guitariste Mauro Giuliani a écrit 120 exercices d'arpèges que tous les élèves travaillent encore.</p>
<ul><li>Le pouce joue la basse, i la corde 3, m la corde 2, a la corde 1.</li><li>Chaque doigt reste attitré à sa corde : la main ne bouge pas.</li><li>Laisse sonner toutes les notes (jeu en pincé).</li></ul>`,
 ex:[{t:"p-i-m-a sur Em puis Am.",tab:"6:0/p 3:0/i 2:0/m 1:0/a 6:0/p 3:0/i 2:0/m 1:0/a | 5:0/p 3:2/i 2:1/m 1:0/a 5:0/p 3:2/i 2:1/m 1:0/a",bpm:72},
     {t:"p-a-m-i (dans l'autre sens).",tab:"6:0/p 1:0/a 2:0/m 3:0/i 6:0/p 1:0/a 2:0/m 3:0/i | 5:0/p 1:0/a 2:1/m 3:2/i 5:0/p 1:0/a 2:1/m 3:2/i",bpm:72},
     {t:"p-i-m-a-m-i (aller-retour), en mesure à 3 temps.",tab:"6:0/p*.5 3:0/i*.5 2:0/m*.5 1:0/a*.5 2:0/m*.5 3:0/i*.5 | 5:0/p*.5 3:2/i*.5 2:1/m*.5 1:0/a*.5 2:1/m*.5 3:2/i*.5",bpm:60}],
 tips:["Fais d'abord les arpèges sur cordes à vide pour ne penser qu'à la main droite, puis ajoute les accords."]},

{id:"l18",m:"m3",t:"Accords Do, Sol, Ré, Mi7 et Ré mineur",min:20,
 goal:"Connaître les accords ouverts de base et enchaîner une grille de 4 accords.",
 chords:["C","G","D","E7","Dm"],
 body:`<p>Avec ces accords et Em/Am, tu peux accompagner un grand nombre de chansons.</p>
<ul><li><b>Do (C)</b> : basse sur la corde 5, ne pas jouer la 6.</li><li><b>Sol (G)</b> : les 6 cordes. Doigtés possibles 2-1-3 ou 3-2-4.</li><li><b>Ré (D)</b> et <b>Ré mineur (Dm)</b> : seulement les 4 cordes aiguës.</li><li><b>Mi7 (E7)</b> : comme Mi majeur avec un doigt en moins.</li></ul>
<p>Astuce des <b>doigts pivots</b> : de Do à La mineur, les doigts 1 et 2 ne bougent pas, seul le 3 se déplace.</p>`,
 ex:[{t:"Grille Am – Dm – E7 – Am, 4 temps par accord, arpège p-i-m-a.",bpm:60},
     {t:"Grille C – Am – Dm – G (la grille « des années 50 »), 4 temps par accord.",bpm:60},
     {t:"Grille Em – C – G – D, plaquée au pouce.",bpm:70}],
 tips:["Pose les doigts de l'accord suivant en pensant d'abord à celui qui bouge le moins : il sert d'ancre."]},

/* ---------- MODULE 4 ---------- */
{id:"l19",m:"m4",t:"La gamme de Do majeur",min:15,
 goal:"Jouer la gamme de Do sur une octave en 1re position, en butée, montée et descente.",
 body:`<p>La gamme de Do est la plus simple (aucune altération) et elle fait le lien entre toutes les notes vues jusqu'ici.</p>
<p>Do (corde 5 case 3, doigt 3) · Ré (4 à vide) · Mi (4 case 2, doigt 2) · Fa (4 case 3, doigt 3) · Sol (3 à vide) · La (3 case 2, doigt 2) · Si (2 à vide) · Do (2 case 1, doigt 1).</p>
<p>Travaille-la en <b>butée i-m</b>, puis en pincé, puis en commençant par m.</p>`,
 ex:[{t:"Montée et descente.",tab:"5:3/i 4:0/m 4:2/i 4:3/m | 3:0/i 3:2/m 2:0/i 2:1/m | 2:1/i 2:0/m 3:2/i 3:0/m | 4:3/i 4:2/m 4:0/i 5:3/m",bpm:60},
     {t:"En croches (2 notes par temps) au même tempo.",bpm:60},
     {t:"Monte de 4 BPM par jour en gardant un son égal. Note ton record ici."}],
 tips:["Une gamme bien faite, c'est un son égal sur chaque note : écoute plus que tu ne regardes tes doigts."]},

{id:"l20",m:"m4",t:"Le rythme : croches, liaisons et silences",min:15,
 goal:"Placer des croches et des silences exactement sur le métronome.",
 body:`<p>Le rythme, c'est ce qui fait qu'un morceau « avance ». Trois choses à maîtriser :</p>
<ul><li><b>Les croches</b> : deux notes par temps, comptées « 1 et 2 et ».</li><li><b>Les silences</b> (soupir = 1 temps, demi-soupir = ½) : on <b>étouffe</b> la corde en reposant le doigt ou la paume dessus.</li><li><b>Le temps fort</b> : le 1 de chaque mesure est un peu plus appuyé.</li></ul>`,
 ex:[{t:"Noire, deux croches, noire, deux croches (« 1, 2 et, 3, 4 et ») sur la corde 1.",tab:"1:0/i 1:0/m*.5 1:0/i*.5 1:0/m 1:0/i*.5 1:0/m*.5",bpm:70},
     {t:"Basse sur le temps 1 et accord sur 2 et 4, en étouffant sur le 3 (pose la paume).",tab:"5:0/p 3:2+2:1+1:0/ima 5:0/p 3:2+2:1+1:0/ima | 6:0/p 3:0+2:0+1:0/ima 6:0/p 3:0+2:0+1:0/ima",bpm:70},
     {t:"Joue l'Ode à la joie avec le métronome à 80, puis 92."}],
 tips:["Compte à voix haute. Si tu ne peux pas compter en jouant, c'est que le tempo est trop rapide."]},

{id:"l21",m:"m4",t:"Romance (thème des Jeux interdits)",min:25,
 goal:"Jouer les 8 premières mesures de la Romance anonyme en arpèges a-m-i.",
 body:`<p>Cette pièce espagnole anonyme du XIXe siècle est l'un des premiers « vrais » morceaux du répertoire classique. Elle est en <b>3/4</b>, et chaque temps contient <b>3 notes</b> (un triolet) : la mélodie sur la corde 1 jouée par <b>a</b>, puis les cordes 2 et 3 à vide par <b>m</b> et <b>i</b>.</p>
<ul><li>Le pouce joue la basse Mi (corde 6 à vide) avec la première note de chaque mesure.</li><li>La mélodie monte sur la corde 1 jusqu'à la case 12 : déplace toute la main, doigt 4 ou 3 sur la note, pouce qui glisse derrière le manche.</li><li>Ici, version simplifiée : sur les mesures 5 à 8, l'original change de basse (on la verra plus tard).</li></ul>
<p>La mélodie doit ressortir, les cordes à vide restent douces.</p>`,
 ex:[{t:"Mesures 1 à 4.",tab:"6:0+1:7/pa*.333 2:0/m*.333 3:0/i*.333 1:7/a*.333 2:0/m*.333 3:0/i*.333 1:7/a*.333 2:0/m*.333 3:0/i*.333 | 6:0+1:7/pa*.333 2:0/m*.333 3:0/i*.333 1:5/a*.333 2:0/m*.333 3:0/i*.333 1:3/a*.333 2:0/m*.333 3:0/i*.333 | 6:0+1:3/pa*.333 2:0/m*.333 3:0/i*.333 1:2/a*.333 2:0/m*.333 3:0/i*.333 1:0/a*.333 2:0/m*.333 3:0/i*.333 | 6:0+1:0/pa*.333 2:0/m*.333 3:0/i*.333 1:3/a*.333 2:0/m*.333 3:0/i*.333 1:7/a*.333 2:0/m*.333 3:0/i*.333",bpm:50},
     {t:"Mesures 5 à 8 (montée en case 12).",tab:"6:0+1:12/pa*.333 2:0/m*.333 3:0/i*.333 1:12/a*.333 2:0/m*.333 3:0/i*.333 1:12/a*.333 2:0/m*.333 3:0/i*.333 | 1:12/a*.333 2:0/m*.333 3:0/i*.333 1:10/a*.333 2:0/m*.333 3:0/i*.333 1:8/a*.333 2:0/m*.333 3:0/i*.333 | 1:8/a*.333 2:0/m*.333 3:0/i*.333 1:7/a*.333 2:0/m*.333 3:0/i*.333 1:5/a*.333 2:0/m*.333 3:0/i*.333 | 1:5/a*.333 2:0/m*.333 3:0/i*.333 1:7/a*.333 2:0/m*.333 3:0/i*.333 1:8/a*.333 2:0/m*.333 3:0/i*.333",bpm:50},
     {t:"Les 8 mesures enchaînées, en faisant chanter la mélodie.",bpm:60}],
 tips:["Travaille d'abord l'arpège a-m-i sur les cordes à vide jusqu'à ce qu'il soit automatique, puis ajoute la mélodie."]},

{id:"l22",m:"m4",t:"Rasgueado : le geste espagnol",min:15,
 goal:"Faire sonner un accord en balayant avec les doigts et le pouce, dans un rythme régulier.",
 body:`<p>Le <b>rasgueado</b> est le geste de la guitare espagnole et flamenca : on balaie les cordes avec le <b>dos des ongles</b> en ouvrant les doigts.</p>
<ul><li><b>i vers le bas</b> : l'index replié s'ouvre et frappe les cordes de la 6 vers la 1 (avec l'ongle).</li><li><b>p vers le bas</b> : le pouce balaie de la 6 à la 1, son plus doux et chaud.</li><li><b>i vers le haut</b> : l'index revient de la 1 vers la 4.</li><li>Le poignet reste souple, le mouvement vient des doigts.</li></ul>`,
 chords:["Am","E7"],
 ex:[{t:"Sur Am : i bas, i haut en croches régulières (« 1 et 2 et »).",bpm:70},
     {t:"Alterne Am et E7, deux mesures chacun, rythme p (1) – i bas (2) – i haut (et) – i bas (3) – i haut (et).",bpm:70},
     {t:"Rasgueado en 4 doigts : ouvre a, m, i l'un après l'autre (« trrr ») puis i sur le temps. Très lent au début.",bpm:50}],
 tips:["Garde le rasgueado court dans tes séances (5 min) au début : il fatigue vite les doigts et les ongles."]},

{id:"l23",m:"m4",t:"Et après ? Ton programme de pièces",min:10,
 goal:"Choisir tes prochains morceaux et organiser la suite de ton apprentissage.",
 body:`<p>Bravo, tu as fait le tour des bases ! Voici une progression classique que suivent beaucoup de méthodes, toutes ces pièces sont dans le domaine public et faciles à trouver gratuitement :</p>
<ol><li><b>Fernando Sor</b> : études op. 60 n°1 et op. 35 (les premières), Andantino op. 44.</li>
<li><b>Matteo Carcassi</b> : préludes et petites pièces de la Méthode op. 59.</li>
<li><b>Ferdinando Carulli</b> : Andantino, Valse en mi mineur.</li>
<li><b>Mauro Giuliani</b> : les 120 arpèges op. 1, quelques-uns par séance.</li>
<li><b>Francisco Tárrega</b> : <i>Lágrima</i> et <i>Adelita</i> quand tu seras à l'aise avec les positions hautes.</li></ol>
<p>Garde le même schéma de séance : échauffement, technique (gamme, arpèges), morceau en cours, et un morceau que tu connais déjà pour le plaisir.</p>
<p>Une ou deux leçons avec un professeur, même ponctuelles, valent de l'or pour corriger la posture et la main droite. Les sites listés dans <a href="#outils">Outils</a> proposent aussi des méthodes complètes gratuites.</p>`,
 ex:[{t:"Choisis un morceau dans la liste et télécharge la partition (IMSLP ou méthode gratuite de thisisclassicalguitar.com)."},
     {t:"Découpe-le en sections de 4 mesures et note-les dans ton journal de séances."},
     {t:"Rejoue tous les morceaux du parcours d'affilée : c'est ton premier mini-récital !"}],
 tips:["Progresser, c'est surtout jouer un peu tous les jours : 20 minutes quotidiennes valent mieux que 2 heures le dimanche."]},

/* ---------- MODULE 5 : CHANSONS ---------- */
{id:"s1",m:"m5",t:"Gratter les cordes sur une guitare classique",min:15,
 goal:"Gratter un accord en rythme régulier, vers le bas et vers le haut, avec un bras détendu.",
 body:`<p>Pour accompagner une chanson, on <b>gratte</b> les cordes (en anglais <i>strumming</i>) au lieu de les pincer une par une. Sur des cordes nylon, deux façons de faire :</p>
<ul><li><b>Au pouce</b> : vers le bas avec la pulpe. Son doux et rond, très bien pour commencer et pour les passages calmes.</li>
<li><b>À l'index</b> : vers le bas avec le dos de l'ongle, vers le haut avec la pulpe. Son plus brillant, c'est le geste qu'on utilise pour Riptide.</li></ul>
<p>Le mouvement vient de l'<b>avant-bras et du poignet</b>, souple, comme si tu secouais de l'eau de ta main. Les doigts ne se crispent pas.</p>
<p><b>La règle d'or</b> : ta main fait des allers-retours réguliers <b>en continu</b> : vers le bas sur les temps (1 2 3 4), vers le haut sur les « et ». Quand le rythme demande un silence, la main continue de bouger mais passe au-dessus des cordes sans les toucher. C'est ce mouvement qui garde le tempo.</p>
<p>Vers le haut, inutile de toucher les 6 cordes : les 3 ou 4 aiguës suffisent.</p>`,
 strums:[{lab:"4 coups vers le bas",pat:"D-D-D-D-",ch:["Em","Em"],bpm:70},{lab:"Allers-retours en croches",pat:"DUDUDUDU",ch:["Em","Em"],bpm:70}],
 ex:[{t:"Em, 4 coups vers le bas par mesure, au pouce puis à l'index. Pendant 2 minutes sans t'arrêter.",bpm:70},
     {t:"Em en allers-retours (bas-haut sur chaque temps). Garde le bras détendu, compte « 1 et 2 et 3 et 4 et ».",bpm:70},
     {t:"Toujours en allers-retours, mais ne touche les cordes que sur 1, 2, 3, 4 et sur le « et » du 4. La main continue de bouger dans le vide sur les autres « et ».",bpm:70}],
 tips:["Si tu accroches les cordes, tiens ta main un peu plus loin de la caisse et gratte plus légèrement : la vitesse vient de la souplesse, pas de la force."]},

{id:"s2",m:"m5",t:"Am, G et C : les trois accords de Riptide",min:20,
 goal:"Poser Am, G et C proprement et passer de l'un à l'autre au moins 30 fois par minute.",
 chords:["Am","G","C"],
 body:`<p>Presque toute la chanson tourne sur ces trois accords. Les connaître, c'est déjà 90 % du morceau.</p>
<ul><li><b>Am</b> : tu l'as vu en leçon 16 (doigt 1 corde 2 case 1, doigts 2 et 3 en case 2 sur les cordes 4 et 3).</li>
<li><b>G</b> : doigt 2 corde 6 case 3, doigt 1 corde 5 case 2, doigt 3 corde 1 case 3. On gratte les 6 cordes.</li>
<li><b>C</b> : doigt 3 corde 5 case 3, doigt 2 corde 4 case 2, doigt 1 corde 2 case 1. On ne gratte pas la corde 6.</li></ul>
<p><b>Le raccourci Am → C</b> : les doigts 1 et 2 ne bougent pas ! Seul le doigt 3 passe de la corde 3 (case 2) à la corde 5 (case 3). Entraîne-toi à ne bouger que lui.</p>
<p><b>Les changements en une minute</b> (exercice rendu célèbre par le prof Justin Sandercoe) : tu choisis deux accords, tu lances 60 secondes et tu comptes combien de fois tu passes de l'un à l'autre en grattant une fois chaque accord. On n'a pas besoin d'être en rythme, c'est la vitesse de la main gauche qu'on muscle. Fais-le chaque jour et note ton record : il monte très vite.</p>`,
 widget:"chg",
 ex:[{t:"Changements en une minute : Am ↔ G, G ↔ C, puis C ↔ Am. Objectif 30 par minute pour chaque paire."},
     {t:"Am | G | C | C : 4 coups vers le bas par accord, sans t'arrêter entre deux accords.",bpm:60},
     {t:"Pareil en lâchant l'accord sur le 4e temps pour préparer le suivant à l'avance : un son un peu « vide » sur le 4 est normal et tout à fait acceptable.",bpm:70}],
 tips:["Pour changer plus vite, regarde l'accord suivant avant d'y aller, et pose d'abord le doigt qui est sur la corde la plus grave."]},

{id:"s3",m:"m5",t:"Le rythme de Riptide",min:20,
 goal:"Jouer les deux rythmes du morceau (couplet et refrain) sur Am – G – C sans perdre le tempo.",
 body:`<p>Riptide se joue avec deux rythmes simples. En notation « Bas / Haut » sur une mesure comptée « 1 et 2 et 3 et 4 et » :</p>
<ul><li><b>Couplet (et intro)</b> : <b>B · B · · H B H</b>. Le 3 est un coup dans le vide.</li>
<li><b>Refrain</b> : <b>B · B H · H B H</b>. On ajoute un coup vers le haut juste après le 2.</li></ul>
<p>Garde le mouvement continu de la leçon précédente : bas sur chaque temps, haut sur chaque « et », et tu ne touches simplement pas les cordes sur les cases vides. Clique sur « Écouter le rythme » pour l'entendre.</p>
<p>Pour démarrer, joue <b>un accord par mesure</b> : Am | G | C | C. Dans l'enregistrement, les changements Am → G sont plus rapprochés : une fois la version lente solide, écoute le morceau et cale tes changements dessus.</p>
<p>Le morceau original va à environ <b>102 BPM</b>. Monte par paliers : 60 → 70 → 85 → 102.</p>`,
 strums:[{lab:"Couplet",pat:"D-D--UDU",ch:["Am","G","C","C"],bpm:80},{lab:"Refrain",pat:"D-DU-UDU",ch:["Am","G","C","C"],bpm:80}],
 ex:[{t:"Rythme du couplet sur Am seul, en boucle, jusqu'à ce qu'il soit automatique.",bpm:60},
     {t:"Rythme du couplet sur Am | G | C | C.",bpm:70},
     {t:"Rythme du refrain sur Am | G | C | C.",bpm:70},
     {t:"Enchaîne 4 tours de couplet puis 4 tours de refrain sans t'arrêter. Note ton tempo propre.",bpm:85}],
 tips:["Si un changement casse le rythme, simplifie : garde le rythme dans la main droite et grattes-en les cordes à vide pendant le changement. Le rythme ne s'arrête jamais, la main gauche le rattrape."]},

{id:"s4",m:"m5",t:"Le Fa facile (Fmaj7)",min:15,
 goal:"Jouer un Fa sans barré et l'enchaîner avec C et Am.",
 chords:["Fmaj7","F"],
 body:`<p>Le vrai accord de Fa demande un <b>barré</b> (un doigt couché sur toutes les cordes), trop dur pour l'instant. Deux versions faciles marchent très bien pour Riptide, où le Fa n'arrive qu'au pré-refrain et au pont :</p>
<ul><li><b>Fmaj7</b> : doigt 3 corde 4 case 3, doigt 2 corde 3 case 2, doigt 1 corde 2 case 1, corde 1 à vide. Gratte seulement les 4 cordes aiguës.</li>
<li><b>Petit Fa</b> : pareil, mais le doigt 1 couche les cordes 2 et 1 en case 1. Un peu plus dur, son plus proche du vrai Fa.</li></ul>
<p><b>Le raccourci C → Fmaj7</b> : le doigt 1 reste sur la corde 2 case 1. Les doigts 2 et 3 descendent ensemble d'une corde.</p>`,
 widget:"chg",
 ex:[{t:"Plaque Fmaj7 et joue les 4 cordes une par une : chacune doit sonner clairement."},
     {t:"Changements en une minute : C ↔ Fmaj7 puis Am ↔ Fmaj7."},
     {t:"Grille Am | G | C | Fmaj7 avec le rythme du couplet.",bpm:70}],
 tips:["Pour ne pas toucher la corde 5 sur le Fa, commence ton coup de grattage un peu plus bas, au niveau de la corde 4."]},

{id:"s5",m:"m5",t:"Riptide en entier",min:30,
 goal:"Jouer Riptide du début à la fin sans t'arrêter, d'abord seul puis avec l'enregistrement.",
 body:`<p>Tu as tous les éléments. Il reste à les mettre bout à bout. Le morceau suit une structure classique de chanson pop : <b>intro → couplet → refrain → couplet → refrain → pont → refrain</b>.</p>
<ul><li><b>Intro, couplets, refrains</b> : Am – G – C en boucle (rythme couplet ou refrain selon la partie).</li>
<li><b>Pré-refrain et pont</b> : c'est là qu'arrive le Fa (Fmaj7).</li></ul>
<p>Pour avoir les paroles avec les accords au bon endroit, cherche « Riptide chords » sur Ultimate Guitar (la version la plus consultée, capo en case 1) et ajoute-la à tes favoris. Je ne recopie pas les paroles ici.</p>
<p><b>Pour jouer avec l'enregistrement</b>, mets un capodastre en case 1 : le morceau original est un demi-ton plus haut que les formes Am – G – C. Sans capo, tu peux tout à fait le jouer seul, c'est juste un peu plus grave.</p>
<p><b>Méthode</b> : apprends chaque partie séparément, puis enchaîne. Quand tu joues en entier, <b>ne t'arrête jamais</b> : si tu rates un accord, saute-le et reprends au suivant, comme en concert.</p>`,
 ex:[{t:"Joue chaque partie séparément 3 fois : intro, couplet, refrain, pré-refrain, pont."},
     {t:"Morceau entier sans t'arrêter, au métronome lent.",bpm:70},
     {t:"Morceau entier à 85 BPM.",bpm:85},
     {t:"Morceau entier au tempo d'origine.",bpm:102},
     {t:"Avec l'enregistrement original, capo en case 1. Le premier jour, contente-toi de suivre ; au bout de quelques fois tu seras calé."}],
 tips:["Coche l'étape « Morceau entier » dans l'onglet Chansons le jour où tu le joues de bout en bout sans arrêt : c'est ton premier gros jalon !"]},

{id:"s6",m:"m5",t:"Chanter en jouant",min:20,
 goal:"Chanter Riptide en t'accompagnant, sans que la main droite s'arrête.",
 body:`<p>Chanter et jouer en même temps, c'est faire deux choses à la fois. Le secret : rendre la guitare <b>automatique</b>, pour que ton attention aille au chant. On y va par étapes, et on ne passe à la suivante que quand la précédente est facile.</p>
<ol><li><b>Rythme automatique</b> : gratte la grille en regardant ailleurs, ou en racontant ta journée à voix haute. Si la main s'arrête, ce n'est pas encore automatique.</li>
<li><b>Fredonner</b> la mélodie par-dessus, bouche fermée.</li>
<li><b>Parler les paroles</b> en rythme, sans chanter.</li>
<li><b>Chanter un couplet sur un seul accord</b> (Am en boucle) : la main gauche ne bouge plus, tu te concentres sur la voix et la main droite.</li>
<li><b>Repérer les changements</b> : sur ta feuille de paroles, souligne la syllabe où chaque accord change. C'est ton point de repère.</li>
<li><b>Simplifier si besoin</b> : en chantant, passe à 4 coups vers le bas par mesure. Puis remets le vrai rythme quand ça devient facile.</li></ol>`,
 ex:[{t:"2 minutes de grille Am – G – C en parlant d'autre chose à voix haute, sans que la main s'arrête."},
     {t:"Fredonne puis parle les paroles du premier couplet en jouant."},
     {t:"Chante le premier couplet et le refrain avec 4 coups vers le bas par mesure.",bpm:85},
     {t:"Chante tout le morceau avec le vrai rythme. Enregistre-toi au téléphone et réécoute."}],
 tips:["Pas besoin de chanter fort ni « bien » au début : chante doucement, à l'aise. La justesse vient avec l'habitude.","Si c'est trop aigu ou trop grave pour ta voix, va voir la leçon sur le capodastre."]},

{id:"s7",m:"m5",t:"Le capodastre et ta voix",min:15,
 goal:"Utiliser un capodastre pour mettre une chanson à la hauteur de ta voix.",
 body:`<p>Le <b>capodastre</b> (ou « capo ») est une pince qui appuie sur toutes les cordes à une case. Tu gardes les mêmes formes d'accords, mais tout sonne plus aigu : un demi-ton par case.</p>
<ul><li><b>Pour jouer avec un enregistrement</b> : beaucoup de tablatures indiquent « capo 1 », « capo 2 »… Mets-le à la case indiquée et joue les formes notées.</li>
<li><b>Pour ta voix</b> : si une chanson est trop grave pour toi, monte le capo d'une ou deux cases. Si elle est trop aiguë, enlève-le, ou utilise d'autres formes d'accords plus graves.</li>
<li>Place-le <b>juste derrière la frette</b>, comme un doigt, bien droit, et réaccorde si besoin.</li></ul>
<p><b>Attention à l'achat</b> : la touche d'une guitare classique est <b>plate</b> et plus large. Prends un capo marqué « guitare classique » ou à touche plate, sinon il appuiera mal sur les cordes du milieu.</p>`,
 ex:[{t:"Joue Riptide sans capo, puis capo 1, 2 et 3. Chante le refrain à chaque fois et note la case où ta voix est la plus à l'aise."},
     {t:"Dans l'onglet Chansons, note pour chaque morceau la case de capo qui te convient."}],
 tips:["Ta case idéale n'est pas forcément celle de l'original : chanter dans ta tessiture compte plus que coller à l'enregistrement."]},

{id:"s8",m:"m5",t:"Apprendre n'importe quelle chanson",min:15,
 goal:"Avoir une méthode pour apprendre seul une nouvelle chanson, du choix jusqu'au chant.",
 body:`<p>Tu as fait le chemin complet avec Riptide. La même méthode marche pour n'importe quelle chanson :</p>
<ol><li><b>Choisir</b> une chanson que tu aimes, avec 3 à 5 accords que tu connais (regarde le niveau sur le site de tablatures).</li>
<li><b>Lister les accords</b> et apprendre ceux qui manquent (diagrammes dans Outils).</li>
<li><b>Changements en une minute</b> sur les paires les plus difficiles.</li>
<li><b>Trouver le rythme</b> en écoutant : commence par 4 coups vers le bas, puis affine.</li>
<li><b>Découper</b> en parties (couplet, refrain…) et les apprendre une par une.</li>
<li><b>Enchaîner</b> sans t'arrêter, au métronome, puis avec l'enregistrement.</li>
<li><b>Chanter</b> avec les étapes de la leçon précédente, et régler le capo pour ta voix.</li></ol>
<p>L'onglet <a href="#chansons">Chansons</a> te propose des morceaux avec les mêmes accords que Riptide ou presque. Suis chacun avec les 6 étapes.</p>`,
 ex:[{t:"Ajoute une deuxième chanson dans l'onglet Chansons."},
     {t:"Fais les étapes 1 à 4 de la méthode sur cette chanson."},
     {t:"Va jusqu'à l'étape « Chanté en jouant » pour ta deuxième chanson."}],
 tips:["Alterne : une chanson pour le plaisir, une leçon du parcours classique pour la technique. Les deux se nourrissent : les arpèges classiques donnent de super accompagnements de chansons."]},

/* ---------- MODULE 6 : PERFECT ---------- */
{id:"p1",m:"m6",t:"Perfect : les 4 accords « ancrés »",min:20,
 goal:"Enchaîner G, Em7, Cadd9 et D presque sans lever les doigts, grâce aux deux doigts qui ne bougent pas.",
 chords:["G(4)","Em7","Cadd9","D"],
 body:`<p>Perfect tourne sur <b>G, Em, C et D</b>, avec un <b>capo en case 1</b> pour être dans la tonalité du disque. Tu connais déjà G et C grâce à Riptide.</p>
<p>Le secret des guitaristes pour cette chanson : jouer des versions « ancrées » de ces accords. Les <b>doigts 3 et 4 restent posés en case 3 sur les cordes 2 et 1</b> pendant G, Em7 et Cadd9. Seuls les doigts 1 et 2 bougent. Résultat : des changements très faciles et un son plus riche, comme sur l'enregistrement.</p>
<ul><li><b>G (doigts 3-4)</b> : doigt 2 corde 6 case 3, doigt 1 corde 5 case 2, doigts 3 et 4 sur les cordes 2 et 1 en case 3.</li>
<li><b>Em7</b> : doigts 1 et 2 en case 2 sur les cordes 5 et 4, l'ancre ne bouge pas.</li>
<li><b>Cadd9</b> : doigt 2 corde 5 case 3, doigt 1 corde 4 case 2, l'ancre ne bouge pas. Ne gratte pas la corde 6.</li>
<li><b>D</b> : là, tu lâches l'ancre. Doigts 1-3-2 sur les cordes 3-2-1 (leçon 18).</li></ul>
<p>Les versions simples (G, Em, C, D de la leçon 18) marchent aussi : prends celles qui te viennent le plus facilement.</p>`,
 widget:"chg",
 ex:[{t:"Plaque chaque accord et joue les cordes une par une : tout doit sonner, surtout les cordes 2 et 1 sous l'ancre."},
     {t:"Changements en une minute : G ↔ Em, puis C ↔ D (le seul changement où toute la main bouge)."},
     {t:"Grille du couplet : G | Em | C | D, 4 coups vers le bas par accord.",bpm:63}],
 tips:["Pour l'accord D, pose d'abord le doigt 3 (corde 2 case 3) : c'est déjà la place de ton ancre, il n'a presque pas à bouger."]},

{id:"p2",m:"m6",t:"Le balancement en 12/8",min:20,
 goal:"Gratter Perfect avec le bon balancement, en comptant 4 groupes de 3.",
 body:`<p>Perfect est en <b>12/8</b> : chaque mesure contient <b>4 temps</b>, et chaque temps se divise en <b>3</b> (au lieu de 2 dans Riptide). On compte : « <b>1</b>-2-3, <b>2</b>-2-3, <b>3</b>-2-3, <b>4</b>-2-3 ». C'est ce qui donne l'impression de bercer, comme une valse lente.</p>
<ul><li><b>Version facile</b> : un coup vers le bas au début de chaque groupe, 4 coups par mesure.</li>
<li><b>Version du morceau</b> : 12 coups vers le bas réguliers par mesure, en appuyant un peu plus le premier de chaque groupe de 3.</li></ul>
<p>Tempo du disque : environ <b>63 temps par minute</b> (un temps = un groupe de 3). Au pouce, le son est doux et chaud : parfait pour cette chanson sur une guitare classique.</p>
<p><b>Les grilles</b> : couplet G | Em | C | D ; refrain Em | C | G | D. Dans le pré-refrain et vers la fin, certains accords ne durent que 2 temps (2 accords par mesure) : écoute le morceau pour les repérer.</p>`,
 strums:[{lab:"Version facile : 4 coups par mesure",pat:"D--D--D--D--",ch:["G(4)","Em7","Cadd9","D"],bpm:63},{lab:"Version du morceau : 12 coups",pat:"DDDDDDDDDDDD",ch:["Em7","Cadd9","G(4)","D"],bpm:63}],
 ex:[{t:"Compte à voix haute « 1-2-3, 2-2-3… » en tapant du pied sur les chiffres en gras, sans guitare, sur le métronome.",bpm:63},
     {t:"Version facile sur la grille du couplet.",bpm:63},
     {t:"Version 12 coups sur la grille du refrain, en marquant le début de chaque groupe.",bpm:55},
     {t:"Couplet puis refrain enchaînés, 4 tours de chaque, sans t'arrêter.",bpm:63}],
 tips:["Si tu te perds, reviens à 4 coups par mesure : le balancement reste juste et ça sonne déjà bien."]},

{id:"p3",m:"m6",t:"Perfect en arpèges : la version qui fait son effet",min:25,
 goal:"Jouer le couplet en arpèges doux puis le refrain gratté : c'est le contraste qui impressionne.",
 body:`<p>C'est là que ta guitare classique devient un atout. Joue le <b>couplet en arpèges</b> (doux, intime) puis le <b>refrain gratté</b> (plus fort) : ce changement d'intensité donne tout de suite un rendu « pro ».</p>
<p>L'arpège colle parfaitement au 12/8 : chaque mesure fait <b>p-i-m-a-m-i</b> deux fois, soit 12 notes. Le pouce joue la basse de l'accord : corde 6 pour G et Em7, corde 5 pour Cadd9, corde 4 pour D.</p>
<p>Tu as déjà travaillé ce geste en leçon 17 : c'est le même, appliqué à une vraie chanson.</p>`,
 ex:[{t:"Arpège sur G (doigts 3-4) puis Em7.",tab:"6:3/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333 6:3/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333 | 6:0/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333 6:0/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333",bpm:60},
     {t:"Arpège sur Cadd9 puis D.",tab:"5:3/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333 5:3/p*.333 3:0/i*.333 2:3/m*.333 1:3/a*.333 2:3/m*.333 3:0/i*.333 | 4:0/p*.333 3:2/i*.333 2:3/m*.333 1:2/a*.333 2:3/m*.333 3:2/i*.333 4:0/p*.333 3:2/i*.333 2:3/m*.333 1:2/a*.333 2:3/m*.333 3:2/i*.333",bpm:60},
     {t:"Grille du couplet entière en arpèges : G | Em7 | Cadd9 | D.",bpm:63},
     {t:"Couplet en arpèges, puis refrain gratté (12 coups), sans t'arrêter au passage.",bpm:63}],
 tips:["Pour le passage arpèges → grattage, gratte le dernier temps du couplet un peu plus fort : ça annonce le refrain."]},

{id:"p4",m:"m6",t:"Chanter Perfect et la jouer pour quelqu'un",min:20,
 goal:"Chanter Perfect en t'accompagnant, et être prêt à la jouer devant quelqu'un sans stress.",
 body:`<p>Les étapes pour chanter sont les mêmes que pour Riptide (leçon C6) : rythme automatique, fredonner, parler les paroles, puis chanter. La balade est lente, ça aide beaucoup.</p>
<p><b>Ta voix</b> : Ed Sheeran chante assez haut. Essaie capo 0, 1, 2 et 3 et garde la case où le refrain passe sans forcer (leçon C7). Personne n'entendra la différence avec l'original.</p>
<p><b>Pour la jouer devant quelqu'un</b> :</p>
<ul><li>Tu es prêt quand tu la joues <b>3 fois de suite sans t'arrêter</b>, même avec de petites erreurs.</li>
<li>Prépare une version courte si besoin : intro en arpèges, un couplet, un refrain, fin sur G.</li>
<li>Accorde-toi avant, pas devant elle, et mets le capo à l'avance.</li>
<li>Si tu rates un accord, <b>continue</b> : personne ne remarque une fausse note, tout le monde remarque un arrêt.</li>
<li>Finis en laissant sonner le dernier accord. Le silence fait partie du morceau.</li></ul>`,
 ex:[{t:"Chante le premier couplet avec 4 coups par mesure.",bpm:63},
     {t:"Trouve ta case de capo et note-la dans Mes chansons."},
     {t:"Joue ta version complète 3 fois de suite sans t'arrêter, en t'enregistrant la 3e fois."},
     {t:"Répétition générale : joue-la devant une autre personne (ami, famille) avant le grand jour."}],
 tips:["Le trac fait accélérer : prends un tempo un peu plus lent que d'habitude quand tu joues pour quelqu'un."]}
];

const CHORDS={
 Em:{f:[0,2,2,0,0,0],d:[0,2,3,0,0,0]},
 Am:{f:[-1,0,2,2,1,0],d:[0,0,2,3,1,0]},
 C:{f:[-1,3,2,0,1,0],d:[0,3,2,0,1,0]},
 G:{f:[3,2,0,0,0,3],d:[2,1,0,0,0,3]},
 D:{f:[-1,-1,0,2,3,2],d:[0,0,0,1,3,2]},
 Dm:{f:[-1,-1,0,2,3,1],d:[0,0,0,2,3,1]},
 E:{f:[0,2,2,1,0,0],d:[0,2,3,1,0,0]},
 E7:{f:[0,2,0,1,0,0],d:[0,2,0,1,0,0]},
 A:{f:[-1,0,2,2,2,0],d:[0,0,1,2,3,0]},
 Fmaj7:{f:[-1,-1,3,2,1,0],d:[0,0,3,2,1,0]},
 F:{f:[-1,-1,3,2,1,1],d:[0,0,3,2,1,1]},
 Cmaj7:{f:[-1,3,2,0,0,0],d:[0,3,2,0,0,0]},
 "G(4)":{f:[3,2,0,0,3,3],d:[2,1,0,0,3,4]},
 Cadd9:{f:[-1,3,2,0,3,3],d:[0,2,1,0,3,4]},
 Em7:{f:[0,2,2,0,3,3],d:[0,1,2,0,3,4]},
 Dsus4:{f:[-1,-1,0,2,3,3],d:[0,0,0,1,3,4]},
 A7sus4:{f:[-1,0,2,0,3,3],d:[0,0,1,0,3,4]},
 Bm:{f:[-1,2,4,4,3,2],d:[0,1,3,4,2,1]},
 "F#m":{f:[2,4,4,2,2,2],d:[1,3,4,1,1,1]}
};
const CHORD_FR={"G(4)":"Sol (doigts 3-4)",Cadd9:"Do add9",Em:"Mi mineur",Am:"La mineur",C:"Do majeur",G:"Sol majeur",D:"Ré majeur",Dm:"Ré mineur",E:"Mi majeur",E7:"Mi 7",A:"La majeur",Fmaj7:"Fa facile",F:"Petit Fa",Cmaj7:"Do maj7",Em7:"Mi mineur 7",Dsus4:"Ré sus4",A7sus4:"La 7 sus4",Bm:"Si mineur (barré)","F#m":"Fa# mineur (barré)"};
const BASIC_CHORDS=["Em","Am","C","G","D","Dm","E","E7","A","Fmaj7","F"];

const SONG_STEPS=["Accords en place","Changements fluides","Rythme trouvé","Morceau entier","Chanté en jouant","Avec l'enregistrement"];
const RIPTIDE={id:"riptide",t:"Riptide",a:"Vance Joy",ch:"Am G C Fmaj7",capo:"1 pour jouer avec le disque",bpm:102,goal:true,note:"Rythme couplet B·B··HBH, refrain B·BH·HBH. Le Fa seulement au pré-refrain et au pont.",st:{}};
/* Bibliothèque : accords et capo usuels des versions guitare les plus jouées. Paroles : sur les sites de tablatures (lien « Paroles et accords »). */
const LIBRARY=[
 /* Niveau 1 : 2 à 4 accords, une grille qui tourne */
 {id:"vent",t:"Le vent nous portera",a:"Noir Désir",ch:"Em D",lvl:1,lang:"FR",style:"Rock",pat:"D-D-DUDU",tip:"Seulement 2 accords : Em pendant 4 mesures, D 2 mesures, Em 2 mesures. La chanson idéale pour un tout premier morceau chanté."},
 {id:"jetplane",t:"Leaving on a Jet Plane",a:"John Denver",ch:"G C D",lvl:1,lang:"EN",style:"Folk",pat:"D-DU-UDU",tip:"3 accords, tempo calme : parfaite pour s'entraîner à chanter en jouant."},
 {id:"badmoon",t:"Bad Moon Rising",a:"Creedence Clearwater Revival",ch:"D A G",lvl:1,lang:"EN",style:"Rock",pat:"D-DUD-DU",tip:"Rythme entraînant et changements rapides entre A et G : bon exercice de main gauche."},
 {id:"alabama",t:"Sweet Home Alabama",a:"Lynyrd Skynyrd",ch:"D C G",lvl:1,lang:"EN",style:"Rock",pat:"D-DUD-DU",tip:"Grille D – C – G en boucle sur tout le morceau. Le riff de l'intro viendra plus tard."},
 {id:"birds",t:"Three Little Birds",a:"Bob Marley",ch:"A D E",lvl:1,lang:"EN",style:"Reggae",pat:"-U-U-U-U",tip:"Rythme reggae : on gratte seulement sur les « et », vers le haut. Très bon pour le placement rythmique."},
 {id:"heaven",t:"Knockin' on Heaven's Door",a:"Bob Dylan",ch:"G D Am C",lvl:1,lang:"EN",style:"Folk",pat:"D-D-DUDU",tip:"Lent et répétitif (G – D – Am puis G – D – C). Parfait pour un premier chant."},
 {id:"riptide",t:"Riptide",a:"Vance Joy",ch:"Am G C Fmaj7",capo:"1",lvl:1,lang:"EN",style:"Pop folk",pat:"D-D--UDU",tip:"Ton objectif ! Am – G – C presque tout le temps, le Fa seulement au pré-refrain et au pont. Voir la piste Chansons."},
 /* Niveau 2 : 4 à 6 accords, rythmes plus variés */
 {id:"standbyme",t:"Stand by Me",a:"Ben E. King",ch:"G Em C D",lvl:2,lang:"EN",style:"Soul",pat:"D-D-DUDU",tip:"Une seule grille en boucle (G – Em – C – D). Très beau aussi en arpèges p-i-m-a."},
 {id:"zombie",t:"Zombie",a:"The Cranberries",ch:"Em C G D",lvl:2,lang:"EN",style:"Rock",pat:"D-DU-UDU",tip:"4 accords en boucle sur tout le morceau. Joue fort sur le refrain, plus doux sur les couplets."},
 {id:"browneyed",t:"Brown Eyed Girl",a:"Van Morrison",ch:"G C D Em",lvl:2,lang:"EN",style:"Pop rock",pat:"D-DU-UDU",tip:"Tempo vif : travaille les changements G ↔ C en une minute avant."},
 {id:"perfect",t:"Perfect",a:"Ed Sheeran",ch:"G Em C D",capo:"1",lvl:2,lang:"EN",style:"Balade",pat:"D--D--D--D--",tip:"Ta 2e chanson à alterner avec Riptide. En 12/8 (4 groupes de 3) : couplet en arpèges, refrain gratté. Elle a sa propre piste de 4 leçons (P1 à P4)."},
 {id:"vivalavida",t:"Viva la Vida",a:"Coldplay",ch:"C D G Em",capo:"1",lvl:2,lang:"EN",style:"Pop",pat:"D-D-D-DU",tip:"La grille C – D – G – Em tourne sur presque tout le morceau."},
 {id:"imyours",t:"I'm Yours",a:"Jason Mraz",ch:"G D Em C",capo:"4",lvl:2,lang:"EN",style:"Pop reggae",pat:"-U-U-U-U",tip:"Accords faciles, mais le rythme chaloupé demande de l'entraînement. Commence par 4 coups vers le bas."},
 {id:"lethergo",t:"Let Her Go",a:"Passenger",ch:"C G Am F",capo:"7",lvl:2,lang:"EN",style:"Folk",pat:"D-D-DUDU",tip:"Mêmes formes que Riptide. Utilise Fmaj7 à la place du Fa barré."},
 {id:"imagine",t:"Imagine",a:"John Lennon",ch:"C Cmaj7 F Am Dm G E7",lvl:2,lang:"EN",style:"Balade",pat:"D-D-D-D-",tip:"Joue-la lentement en arpèges p-i-m-a : elle sonne très bien sur une guitare classique."},
 /* Niveau 3 : barrés, arpèges, morceaux plus longs */
 {id:"hallelujah",t:"Hallelujah",a:"Leonard Cohen",ch:"C Am F G E7",lvl:3,lang:"EN",style:"Balade",pat:"D-D-D-",tip:"En 3 temps. Superbe en arpèges : p-i-m-a-m-i par mesure."},
 {id:"risingsun",t:"The House of the Rising Sun",a:"The Animals",ch:"Am C D F E",lvl:3,lang:"EN",style:"Folk rock",pat:"D-D-D-",tip:"Le morceau parfait pour un guitariste classique : arpèges en 3 temps (p-i-m-a-m-i), basse au pouce."},
 {id:"wonderwall",t:"Wonderwall",a:"Oasis",ch:"Em7 G Dsus4 A7sus4",capo:"2",lvl:3,lang:"EN",style:"Rock",pat:"D-D-DUDU",tip:"Les doigts 3 et 4 restent posés sur les cordes 2 et 1 en case 3 pendant tout le morceau. Le rythme en doubles croches est le vrai défi."},
 {id:"wishyouwere",t:"Wish You Were Here",a:"Pink Floyd",ch:"C D Am G Em",lvl:3,lang:"EN",style:"Rock",pat:"D-DU-UDU",tip:"Les accords sont simples ; l'intro est un riff en tablature à apprendre à part."},
 {id:"heyjoe",t:"Hey Joe",a:"Jimi Hendrix",ch:"C G D A E",lvl:3,lang:"EN",style:"Rock",pat:"D-DU-UDU",tip:"5 accords qui s'enchaînent vite, deux temps chacun : un excellent exercice de changements."},
 {id:"toutoublier",t:"Tout oublier",a:"Angèle feat. Roméo Elvis",ch:"Bm G Em A F#m D",lvl:3,lang:"FR",style:"Pop",pat:"D-DU-UDU",tip:"Ta première chanson avec des barrés (Bm et F#m). Garde-la pour quand le Petit Fa sera facile."},
 /* Répertoire classique : à jouer en solo, avec la partition */
 {id:"romance",t:"Romance (Jeux interdits)",a:"Anonyme",ch:"",lvl:2,lang:"—",style:"Classique",lesson:"l21",tip:"Arpèges a-m-i avec la mélodie sur la corde 1. Les 8 premières mesures sont dans la leçon 21."},
 {id:"greensleeves",t:"Greensleeves",a:"Traditionnel anglais",ch:"",lvl:2,lang:"—",style:"Classique",tip:"Mélodie en 3 temps avec basses à vide : très souvent la première vraie pièce des méthodes."},
 {id:"sor60",t:"Étude op. 60 n°1",a:"Fernando Sor",ch:"",lvl:2,lang:"—",style:"Classique",tip:"Courte étude à deux voix (basse au pouce + mélodie) : parfaite après le module 3."},
 {id:"carulli",t:"Andantino",a:"Ferdinando Carulli",ch:"",lvl:2,lang:"—",style:"Classique",tip:"Pièce en arpèges, idéale pour la régularité de la main droite."},
 {id:"lagrima",t:"Lágrima",a:"Francisco Tárrega",ch:"",lvl:3,lang:"—",style:"Classique",tip:"Pièce romantique célèbre. Demande des positions plus hautes sur le manche : un bel objectif à moyen terme."},
 {id:"adelita",t:"Adelita",a:"Francisco Tárrega",ch:"",lvl:3,lang:"—",style:"Classique",tip:"Mazurka courte et expressive, souvent jouée juste après Lágrima."}
];
const LVL_NAME={1:"Premiers morceaux",2:"Débutant +",3:"Intermédiaire"};
/* Accords appris dans les leçons : sert à savoir ce que tu peux déjà jouer */
const LESSON_CHORDS={l16:["Em","Am"],l18:["C","G","D","E7","Dm"],s2:["Am","G","C"],s4:["Fmaj7","F"],p1:["G(4)","Em7","Cadd9","D","Em"]};
const PERFECT={id:"perfect",t:"Perfect",a:"Ed Sheeran",ch:"G(4) Em7 Cadd9 D",capo:"1 pour jouer avec le disque",bpm:63,goal:true,note:"En 12/8 (4 groupes de 3). Couplet G | Em | C | D, refrain Em | C | G | D. Couplet en arpèges, refrain gratté.",st:{}};
function migrate(){ if(!S.songs.some(s=>s.id==="perfect")&&!S.noPerfect){ S.songs.push(JSON.parse(JSON.stringify(PERFECT))); } }
function knownChords(){const k=new Set(); Object.keys(LESSON_CHORDS).forEach(id=>{if(S.done[id]) LESSON_CHORDS[id].forEach(c=>k.add(c));}); (S.known||[]).forEach(c=>k.add(c)); return k;}
const chordList=s=>(s||"").split(/[\s,]+/).filter(Boolean);

const TIPS=[
 "Mieux vaut 15 minutes chaque jour qu'une heure une fois par semaine : la main apprend pendant le sommeil entre deux séances.",
 "Lent, c'est rapide : un passage joué juste et lentement 10 fois progresse plus qu'un passage raté vite 50 fois.",
 "Accorde ta guitare avant chaque séance, même si elle te semble juste.",
 "Main gauche : appuie juste derrière la frette, avec le minimum de force pour que la note sonne.",
 "Regarde ta main gauche, fais confiance à ta main droite : elle trouve ses cordes au toucher.",
 "Enregistre-toi une fois par semaine : c'est le meilleur professeur gratuit.",
 "Chante la mélodie avant de la jouer : l'oreille guide les doigts.",
 "Fais une pause de 2 minutes toutes les 20 minutes : secoue les mains, relâche les épaules.",
 "Quand un passage bloque, isole les 2 notes problématiques et répète seulement elles.",
 "Termine toujours ta séance par un morceau que tu sais jouer : tu restes sur une note de plaisir.",
 "Le métronome sert d'abord à jouer régulier, la vitesse viendra après.",
 "Si ça fait mal (autre que le bout des doigts au début), arrête et vérifie ta posture."
];

const RESOURCES=[
 ["https://www.thisisclassicalguitar.com/learn-classical-guitar-for-beginners/","This is Classical Guitar (Bradford Werner)","Parcours débutant complet, méthode en PDF gratuite et vidéos (en anglais)."],
 ["https://douglasniedt.com/beginners-course-of-study.html","Programme sur un an (Douglas Niedt)","Plan mois par mois : butée, pincé, cordes à vide puis arpèges et premières études."],
 ["https://www.classicalguitarcorner.com/fun","Classical Guitar Corner","Guide débutant : pincé, butée, position des mains, avec vidéos."],
 ["https://imslp.org/wiki/Category:For_guitar","IMSLP (partitions libres)","Partitions gratuites du domaine public : Sor, Carcassi, Carulli, Giuliani, Tárrega."]
];

