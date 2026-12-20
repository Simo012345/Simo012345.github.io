{
const GH = "https://github.com/Simo012345", LI = "https://www.linkedin.com/in/simoalami2", EMAIL = "simo-can@outlook.com";

const T = {
 fr:{
  navP:"Projets",navS:"Compétences",navX:"Parcours",
  live:"Toubkal · version jouable",
  role:"Étudiant au bac en informatique · Programmation de jeux & graphique",
  lead:"Étudiant au baccalauréat en informatique à l'Université Laval, je construis des jeux 3D/2D, des shaders HLSL/URP, des pipelines Blender et des systèmes temps réel en C++, C# et Python. Si je fais des jeux dans plusieurs moteurs (Unity, Unreal Engine), c'est d'abord pour comprendre comment ils fonctionnent de l'intérieur et apprendre à les programmer : mon objectif est de devenir programmeur graphique.",
  see:"Voir les projets",cv:"CV (PDF)",cvf:"assets/CV_Simo_Alami_FR.pdf",mail:"Courriel",copy:"Copier",copied:"Courriel copié !",
  featT:"Projets phares",featS:"Mes projets principaux en jeux vidéo, shaders temps réel et IA appliquée, avec études de cas complètes.",
  spotlight:"Projet phare · Survivors-like 3D",
  otherT:"Autres projets",otherS:"Projets universitaires et prototypes terminés.",
  skillsT:"Compétences",xpT:"Parcours",
  inprog:"En cours",playable:"Jouable · En cours",done:"Terminé",
  read:"Lire l'étude de cas →",back:"← Tous les projets",code:"Code sur GitHub",
  galT:"Captures en jeu",galS:"Captures du jeu dans Unity : trois décors peints à l'encre.",
  vbGalT:"Captures en jeu (Unity 6 URP)",vidT:"Démo du moteur de rendu",vidS:"Capture du moteur de rendu DirectX 11 tel qu'il est aujourd'hui : cube éclairé, fil de fer, tore et triangle en dégradé.",vbGalS:"Captures du jeu : les trois niveaux, le portail-miroir, les améliorations et le boss du Sahara.",
  role2:"Rôle",stack:"Technologies",when:"Période",ctx:"Contexte",next:"Projet suivant →",close:"Esc · Fermer",
  marq:[["Unity 6 URP","c"],["HLSL Shaders","p"],["C++",""],["Unreal Engine 5","c"],["C#",""],["Blender 5.3","p"],["Python",""],["Multijoueur","c"],["3D Rigging & LODs","p"]],
  sk:[
    ["Langages & Shaders","C#, C++, HLSL (URP), Python, JavaScript, SQL, HTML/CSS"],
    ["Moteurs & Pipeline 3D","Unity 6 (URP), Unreal Engine 5, Blender 5.3 (modélisation, rigging, LODs), Visual Studio, Git/GitHub, Valgrind"],
    ["Spécialités","Programmation graphique & VFX, gameplay 3D/2D, IA d'ennemis & directeurs de spawn, structures de données, traitement du signal & ML, QA"],
    ["Langues","Français et arabe (langues maternelles), anglais (avancé)"]
  ]
 },
 en:{
  navP:"Projects",navS:"Skills",navX:"Background",
  live:"Toubkal · playable build",
  role:"Computer science student · Game & graphics programming",
  lead:"Computer science student at Université Laval building 3D/2D games, custom HLSL/URP shaders, Blender pipelines and real-time systems in C++, C# and Python. I make games in different engines (Unity, Unreal Engine) mainly to understand how they work under the hood and learn to program them: my goal is to become a graphics programmer.",
  see:"See projects",cv:"Resume (PDF)",cvf:"assets/CV_Simo_Alami_EN.pdf",mail:"Email",copy:"Copy",copied:"Email copied!",
  featT:"Featured projects",featS:"My main game, real-time shader and applied AI projects, each with a full case study.",
  spotlight:"Flagship Project · 3D Survivors-like",
  otherT:"Other projects",otherS:"Completed university projects and prototypes.",
  skillsT:"Skills",xpT:"Background",
  inprog:"In progress",playable:"Playable · Active",done:"Completed",
  read:"Read the case study →",back:"← All projects",code:"Code on GitHub",
  galT:"In-game captures",galS:"Captures from the game in Unity: three ink-painted levels.",
  vbGalT:"In-game captures (Unity 6 URP)",vidT:"Renderer demo",vidS:"Capture of the DirectX 11 renderer as it stands today: lit cube, wireframe, torus and gradient triangle.",vbGalS:"Captures from the game: the three levels, the mirror portal, upgrades and the Sahara boss.",
  role2:"Role",stack:"Stack",when:"When",ctx:"Context",next:"Next project →",close:"Esc · Close",
  marq:[["Unity 6 URP","c"],["HLSL Shaders","p"],["C++",""],["Unreal Engine 5","c"],["C#",""],["Blender 5.3","p"],["Python",""],["Multiplayer","c"],["3D Rigging & LODs","p"]],
  sk:[
    ["Languages & Shaders","C#, C++, HLSL (URP), Python, JavaScript, SQL, HTML/CSS"],
    ["Engines & 3D Pipeline","Unity 6 (URP), Unreal Engine 5, Blender 5.3 (hard-surface, rigging, LODs), Visual Studio, Git/GitHub, Valgrind"],
    ["Areas","Graphics & VFX programming, 3D/2D gameplay, enemy AI & spawn directors, data structures, signal processing & ML, QA"],
    ["Spoken","French and Arabic (native), English (advanced)"]
  ]
 }
};

/* ---------- illustrations ---------- */
const ART = {
 toubkal:()=>`<img src="assets/toubkal/tk-cover.jpg" alt="Toubkal: a colorful illustrated Moroccan medina with a minaret, palm trees and kasbah walls in front of desert dunes">`,
 bus:()=>`<img class="photo-top" src="assets/lbo-cover.jpg" alt="Last Bus Out: a tall pale creature walking down a rainy night road, seen from the bus">`,
 enso:()=>`<img src="assets/enso/enso-key-art.jpg" style="object-position:38% 70%" alt="ENSO key art: the ink fox with a katana on a cliff, facing yōkai in the mist, a red sun and a castle, in sumi-e ink">`,
 emg:()=>{let a="",b="";for(let i=0;i<=120;i++){const x=40+i*4.7,n=Math.sin(i*1.7)*16+Math.sin(i*.37)*10+((i*37)%11-5)*2.2,g=(i>40&&i<75)?1:.25;a+=`${i?"L":"M"}${x.toFixed(1)} ${(110+n*g).toFixed(1)}`;b+=`${i?"L":"M"}${x.toFixed(1)} ${(220-Math.abs(Math.sin(i*.9))*(i>40&&i<75?38:6)).toFixed(1)}`}
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#0b0c14"/><g stroke="#1f2233">${[70,150,190,260].map(y=>`<path d="M40 ${y}H604"/>`).join("")}</g>
  <path d="${a}" fill="none" stroke="#6f7896" stroke-width="2"/><path d="${b}" fill="none" stroke="#3ee6ff" stroke-width="2.6"/>
  <rect x="228" y="54" width="166" height="214" fill="#3ee6ff" opacity=".08"/>
  <g font-family="IBM Plex Mono,monospace" font-size="14" fill="#9aa2b8"><text x="40" y="46">raw EMG</text><text x="40" y="180">20–450 Hz + notch 60 Hz</text></g>
  <g transform="translate(40 290)" font-family="IBM Plex Mono,monospace" font-size="14">${[["fist → throttle",1],["hand → brake",0],["wrist → steer",0]].map(([t,on],i)=>`<rect x="${i*196}" y="0" width="184" height="40" rx="8" fill="${on?"#ff3d81":"#181a28"}"/><text x="${i*196+14}" y="25" fill="${on?"#07070c":"#9aa2b8"}" font-weight="${on?"700":"500"}">${t}</text>`).join("")}</g></svg>`},
 ubi:()=>{const wk=[...Array(10)].map((_,i)=>`<rect x="${60+i*52}" y="246" width="44" height="14" rx="7" fill="${i<1?"#3ee6ff":"#1f2233"}"/>`).join("");return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ubG" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#2a2238"/><stop offset="1" stop-color="#0b0c14"/></radialGradient></defs><rect width="640" height="360" fill="url(#ubG)"/><g fill="none" stroke="#c9b8a0" stroke-opacity=".5"><circle cx="320" cy="122" r="62"/><circle cx="320" cy="122" r="46" stroke="#3ee6ff" stroke-opacity=".7" stroke-dasharray="4 7"/></g><text x="320" y="138" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="42" font-weight="700" fill="#e9ecf5">2027</text><text x="320" y="216" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="17" fill="#c9b8a0">Université Laval · Game Lab</text>${wk}<text x="60" y="292" font-family="IBM Plex Mono,monospace" font-size="13" fill="#6f7896">10 semaines · prototype jouable</text><text x="24" y="32" font-family="IBM Plex Mono,monospace" font-size="13" fill="#ff3d81">● Université Laval · 2027</text></svg>`}, td:()=>{const P=[[0,2],[1,2],[2,2],[2,1],[3,1],[4,1],[5,1],[5,2],[5,3],[6,3],[7,3],[8,3],[8,2],[9,2]],k=new Set(P.map(p=>p+""));let c="";
  for(let x=0;x<10;x++)for(let y=0;y<5;y++)c+=`<rect x="${70+x*50}" y="${55+y*50}" width="48" height="48" rx="6" fill="${k.has(x+","+y)?"#251b32":"#141624"}"/>`;
  const tw=[[1,1],[3,2],[4,0],[6,2],[7,4],[9,1]].map(([x,y])=>`<g transform="translate(${94+x*50} ${79+y*50})"><circle r="15" fill="#e9ecf5"/><circle r="6" fill="#3ee6ff"/><circle r="60" fill="none" stroke="#3ee6ff" stroke-opacity=".14"/></g>`).join("");
  const en=[2,4.5,7,10].map(i=>{const p=P[Math.floor(i)];return `<circle cx="${95+p[0]*50}" cy="${80+p[1]*50}" r="9" fill="#ff3d81"/>`}).join("");
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#0b0c14"/>${c}<path d="M${P.map(([x,y])=>`${95+x*50} ${80+y*50}`).join(" L")}" fill="none" stroke="#ff3d81" stroke-width="2" stroke-dasharray="6 6" opacity=".65"/>${tw}${en}</svg>`},
 avl:()=>{const N=[["mer",320,60,0],["calme",180,140,0],["vague",460,140,1],["abri",110,220,0],["doux",250,220,0],["port",400,220,0],["zénith",530,220,-1],["vent",500,300,0]],E=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[6,7]];
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#0b0c14"/>${E.map(([a,b])=>`<path d="M${N[a][1]} ${N[a][2]}L${N[b][1]} ${N[b][2]}" stroke="#343a54" stroke-width="2"/>`).join("")}
  ${N.map(([t,x,y,bf])=>`<g transform="translate(${x} ${y})"><rect x="-44" y="-20" width="88" height="40" rx="20" fill="${bf?"rgba(255,61,129,.18)":"#141624"}" stroke="${bf?"#ff3d81":"#2c3146"}"/><text text-anchor="middle" y="6" font-family="IBM Plex Mono,monospace" font-size="15" fill="#e9ecf5">${t}</text><text x="40" y="-24" font-family="IBM Plex Mono,monospace" font-size="13" fill="${bf?"#3ee6ff":"#8b93ab"}">${bf>0?"+":""}${bf}</text></g>`).join("")}</svg>`},
 rt:()=>`<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="rtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5a4a"/><stop offset="1" stop-color="#ffffff"/></linearGradient><radialGradient id="rtA" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#f3e6d3"/><stop offset=".45" stop-color="#a78b71"/><stop offset="1" stop-color="#2a2018"/></radialGradient><radialGradient id="rtB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#b9c2d6"/><stop offset="1" stop-color="#2c3146"/></radialGradient><radialGradient id="rtC" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#fbf3e6"/><stop offset=".5" stop-color="#c9b8a0"/><stop offset="1" stop-color="#3a2e22"/></radialGradient></defs>
  <rect width="640" height="360" fill="url(#rtSky)"/><rect y="250" width="640" height="110" fill="#8a9a5b"/><ellipse cx="320" cy="268" rx="300" ry="14" fill="#000" opacity=".12"/>
  <ellipse cx="196" cy="262" rx="70" ry="10" fill="#000" opacity=".22"/><ellipse cx="320" cy="266" rx="92" ry="12" fill="#000" opacity=".25"/><ellipse cx="448" cy="262" rx="70" ry="10" fill="#000" opacity=".22"/>
  <circle cx="196" cy="198" r="64" fill="url(#rtA)"/><circle cx="320" cy="178" r="88" fill="url(#rtB)"/><circle cx="448" cy="198" r="64" fill="url(#rtC)"/>
  <g font-family="IBM Plex Mono,monospace" font-size="14" fill="#0b0c14" opacity=".7"><text x="24" y="34">ray = origin + t · direction</text></g></svg>`,
 dx11:()=>`<img src="assets/dx11/dx11-cover.jpg" alt="DirectX 11 renderer: a lit torus with smooth shading on a dark background, rendered by my own C++ engine">`,
 eng:()=>{const B=[["Renderer DX11",230,40,"#c9b8a0"],["Game loop",40,150,"#e9ecf5"],["Input",230,150,"#e9ecf5"],["Scene / ECS",420,150,"#e9ecf5"],["Mini-game",230,262,"#a78b71"]],W=180,H=58;
  const c=(i)=>[B[i][1]+W/2,B[i][2]+H/2];const E=[[1,0],[2,1],[1,3],[3,0],[0,4],[3,4]];
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#0b0c14"/><g stroke="#343a54" stroke-width="2">${E.map(([a,b])=>{const[x1,y1]=c(a),[x2,y2]=c(b);return `<path d="M${x1} ${y1}L${x2} ${y2}"/>`}).join("")}</g>
  ${B.map(([t,x,y,col])=>`<g><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="10" fill="#141624" stroke="${col}" stroke-opacity="${col==="#e9ecf5"?".35":"1"}"/><text x="${x+W/2}" y="${y+35}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="16" fill="${col}">${t}</text></g>`).join("")}
  <text x="24" y="30" font-family="IBM Plex Mono,monospace" font-size="13" fill="#6f7896">C++ · Direct3D 11 · HLSL</text></svg>`},
};

/* ---------- content ---------- */
const CASES = [
 {id:"toubkal",art:"toubkal",t:"Toubkal",wip:2,spotlight:true,
  when:{fr:"2026 · Prototype jouable",en:"2026 · Playable prototype"},
  ctx:{fr:"Projet personnel — survivors-like 3D au Maroc, inspiré de Megabonk et Risk of Rain 2",en:"Personal project — 3D survivors-like set in Morocco, inspired by Megabonk and Risk of Rain 2"},
  role:{fr:"Créateur du projet : game design, programmation, rendu URP, pipeline Blender",en:"Project creator: game design, programming, URP rendering, Blender pipeline"},
  stack:"Unity 6 (URP) · C# · HLSL · Blender · Python",
  tags:["Unity 6 URP","C#","HLSL","Blender","Survivors-like"],
  pitch:{
    fr:"Survivors-like 3D au Maroc : quatre héros (Chef Mo7a, Lmima, Gnawi, Salgot) traversent la Médina, le Haut Atlas et le Sahara face à des hordes, puis affrontent Aïcha Kandicha, Chibani et Cobra.",
    en:"3D survivors-like set in Morocco: four heroes (Chef Mo7a, Lmima, Gnawi, Salgot) cross the Medina, the High Atlas and the Sahara against hordes, then face Aïcha Kandicha, Chibani and Cobra."
  },
  s:{
   fr:[
    ["La boucle de jeu","<p>Comme dans <b>Megabonk</b> et <b>Risk of Rain 2</b>, la difficulté monte sans arrêt pendant que le joueur explore : plus il prend son temps pour gagner de l'XP, plus les hordes grossissent. Il doit trouver un portail caché, l'activer, survivre au boss puis passer au niveau suivant.</p><ul><li><b>4 héros</b> avec chacun ses armes de départ et une compétence active.</li><li>Améliorations à chaque niveau (Commun, Rare, Épique, Légendaire), coffres, sanctuaires, élites élémentaires et une boucle infinie après le Sahara.</li><li>Sauvegarde JSON et boutique du Souk entre les parties.</li></ul>"],
    ["Trois grandes cartes en hauteur","<ul><li>Terrain généré par code : la Médina (280 m, 8 étages, toits-terrasses et chemin de ronde), le Haut Atlas (300 m, un pic avec une kasbah au sommet, ravins et ponts de bois) et le Sahara (340 m, canyon, mesas et tourbillons de sable qui propulsent en hauteur).</li><li>Chaque scène est construite par des builders C# dans l'éditeur, et chaque zone est accessible par construction (rampes, escaliers ou tourbillon).</li><li>Les ennemis suivent un <i>flow field</i> calculé sur la carte.</li></ul>"],
    ["Rendu et pipeline 3D","<ul><li>URP avec SSAO, shader <code>StylizedRimLit</code> (contour Fresnel pour garder les personnages lisibles), eau animée, nuages et traînées d'armes.</li><li>Portail en <b>miroir hanté</b> écrit en HLSL : on y voit une vision du boss avant de l'activer.</li><li>20 décors marocains retravaillés dans Blender (3 niveaux de détail, textures cuites), kit modulaire de façades fait dans Blender, et 7 créatures riggées et animées dans Blender (scorpion, scarabée, aigle, djinn, Cobra…).</li></ul>"],
    ["Programmation moteur et graphique","<p>Toubkal me sert à comprendre ce qu'Unity fait sous le capot, et à le contourner quand c'est nécessaire.</p><ul><li><b>Shaders HLSL écrits à la main</b> dans URP : éclairage de contour Fresnel (<code>StylizedRimLit</code>) et portail-miroir qui affiche un portrait du boss rendu dans une texture à part.</li><li><b>Données plutôt qu'objets</b> : les ennemis ne sont pas des MonoBehaviour qui ont chacun leur <code>Update()</code>. Un seul gestionnaire les parcourt dans une boucle, avec une grille spatiale (cases de 2 m) pour les collisions et la recherche de cibles, ce qui évite le coût par objet du moteur.</li><li><b>Budget de rendu mesuré</b> : 13,7 M de triangles et 26 000 instances d'herbe dessinées par instanciation GPU, chaînes de LOD et occlusion ambiante SSAO, à 106 images/s en 2560×1440 dans l'éditeur.</li><li><b>Outils d'éditeur</b> : terrain, cartes de hauteur et scènes entières générés par code C#, et <i>flow field</i> recalculé sur une grille pour guider des centaines d'ennemis à la fois.</li></ul>"],
    ["Performance, interface et son","<ul><li>Des centaines d'ennemis à l'écran : pas de <code>Update()</code> ni de Rigidbody par ennemi, un seul gestionnaire qui les déplace, une grille spatiale et du pooling partout.</li><li>Interface uGUI + TextMeshPro au style « arabesque moderne », en français et en anglais.</li><li>Audio sur 4 bus, sons 3D, pas selon le sol, et instruments marocains (guembri, bendir) dans les effets.</li></ul>"]
   ],
   en:[
    ["The game loop","<p>Like <b>Megabonk</b> and <b>Risk of Rain 2</b>, difficulty keeps rising while you explore: the longer you farm XP, the bigger the hordes. You find a hidden portal, activate it, survive the boss and move to the next level.</p><ul><li><b>4 heroes</b>, each with starting weapons and an active skill.</li><li>Level-up upgrades (Common, Rare, Epic, Legendary), chests, shrines, elemental elites and endless looping after the Sahara.</li><li>JSON save and a Souk shop between runs.</li></ul>"],
    ["Three large vertical maps","<ul><li>Code-generated terrain: the Medina (280 m, 8 floors, rooftop terraces and rampart walkways), the High Atlas (300 m, a peak with a kasbah on top, ravines and wooden bridges) and the Sahara (340 m, canyon, mesas and sand whirlwinds that launch you upward).</li><li>Each scene is built by C# editor builders, and every area is reachable by construction (ramps, stairs or a whirlwind).</li><li>Enemies path with a <i>flow field</i> computed over the map.</li></ul>"],
    ["Rendering and 3D pipeline","<ul><li>URP with SSAO, a <code>StylizedRimLit</code> shader (Fresnel rim to keep characters readable), animated water, clouds and weapon trails.</li><li>A <b>haunted mirror</b> portal written in HLSL that shows a vision of the boss before you activate it.</li><li>20 Moroccan props reworked in Blender (3 LODs, baked textures), a modular facade kit built in Blender, and 7 creatures rigged and animated in Blender (scorpion, scarab, eagle, djinn, Cobra…).</li></ul>"],
    ["Engine and graphics programming","<p>Toubkal is how I learn what Unity does under the hood, and how to work around it when needed.</p><ul><li><b>Hand-written HLSL shaders</b> in URP: Fresnel rim lighting (<code>StylizedRimLit</code>) and a mirror portal that shows a portrait of the boss rendered into a separate texture.</li><li><b>Data over objects</b>: enemies are not MonoBehaviours with their own <code>Update()</code>. One manager loops over all of them, with a spatial grid (2 m cells) for collisions and targeting, which avoids the engine's per-object cost.</li><li><b>A measured rendering budget</b>: 13.7 M triangles and 26,000 grass instances drawn with GPU instancing, LOD chains and SSAO, at 106 FPS in 2560×1440 in the editor.</li><li><b>Editor tooling</b>: terrain, heightmaps and whole scenes generated from C# code, and a <i>flow field</i> computed on a grid to steer hundreds of enemies at once.</li></ul>"],
    ["Performance, UI and sound","<ul><li>Hundreds of enemies on screen: no per-enemy <code>Update()</code> or Rigidbody, one manager moves them all, a spatial grid and pooling everywhere.</li><li>uGUI + TextMeshPro interface in a “modern arabesque” style, in French and English.</li><li>4-bus audio, 3D sounds, surface-aware footsteps and Moroccan instruments (guembri, bendir) in the effects.</li></ul>"]
   ]
  }
 },
 {id:"concours-ubisoft-2027",art:"ubi",t:{fr:"Concours universitaire Ubisoft 2027",en:"Ubisoft Game Lab Competition 2027"},wip:1,when:{fr:"Hiver 2027",en:"Winter 2027"},ctx:{fr:"Équipe sélectionnée pour représenter l'Université Laval au Concours universitaire Ubisoft",en:"Team selected to represent Université Laval at the Ubisoft Game Lab Competition"},role:{fr:"Programmation graphique et programmation gameplay",en:"Graphics and gameplay programming"},stack:{fr:"Moteur et outils choisis selon les contraintes du concours",en:"Engine and tools chosen to fit the competition's constraints"},tags:["Ubisoft","Université Laval","Travail d'équipe","Graphics","Gameplay"],pitch:{fr:"Sélectionné pour représenter l'Université Laval au Concours universitaire Ubisoft 2027 : dix semaines en équipe pour livrer un prototype de jeu jouable, encadrés par des mentors d'Ubisoft.",en:"Selected to represent Université Laval at the 2027 Ubisoft Game Lab Competition: ten weeks as a team to ship a playable game prototype, guided by Ubisoft mentors."},s:{fr:[["Le concours","<p>Le Concours universitaire Ubisoft réunit des équipes d'universités québécoises. Chaque équipe a <b>10 semaines</b> pour livrer un prototype de jeu jouable qui respecte le thème et les contraintes imposés par un jury de professionnels d'Ubisoft, avec l'appui de deux mentors des studios québécois.</p>"],["Mon rôle","<p>J'ai été sélectionné pour faire partie de l'équipe qui représente l'Université Laval. Dans l'équipe, je me concentre sur la <b>programmation graphique</b> et la <b>programmation gameplay</b> : rendu, shaders et effets visuels, et sensations de jeu.</p>"],["Prochaines étapes","<ul><li>Dévoilement du thème officiel au lancement du concours, à la session d'hiver 2027.</li><li>Conception et production du prototype en équipe pendant dix semaines.</li><li>Cette fiche sera complétée avec le jeu, mes contributions techniques et des captures.</li></ul>"]],en:[["The competition","<p>The Ubisoft Game Lab Competition brings together teams from Quebec universities. Each team has <b>10 weeks</b> to deliver a playable game prototype that follows the theme and constraints set by a jury of Ubisoft professionals, with support from two mentors from Ubisoft's Quebec studios.</p>"],["My role","<p>I was selected for the team representing Université Laval. On the team, I focus on <b>graphics programming</b> and <b>gameplay programming</b>: rendering, shaders and visual effects, and game feel.</p>"],["Next steps","<ul><li>The official theme is revealed at the kick-off, in the Winter 2027 semester.</li><li>Designing and building the prototype as a team over ten weeks.</li><li>This page will be updated with the game, my technical contributions and captures.</li></ul>"]]}}, {id:"enso",art:"enso",t:"ENSO",wip:1,when:{fr:"2026 – aujourd'hui",en:"2026 – present"},
  ctx:{fr:"Projet personnel, objectif sortie sur Steam",en:"Personal project, aiming for a Steam release"},
  role:{fr:"Créateur du projet : game design, programmation, pipeline Blender vers Unity",en:"Project creator: game design, programming, Blender-to-Unity pipeline"},
  stack:"Unity 6 URP · C# · Blender · Python",
  tags:["Unity 6 URP","C#","Blender","Sumi-e"],
  pitch:{fr:"Jeu d'action-plateforme 2D à l'encre de Chine : un renard kitsune traverse un Japon peint au sumi-e et affronte des yōkai et des boss rapides et exigeants.",en:"2D action platformer in sumi-e ink: a kitsune fox crosses a painted feudal Japan and faces yōkai and fast, demanding bosses."},
  s:{fr:[["Le concept","<p>ENSO mélange l'exploration d'un Metroidvania et des combats de boss exigeants, entre Hollow Knight, Dead Cells et Sekiro. Les attaques sont lisibles mais rapides : le joueur doit esquiver ou parer au bon moment.</p><p>Le jeu a commencé en pixel art avec un ronin. Il est maintenant entièrement repensé à l'encre : le héros est un renard kitsune et chaque décor ressemble à une peinture sumi-e.</p>"],
   ["Personnages 3D rendus à l'encre","<ul><li>Le renard, les ninjas du clan sans visage, le komainu et le boss Calligraphe sont riggés et animés dans Blender, puis rendus image par image en planches de sprites au trait d'encre.</li><li>Certains yōkai sont générés entièrement par script Python dans Blender : le squelette géant Gashadokuro, le parapluie Kasa-obake et la lanterne Chōchin-obake.</li><li>Un importeur Unity écrit en C# découpe les planches et remplace les anciens sprites dans toutes les scènes.</li></ul>"],
   ["Programmation moteur et graphique","<ul><li><b>Pipeline de rendu hors ligne</b> : des personnages 3D rendus image par image en sprites 2D au trait d'encre, pour avoir le mouvement de la 3D avec le style d'un dessin.</li><li><b>Importeur de textures en C#</b> (AssetPostprocessor) : il règle l'échelle en pixels par unité, découpe les planches et ajoute une marge de 4 px recopiée du bord de chaque tuile, pour que le filtrage bilinéaire du GPU ne fasse plus apparaître de lignes entre les tuiles.</li><li><b>Auto-tuiles par masque de bits</b> : chaque case du sol choisit sa tuile selon ses côtés exposés (masque de 4 bits) et sa place dans un motif 4×4, pour éviter les répétitions visibles.</li><li><b>Traitement d'images en Python (numpy)</b> : fondu pour que les peintures se répètent sans raccord, passage du blanc à la transparence, extension du ciel pour les salles hautes.</li><li><b>Parallaxe</b> sur plusieurs couches, chacune avec son facteur horizontal et vertical, et un premier plan dessiné devant le joueur.</li></ul>"],
   ["Décors et niveaux","<ul><li>Trois zones (sanctuaire, forêt pourpre, château) avec un fond peint, une couche intermédiaire et un premier plan, en parallaxe.</li><li>Un outil Python rend les peintures répétables sans raccord visible, rend les fonds blancs transparents et construit les tuiles du sol (roche d'encre, bord d'herbe), choisies selon les côtés exposés de chaque case.</li><li>Les salles sont écrites en texte puis construites automatiquement dans Unity ; un script vérifie que chacune se traverse avec le saut de base.</li></ul>"],
   ["Combat","<ul><li>Parade au katana et dash qui traverse les ennemis, traits d'encre et feu de renard sur chaque coup.</li><li>Ennemis à comportement distinct, chacun avec une pause lisible avant d'attaquer.</li><li>Boss du premier monde, le Calligraphe : des gouttes d'encre tombent pendant qu'il attaque, il faut gérer les deux à la fois.</li></ul>"],
   ["Prochaines étapes","<ul><li>Passer à l'encre les derniers éléments encore en pixel art (portes, leviers, coffres).</li><li>Terminer les deux autres mondes et le boss final.</li><li>Musique piano et cordes, avec un thème de boss plus intense.</li></ul>"]],
  en:[["The concept","<p>ENSO blends Metroidvania exploration with demanding boss fights, somewhere between Hollow Knight, Dead Cells and Sekiro. Attacks are readable but fast: the player has to dodge or parry at the right moment.</p><p>The game started as pixel art with a ronin. It is now fully reworked in ink: the hero is a kitsune fox and every backdrop looks like a sumi-e painting.</p>"],
   ["3D characters rendered as ink","<ul><li>The fox, the faceless ninja clan, the komainu and the Calligrapher boss are rigged and animated in Blender, then rendered frame by frame into ink-line sprite sheets.</li><li>Some yōkai are generated entirely by Python scripts in Blender: the giant Gashadokuro skeleton, the Kasa-obake umbrella and the Chōchin-obake lantern.</li><li>A Unity importer written in C# slices the sheets and swaps the old sprites in every scene.</li></ul>"],
   ["Engine and graphics programming","<ul><li><b>Offline rendering pipeline</b>: 3D characters rendered frame by frame into ink-line 2D sprites, to get 3D motion with the look of a drawing.</li><li><b>C# texture importer</b> (AssetPostprocessor): it sets the pixels-per-unit scale, slices the sheets and adds a 4 px margin copied from each tile's edge, so the GPU's bilinear filtering no longer shows lines between tiles.</li><li><b>Bitmask autotiling</b>: each ground cell picks its tile from its exposed sides (a 4-bit mask) and its place in a 4×4 pattern, to avoid visible repetition.</li><li><b>Image processing in Python (numpy)</b>: cross-fading so paintings tile without a seam, white-to-alpha, and extending the sky for tall rooms.</li><li><b>Parallax</b> over several layers, each with its own horizontal and vertical factor, plus a foreground drawn in front of the player.</li></ul>"],
   ["Scenery and levels","<ul><li>Three zones (sanctuary, crimson forest, castle), each with a painted backdrop, a middle layer and a foreground, in parallax.</li><li>A Python tool makes the paintings tile without a visible seam, turns white backgrounds transparent and builds the ground tiles (ink rock, grassy edge), picked from each cell's exposed sides.</li><li>Rooms are written as text and built automatically in Unity; a script checks that each one can be crossed with the basic jump.</li></ul>"],
   ["Combat","<ul><li>Katana parry and a dash that passes through enemies, with ink strokes and foxfire on every hit.</li><li>Enemies with distinct behaviours, each with a readable wind-up before attacking.</li><li>First-world boss, the Calligrapher: ink drops fall while he attacks, so you handle both at once.</li></ul>"],
   ["Next steps","<ul><li>Move the last pixel-art pieces (gates, levers, chests) to ink.</li><li>Finish the other two worlds and the final boss.</li><li>Piano and strings soundtrack, with a heavier boss theme.</li></ul>"]]}},
 {id:"last-bus-out",art:"bus",t:"Last Bus Out",wip:1,when:{fr:"2026 – aujourd'hui",en:"2026 – present"},
  ctx:{fr:"Projet personnel, game design document rédigé",en:"Personal project, game design document written"},
  role:{fr:"Créateur du projet : concept, game design, direction technique",en:"Project creator: concept, game design, technical direction"},
  stack:"Unreal Engine 5 · C++ · Steam · Git",
  tags:["Unreal Engine 5","C++","Co-op Horror","Steam"],
  pitch:{fr:"Jeu coopératif d'horreur et d'extraction pour 2 à 4 joueurs : un bus qui ne s'arrête jamais, des bâtiments à piller avant qu'il ne parte.",en:"Co-op horror extraction game for 2–4 players: a bus that never stops, and buildings to loot before it's gone."},
  s:{fr:[["Le concept","<p>Inspiré de Lethal Company et R.E.P.O. Le bus roule sans jamais s'arrêter. L'équipe saute dehors, pille un bâtiment et doit rattraper le bus avant d'être distancée, ou rattrapée par ce qui rôde.</p>"],
   ["Ennemis à mécaniques","<ul><li>Chaque ennemi a une règle que les joueurs apprennent : un ennemi sourd, des lasers à éviter en s'accroupissant ou en sautant.</li><li>Des poursuivants harcèlent les coureurs sur le chemin du retour vers le bus.</li><li>Objectif : des ennemis qui font vraiment peur.</li></ul>"],
   ["Technique","<ul><li>Vue à la première personne, sous Unreal Engine 5 (projet migré depuis Unity), entièrement programmé en C++.</li><li>Bus synchronisé simplement : l'hôte fait avancer une seule valeur, la distance parcourue le long du trajet, et chaque joueur en déduit la position du bus, ce qui évite les saccades.</li><li>Multijoueur en ligne dès le départ, via le réseau Steam.</li><li>Bâtiments intérieurs détaillés : sous-sol, escaliers, étages.</li><li>Décors, accessoires et créatures tirés d'assets gratuits pour Unreal Engine 5 sur Fab, choisis puis intégrés au jeu : maisons, station-service, épaves de voitures, ennemis.</li><li>Versionné avec Git et GitHub.</li></ul>"],
   ["Programmation moteur et graphique","<p>Last Bus Out est mon projet pour apprendre un deuxième moteur à fond, après Unity : environ 9 300 lignes de C++ écrites contre l'API d'Unreal.</p><ul><li><b>Géométrie générée à l'exécution</b> : un petit constructeur de maillages en C++ assemble l'herbe et les arbres au lancement (cartes, tubes, cônes), écrit un poids de vent dans la couleur de chaque sommet pour l'animation, puis les dessine par instanciation.</li><li><b>Réplication réseau</b> : le serveur a autorité et ne réplique que l'état utile (distance, vitesse, rapport, carburant, portes du bus). Le trajet est une spline, et le décor est généré à l'identique sur chaque machine à partir de graines fixes, donc il n'est jamais envoyé sur le réseau.</li><li><b>Écrans dans le bus</b> : la carte, l'équipage et l'état du bus sont dessinés en C++ dans des render targets, chacun à sa propre fréquence (toutes les 0,1 ou 0,2 s) au lieu de chaque image, puis affichés sur un matériau émissif.</li><li><b>Ambiance réglée dans le code</b> : brouillard volumétrique, post-traitement (exposition manuelle, grain, vignettage, bloom) et lumières animées (grésillement, stroboscope, feu) qui pilotent ensemble l'intensité de la lumière et la lueur du matériau.</li></ul>"],
   ["Prochaines étapes","<ul><li>Prototype jouable de la boucle pillage, puis retour au bus.</li><li>Premiers ennemis et intérieurs.</li><li>Équipage : même uniforme, quatre visages différents.</li></ul>"]],
  en:[["The concept","<p>Inspired by Lethal Company and R.E.P.O. The bus keeps driving and never stops. The crew jumps off, loots a building and has to catch up before falling behind, or being caught by whatever is out there.</p>"],
   ["Enemies with rules","<ul><li>Each enemy has a rule players learn: a deaf enemy, lasers you avoid by crouching or jumping.</li><li>Chasers harass runners on the way back to the bus.</li><li>Goal: enemies that are genuinely scary.</li></ul>"],
   ["Tech","<ul><li>First-person, built in Unreal Engine 5 (migrated from Unity), written entirely in C++.</li><li>Simple bus sync: the host advances a single value, the distance travelled along the route, and every player derives the bus position from it, which avoids jitter.</li><li>Online multiplayer from day one, over Steam networking.</li><li>Detailed interiors: basements, stairs, upper floors.</li><li>Environments, props and creatures built from free Unreal Engine 5 assets on Fab, selected and integrated into the game: houses, gas station, wrecked cars, enemies.</li><li>Versioned with Git and GitHub.</li></ul>"],
   ["Engine and graphics programming","<p>Last Bus Out is my project for learning a second engine in depth, after Unity: about 9,300 lines of C++ written against Unreal's API.</p><ul><li><b>Runtime-generated geometry</b>: a small C++ mesh builder assembles grass and trees at startup (cards, tubes, cones), writes a wind weight into each vertex color for animation, then draws them with instancing.</li><li><b>Network replication</b>: the server is authoritative and only replicates the state that matters (the bus's distance, speed, gear, fuel, doors). The route is a spline, and the scenery is generated identically on every machine from fixed seeds, so it is never sent over the network.</li><li><b>Screens inside the bus</b>: the map, the crew and the bus status are drawn in C++ into render targets, each at its own rate (every 0.1 or 0.2 s) instead of every frame, then shown on an emissive material.</li><li><b>Atmosphere set up in code</b>: volumetric fog, post-processing (manual exposure, grain, vignette, bloom) and animated lights (flicker, strobe, fire) that drive the light's intensity and the material's glow together.</li></ul>"],
   ["Next steps","<ul><li>Playable prototype of the loot-then-catch-the-bus loop.</li><li>First enemies and interiors.</li><li>Crew: same uniform, four different faces.</li></ul>"]]}},
 {id:"f1-jedi",art:"emg",t:"F1-Jedi",wip:1,when:{fr:"Automne 2026 – aujourd'hui",en:"Fall 2026 – present"},
  ctx:{fr:"Club d'IA de l'Université Laval (CIA), avec le VAUL",en:"Université Laval AI Club (CIA), with VAUL"},
  role:{fr:"Membre de l'équipe, pipeline de traitement du signal",en:"Team member, signal processing pipeline"},
  stack:"Python · scikit-learn · libEMG · LDA",
  tags:["Python","libEMG","ML / LDA","1st Place STEM"],
  pitch:{fr:"Conduire une voiture de course avec des gestes de la main, captés par un brassard EMG et classés en temps réel. 1re place à l'événement STEM de Bentley.",en:"Driving a race car with hand gestures, captured by an EMG armband and classified in real time. 1st place at Bentley's STEM event."},
  s:{fr:[["Le défi","<p>Transformer l'activité électrique des muscles de l'avant-bras en commandes de conduite assez fiables et rapides pour piloter, d'abord dans TrackMania, puis sur une vraie voiture F1 Tenth.</p>"],
   ["Le pipeline","<ul><li>Collecte de données avec un brassard EMG sans fil.</li><li>Filtrage : coupe-bande 60 Hz contre le bruit électrique, passe-bande 20–450 Hz.</li><li>Extraction de caractéristiques puis classification par LDA (libEMG, scikit-learn).</li><li>Conversion en commandes de manette virtuelle.</li></ul>"],
   ["Résultat","<p><b>1re place au classement</b> lors de l'événement STEM organisé par Bentley le 24 novembre 2026, où nous avons présenté le projet à des élèves du secondaire et à des employés de l'entreprise.</p><p>L'équipe s'est concentrée sur trois gestes bien reconnus plutôt que sur beaucoup de gestes peu fiables. Ça a fonctionné : après quelques ajustements, nous avons bouclé des tours de piste presque sans bug.</p><p>Prochaine piste : une reconnaissance des gestes par caméra, qui devrait être plus fiable, même si elle a aussi ses limites.</p>"],
   ["Ce que j'en retire","<ul><li>Travail en équipe sur un projet de recherche appliquée.</li><li>Contraintes du temps réel : latence, bruit, robustesse du classifieur.</li></ul>"]],
  en:[["The challenge","<p>Turn the electrical activity of forearm muscles into driving commands reliable and fast enough to race, first in TrackMania, then on a real F1 Tenth car.</p>"],
   ["The pipeline","<ul><li>Data collection with a wireless EMG armband.</li><li>Filtering: 60 Hz notch against mains noise, 20–450 Hz band-pass.</li><li>Feature extraction then LDA classification (libEMG, scikit-learn).</li><li>Conversion into virtual gamepad commands.</li></ul>"],
   ["Result","<p><b>1st place in the ranking</b> at the STEM event hosted by Bentley on November 24, 2026, where we presented the project to high school students and Bentley employees.</p><p>The team focused on three well-recognised gestures rather than many unreliable ones. It worked: after some tuning, we completed laps almost bug-free.</p><p>Next direction: camera-based gesture recognition, which should be more reliable, though it has its own limitations.</p>"],
   ["What I take from it","<ul><li>Teamwork on an applied research project.</li><li>Real-time constraints: latency, noise, classifier robustness.</li></ul>"]]}},
 {id:"tower-defense",art:"td",t:{fr:"Jeu Tower Defense",en:"Tower Defense Game"},when:{fr:"Octobre 2025",en:"October 2025"},
  ctx:{fr:"UQAR, projet académique",en:"UQAR, academic project"},role:{fr:"Conception et programmation",en:"Design and programming"},stack:"C#",
  tags:["C#","Pathfinding","Game Loop"],
  pitch:{fr:"Un Tower Defense complet : vagues d'ennemis, recherche de chemin, ressources et équilibrage.",en:"A complete Tower Defense: enemy waves, pathfinding, resources and balancing."},
  s:{fr:[["Le jeu","<p>Le joueur place des tours le long du chemin des ennemis et gère ses ressources entre les vagues.</p>"],
   ["Ce que j'ai programmé","<ul><li>Gestion des vagues d'ennemis.</li><li>Recherche de chemin des ennemis.</li><li>Système de ressources pour construire les tours.</li></ul>"],
   ["Sans moteur","<ul><li>Écrit en C# pur (.NET), sans moteur de jeu : la boucle de jeu, l'avancée des ennemis et la résolution des tirs sont programmées à la main.</li><li>C'est ce qui m'a fait comprendre ce qu'un moteur fait à notre place, avant de passer à Unity et Unreal.</li><li>Hiérarchie de classes et interfaces (attaquable, ralentissable) pour ajouter de nouveaux ennemis et tours sans toucher au reste.</li></ul>"],
   ["Équilibrage et performance","<ul><li>Réglage de la difficulté entre les vagues.</li><li>Optimisation pour garder le jeu fluide en temps réel quand les ennemis s'accumulent.</li></ul>"]],
  en:[["The game","<p>The player places towers along the enemies' path and manages resources between waves.</p>"],
   ["What I programmed","<ul><li>Enemy wave management.</li><li>Enemy pathfinding.</li><li>Resource system for building towers.</li></ul>"],
   ["No engine","<ul><li>Written in plain C# (.NET) with no game engine: the game loop, enemy movement and shot resolution are all programmed by hand.</li><li>It showed me what an engine does for you, before moving on to Unity and Unreal.</li><li>Class hierarchy and interfaces (attackable, slowable) so new enemies and towers can be added without touching the rest.</li></ul>"],
   ["Balancing and performance","<ul><li>Tuning difficulty across waves.</li><li>Optimisation to keep the game smooth in real time as enemies pile up.</li></ul>"]]}},
 {id:"raytracer",art:"rt",t:{fr:"Ray tracer en C++",en:"C++ Ray Tracer"},wip:1,when:{fr:"Décembre 2026 – aujourd'hui",en:"December 2026 – present"},
  repo:"https://github.com/Simo012345/RayTracing",
  ctx:{fr:"Projet personnel — première étape de mon parcours en programmation graphique",en:"Personal project — first step of my graphics programming path"},
  role:{fr:"Projet solo",en:"Solo project"},
  stack:"C++ · CPU",
  tags:["C++","Ray Tracing","Maths 3D"],
  pitch:{fr:"Un ray tracer écrit de zéro en C++, d'après le livre Ray Tracing in One Weekend, pour maîtriser les maths 3D et la façon dont une image est calculée pixel par pixel.",en:"A ray tracer written from scratch in C++, following the book Ray Tracing in One Weekend, to master 3D math and how an image is computed pixel by pixel."},
  s:{fr:[["Pourquoi ce projet","<p>Avant d'écrire un moteur de rendu sur GPU, je veux comprendre le rendu de l'intérieur : comment on lance un rayon depuis une caméra, comment on calcule s'il touche un objet, et comment la lumière détermine la couleur de chaque pixel.</p>"],
   ["Ce que je construis","<ul><li>Sortie d'image au format PPM, pixel par pixel.</li><li>Une classe <code>vec3</code> pour les points, les directions et les couleurs.</li><li>Rayons, caméra et intersections rayon-sphère.</li><li>Normales, anticrénelage et matériaux : diffus, métal et verre.</li></ul>"],
   ["Ce que j'apprends","<ul><li>Algèbre linéaire appliquée : produit scalaire, produit vectoriel, normalisation.</li><li>C++ moderne : surcharge d'opérateurs, références constantes, polymorphisme.</li></ul>"]],
  en:[["Why this project","<p>Before writing a GPU renderer, I want to understand rendering from the inside: how a ray is cast from a camera, how to tell whether it hits an object, and how light decides the color of each pixel.</p>"],
   ["What I'm building","<ul><li>Image output in PPM format, pixel by pixel.</li><li>A <code>vec3</code> class for points, directions and colors.</li><li>Rays, a camera and ray-sphere intersections.</li><li>Normals, antialiasing and materials: diffuse, metal and glass.</li></ul>"],
   ["What I'm learning","<ul><li>Applied linear algebra: dot product, cross product, normalization.</li><li>Modern C++: operator overloading, const references, polymorphism.</li></ul>"]]}},
 {id:"dx11-engine",art:"dx11",t:{fr:"Mini-moteur de jeu DirectX 11",en:"DirectX 11 Mini Game Engine"},wip:1,when:{fr:"Automne 2026 – aujourd'hui",en:"Fall 2026 – present"},
  video:{src:"assets/dx11/dx11-demo.mp4",poster:"assets/dx11/dx11-cover.jpg"},
  ctx:{fr:"Projet personnel — mon projet phare en programmation graphique",en:"Personal project — my flagship graphics programming project"},
  role:{fr:"Projet solo : architecture, rendu et gameplay",en:"Solo project: architecture, rendering and gameplay"},
  stack:"C++ · Direct3D 11 · HLSL · Win32",
  tags:["C++","DirectX 11","HLSL","Game Engine"],
  pitch:{fr:"Mon propre moteur de jeu en C++, sans Unity ni Unreal : un moteur de rendu DirectX 11, une boucle de jeu, des entrées et un système de scène, avec un petit jeu qui tourne dessus.",en:"My own game engine in C++, without Unity or Unreal: a DirectX 11 renderer, a game loop, input and a scene system, with a small game running on it."},
  s:{fr:[["L'objectif","<p>Comprendre ce qu'un moteur comme Unity ou Unreal fait à ma place, en le construisant moi-même. Le moteur se termine par un petit jeu complet, pour prouver que toutes les parties fonctionnent ensemble.</p>"],
   ["Où en est le moteur de rendu","<p>Le moteur de rendu DirectX 11 tourne déjà. La vidéo ci-dessous montre ce qu'il affiche à ce jour :</p><ul><li>un <b>cube éclairé</b>, avec une couleur différente selon l'orientation de chaque face ;</li><li>le même cube en <b>mode fil de fer</b> (wireframe), en changeant l'état de rastérisation ;</li><li>un <b>tore généré par code</b>, avec des normales lissées et un éclairage qui fait ressortir sa forme, puis son maillage en fil de fer ;</li><li>un <b>triangle</b> dont les couleurs sont interpolées entre les sommets par le GPU.</li></ul>"],
   ["Architecture prévue","<ul><li><b>Rendu DirectX 11</b> : device et swap chain, shaders HLSL, caméra, modèles texturés, éclairage Blinn-Phong, ombres par shadow mapping et post-traitement.</li><li><b>Boucle de jeu</b> : mise à jour et rendu séparés, avec un delta time pour une vitesse identique sur tous les PC.</li><li><b>Entrées</b> : clavier, souris et manette.</li><li><b>Système de scène</b> : entités et composants, collisions simples.</li></ul>"],
   ["Feuille de route","<ol><li>Fenêtre Win32 et premier triangle.</li><li>Cube 3D avec caméra, puis modèles texturés et éclairés.</li><li>Ombres et post-traitement.</li><li>Boucle de jeu, entrées et système de scène.</li><li>Un petit jeu jouable sur le moteur.</li></ol><p>Outils de débogage : RenderDoc pour analyser chaque image.</p>"]],
  en:[["The goal","<p>Understand what an engine like Unity or Unreal does for me by building one myself. The engine ends with a small complete game, to prove that every part works together.</p>"],
   ["Where the renderer stands","<p>The DirectX 11 renderer already runs. The video below shows what it draws so far:</p><ul><li>a <b>lit cube</b>, each face shaded by its orientation;</li><li>the same cube in <b>wireframe mode</b>, by switching the rasterizer state;</li><li>a <b>procedurally generated torus</b> with smooth normals and lighting that brings out its shape, then its wireframe mesh;</li><li>a <b>triangle</b> whose colors the GPU interpolates between its vertices.</li></ul>"],
   ["Planned architecture","<ul><li><b>DirectX 11 renderer</b>: device and swap chain, HLSL shaders, camera, textured models, Blinn-Phong lighting, shadow mapping and post-processing.</li><li><b>Game loop</b>: separate update and render, with delta time so the game runs at the same speed on every PC.</li><li><b>Input</b>: keyboard, mouse and gamepad.</li><li><b>Scene system</b>: entities and components, simple collisions.</li></ul>"],
   ["Roadmap","<ol><li>Win32 window and first triangle.</li><li>3D cube with a camera, then textured, lit models.</li><li>Shadows and post-processing.</li><li>Game loop, input and scene system.</li><li>A small playable game on the engine.</li></ol><p>Debugging tools: RenderDoc to inspect every frame.</p>"]]}},
 {id:"avl",art:"avl",t:{fr:"Dictionnaire de synonymes — arbre AVL",en:"Synonym Dictionary — AVL Tree"},when:{fr:"Hiver 2026",en:"Winter 2026"},
  ctx:{fr:"IFT-2008 Structures de données, Université Laval",en:"IFT-2008 Data Structures, Université Laval"},role:{fr:"Conception et implémentation",en:"Design and implementation"},stack:"C++ · Valgrind · Git",
  tags:["C++","AVL Tree","Valgrind"],
  pitch:{fr:"Un dictionnaire de synonymes sur un arbre AVL auto-équilibré, avec recherche de mots proches.",en:"A synonym dictionary on a self-balancing AVL tree, with near-word search."},
  s:{fr:[["Le problème","<p>Stocker un dictionnaire et ses synonymes pour que la recherche reste rapide, même quand on ajoute beaucoup de mots.</p>"],
   ["La solution","<ul><li>Arbre AVL : rotations après chaque insertion pour garder l'arbre équilibré et les recherches en O(log n).</li><li>Recherche de mots proches avec une similarité basée sur la distance de Levenshtein.</li></ul>"],
   ["Qualité","<ul><li>Gestion de la mémoire vérifiée avec Valgrind.</li><li>Remis via Git/GitHub.</li></ul>"]],
  en:[["The problem","<p>Store a dictionary and its synonyms so lookups stay fast even as many words are added.</p>"],
   ["The solution","<ul><li>AVL tree: rotations after each insertion keep the tree balanced and lookups at O(log n).</li><li>Near-word search using Levenshtein-distance similarity.</li></ul>"],
   ["Quality","<ul><li>Memory management checked with Valgrind.</li><li>Submitted via Git/GitHub.</li></ul>"]]}}
];

const GAL = {enso:[
 {shot:"enso/enso-sanctuaire",c:{fr:"Le sanctuaire",en:"The sanctuary"},n:{fr:"Zone 1 · torii et soleil rouge",en:"Zone 1 · torii and red sun"}},
 {shot:"enso/enso-bambous",c:{fr:"La forêt pourpre",en:"The crimson forest"},n:{fr:"Zone 2 · bambouseraie sur deux étages",en:"Zone 2 · two-floor bamboo grove"}},
 {shot:"enso/enso-remparts",c:{fr:"Les remparts",en:"The ramparts"},n:{fr:"Combat contre un ninja au pied des murs de pierre",en:"Fighting a ninja below the stone walls"}}
],
 toubkal:[
 {shot:"toubkal/tk-sahara",c:{fr:"Le Sahara",en:"The Sahara"},n:{fr:"Horde au milieu des dunes",en:"A horde among the dunes"}},
 {shot:"toubkal/tk-atlas",c:{fr:"Le Haut Atlas",en:"The High Atlas"},n:{fr:"Prairies, cèdres et tente berbère",en:"Meadows, cedars and a Berber tent"}},
 {shot:"toubkal/tk-portail",c:{fr:"Le portail-miroir",en:"The mirror portal"},n:{fr:"Shader HLSL : vision du boss",en:"HLSL shader: a vision of the boss"}},
 {shot:"toubkal/tk-niveau",c:{fr:"Montée de niveau",en:"Level up"},n:{fr:"Choix d'amélioration, interface uGUI",en:"Upgrade choice, uGUI interface"}},
 {shot:"toubkal/tk-cobra",c:"Cobra",n:{fr:"Boss du Sahara, dôme de survie",en:"Sahara boss, holdout dome"}}
 ]}

const FEAT = ["toubkal","concours-ubisoft-2027","enso","last-bus-out","f1-jedi","tower-defense","raytracer","dx11-engine"];
const OTHER = [
 {t:{fr:"Dictionnaire de synonymes — AVL",en:"Synonym Dictionary — AVL"},id:"avl",when:{fr:"Hiver 2026",en:"Winter 2026"},d:{fr:"Arbre AVL auto-équilibré en C++, recherche par similarité de Levenshtein.",en:"Self-balancing AVL tree in C++, Levenshtein similarity search."},tags:["C++","Valgrind"]},
 {t:{fr:"Gestion d'un marché public",en:"Public Market Management"},when:{fr:"Hiver 2026",en:"Winter 2026"},d:{fr:"IFT-1004 : système de gestion d'un marché public en Python orienté objet.",en:"IFT-1004: public market management system in object-oriented Python."},tags:["Python","POO"]},
 {t:{fr:"Site web",en:"Website"},when:{fr:"Octobre 2025",en:"October 2025"},d:{fr:"UQAR : site responsive en HTML, CSS et JavaScript, éléments interactifs et animations.",en:"UQAR: responsive site in HTML, CSS and JavaScript, interactive elements and animations."},tags:["HTML","CSS","JS"]},
 {t:{fr:"Jeu de Uno",en:"Uno Game"},when:{fr:"Automne 2024",en:"Fall 2024"},d:{fr:"Jeu de cartes Uno en C# : logique des tours et interface.",en:"Uno card game in C#: turn logic and interface."},tags:["C#",".NET"]},
 {t:{fr:"Quiz du code de la route",en:"Driving Code Quiz"},when:{fr:"Automne 2024",en:"Fall 2024"},d:{fr:"UQAR : application web de quiz, Bootstrap 5 et suivi du score en JavaScript.",en:"UQAR: quiz web app, Bootstrap 5 and JavaScript score tracking."},tags:["jQuery","Bootstrap"]}
];
const XP = [
 {t:{fr:"Baccalauréat en informatique",en:"B.Sc. Computer Science"},o:"Université Laval",w:"2026–2028"},
 {t:{fr:"Développeur backend (stage)",en:"Backend Developer (Internship)"},o:"Hyundai Maroc",w:"2024–2025"},
 {t:{fr:"Participation à un playtest d’une journée",en:"One-day playtest participant"},o:"Eidos-Montréal",w:"2024"},
 {t:{fr:"Coordonnateur logistique",en:"Logistics Coordinator"},o:"VTL Express",w:"2025 –"},
 {t:{fr:"Baccalauréat en informatique",en:"B.Sc. Computer Science"},o:"UQAR",w:"2024–2025"},
 {t:{fr:"DEP Soutien informatique",en:"Vocational Diploma, IT Support"},o:"Institut Teccart",w:"2019–2021"}
];
const ICON = {
 gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
 li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>'
};

let lang = "fr";
try{ lang = localStorage.getItem("simo-lang") || "fr" }catch(e){}
const L = v => typeof v === "string" ? v : v[lang];
const app = document.getElementById("app");
const readBar = document.getElementById("readBar");
const byId = id => CASES.find(c => c.id === id);
const enArt = a => ART[a]();
const statusBadge = (wip, t) => wip === 2
  ? `<span class="status live">${t.playable}</span>`
  : `<span class="status${wip?" wip":""}">${wip?t.inprog:t.done}</span>`;

const SATS = ["concours-ubisoft-2027","enso","raytracer","dx11-engine"];
const web = t => { const core = byId("toubkal");
 return `<div class="web" id="web"><svg class="lines" aria-hidden="true"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9b8a0" stop-opacity=".9"/><stop offset="1" stop-color="#a78b71" stop-opacity=".1"/></linearGradient></defs></svg>
  <button class="core glass" data-case="toubkal"><div class="pic">${enArt(core.art)}</div><div class="cap"><h3>${L(core.t)}</h3>${statusBadge(core.wip,t)}</div></button>
  ${SATS.map((id,k)=>{const c=byId(id);return `<button class="sat glass s${k}" data-case="${id}"><div class="pic">${enArt(c.art)}</div><span>${L(c.t)}</span><small>${c.wip?t.inprog:t.done}</small></button>`}).join("")}
 </div>`;
};
/* Bezier branches from each satellite to the central node */
const drawLines = () => {
 const w = document.getElementById("web"); if (!w) return;
 const svg = w.querySelector("svg"), core = w.querySelector(".core"), R = w.getBoundingClientRect();
 if (getComputedStyle(svg).display === "none") return;
 const box = el => { const r = el.getBoundingClientRect(); return {x:r.left-R.left+r.width/2, y:r.top-R.top+r.height/2, w:r.width}; };
 const c = box(core);
 svg.querySelectorAll("path").forEach(p=>p.remove());
 w.querySelectorAll(".sat").forEach(s => {
  const a = box(s), dir = a.x < c.x ? 1 : -1, x1 = a.x + dir*a.w/2, x2 = c.x - dir*c.w/2.6;
  const d = `M${x1},${a.y} C${(x1+x2)/2},${a.y} ${(x1+x2)/2},${c.y} ${x2},${c.y}`;
  svg.insertAdjacentHTML("beforeend", `<path class="node-line" stroke="url(#gl)" d="${d}"/><path class="node-flow" d="${d}"/>`);
 });
};
addEventListener("resize", drawLines);

const home = () => {
 const t = T[lang];
 const marqHtml = t.marq.map(([lbl,cls])=>`<span class="${cls}">${lbl}</span>`).join("");
 return `
 <section class="band"><div class="wrap hero">
  <div class="rise">
   <span class="pill glass"><i></i><b>LIVE</b>${t.live}</span>
   <p class="role label">${t.role}</p>
   <h1>Simo <em>Alami</em></h1>
   <p class="lead">${t.lead}</p>
   <div class="links">
    <button class="btn main" data-go="projets">${t.see}</button>
    <a class="btn" href="${t.cvf}" target="_blank" rel="noopener">${t.cv}</a>
    <a class="btn" href="${GH}" target="_blank" rel="noopener">${ICON.gh}GitHub</a>
    <a class="btn" href="${LI}" target="_blank" rel="noopener">${ICON.li}LinkedIn</a>
   </div>
   <div class="mail-row">
    <span>${t.mail} : <a href="mailto:${EMAIL}">${EMAIL}</a></span>
    <button class="btn ghost" type="button" id="copyEmail">${t.copy}</button>
   </div>
  </div>
  ${web(t)}
 </div></section>

 <div class="marq" aria-hidden="true"><div>${marqHtml}${marqHtml}</div></div>

 <section class="band sec" id="projets"><div class="wrap">
  <div class="head"><div><h2>${t.featT}</h2><p class="sub">${t.featS}</p></div></div>
  <div class="feat">${FEAT.map(id=>{
    const c = byId(id);
    return `<button class="fc${c.spotlight?" spotlight":""}" data-case="${id}">
      <div class="pic">${enArt(c.art)}</div>
      <div class="txt">
        ${c.spotlight?`<span class="flag-badge">★ ${t.spotlight}</span>`:""}
        <div class="meta"><span>${L(c.when)}</span>${statusBadge(c.wip,t)}</div>
        <h3>${L(c.t)}</h3>
        <p>${L(c.pitch)}</p>
        ${c.tags?`<div class="tags">${c.tags.map(x=>`<span>${x}</span>`).join("")}</div>`:""}
        <span class="more">${t.read}</span>
      </div>
    </button>`;
  }).join("")}</div>
 </div></section>

 <section class="band sec"><div class="wrap">
  <div class="head"><div><h2>${t.otherT}</h2><p class="sub">${t.otherS}</p></div></div>
  <div class="grid">${OTHER.map(p=>`<article class="card">
   <div class="meta"><span>${L(p.when)}</span><span class="status">${t.done}</span></div>
   <h3>${L(p.t)}</h3><p>${L(p.d)}</p>
   <div class="tags">${p.tags.map(x=>`<span>${x}</span>`).join("")}</div>
   ${p.id?`<a href="#${p.id}" style="color:var(--cy);font-weight:600;text-decoration:none;min-height:40px;display:inline-flex;align-items:center;margin-top:4px">${t.read}</a>`:""}
  </article>`).join("")}</div>
 </div></section>

 <section class="band sec" id="competences"><div class="wrap">
  <h2 style="margin-bottom:24px">${t.skillsT}</h2>
  <div class="skills">${t.sk.map(([h,v])=>`<div><h3>${h}</h3><p>${v}</p></div>`).join("")}</div>
 </div></section>

 <section class="band ink" id="parcours"><div class="wrap">
  <h2 style="margin-bottom:22px">${t.xpT}</h2>
  <div class="xp">${XP.map(x=>`<div><b>${L(x.t)}</b><small class="mute">${x.o} · ${x.w}</small></div>`).join("")}</div>
 </div></section>`;
};

const casePage = c => {
 const t = T[lang], i = CASES.indexOf(c), nx = CASES[(i+1)%CASES.length];
 return `
 <section class="band"><div class="wrap">
  <a class="btn back" href="#">${t.back}</a>
  <div class="chero"><div>
   ${statusBadge(c.wip,t)}
   <h1 style="margin-top:14px">${L(c.t)}</h1>
   <p class="lead" style="margin-bottom:0">${L(c.pitch)}</p>
   <dl class="facts">
    <dt>${t.ctx}</dt><dd>${L(c.ctx)}</dd>
    <dt>${t.role2}</dt><dd>${L(c.role)}</dd>
    <dt>${t.stack}</dt><dd>${L(c.stack)}</dd>
    <dt>${t.when}</dt><dd>${L(c.when)}</dd>
   </dl>
  </div><div class="pic">${enArt(c.art)}</div></div>
 </div></section>

 <section class="band sec"><div class="wrap body">
  ${c.s[lang].map(([h,b])=>`<section><h3>${h}</h3>${b}</section>`).join("")}
 </div></section>

 ${c.video?`<section class="band sec"><div class="wrap">
  <h2>${t.vidT}</h2><p class="sub" style="margin-bottom:22px">${t.vidS}</p>
  <video class="demo" src="${c.video.src}" poster="${c.video.poster}" autoplay muted loop playsinline controls preload="metadata"></video>
 </div></section>`:""}

 ${GAL[c.id]?`<section class="band sec"><div class="wrap">
  <h2>${c.id==="toubkal"?t.vbGalT:t.galT}</h2><p class="sub" style="margin-bottom:22px">${c.id==="toubkal"?t.vbGalS:t.galS}</p>
  <div class="gal">${GAL[c.id].map(g=>`<figure><img class="shot" src="assets/${g.shot}.jpg" alt="${L(g.c)}" loading="lazy"><figcaption>${L(g.c)}<small>${L(g.n)}</small></figcaption></figure>`).join("")}</div>
 </div></section>`:""}

 <section class="band sec"><div class="wrap nextc">
  <a class="btn" href="${c.repo||GH}" target="_blank" rel="noopener">${ICON.gh}${t.code}</a>
  <a class="btn main" href="#${nx.id}">${t.next.replace(" →","")} : ${L(nx.t)} →</a>
 </div></section>`;
};

/* ---------- Toast ---------- */
const toastEl = document.getElementById("toast");
let toastTimer;
const showToast = msg => {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
};

/* ---------- Router ---------- */
const route = () => {
  const h = location.hash.slice(1), c = byId(h);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = T[lang][el.dataset.i]; });
  document.getElementById("fr").setAttribute("aria-pressed", lang==="fr");
  document.getElementById("en").setAttribute("aria-pressed", lang==="en");
  app.innerHTML = c ? casePage(c) : home();
  if (!c) requestAnimationFrame(drawLines);
  document.title = c ? `${L(c.t)} — Simo Alami` : "Simo Alami — Portfolio";
  readBar.style.width = "0";
  if (c) window.scrollTo(0, 0);
  else if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
};

const goSection = id => {
  if (byId(location.hash.slice(1))) { location.hash = id; return; }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
};

document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g) { goSection(g.dataset.go); return; }
  const cs = e.target.closest("[data-case]"); if (cs) { location.hash = cs.dataset.case; return; }
  if (e.target.id === "copyEmail") {
    if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(() => showToast(T[lang].copied));
    else showToast(EMAIL);
  }
});
window.addEventListener("scroll", () => {
  if (!byId(location.hash.slice(1))) { readBar.style.width = "0"; return; }
  const h = document.documentElement;
  const pct = Math.min(100, Math.max(0, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100));
  readBar.style.width = pct.toFixed(1) + "%";
}, {passive:true});

document.getElementById("homeLink").addEventListener("click", () => {
  if (!location.hash || location.hash === "#") window.scrollTo({top:0, behavior:"smooth"});
});
const setLang = l => { lang = l; try{ localStorage.setItem("simo-lang", l); }catch(e){} route(); };
document.getElementById("fr").addEventListener("click", () => setLang("fr"));
document.getElementById("en").addEventListener("click", () => setLang("en"));
addEventListener("hashchange", route);
route();
}
