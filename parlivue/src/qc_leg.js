/* ================= QUÉBEC: NATIONAL ASSEMBLY (no seating plan yet; grouped by party) =================
   Members and parties: Assemblée nationale, Députés page, read Dec 1 2026 (127 members: PQ 60, PLQ 39, PCQ 19, QS 9).
   Cross-checked riding by riding against 127QC's list of members elected Oct 5 2026 (secondary); all 127 match.
   Cabinet: quebec.ca Conseil des ministres page (updated Nov 3 2026). Titles are the official French titles. */
const QC_S={
 mla:["Assemblée nationale du Québec: Députés (read Dec 1 2026)","https://www.assnat.qc.ca/fr/deputes/index.html"],
 roles:["Assemblée nationale du Québec: Liste des députés et de leurs fonctions","https://www.assnat.qc.ca/fr/deputes/rapport-liste-depute.html"],
 plan:["Assemblée nationale du Québec: documents tabled Dec 1 and 2, 2026 (no seating plan for the 44th legislature yet)","https://www.assnat.qc.ca/en/travaux-parlementaires/assemblee-nationale/44-1/journal-debats/20261202so/documents-deposes.html"],
 pres:["Gouvernement du Québec (CNW): 44e législature, élection de la présidence et des membres de la vice-présidence (Dec 1 2026)","https://www.quebec.ca/nouvelles/actualites/details/44e-legislature-de-lassemblee-nationale-du-quebec-election-de-la-presidence-et-des-membres-de-la-vice-presidence-73282"],
 qs:["Le Devoir: Québec solidaire aura un budget amputé de moitié (Nov 24, 2026)","https://www.ledevoir.com/politique/quebec/1027406/quebec-solidaire-aura-budget-ampute-moitie"],
 sm:["Secrétariat aux emplois supérieurs: Coordonnées au sein des ministères, sous-ministres (Nov 11, 2026, PDF)","https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/secretariat-emplois-superieurs/publications/adresses-sm-sma.pdf"],
 sgce:["Gouvernement du Québec: Nominations du Conseil des ministres, Frédéric Guay secrétaire général et greffier du Conseil exécutif from Oct 15, 2026","https://www.quebec.ca/nouvelles/actualites/details/nominations-du-conseil-des-ministres-1-72673"],
 cab:["Gouvernement du Québec: Conseil des ministres (updated Nov 3 2026)","https://www.quebec.ca/premier-ministre/equipe/conseil-des-ministres"],
 cabpdf:["Gouvernement du Québec: Conseil des ministres, Nov 2 2026 (PDF)","https://cdn-contenu.quebec.ca/cdn-contenu/premier-ministre/equipe/conseil-ministre/conseil-ministres.pdf"],
 lg:["Gouvernement du Québec: Manon Jeannotte appointed 30th Lieutenant Governor of Quebec","https://www.quebec.ca/en/news/actualites/detail/the-honourable-jmichel-doyon-congratulates-manon-jeanotte-on-her-appointment-as-30th-lieutenant-governor-of-quebec-52675"],
 ctv:["CTV News / The Canadian Press: Paul St-Pierre Plamondon sworn in as Quebec premier, unveils cabinet (Oct 21 2026)","https://www.ctvnews.ca/montreal/article/quebec-premier-designate-paul-st-pierre-plamondon-to-be-sworn-in-and-unveil-cabinet/"]
};
const QC_RAW=`Marcos Archambault|Louis-Hébert|pcq
Jean-François Arsenault|Granby|pq
Joël Arseneau|Îles-de-la-Madeleine|pq
Valérie Assouline|Saint-Laurent|plq
Frédéric Beauchemin|Brome-Missisquoi|plq
Gaétan Bédard|Saint-Jean|pq
Frantz Benjamin|Viau|plq
Olivier Bertin-Mahieux|Soulanges|plq
Pascal Bérubé|Matane-Matapédia-Mitis|pq
Natalie Bisaillon|Marie-Lacoste-Gérin-Lajoie|pq
Isabelle Blais|Maskinongé|pq
Maïté Blanchette Vézina|La Peltrie|pcq
Nathalie Boisclair|Daniel-Johnson|pq
Jimmy Bouchard|Jonquière|pq
Marcel Bouchard|Portneuf|pcq
Alexandre Boulerice|Gouin|qs
Nada Boumeftah|Maurice-Richard|plq
David Bowles|Pierre-Laporte|plq
Ariane Boyer|Rivière-du-Loup–Témiscouata–Les Basques|pq
Audrey Bujold|Bellefeuille|pq
Pier-Luc Bujold|Bonaventure|pq
Madwa-Nika Cadet|Bourassa-Sauvé|plq
Sacha Cannon|Hull|plq
Linda Caron|La Pinière|plq
Sonia Caron|Ungava|pq
Enrico Ciccone|Marquette|plq
Benoit Clermont|Saint-Henri–Sainte-Anne|plq
Éloïse Coulombe|Charlesbourg|pcq
Geneviève Couture|Mirabel|pq
Diane Dallaire|Rouyn-Noranda–Témiscamingue|pq
Alexandre Daneau|Beauharnois|pq
Sébastien D'Astous|Abitibi-Ouest|pq
Caroline De Guire|Laval-des-Rapides|plq
Monsef Derraji|Nelligan|plq
Jocelyn Desjardins|Richelieu|pq
Antoine Dionne Charest|Verdun|plq
Catherine Drouin|Labelle|pq
Patricia Drouin|Beauce-Nord|pcq
Virginie Dufour|Mille-Îles|plq
Éric Duhaime|Bellechasse|pcq
Dominique Dumas|Chutes-de-la-Chaudière|pcq
Karim Elayoubi|Chauveau|pcq
Dieudonné Ella Oyono|Les Plaines|pq
Madeleine Féquière|Chomedey|plq
Stephan Fogaing|Vachon|pq
Andrés Fontecilla|Laurier-Dorion|qs
André Fortin|Pontiac|plq
Marie Claude Fournier|Fabre|plq
William Fradette|Lac-Saint-Jean|pq
Jimmy Gagnon|Mégantic|pcq
Cédric Gagnon-Ducharme|Borduas|pq
Brigitte B. Garceau|Robert-Baldwin|plq
Catherine Gentilcore|Terrebonne|pq
Ruba Ghazal|Mercier|qs
Nicolas Girard|Repentigny|pq
Alexandre Girard-Duchaine|Bertrand|pq
Etienne Grandmont|Taschereau|qs
Julie Guyot|Chambly|pq
Stéphane Handfield|Masson|pq
Marie-Josée Hélie|Montmorency|pcq
Tarek Henoud|Arthabaska-L'Érable|pcq
Sandra Hernández|Taillon|pq
James Hughes|Vaudreuil|plq
Louis Ialenti|Vimont-Auteuil|plq
Gregory Kelley|Jacques-Cartier|plq
Renaud Labrecque|Lotbinière-Frontenac|pcq
Karine Laflamme|Lévis|pcq
Marie-Karlynn Laflamme|Chicoutimi|pq
Michel Langevin|Chapleau|plq
Guillaume Langlois|Nicolet-Bécancour|pcq
Frédéric Laplante|Huntingdon|pq
Guy Jr Lapointe|Verchères|pq
Maxime Laporte|L'Assomption|pq
Odette Lavigne|René-Lévesque|pq
Mathieu Lavoie|Montarville|plq
Nadine Le Gal|Blainville|pq
Michel Leblanc|Marguerite-Bourgeoys|plq
Mathieu Lebrun|Rousseau|pq
Alexandre Leduc|Hochelaga-Maisonneuve|qs
Elsie Lefebvre|Berthier|pq
David Logue|Gatineau|plq
Jennifer Maccarone|Westmount–Saint-Louis|plq
Nicolas Marceau|Marie-Victorin|pq
Désirée McGraw|Notre-Dame-de-Grâce|plq
Sandrine Michon|Saint-Jérôme|pq
Isabelle Millette|Papineau|pq
Charles Milliard|Orford|plq
Roxane Milot|Sainte-Marie–Saint-Jacques|qs
André Albert Morin|Acadie|plq
Élodie Murphy-Gauthier|Laviolette–Saint-Maurice|pq
Pierre Nantel|Argenteuil|pq
Anne Nguyen|Prévost|pq
Charles Page|Drummond–Bois-Francs|pq
Patrick Paquet|Vanier-Les Rivières|pcq
Stéphane Paquet|Pointe-aux-Trembles|pq
Jean Pellerin|Trois-Rivières|pq
Camille Pellerin-Forget|Iberville|pq
Méganne Perry Mélançon|Gaspé|pq
Nicolas Plourde|Anjou–Louis-Riel|plq
Frédéric Poulin|Côte-du-Sud|pcq
Jonathan Poulin|Beauce-Sud|pcq
Gisèle Pouhe Njall|Rosemont|qs
Elisabeth Prass|D'Arcy-McGee|plq
Félix Rhéaume|Châteauguay|plq
Meggie Richard|Duplessis|pq
Filomena Rotiroti|Jeanne-Mance–Viger|plq
Marie-Claude Sarrazin|Groulx|pq
Simon-Pierre Savard-Tremblay|Saint-Hyacinthe|pq
Michelle Setlakwe|Mont-Royal–Outremont|plq
Bernard Sévigny|Richmond|pq
Caroline Simard|Charlevoix–Côte-de-Beaupré|pcq
Émile Simard|Dubuc|pq
Yohann St-Pierre|Rimouski|pq
Paul St-Pierre Plamondon|Camille-Laurin|pq
Adriana Szalontai|Champlain|pcq
Marc Tanguay|LaFontaine|plq
Sylvie Tanguay|Saint-François|pq
Alain Therrien|Sanguinet|pq
Isabelle Thibeault|Roberval|pq
Cécile Tremblay|Sainte-Rose|plq
Stéphane Tremblay|Abitibi-Est|pq
Stéphanie Vachon|Sherbrooke|qs
Linda Vaillant|Deux-Montagnes|pq
Véronique Venne|Joliette|pq
Julie White|Jean-Talon|plq
Sol Zanetti|Jean-Lesage|qs
Sonia Ziadé|La Prairie|plq`;
const QC_MIN=[
 {id:"gentilcore",name:"Catherine Gentilcore",title:"Vice-première ministre; Ministre de l'Immigration et de l'Intégration; Ministre responsable de l'Accession du Québec à l'Indépendance; Leader parlementaire du gouvernement",links:["imm"]},
 {id:"marceau",name:"Nicolas Marceau",title:"Ministre des Finances; Ministre responsable des Infrastructures",links:["fin"]},
 {id:"spaquet",name:"Stéphane Paquet",title:"Ministre du Développement économique, de l'Innovation et de l'Énergie; Ministre responsable de la Métropole et de la région de Montréal",links:["eco"]},
 {id:"therrien",name:"Alain Therrien",title:"Ministre responsable de l'Administration gouvernementale et président du Conseil du trésor; Ministre responsable de l'Action communautaire; Leader parlementaire adjoint du gouvernement",links:["sct"]},
 {id:"mklaflamme",name:"Marie-Karlynn Laflamme",title:"Ministre de la Santé, de la Prévention et des Aînés; Ministre responsable de la région du Saguenay–Lac-Saint-Jean",links:["sante"]},
 {id:"arseneau",name:"Joël Arseneau",title:"Ministre de l'Éducation nationale",links:["edu"]},
 {id:"berube",name:"Pascal Bérubé",title:"Ministre de la Culture, du Patrimoine, des Communications et de la Langue française; Ministre responsable de la région du Bas-Saint-Laurent",links:["cul"]},
 {id:"sarrazin",name:"Marie-Claude Sarrazin",title:"Ministre de la Justice; Ministre responsable des Affaires intergouvernementales canadiennes; Ministre responsable des Relations avec les Québécois d'expression anglaise; Ministre responsable de la Lutte contre le racisme; Ministre responsable de la Lutte contre la discrimination envers les personnes LGBTQ+; Ministre responsable de l'Accès à l'information et de la Protection des renseignements personnels; Ministre responsable de la Laïcité",links:["jus"]},
 {id:"girard",name:"Nicolas Girard",title:"Ministre des Transports et de la Mobilité durable; Ministre des Affaires municipales; Ministre responsable de la région de la Capitale-Nationale",links:["tra","mun"]},
 {id:"lefebvre",name:"Elsie Lefebvre",title:"Ministre de l'Enseignement supérieur; Ministre responsable de l'Habitation; Ministre responsable de la Condition féminine; Ministre responsable de la région de Lanaudière",links:["es"]},
 {id:"jpellerin",name:"Jean Pellerin",title:"Ministre de l'Environnement, de la Lutte contre les changements climatiques, de la Protection de la biodiversité, de la Faune et des Parcs; Ministre responsable de la région de la Mauricie",links:["env"]},
 {id:"lapointe",name:"Guy Jr Lapointe",title:"Ministre de la Sécurité intérieure; Ministre responsable de la région de la Montérégie",links:["sec"]},
 {id:"bisaillon",name:"Natalie Bisaillon",title:"Ministre des Ressources naturelles et des Forêts; Ministre responsable de la région du Centre-du-Québec et de la région de la Chaudière-Appalaches",links:["rnf"]},
 {id:"sevigny",name:"Bernard Sévigny",title:"Ministre de l'Agriculture, des Pêcheries et de l'Alimentation; Ministre responsable de la région de l'Estrie",links:["agr"]},
 {id:"ellaoyono",name:"Dieudonné Ella Oyono",title:"Ministre des Relations internationales, de la Francophonie et du Commerce extérieur; Ministre responsable de la région de Laval",links:["ri"]},
 {id:"lebrun",name:"Mathieu Lebrun",title:"Ministre du Travail, de l'Emploi et de la Solidarité sociale",links:["tess"]},
 {id:"perry",name:"Méganne Perry Mélançon",title:"Ministre de la Famille et de la Jeunesse; Ministre responsable des Sports et des Loisirs; Ministre responsable de la région de la Gaspésie–Îles-de-la-Madeleine",links:["fam"]},
 {id:"savard",name:"Simon-Pierre Savard-Tremblay",title:"Ministre responsable des Relations avec les Premières Nations et les Inuit",links:[]},
 {id:"pforget",name:"Camille Pellerin-Forget",title:"Ministre responsable des Institutions démocratiques; Ministre déléguée à la Santé mentale et aux Services sociaux; Ministre responsable de la région de l'Outaouais",links:["sante"]},
 {id:"richard",name:"Meggie Richard",title:"Ministre responsable des Régions et de l'Occupation du territoire; Ministre responsable de la région de la Côte-Nord",links:["mun"]},
 {id:"dastous",name:"Sébastien D'Astous",title:"Ministre délégué à l'Efficacité gouvernementale et à l'Allègement réglementaire de l'État; Ministre responsable de la région de l'Abitibi-Témiscamingue et de la région du Nord-du-Québec",links:[]},
 {id:"nguyen",name:"Anne Nguyen",title:"Ministre déléguée à l'Intelligence artificielle et au Numérique; Ministre responsable de la région des Laurentides",links:[]}
];
/* Portfolios: the 18 ministries plus the Conseil exécutif, as the 19 sections of the Secrétariat aux emplois supérieurs list (Nov 11, 2026), which also gives each deputy minister (sous-ministre).
   The Québec Portfolios Scorecard has 25 rows because it follows the Public Accounts for FY 2025–26, before the October 2026 reorganization. */
const QC_OUT=[
 {id:"exec",abbr:"MCE",name:"Conseil exécutif",heads:[{name:"Frédéric Guay",role:"Secrétaire général et greffier du Conseil exécutif",src:"sm"}]},
 {id:"imm",abbr:"IMM",name:"Immigration et Intégration",heads:[{name:"Karine Dumont",role:"Sous-ministre",src:"sm"}]},
 {id:"fin",abbr:"FIN",name:"Finances",heads:[{name:"Julie Gingras",role:"Sous-ministre",src:"sm"}]},
 {id:"eco",abbr:"DEIE",name:"Développement économique, Innovation et Énergie",heads:[{name:"Mathieu Gervais",role:"Sous-ministre",src:"sm"}]},
 {id:"sct",abbr:"SCT",name:"Conseil du trésor et Administration gouvernementale",heads:[{name:"Julie Blackburn",role:"Secrétaire du Conseil du trésor",src:"sm"}]},
 {id:"sante",abbr:"SANTÉ",name:"Santé, Prévention et Aînés",heads:[{name:"Martin Beaumont",role:"Sous-ministre",src:"sm"}]},
 {id:"edu",abbr:"ÉDU",name:"Éducation nationale",heads:[{name:"Carole Arav",role:"Sous-ministre",src:"sm"}]},
 {id:"cul",abbr:"CULT",name:"Culture, Patrimoine, Communications et Langue française",heads:[{name:"Stéphan La Roche",role:"Sous-ministre",src:"sm"}]},
 {id:"jus",abbr:"JUS",name:"Justice",heads:[{name:"Benoit Dagenais",role:"Sous-ministre et sous-procureur général",src:"sm"}]},
 {id:"tra",abbr:"TMD",name:"Transports et Mobilité durable",heads:[{name:"Valérie Maltais",role:"Sous-ministre",src:"sm"}]},
 {id:"mun",abbr:"MAM",name:"Affaires municipales, Régions et Occupation du territoire",heads:[{name:"Katia Petit",role:"Sous-ministre",src:"sm"}]},
 {id:"es",abbr:"ES",name:"Enseignement supérieur",heads:[{name:"Danièle Cantin",role:"Sous-ministre",src:"sm"}]},
 {id:"env",abbr:"ENV",name:"Environnement, Lutte contre les changements climatiques, Protection de la biodiversité, Faune et Parcs",heads:[{name:"Jessy Baron",role:"Sous-ministre",src:"sm"}]},
 {id:"sec",abbr:"SI",name:"Sécurité intérieure",heads:[{name:"Yan Paquette",role:"Sous-ministre",src:"sm"}]},
 {id:"rnf",abbr:"RNF",name:"Ressources naturelles et Forêts",heads:[{name:"Isabelle Merizzi",role:"Sous-ministre",src:"sm"}]},
 {id:"agr",abbr:"MAPAQ",name:"Agriculture, Pêcheries et Alimentation",heads:[{name:"Éric Ducharme",role:"Sous-ministre",src:"sm"}]},
 {id:"ri",abbr:"RIFCE",name:"Relations internationales, Francophonie et Commerce extérieur",heads:[{name:"Pierre-Luc Desgagné",role:"Sous-ministre",src:"sm"}]},
 {id:"tess",abbr:"TESS",name:"Travail, Emploi et Solidarité sociale",heads:[{name:"Annick Laberge",role:"Sous-ministre",src:"sm"}]},
 {id:"fam",abbr:"FAM",name:"Famille et Jeunesse",heads:[{name:"Julie Bissonnette",role:"Sous-ministre",src:"sm"}]}
];
const QC_OFFICERS=[
 {role:"Vérificateur général (Auditor General)",name:null,what:"Audits how the government spends public money.",src:QC_S.mla},
 {role:"Protecteur du citoyen (Ombudsperson)",name:null,what:"Investigates complaints about provincial public services.",src:QC_S.mla},
 {role:"Commissaire à l'éthique et à la déontologie",name:null,what:"Advises MNAs on the code of ethics and investigates complaints.",src:QC_S.mla},
 {role:"Directeur général des élections (Chief Electoral Officer)",name:null,what:"Runs provincial elections through Élections Québec.",src:QC_S.mla},
 {role:"Commissaire au lobbyisme",name:null,what:"Oversees the registration and conduct of lobbyists.",src:QC_S.mla}
];
const QC_LOG=[];
CH.qcleg={id:"qcleg",title:"National Assembly of Québec",fr:"Assemblée nationale du Québec",kicker:"",rows:4,memberNoun:"MNA",placeNoun:"Riding",
  groups:{pq:{name:"Parti Québécois",short:"PQ",color:"#3E8EDE"},plq:{name:"Quebec Liberal Party (Parti libéral du Québec)",short:"PLQ",color:"var(--p-lib)"},pcq:{name:"Conservative Party of Quebec (Parti conservateur du Québec)",short:"PCQ",color:"var(--p-con)"},qs:{name:"Québec solidaire",short:"QS",color:"#F26522"}},
  order:["pq","plq","pcq","qs"],govSide:["pq"],oppSide:["plq","pcq","qs"],speaker:"Jean-François Arsenault",spkTitle:"President",leaders:["Paul St-Pierre Plamondon","Charles Milliard","Éric Duhaime"],majority:64,gov:"pq",ge:{pq:60,plq:39,pcq:19,qs:9},geLabel:"seats listed by the Assembly, Dec 1 2026",src:QC_S.mla};
CH.qcleg.members=QC_RAW.split("\n").map((l,i)=>{ const [n,r,p]=l.split("|"); return {i,name:n,hon:QC_MIN.some(m=>m.name===n)||n==="Paul St-Pierre Plamondon",sort:n,group:p,place:r}; });
CH.qcleg.summary=(c,total)=>{ const gov=c.pq||0, others=total-gov;
  return [`<div class="hsub"><span class="majtag">PQ minority</span> <b>${gov}</b> of ${total} seats · ${64-gov} short of the 64 needed for a majority</div>`,
   `<div class="majbtn static"><span class="kicker">Seats short of a majority</span><span class="bign">${64-gov}</span><span class="src">The government needs votes from other parties to pass bills and keep confidence. The other parties hold ${others} seats. The President of the Assembly, elected December 1, 2026, is a PQ MNA.</span></div>
    <dl class="kv"><dt>Premier</dt><dd>Paul St-Pierre Plamondon</dd><dt>Leader of the Official Opposition</dt><dd>Charles Milliard</dd><dt>President</dt><dd>Jean-François Arsenault</dd><dt>Groups</dt><dd>PQ government · PLQ Official Opposition · PCQ second opposition group · QS third opposition group, by agreement among the parties</dd><dt>Election</dt><dd>October 5, 2026</dd></dl>`]; };
// no seating plan: lay seats out by party, government on the President's right
CH.qcleg.cabOrder={}; QC_MIN.forEach((m,k)=>CH.qcleg.cabOrder[m.name]=k);
chLayout(CH.qcleg);
const QC_MID=((CH.qcleg.X0-80)+CH.qcleg.W)/2;
const QC_SEATS={}; CH.qcleg.members.forEach(m=>{ QC_SEATS[m.name]=[m.x,m.y]; });
const QC_T=(x,y)=>[-340-y, (x-QC_MID)*0.86-12]; // compressed vertically so 127 seats fit the map
const QC_CFG={id:"qcleg",pre:"qc",region:"Québec",capital:"Québec City",gov:"pq",govName:"Parti Québécois",
  MIN:QC_MIN,OUT:QC_OUT,execId:"exec",execLabel:"Conseil exécutif",LG:{name:"Manon Jeannotte",title:"Lieutenant Governor of Quebec (30th)",src:QC_S.lg},
  OFFICERS:QC_OFFICERS,offTitle:"Persons designated by the National Assembly",S:QC_S,minTitle:"Portfolios",minNoun:"Portfolio",dirLbl:"Ministers lead portfolios",
  minSub:"18 ministries, each run day to day by a deputy minister (sous-ministre). Not counted: the Conseil exécutif, the Premier's own department.",
  premier:{name:"Paul St-Pierre Plamondon",place:"Camille-Laurin",lede:"Leader of the Parti Québécois. Premier ministre; also Ministre responsable de la Lutte contre l'itinérance. Sworn in as Québec's 34th premier on October 21, 2026."},
  sec:{name:"Frédéric Guay",title:"Secrétaire général et greffier du Conseil exécutif",l1:"Secrétaire général",l2:"CONSEIL EXÉCUTIF",src:QC_S.sgce,
    lede:"Secrétaire général et greffier du Conseil exécutif since October 15, 2026: Québec's top public servant. Supports the Premier and Cabinet and leads the deputy ministers."},
  oppLeader:"Charles Milliard",oppLeaderTitle:"Leader of the Official Opposition",
  roles:{"Charles Milliard":"Chef de l'opposition officielle","Éric Duhaime":"Chef du deuxième groupe d'opposition","André Fortin":"Leader parlementaire de l'opposition officielle","Maïté Blanchette Vézina":"Leader parlementaire du deuxième groupe d'opposition","William Fradette":"Whip en chef du gouvernement","Stéphane Handfield":"Leader parlementaire adjoint du gouvernement","Madwa-Nika Cadet":"Whip en chef de l'opposition officielle","Renaud Labrecque":"Whip du deuxième groupe d'opposition","Nadine Le Gal":"Présidente du caucus du gouvernement","Frantz Benjamin":"Troisième vice-président de l'Assemblée","Jean-François Arsenault":"Président de l'Assemblée nationale","Nathalie Boisclair":"Première vice-présidente de l'Assemblée","Pier-Luc Bujold":"Deuxième vice-président de l'Assemblée"},
  notes:{"Charles Milliard":"Leads the Quebec Liberal Party, the Official Opposition (39 seats).","Éric Duhaime":"Leads the Conservative Party of Quebec, the second opposition group (19 seats).",
    "Nadine Le Gal":"Also sits on the Conseil des ministres as chair of the government caucus, without a ministry.",
    "Jean-François Arsenault":"Elected President of the National Assembly by the MNAs at the opening sitting of the 44th legislature on December 1, 2026. Succeeds Nathalie Roy, President since November 29, 2022.",
    "Nathalie Boisclair":"Elected First Vice-President of the Assembly on December 1, 2026.","Pier-Luc Bujold":"Elected Second Vice-President of the Assembly on December 1, 2026.","Frantz Benjamin":"Elected Third Vice-President of the Assembly on December 1, 2026."},
  memberLede:{qs:"Sits with Québec solidaire. A party is recognized as a parliamentary group with 12 MNAs or 20% of the vote; Québec solidaire has 9. In late November 2026 the parties agreed to recognize it as the third opposition group, with a parliamentary leader but no whip and a research budget of $1.5 million, down from $3.1 million. As of December 2, 2026, the Assembly's member list still showed its 9 MNAs under Independents."},
  noteSrc:{"Charles Milliard":QC_S.roles,"Éric Duhaime":QC_S.roles,"Nadine Le Gal":QC_S.cab,"Jean-François Arsenault":QC_S.pres,"Nathalie Boisclair":QC_S.pres,"Pier-Luc Bujold":QC_S.pres,"Frantz Benjamin":QC_S.pres},
  cabSub:"Chosen by the Premier from PQ MNAs. As listed on quebec.ca, updated November 3, 2026.",
  title:"National Assembly",sub:"127 MNAs, 1 per riding, representing the people of Québec",
  seats:QC_SEATS,T:QC_T,isGov:(x,y)=>y>0,rowOf:(x,y)=>Math.round((Math.abs(y)-48)/38)+1,chair:[CH.qcleg.X0-80,0],
  aisle:[CH.qcleg.X0-20,CH.qcleg.W+20,-28,28],table:null,sideLbl:{gov:[0,85],opp:[0,-85]},cx:-340,titleX:-340,titleY:QC_T(CH.qcleg.X0-80,0)[1]-140,bot:QC_T(CH.qcleg.W,0)[1]+30,lineX:[-560,-120],deskW:30,deskH:24,
  confPath:(m,px,py)=>{ const top=QC_T(CH.qcleg.X0-80,0)[1], hy=top-34, vx=-340; return {d:`M${m.px+14},${m.py} L${vx-14},${m.py} Q${vx},${m.py} ${vx},${m.py-14} L${vx},${hy+14} Q${vx},${hy} ${vx+14},${hy} L${px-120},${hy} C${px-95},${hy} ${px-100},${py} ${px-76},${py}`,lx:-300,ly:hy-30}; },
  placeNoun:"riding",placeNounPl:"ridings",lastElection:"October 5, 2026",planDate:"(no published plan)",
  planNote:"The Assembly had not tabled a seating plan for the 44th legislature as of December 2, 2026, so seats are grouped by party: government on the President's right, opposition on the left. Positions within each group are approximate.",
  foldNote:"Members from the Assemblée nationale list read December 2, 2026; President and vice-presidents elected December 1, 2026. Cabinet from quebec.ca, updated November 3, 2026; titles are the official French titles. Deputy ministers from the Secrétariat aux emplois supérieurs list of November 11, 2026.",
  geYear:"2026",LOG:QC_LOG,logSrcs:[QC_S.mla],memberWord:"MNA",asmTitle:"National Assembly",spkTitle:"President",spkRole:"President of the National Assembly",groupSrc:{qs:QC_S.qs},noPlan:true,spkWord:"PRESIDENT",
  steps:["<b>Voters</b> in each of the 127 ridings elected one MNA on October 5, 2026.","The Parti Québécois won the most seats, <b>60 of 127</b>, short of the 64 needed for a majority, and formed a minority government.","<b>Paul St-Pierre Plamondon</b>, as Premier, chose the <b>Conseil des ministres</b>, sworn in on October 21, 2026.","Each minister leads one or more <b>portfolios</b>, which deputy ministers (sous-ministres) run day to day.","The Assembly elected <b>Jean-François Arsenault</b> (PQ, Granby) as its <b>President</b> (Speaker) when the 44th legislature opened on December 1, 2026."]};
pvWire(QC_CFG);
