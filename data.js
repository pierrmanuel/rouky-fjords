/* ROUKY — Cap sur les fjords · données du voyage
   Tout le contenu de l'application. Modifiable à la main. */

const TRIP = {
  titre: "Cap sur les fjords",
  van: "Rouky",
  depart: "2026-08-04",
  retour: "2026-08-23",
  km: 6130, heures: 86, pays: 6, ferries: 8,
  budget: 4670
};

/* ─────────────── LES VINGT JOURNÉES ─────────────── */
const JOURS = [
{n:1,date:"2026-08-04",jour:"Mardi 4 août",titre:"Paris → Westphalie",
 etape:"Paris · Namur · Tecklenburg",pays:"FR / BE / DE",
 km:610,conduite:"6 h 15",budget:120,fatigue:4,lever:"6 h 30",coucher:"21 h 30",
 accroche:"Six cent dix kilomètres pour sortir de chez soi. La journée la plus longue de l'aller, et la seule qui ne demande rien d'autre que de rouler.",
 road:[
  ["07 h 00",0,"Départ de Paris. A1 puis A2 vers la Belgique.",1],
  ["09 h 30",230,"Namur. Pause café au pied de la citadelle, au bord de la Meuse."],
  ["12 h 30",380,"Liège, puis frontière allemande. Déjeuner au van sur une aire."],
  ["15 h 00",470,"Contournement de la Ruhr par l'ouest. Trafic dense en semaine."],
  ["17 h 30",610,"Tecklenburg, Münsterland. Village à colombages, forêt, calme.",1]
 ],
 bivouacs:[
  {t:"Tecklenburg, lisière de forêt",p:"≈ 15 €",r:1,d:"Aire calme en Münsterland, sanitaires, sol dur. Le bon compromis entre distance parcourue et repos."},
  {t:"Aires de l'A1 vers Osnabrück",p:"≈ 10 €",d:"Sans charme mais chaque kilomètre pris ce soir allège demain."},
  {t:"Bord de la Meuse, Namur",p:"≈ 18 €",d:"Si l'on part tard : belle étape, mais laisse 380 km pour demain."}
 ],
 planB:"Journée insensible à la météo. En cas de bouchons dans la Ruhr, basculer sur l'A31 par Duisbourg.",
 note:"Vérifier les niveaux et le serrage du porte-vélos au premier arrêt."},

{n:2,date:"2026-08-05",jour:"Mercredi 5 août",titre:"Haithabu et la Schlei",
 etape:"Münsterland · Rendsburg · Maasholm",pays:"DE",
 km:470,conduite:"5 h 00",budget:110,fatigue:3,lever:"5 h 45",coucher:"21 h 30",
 accroche:"La journée s'ouvre : le canal de Kiel, la ville viking enfouie sous l'herbe, et un bras de mer où l'on fume le hareng depuis mille ans.",
 road:[
  ["08 h 00",0,"Départ. A1 vers Brême puis Hambourg."],
  ["10 h 30",230,"Brême en option : le Schnoor, quarante minutes. Sinon rester sur l'A7."],
  ["14 h 15",360,"Rendsburg, canal de Kiel. Se garer près du pont ferroviaire : des cargos de deux cents mètres passent au ras des maisons.",1],
  ["15 h 30",400,"Haithabu. Maisons reconstituées, musée, rempart du Danevirke. Deux heures.",1],
  ["18 h 00",470,"Maasholm, sur la Schlei. Fumoirs du port, bateaux à quai.",1]
 ],
 bivouacs:[
  {t:"Maasholm, port de la Schlei",p:"≈ 20 €",r:1,d:"Au bord de l'eau, dans un village de pêcheurs. Hareng et anguille fumés à cent mètres."},
  {t:"Kappeln",p:"≈ 22 €",d:"De l'autre côté de la Schlei, plus animé, avec le pont tournant."},
  {t:"Plage de Damp ou Eckernförde",p:"≈ 25 €",d:"Baltique, sable, baignade à 18 °C."}
 ],
 planB:"Sous la pluie : le musée de Haithabu est couvert et excellent. Le musée maritime de Rendsburg en repli.",
 note:"Premier goût du Nord : acheter du poisson fumé au port pour ce soir."},

{n:3,date:"2026-08-06",jour:"Jeudi 6 août",titre:"Jelling, les dunes, le ferry",
 etape:"Flensburg · Jelling · Rubjerg Knude · Hirtshals",pays:"DE / DK",
 km:505,conduite:"5 h 30",budget:520,fatigue:4,lever:"5 h 20",coucher:"21 h 15",
 accroche:"Le grand plein à Flensburg, les pierres runiques de Jelling, un phare avalé par une dune — et le ferry de nuit à 19 h 15.",
 road:[
  ["07 h 30",0,"Flensburg. LE GRAND PLEIN : carburant, café, conserves, huile, bière, papier. 45 minutes, un chariot entier.",1],
  ["09 h 30",60,"Frontière danoise. Feux allumés obligatoires."],
  ["11 h 30",180,"Jelling. Deux tumulus, deux pierres runiques, l'acte de naissance du Danemark vers 965.",1],
  ["14 h 00",300,"Route du Jutland vers le nord. Paysage plat, éoliennes, fermes basses."],
  ["16 h 00",450,"Rubjerg Knude. Le phare de 1900, déplacé en 2019, que la dune rattrape.",1],
  ["17 h 45",505,"Hirtshals. Terminal du ferry. Se présenter 90 minutes avant.",1],
  ["19 h 15","—","FERRY POUR STAVANGER. 11 h de traversée, nuit à bord.",1]
 ],
 bivouacs:[
  {t:"Cabine à bord du ferry",p:"comprise",r:1,d:"Cabine intérieure réservée. Préparer le sac de cabine SUR LE QUAI : le pont véhicules est condamné toute la traversée."}
 ],
 planB:"Si le ferry est retardé, rien à faire : le terminal a un café et du wifi. Si la mer est formée, comprimé antinauséeux AVANT l'embarquement.",
 note:"Sac de cabine : affaires de nuit, trousse, chargeurs, vêtements du lendemain, médicaments, papiers."},

{n:4,date:"2026-08-07",jour:"Vendredi 7 août",titre:"Preikestolen",
 etape:"Risavika · Preikestolen · Lysefjord",pays:"NO",
 km:110,conduite:"2 h 15",budget:120,fatigue:4,lever:"5 h 50",coucher:"21 h 45",
 accroche:"Six cents mètres au-dessus de l'eau, avant le petit-déjeuner. À 8 h 30 on marche ; à midi ils seront deux mille sur ce rocher.",
 road:[
  ["07 h 00",0,"Débarquement à Risavika. E39 vers le nord.",1],
  ["07 h 20",18,"Ryfylketunnelen : 14,3 km sous le fjord, point bas à −292 m. Le plus profond du monde."],
  ["08 h 10",45,"Parking de Preikestolen. Départ à pied à 8 h 30 IMPÉRATIVEMENT.",1],
  ["12 h 45",45,"Retour au van. Déjeuner sur le parking."],
  ["14 h 00",60,"Jørpeland, puis la petite route du Lysefjord. Ravitaillement frais."],
  ["15 h 30",85,"Baignade dans le Lysefjord. 14-16 °C en surface, glacial en dessous d'un mètre."],
  ["17 h 30",110,"Bivouac. Sieste, lecture, premier dîner norvégien.",1]
 ],
 rando:{t:"Preikestolen",n:"Modérée",d:"8,2 km A/R",dp:"350 m D+",h:"4 h 00",
  txt:"Sentier balisé T rouge, dalles de granit, marches posées par des Sherpas népalais. Aucune barrière au sommet. Semelles crantées : le granit mouillé est savonneux."},
 bivouacs:[
  {t:"Rive du Lysefjord, en aval de Jørpeland",p:"gratuit",r:1,d:"Plateformes de gravier au bord de l'eau. Lever de soleil sur la paroi d'en face vers 6 h."},
  {t:"Preikestolen Camping",p:"≈ 35 €",d:"À 3 km du sentier, au bord d'un lac. Douches, laverie, vidange."},
  {t:"Port de Hjelmeland",p:"≈ 20 €",d:"50 km au nord, sur la route de demain, face à l'embarcadère."},
  {t:"Aire de la Rv13 au-dessus du Jøsenfjord",p:"gratuit",d:"Belvédère aménagé, tables, vue plongeante. Personne après 21 h."}
 ],
 planB:"Pluie fine : maintenir, c'est plus impressionnant. Vent fort ou orage : renoncer sans discuter. Replis : croisière du Lysefjord depuis Lauvvik, ou Stavanger et son musée du pétrole.",
 note:"TIQUES : zone très touchée. Inspection ce soir — creux des genoux, aine, nuque, cuir chevelu."},

{n:5,date:"2026-08-08",jour:"Samedi 8 août",titre:"Le Ryfylke et Zumthor",
 etape:"Lysefjord · Sand · Allmannajuvet · Odda",pays:"NO",
 km:240,conduite:"5 h 00",budget:150,fatigue:3,lever:"5 h 50",coucher:"21 h 50",
 accroche:"La route qui invente l'architecture : trois cabanes noires suspendues au-dessus d'une gorge, pour raconter des mineurs de 1890.",
 road:[
  ["08 h 00",0,"Départ. Rv13 en corniche au-dessus du Jøsenfjord."],
  ["09 h 00",50,"Ferry Hjelmeland – Nesvik. 20 min, sans réservation, toutes les 40 min.",1],
  ["10 h 00",85,"Sand. Échelle à saumons du Suldalslågen, vieux village de bois. Café."],
  ["11 h 30",135,"Allmannajuvet, sur la Rv520 au-dessus de Sauda. Zumthor. 1 h 30.",1],
  ["13 h 30",160,"Déjeuner au van sur une aire de la route de Sauda."],
  ["15 h 00",195,"Røldal et son église de bois du XIIIᵉ siècle."],
  ["16 h 30",225,"Låtefossen. 165 m de chute à trois mètres de la chaussée. On se gare, on est trempé.",1],
  ["17 h 30",240,"Odda, au fond du Sørfjord.",1]
 ],
 rando:{t:"Buarbreen",n:"Soutenue",d:"5,5 km A/R",dp:"400 m D+",h:"2 h 30",
  txt:"Depuis la ferme de Buer : passerelles, chaînes sur les dalles, jusqu'au pied de la langue glaciaire. Ne jamais s'approcher du front."},
 bivouacs:[
  {t:"Rive du Sandvinvatnet, au sud d'Odda",p:"gratuit",r:1,d:"Lac cerné de parois. Reflets parfaits au petit matin, brume sur l'eau vers 6 h. Canoë et baignade."},
  {t:"Camping d'Odda",p:"≈ 32 €",d:"Au bord du fjord, en ville. Douches, laverie, vidange."},
  {t:"Tyssedal",p:"≈ 25 €",d:"5 km au nord, face aux conduites forcées. Photogénique au crépuscule."},
  {t:"Aire du Seljestadjuvet, Rv13",p:"gratuit",d:"600 m d'altitude, cinq degrés de moins, le bruit du torrent."}
 ],
 planB:"Journée peu sensible : Allmannajuvet est meilleur sous l'averse, Låtefossen jamais aussi beau qu'en crue. Repli : musée de l'hydroélectricité de Tyssedal.",
 note:"COURSES DE DEUX JOURS ce soir : demain dimanche, tout est fermé en Norvège. Vinmonopolet ferme à 15 h. Lancer le gravlaks."},

{n:6,date:"2026-08-09",jour:"Dimanche 9 août",titre:"Hardanger et le Vøringsfossen",
 etape:"Odda · Lofthus · Eidfjord · Gudvangen",pays:"NO",
 km:250,conduite:"5 h 15",budget:155,fatigue:3,lever:"5 h 45",coucher:"21 h 55",
 accroche:"On s'attend à des rochers, on traverse des vergers. Puis une passerelle d'acier de quarante-sept mètres en travers d'une gorge.",
 road:[
  ["08 h 00",0,"Départ d'Odda. Rive est du Sørfjord vers le nord."],
  ["09 h 00",40,"Lofthus. Vergers en terrasses, église de pierre, sentier des moines. Café."],
  ["10 h 30",55,"Une ferme cidricole du Hardanger. Deux bouteilles pour Paris. Vérifier l'ouverture, c'est dimanche.",1],
  ["12 h 00",90,"Eidfjord. Déjeuner, plein de carburant."],
  ["13 h 00",110,"Vøringsfossen. Måbødalen, tunnels en spirale, passerelle et 99 marches. Deux heures.",1],
  ["15 h 15",125,"Aller-retour de 15 km sur la Hardangervidda. Le plus grand plateau d'Europe, sans un arbre."],
  ["16 h 30",175,"Pont du Hardanger, 1 380 m de portée. Puis Granvin et Voss."],
  ["18 h 30",250,"Gudvangen, au fond du Nærøyfjord, entre deux parois de 1 200 m.",1]
 ],
 rando:{t:"Circuit du Vøringsfossen",n:"Facile",d:"2,5 km",dp:"120 m D+",h:"1 h 15",
  txt:"Boucle par la passerelle, l'escalier de 99 marches et les belvédères de la rive nord."},
 bivouacs:[
  {t:"Gudvangen, fond du Nærøyfjord",p:"≈ 30 €",r:1,d:"Le soleil quitte la vallée vers 18 h 30 : on dîne à l'ombre en voyant les sommets rougir. Départ des kayaks à 200 m."},
  {t:"Undredal",p:"≈ 25 €",d:"Hameau de 40 habitants et 500 chèvres. Fromagerie, plus petite stavkirke en usage de Scandinavie."},
  {t:"Voss",p:"≈ 30 €",d:"Si retard : campings au bord du lac, tous services, laverie."},
  {t:"Aire du Stalheim",p:"gratuit",d:"Belvédère sur la Nærøydalen. Lumière du soir exceptionnelle."}
 ],
 planB:"Le Vøringsfossen ne se voit pas dans le brouillard : vérifier la caméra routière avant de monter. Replis : centre nature de la Hardangervidda, musée de Voss.",
 note:"DIMANCHE : supermarchés fermés en Norvège. Les étals de ferme en libre-service fonctionnent."},

{n:7,date:"2026-08-10",jour:"Lundi 10 août",titre:"Kayak et route de la neige",
 etape:"Nærøyfjord · Undredal · Stegastein · Snøvegen",pays:"NO",
 km:110,conduite:"2 h 45",budget:215,fatigue:2,lever:"5 h 45",coucher:"21 h 55",
 accroche:"Trois heures sur l'eau le matin, une nuit à neuf cents mètres le soir. La journée la plus douce du voyage, et la mieux placée.",
 road:[
  ["09 h 00",0,"KAYAK SUR LE NÆRØYFJORD. Sortie guidée 3 h, combinaison et bidon fournis. Réservée.",1],
  ["12 h 30",0,"Déjeuner au van, cheveux mouillés, au fond du fjord."],
  ["14 h 00",12,"Undredal. Fromagerie de chèvre : brunost et fromage frais à la ferme. Stavkirke de 1147, 40 places."],
  ["15 h 30",30,"Aurland. DERNIER RAVITAILLEMENT avant demain midi : eau, carburant, deux repas.",1],
  ["17 h 00",42,"Stegastein. Belvédère de bois et verre, 30 m en surplomb, 640 m au-dessus du fjord.",1],
  ["18 h 30",75,"La route de la neige, Rv243. Roche nue, névés, lacs, aires minérales."],
  ["19 h 30",110,"BIVOUAC À 900 M. Dîner dehors au-dessus de la limite des arbres. Coucher à 21 h 55.",1]
 ],
 rando:{t:"Rimstigen (alternative au kayak)",n:"Exigeante",d:"4,5 km A/R",dp:"750 m D+",h:"3 h 00",
  txt:"Montée raide et continue jusqu'à un belvédère plongeant sur le Nærøyfjord. Bâtons recommandés."},
 bivouacs:[
  {t:"Aire de la Rv243, route de la neige, 900 m",p:"gratuit",r:1,d:"Roche polie, névés, lacs sans nom. Nuit à 4-8 °C, ciel dégagé bien plus souvent qu'au fond du fjord. AUCUN RÉSEAU : télécharger l'itinéraire avant de monter."},
  {t:"Camping d'Aurland",p:"≈ 30 €",d:"Au bord de la rivière. Douches, laverie, vidange, électricité."},
  {t:"Bord de l'Aurlandsfjord",p:"gratuit",d:"Aires au ras de l'eau. On perd le plateau, on gagne dix degrés."},
  {t:"Undredal",p:"≈ 25 €",d:"Dix places au bord du fjord. Réveil au son des cloches de chèvres."}
 ],
 planB:"Kayak maintenu sous la pluie, annulé par vent fort. La route de la neige NE SE FAIT PAS dans le brouillard : vérifier la webcam. Repli : dormir à Aurland et prendre demain le tunnel de Lærdal, 24,5 km, le plus long du monde.",
 note:"Photo du voyage : le van seul sur le plateau vers 21 h 30, lumière rasante. Personne — tout le monde est redescendu."},

{n:8,date:"2026-08-11",jour:"Mardi 11 août",titre:"Borgund, le Sognefjord, Geiranger",
 etape:"Snøvegen · Lærdal · Fjærland · Geiranger",pays:"NO",
 km:300,conduite:"5 h 45",budget:190,fatigue:4,lever:"5 h 40",coucher:"22 h 00",
 accroche:"Une église de bois debout depuis 1180, le fjord le plus long du monde après ceux du Groenland, et une arrivée par la mer.",
 road:[
  ["07 h 30",0,"Réveil sur le plateau. Café dehors, puis descente sur Lærdal."],
  ["08 h 30",25,"Lærdalsøyri. 160 maisons de bois du XVIIIᵉ, boulangerie, café. 45 min."],
  ["09 h 45",55,"Borgund stavkirke. La mieux conservée des 28 subsistantes. 1 h 15.",1],
  ["11 h 45",97,"Ferry Fodnes – Mannheller. 15 min. Sognefjord : 205 km, 1 308 m de fond.",1],
  ["12 h 30",115,"Sogndal. Ravitaillement complet : dernière vraie ville avant Stryn."],
  ["13 h 30",165,"Fjærland. Déjeuner au bord de l'eau laiteuse, marche au pied du Bøyabreen. 1 h 30.",1],
  ["15 h 30",225,"Nordfjord par Skei et Byrkjelo. Stryn, lac de Hornindal (514 m, le plus profond d'Europe)."],
  ["17 h 45",300,"FERRY HELLESYLT – GEIRANGER. 1 h. Pont supérieur, bâbord au départ : les Sept Sœurs.",1],
  ["19 h 00",300,"Geiranger. Débarquement au fond du fjord, quand les paquebots sont partis.",1]
 ],
 rando:{t:"Bøyabreen",n:"Facile",d:"1,5 km",dp:"40 m D+",h:"45 min",
  txt:"Marche courte jusqu'au pied de la langue glaciaire, au-dessus d'un lac d'eau de fonte."},
 bivouacs:[
  {t:"Camping en terrasse au-dessus de Geiranger",p:"≈ 35 €",r:1,d:"Sur la route d'Ørnevegen, vue plongeante. Réserver ou arriver avant 19 h."},
  {t:"Djupvasshytta, route de Dalsnibba",p:"≈ 30 €",d:"1 000 m, au bord d'un lac encore enneigé. ON EST DÉJÀ EN HAUT pour demain à l'aube."},
  {t:"Bord de l'eau à Geiranger",p:"≈ 25 €",d:"À 100 m du débarcadère. Plat mais passant et éclairé."},
  {t:"Belvédère d'Ørnesvingen",p:"gratuit",d:"En haut des onze lacets. Le plus beau lever de soleil du secteur."}
 ],
 planB:"Le Geirangerfjord sous l'averse est meilleur : cinquante cascades de plus. Si retard, SACRIFIER BORGUND, pas le bateau. Si Snøvegen bouchée au réveil : tunnel de Lærdal, une heure gagnée.",
 note:"Åkneset : versant instable au-dessus du Storfjord. Sirènes opérationnelles. En cas d'alarme, MONTER tout de suite."},

{n:9,date:"2026-08-12",jour:"Mercredi 12 août",titre:"Dalsnibba et la Trollstigen",
 etape:"Geiranger · Valldal · Trollstigen · Dovrefjell",pays:"NO",
 km:305,conduite:"5 h 30",budget:150,fatigue:5,lever:"5 h 35",coucher:"21 h 55",
 accroche:"Le fjord d'un seul tenant à sept heures du matin, trois heures vides à midi, et onze virages à seize heures trente.",
 road:[
  ["06 h 15",0,"MONTÉE À DALSNIBBA. Route à péage, 17 km, 1 500 m. Y être avant 8 h.",1],
  ["08 h 30",34,"Retour à Geiranger. Petit-déjeuner face au fjord vide."],
  ["10 h 00",46,"Ørnevegen, la Route de l'Aigle : onze lacets et le belvédère d'Ørnesvingen.",1],
  ["11 h 00",62,"Ferry Eidsdal – Linge. 10 min, toutes les 20 min."],
  ["11 h 45",80,"VALLDAL. Les fraises au producteur. Déjeuner, sieste, baignade. Trois heures sans programme : c'est voulu.",1],
  ["15 h 30",110,"TROLLSTIGEN. Montée, plateau, passerelles, descente des onze lacets. 1 h 30.",1],
  ["17 h 15",150,"Åndalsnes. Plein, courses, coup d'œil au Trollveggen (1 100 m de paroi).",1],
  ["19 h 45",305,"Dovrefjell, Hjerkinn. Plateau à 1 000 m, lande rase, horizon circulaire.",1]
 ],
 bivouacs:[
  {t:"Plateau de Hjerkinn, Dovrefjell",p:"gratuit à 25 €",r:1,d:"Horizon dégagé sur 360°, silence absolu. Bœufs musqués et rennes possibles à la jumelle tôt le matin. 4 °C au petit matin."},
  {t:"Kongsvoll",p:"≈ 25 €",d:"Dans la gorge du Drivdalen, plus abrité, jardin botanique alpin à côté."},
  {t:"Vallée d'Isterdalen, sous la Trollstigen",p:"≈ 30 €",d:"Si la journée dérape : on dort au pied du mur, mais +140 km demain."},
  {t:"Aires de l'E6 vers Dombås",p:"gratuit",d:"Plates et bien tenues. Utile si la fatigue arrive avant Hjerkinn."}
 ],
 planB:"Vérifier l'état de la Trollstigen le matin même : rouverte en avril 2026, sujette à fermeture par fortes pluies. Brouillard à Dalsnibba : dormir une heure de plus.",
 note:"DERNIER SUPERMARCHÉ à Åndalsnes avant la Suède. Demain : 300 km sans commerce."},

{n:10,date:"2026-08-13",jour:"Jeudi 13 août",titre:"Bœufs musqués et grande traversée",
 etape:"Dovrefjell · Rondane · Femund · Fulufjället",pays:"NO / SE",
 km:405,conduite:"6 h 30",budget:155,fatigue:5,lever:"5 h 35",coucher:"21 h 50",
 accroche:"La journée charnière : deux parcs norvégiens, un lac de soixante kilomètres sans route, une frontière, et un parc suédois à l'arrivée.",
 road:[
  ["05 h 30",0,"DOVREFJELL À L'AUBE. Jumelles, thé chaud, sentier du Viewpoint Snøhetta. Les bœufs musqués pâturent dans les creux avant 8 h.",1],
  ["08 h 30",5,"Petit-déjeuner au van. Départ à 9 h, ne pas glisser au-delà."],
  ["09 h 45",50,"Folldal, ancienne ville minière. Puis la Rv27, route de Rondane."],
  ["10 h 30",85,"Sohlbergplassen, au-dessus du lac Atnsjøen. Vue sur les dix sommets du Rondane.",1],
  ["12 h 00",145,"Alvdal, Tynset. Plein, dernières courses norvégiennes."],
  ["13 h 15",210,"LAC FEMUND. Déjeuner au bord de l'eau, baignade à 14 °C, ou une heure de canoë. Repartir à 15 h au plus tard.",1],
  ["15 h 45",265,"Frontière suédoise. Un panneau, une forêt. L'heure ne change pas ; le prix du carburant, si.",1],
  ["16 h 45",330,"Idre puis Särna. PLEIN DE GAZOLE et premier supermarché suédois : −30 % sur le panier.",1],
  ["18 h 15",405,"Mörkret, Fulufjället. Forêt de pins. Coucher tôt : demain la marche est à 7 h.",1]
 ],
 bivouacs:[
  {t:"Mörkret, entrée du parc de Fulufjället",p:"≈ 20 €",r:1,d:"Forêt de pins, calme total, eau, sanitaires. Le sentier de Njupeskär commence à 300 m."},
  {t:"Idre ou Särna",p:"≈ 25 €",d:"30 à 70 km avant. LE BON CHOIX si l'on arrive après 19 h 30 : on fait Njupeskär demain en partant de là."},
  {t:"Rive du lac Femund, côté norvégien",p:"gratuit",d:"Magnifique, mais laisse 200 km de plus pour demain. Dernier recours."},
  {t:"Bord de route en forêt après Särna",p:"gratuit",d:"Droit d'accès suédois : chemins forestiers, sol dur, aucun service."}
 ],
 planB:"Bœufs musqués invisibles sous la pluie battante : dormir une heure de plus et partir à 8 h. Soupape : sauter la boucle de Rondane, −40 min et −50 km.",
 note:"BŒUFS MUSQUÉS : 200 m minimum, sans exception. Il ne fuit pas, il charge. ÉLANS entre Särna et Mora à l'aube."},

{n:11,date:"2026-08-14",jour:"Vendredi 14 août",titre:"Njupeskär, Siljan, Falun",
 etape:"Fulufjället · Mora · Rättvik · Falun · Sala",pays:"SE",
 km:355,conduite:"4 h 45",budget:165,fatigue:3,lever:"5 h 20",coucher:"21 h 15",
 accroche:"La plus haute chute de Suède au petit matin, puis la Dalécarlie : chevaux de bois, jetée de six cents mètres, et la mine qui a peint la Scandinavie.",
 road:[
  ["07 h 00",0,"NJUPESKÄR. Caillebotis en forêt jusqu'au cirque. 93 m de chute, dont 70 en chute libre. 1 h 30.",1],
  ["08 h 45",0,"Petit-déjeuner au van. Départ à 9 h."],
  ["09 h 45",70,"Descente par Särna et la vallée de l'Österdalälven. Élans possibles en lisière."],
  ["11 h 15",190,"Mora, au nord du lac Siljan. Fika : café filtre et kanelbulle.",1],
  ["12 h 00",200,"Nusnäs. Ateliers de chevaux de Dalécarlie à ciel ouvert : on voit tailler et peindre. 45 min."],
  ["13 h 15",240,"Rättvik. Déjeuner et la Långbryggan : 628 m de jetée de bois de 1895. Y marcher jusqu'au bout.",1],
  ["15 h 15",285,"FALUN. Grande Fosse, musée du cuivre, descente en galerie à 55 m. UNESCO. 1 h 30. Il y fait 5 °C.",1],
  ["17 h 15",300,"Route du sud-est par Hedemora. Champs, granges rouges, bouleaux."],
  ["18 h 30",355,"Sala, ancienne ville de la mine d'argent. Soirée sans hâte.",1]
 ],
 rando:{t:"Njupeskär",n:"Facile",d:"4 km A/R",dp:"150 m D+",h:"1 h 30",
  txt:"Sentier aménagé et caillebotis en forêt jusqu'au cirque. Praticable sous la pluie. Moustiques au petit matin près de l'eau."},
 bivouacs:[
  {t:"Sala ou ses environs",p:"≈ 25 €",r:1,d:"À 130 km de Stockholm. Demain matin : 1 h 30 de route et l'on est en ville à 10 h, avec le samedi entier devant soi."},
  {t:"Rive du lac Siljan, Rättvik ou Tällberg",p:"≈ 30 €",d:"Bien plus beau, bien plus loin : 260 km de Stockholm. Suppose de renoncer à Falun."},
  {t:"Uppsala",p:"≈ 30 €",d:"60 km plus loin. Cathédrale de brique la plus haute de Scandinavie, jardin de Linné."},
  {t:"Forêts entre Hedemora et Sala",p:"gratuit",d:"Chemins forestiers plats, à l'écart. Dernière nuit gratuite avant Stockholm."}
 ],
 planB:"Njupeskär reste praticable sous la pluie. Falun se visite en galerie, Nusnäs sous toit, musée Zorn à Mora. En cas de retard : sauter Nusnäs, puis Mora. Rättvik et Falun en dernier.",
 note:"Prendre une polaire pour la mine : 5 °C dans les galeries, même en août."},

{n:12,date:"2026-08-15",jour:"Samedi 15 août",titre:"Stockholm, la ville",
 etape:"Sala · Stockholm",pays:"SE",
 km:130,conduite:"1 h 45",budget:245,fatigue:2,lever:"5 h 16",coucher:"20 h 52",
 accroche:"Arrivée à dix heures, le samedi. Le marché couvert, la vieille ville, et cinq cents mètres de passerelle de bois au soleil rasant.",
 road:[
  ["08 h 15",0,"Départ de Sala. 130 km par Uppsala ou l'E18."],
  ["10 h 00",130,"ARRIVÉE AU CAMPING. Installation, MACHINE À LAVER, douches. Le van ne bouge plus jusqu'à lundi.",1],
  ["11 h 00","—","Métro vers le centre. Billet 72 h : moins cher que deux fois 24 h."],
  ["11 h 45","—","ÖSTERMALMS SALUHALL. Déjeuner debout : toast Skagen, hareng, soupe de poisson. FERMÉE DIMANCHE.",1],
  ["13 h 30","—","Gamla Stan. Stortorget, la cathédrale, la ruelle de Mårten Trotzig (90 cm de large).",1],
  ["15 h 00","—","Riddarholmen. Quai désert, clocher de fonte, la meilleure vue sur l'eau. Fika."],
  ["16 h 00","—","Skeppsholmen. Art moderne dans un ancien arsenal. Ouvert samedi, fermé lundi."],
  ["19 h 30","—","MONTELIUSVÄGEN. 500 m de passerelle, gratuits, la plus belle vue de Stockholm. Coucher à 20 h 52.",1],
  ["21 h 00","—","Dîner à Södermalm. Le vrai repas assis du voyage. Réserver la veille.",1]
 ],
 bivouacs:[
  {t:"Camping de Bredäng",p:"≈ 40 € / nuit",r:1,d:"Au bord du Mälaren, baignade, métro à 10 min à pied, 20 min du centre. Douches, LAVERIE, vidange, wifi. RÉSERVÉ pour deux nuits."},
  {t:"Camping d'Ängby",p:"≈ 38 €",d:"À l'ouest, sur le Mälaren, ligne verte. Plus petit, plage municipale."},
  {t:"Aire en périphérie sud",p:"≈ 25 €",d:"Desservie par le train de banlieue. Moins cher, mais pas de laverie."}
 ],
 planB:"Stockholm sous la pluie fonctionne : halle, musées, Fotografiska, métro. Repli : le métro comme musée — ligne bleue, descendre à chaque station.",
 note:"Le métro est un musée gratuit : T-Centralen, Kungsträdgården, Solna Centrum."},

{n:13,date:"2026-08-16",jour:"Dimanche 16 août",titre:"Le Vasa et l'archipel",
 etape:"Stockholm",pays:"SE",
 km:15,conduite:"—",budget:205,fatigue:1,lever:"5 h 18",coucher:"20 h 49",
 accroche:"Un vaisseau de guerre de 1628 entier, à huit heures et demie, presque seuls. Puis un bateau vers trente mille îles.",
 road:[
  ["07 h 30","—","Petit-déjeuner au camping, sans se presser. Métro à 8 h."],
  ["08 h 30","—","MUSÉE VASA, à l'ouverture. Le film, puis les six niveaux de galeries. DEUX HEURES PLEINES.",1],
  ["10 h 45","—","Djurgården. Au choix : Skansen (musée de plein air de 1891) ou le jardin de Rosendal et son café sous les pommiers."],
  ["12 h 30","—","Déjeuner à Djurgården ou retour à Slussen par la navette maritime."],
  ["13 h 30","—","BATEAU POUR L'ARCHIPEL. Vaxholm (1 h 15) ou Fjäderholmarna (25 min). Vérifier le DERNIER RETOUR avant d'embarquer.",1],
  ["15 h 00","—","Sur place : marcher, se baigner depuis les rochers, manger des crevettes au débarcadère. Ne rien programmer."],
  ["18 h 00","—","Retour par le dernier bateau confortable. Lumière basse sur les îlots de granit.",1],
  ["19 h 30","—","Courses : les supermarchés suédois sont ouverts le dimanche."],
  ["20 h 30","—","Dîner au van au bord du Mälaren. Linge plié, van rechargé, plein fait.",1]
 ],
 bivouacs:[
  {t:"Camping de Bredäng — 2ᵉ nuit",p:"≈ 40 €",r:1,d:"Baignade sur le Mälaren à 200 m du van. Point logistique de mi-voyage."}
 ],
 planB:"Le Vasa est ouvert tous les jours. Si le temps est mauvais, remplacer l'archipel par Fotografiska et le musée Vrak, consacré aux épaves de la Baltique.",
 note:"POINT LOGISTIQUE : linge, eaux, batterie, niveaux, photos sauvegardées — et VÉRIFIER LE GAZ. Il doit tenir sept jours."},

{n:14,date:"2026-08-17",jour:"Lundi 17 août",titre:"Un escalier pour les bateaux",
 etape:"Stockholm · Berg · Vadstena · Gränna",pays:"SE",
 km:330,conduite:"4 h 15",budget:130,fatigue:2,lever:"5 h 32",coucher:"20 h 42",
 accroche:"Quinze écluses de granit qui font monter un bateau de trente-sept mètres. Deux heures et demie pour une seule barque, et personne ne s'impatiente.",
 road:[
  ["09 h 00",0,"Départ du camping. Pas de hâte : la journée est courte en heures de conduite."],
  ["10 h 45",160,"Norrköping en option : anciennes filatures de brique le long des chutes du Motala ström."],
  ["12 h 15",220,"BERG, LES QUINZE ÉCLUSES. Marcher le long de l'escalier, déjeuner au bord de l'eau, regarder un bateau passer.",1],
  ["14 h 30",265,"Vadstena. Château sur douves, abbaye, plage municipale. Deux heures et UNE BAIGNADE : eau à 20 °C.",1],
  ["17 h 00",310,"Route de la rive est du Vättern vers le sud."],
  ["17 h 45",330,"Gränna. Installation au bord du lac, à 100 m de l'embarcadère de Visingsö.",1],
  ["19 h 30","—","Montée au Grännaberget pour le coucher du soleil à 20 h 42. L'île se détache en noir sur l'eau.",1]
 ],
 rando:{t:"Grännaberget",n:"Facile",d:"2,5 km A/R",dp:"90 m D+",h:"50 min",
  txt:"Montée courte depuis le port. Coucher de soleil plein ouest derrière Visingsö : la lumière traverse le lac de part en part."},
 bivouacs:[
  {t:"Bord du Vättern, à Gränna",p:"≈ 30 €",r:1,d:"Au ras de l'eau, sous le belvédère, à deux pas de l'embarcadère de Visingsö. Le premier bac du matin à 100 m du van."},
  {t:"Vadstena, sur la plage",p:"≈ 28 €",d:"Camping municipal à dix minutes du château. Ajoute 45 km demain matin."},
  {t:"Sur l'île de Visingsö",p:"≈ 30 € + traversée",d:"Le bac accepte les véhicules. L'île à six heures du matin, pour soi tout seul."},
  {t:"Rives boisées au sud de Gränna",p:"gratuit",d:"Chemins forestiers vers le lac. Eau à 20 °C, personne."}
 ],
 planB:"Journée insensible à la pluie : les écluses fonctionnent, le château est couvert. Replis : musée du travail de Norrköping, musée de l'aérostation de Gränna (expédition polaire d'Andrée, 1897).",
 note:"SORTIR LES VÉLOS ce soir, gonfler les pneus. Demain ils servent enfin. Noter l'horaire du premier bac."},

{n:15,date:"2026-08-18",jour:"Mardi 18 août",titre:"Visingsö à vélo, le canal",
 etape:"Visingsö · Karlsborg · Forsvik · Trollhättan",pays:"SE",
 km:315,conduite:"4 h 30",budget:140,fatigue:3,lever:"5 h 34",coucher:"20 h 39",
 accroche:"Une île de trois cent mille chênes plantés pour une flotte qui n'existait déjà plus, et cent quatre-vingt-dix kilomètres de canal creusés à la pelle.",
 road:[
  ["08 h 30",0,"BAC POUR VISINGSÖ avec les vélos. 25 min, départs toutes les 30 à 60 min.",1],
  ["09 h 00","—","TOUR DE L'ÎLE À VÉLO : la chênaie, les ruines du château de Brahe, l'église de Kumlaby, les plages. Trois heures avec une baignade.",1],
  ["12 h 30",0,"Retour à Gränna. Déjeuner au port, départ à 13 h."],
  ["14 h 15",90,"Karlsborg. Forteresse du XIXᵉ, 5 km de murailles, capitale de repli jamais utilisée. 30 min."],
  ["15 h 00",105,"Forsvik. La plus ancienne écluse du canal, 1813. Forge et pont de fonte. 45 min.",1],
  ["16 h 20",165,"Sjötorp, où le canal entre dans le Vänern. Maisons rouges, port minuscule."],
  ["18 h 45",315,"TROLLHÄTTAN. Trois escaliers d'écluses superposés — 1800, 1844, 1916 — et le canyon du Göta älv dans la lumière du soir.",1]
 ],
 bivouacs:[
  {t:"Trollhättan, bord du Göta älv",p:"≈ 28 €",r:1,d:"Près des écluses et du canyon, à 80 km de Göteborg. Le soir, l'escalier de 1916 est éclairé et l'on entend l'eau toute la nuit."},
  {t:"Sjötorp, au bord du canal",p:"≈ 25 €",d:"Dormir au pied d'une écluse. Mais +150 km demain : à éviter sauf coup de cœur."},
  {t:"Vänersborg",p:"≈ 28 €",d:"20 km avant, là où le lac se déverse dans le fleuve. Plage et promenade."},
  {t:"Rives du Göta älv au sud de Trollhättan",p:"gratuit",d:"DERNIÈRE NUIT GRATUITE : demain on est au Danemark, où le bivouac libre est interdit."}
 ],
 planB:"Vélo sous la pluie : prendre le bac en piéton, faire le port et l'église en 1 h 30, et consacrer le temps gagné à Karlsborg. Trollhättan gagne sous un ciel bas.",
 note:"Lâcher des chutes de Trollhättan : quelques jours par été, à heure annoncée. Se renseigner le matin même."},

{n:16,date:"2026-08-19",jour:"Mercredi 19 août",titre:"Göteborg, l'Öresund, Kronborg",
 etape:"Trollhättan · Göteborg · Helsingborg · Copenhague",pays:"SE / DK",
 km:360,conduite:"4 h 45",budget:240,fatigue:4,lever:"5 h 52",coucher:"20 h 33",
 accroche:"Une halle aux poissons en forme d'église, quatre kilomètres de mer, et le château où Shakespeare a placé Hamlet.",
 road:[
  ["08 h 00",0,"Départ de Trollhättan. E45 le long du Göta älv."],
  ["09 h 00",80,"GÖTEBORG. Feskekôrka, la halle aux poissons de 1874. Haga et ses brioches à la cannelle. 2 h 30.",1],
  ["11 h 45",80,"Retour au van. PLEIN DE GAZOLE EN SUÈDE : le Danemark est plus cher.",1],
  ["14 h 15",310,"Helsingborg. Terminal en centre-ville, embarquement continu."],
  ["14 h 45","—","FERRY HELSINGBORG – HELSINGØR. 20 min, toutes les 15-20 min, sans réservation. Monter sur le pont : on voit les deux forteresses.",1],
  ["15 h 20","—","KRONBORG. Le château, la salle des banquets, les casemates. Prendre une lampe. 1 h 30.",1],
  ["17 h 45",330,"Route côtière du Strandvej vers le sud. On passe devant Louisiana, à Humlebæk."],
  ["18 h 45",360,"COPENHAGUE. Installation, vélos sortis. Nyhavn au coucher du soleil à 20 h 33, puis dîner.",1]
 ],
 bivouacs:[
  {t:"Charlottenlund, au nord de la ville",p:"≈ 40 € / nuit",r:1,d:"Camping dans un fort côtier du XIXᵉ, entre les remparts et la plage. 20 min du centre en train, 35 à vélo. RÉSERVÉ deux nuits."},
  {t:"Camping de l'ouest, vers Rødovre",p:"≈ 38 €",d:"Plus grand, bus direct vers le centre. La solution de repli."},
  {t:"Aire d'Amager",p:"≈ 30 €",d:"Au sud-est, près de la plage et du métro. Pratique, très urbain."}
 ],
 planB:"KRONBORG OU LOUISIANA : on ne peut pas faire les deux. Kronborg raconte le détroit qu'on vient de franchir ; Louisiana ferme plus tard, ce qui peut renverser la décision si Göteborg a débordé.",
 note:"BIVOUAC LIBRE INTERDIT AU DANEMARK, sans exception et avec surveillance réelle."},

{n:17,date:"2026-08-20",jour:"Jeudi 20 août",titre:"Copenhague à vélo",
 etape:"Copenhague",pays:"DK",
 km:0,conduite:"—",budget:275,fatigue:2,lever:"5 h 54",coucher:"20 h 31",
 accroche:"Vingt-cinq kilomètres à plat, un escalier qui sort du bâtiment pour enrouler une flèche dorée, et un bain dans le port en plein centre.",
 road:[
  ["08 h 15","—","Départ du camping à vélo par la piste côtière, ou train avec les vélos jusqu'à Nørreport."],
  ["09 h 00","—","TORVEHALLERNE. Deux halles de verre, 60 étals. Petit-déjeuner au comptoir : café et wienerbrød.",1],
  ["10 h 00","—","Rosenborg et le jardin du Roi. Château de Christian IV, joyaux de la couronne en sous-sol."],
  ["11 h 15","—","Designmuseum Danmark, dans un ancien hôpital rococo. La salle des chaises raconte tout le XXᵉ siècle danois."],
  ["12 h 30","—","Kastellet, citadelle en étoile, et la Petite Sirène à 200 m. Cinq minutes, en connaissance de cause."],
  ["13 h 15","—","Nyhavn, traversée du port, déjeuner à REFFEN : containers, cuisines du monde, tables au bord de l'eau.",1],
  ["15 h 00","—","VOR FRELSERS KIRKE. 400 marches, dont les dernières À L'EXTÉRIEUR autour de la flèche. Vertige s'abstenir.",1],
  ["17 h 00","—","BAIN DE PORT À ISLANDS BRYGGE. Se baigner en plein centre, eau à 19 °C.",1],
  ["19 h 30","—","TIVOLI à la tombée du jour. Ouvert en 1843. Y entrer quand la lumière baisse, pas avant.",1]
 ],
 bivouacs:[
  {t:"Charlottenlund — 2ᵉ nuit",p:"≈ 40 €",r:1,d:"Ce soir : vélos remontés, courses faites, plein de gazole. Demain le départ est à 8 h."}
 ],
 planB:"Copenhague sous la pluie se fait quand même à vélo — les Danois n'arrêtent pas. Repli couvert : Designmuseum, Glyptothèque, musée national, Torvehallerne. Le bain de port est ouvert par tous les temps.",
 note:"Nyhavn se photographie à 7 h du matin, pas à midi : façades éclairées de face, terrasses non installées, quai vide."},

{n:18,date:"2026-08-21",jour:"Vendredi 21 août",titre:"Lübeck et Hambourg",
 etape:"Copenhague · Rødby · Lübeck · Hambourg",pays:"DK / DE",
 km:350,conduite:"4 h 30",budget:240,fatigue:4,lever:"6 h 05",coucher:"20 h 34",
 accroche:"Deux capitales de brique rouge à quatre siècles d'intervalle, et le dernier ferry du voyage.",
 road:[
  ["08 h 00",0,"Départ de Copenhague. E47 vers le sud, ponts de Farø et du Storstrøm."],
  ["09 h 45",160,"Rødby. Se présenter 30 min avant ; départs toutes les 30 min."],
  ["10 h 30","—","FERRY RØDBY – PUTTGARDEN. 45 min sur le Fehmarnbelt. Dernière mer du voyage : monter sur le pont.",1],
  ["12 h 15",250,"LÜBECK. La Holstentor, la vieille ville, la Marienkirche. Déjeuner et le massepain. 1 h 15.",1],
  ["14 h 30",320,"HAMBOURG. Se garer en parking-relais et prendre le S-Bahn : le centre n'est pas fait pour 2,50 m.",1],
  ["15 h 15","—","Speicherstadt : canaux, ponts, façades de brique. Puis le Chilehaus et sa proue de navire."],
  ["16 h 45","—","Elbphilharmonie. La Plaza, terrasse publique à 37 m, fait le tour du bâtiment. Billet horaire gratuit.",1],
  ["17 h 45","—","Le port par le bac de ligne, depuis les Landungsbrücken. Prix d'un ticket de métro.",1],
  ["19 h 30",350,"Retour au van, 30 km au sud-ouest jusqu'au bivouac, en lisière de la lande de Lunebourg."]
 ],
 bivouacs:[
  {t:"Lande de Lunebourg",p:"≈ 15 €",r:1,d:"30 km après la ville, sur l'axe de demain. En août la bruyère est en fleur : la lande devient violette sur des kilomètres."},
  {t:"Aires de la périphérie sud de Hambourg",p:"≈ 20 €",d:"Desservies par le S-Bahn, si l'on veut prolonger la soirée sans conduire."},
  {t:"Lübeck – Travemünde",p:"≈ 20 €",d:"Si Hambourg est écourté : plage de sable, dernier bain de la Baltique."},
  {t:"Sur l'axe vers Brême",p:"≈ 15 €",d:"Sans charme, mais demain fait 640 km."}
 ],
 planB:"Tout est couvert à Hambourg : Speicherstadt sous les arcades, musées, marché. La tour du Michel (132 m) reste le meilleur panorama.",
 note:"PASTILLE ENVIRONNEMENTALE en évidence sur le pare-brise. Ferry Rødby : bouteille de gaz FERMÉE."},

{n:19,date:"2026-08-22",jour:"Samedi 22 août",titre:"La traversée",
 etape:"Lunebourg · Aix-la-Chapelle · la Meuse",pays:"DE / BE",
 km:640,conduite:"7 h 30",budget:145,fatigue:5,lever:"6 h 15",coucher:"20 h 32",
 accroche:"La plus longue journée du voyage, et elle est assumée : six cent quarante kilomètres, avec la chapelle de Charlemagne au milieu.",
 road:[
  ["07 h 30",0,"Départ. Petit-déjeuner rapide : la journée est longue. A1 vers Brême.",1],
  ["09 h 15",150,"Brême contournée. Pause café."],
  ["11 h 00",300,"Münsterland. Pause dans un village à colombages. On repasse près du bivouac du premier soir."],
  ["12 h 15",400,"Contournement de la Ruhr par l'ouest, A1 puis A44. Un samedi, c'est fluide."],
  ["13 h 30",520,"AIX-LA-CHAPELLE. Déjeuner, puis la cathédrale : l'octogone carolingien, le trône de pierre. 1 h 30. Et les Printen pour la route.",1],
  ["15 h 30",530,"Frontière belge. DERNIER PLEIN EN ALLEMAGNE : le moins cher du trajet.",1],
  ["16 h 30",590,"Liège, puis la vallée de la Meuse vers le sud. On quitte l'autoroute."],
  ["17 h 45",640,"Vallée de la Meuse, entre Namur et Dinant. Bivouac au bord de l'eau. Dernière nuit du voyage.",1]
 ],
 bivouacs:[
  {t:"Vallée de la Meuse, Namur–Dinant",p:"≈ 22 €",r:1,d:"Campings au bord de l'eau sous les falaises calcaires, à Anseremme, Freyr ou Wépion. Le dernier bivouac, et il vaut mieux qu'une aire d'autoroute."},
  {t:"Namur",p:"≈ 18 €",d:"Port de plaisance au pied de la citadelle. On y a déjeuné le premier jour : la boucle se referme."},
  {t:"Ardennes, vers Bouillon",p:"≈ 20 €",d:"Forêt, rivière, silence. Ajoute 40 km demain."},
  {t:"N'importe quelle aire avant Liège",p:"variable",d:"Aucune gloire à finir la journée épuisé pour un bivouac plus joli."}
 ],
 planB:"Vérifier le trafic autour de la Ruhr avant midi : fin août, retours de vacances. Décaler la pause du Münsterland si nécessaire.",
 note:"SEPT HEURES TRENTE : pause de 15 min toutes les deux heures, relais toutes les deux heures, déjeuner léger. Si l'un somnole, on s'arrête vingt minutes."},

{n:20,date:"2026-08-23",jour:"Dimanche 23 août",titre:"Reims, et Paris",
 etape:"La Meuse · Charleville · Reims · Paris",pays:"BE / FR",
 km:330,conduite:"4 h 15",budget:160,fatigue:3,lever:"6 h 56",coucher:"20 h 34",
 accroche:"Trois cent trente kilomètres, un dimanche sans camions, et un déjeuner dont l'ordre du jour est de ne pas se terminer.",
 road:[
  ["09 h 00",0,"Départ sans se presser. Petit-déjeuner au bord de la Meuse, dernier café dehors."],
  ["10 h 15",80,"Descente par Givet et Charleville-Mézières : la place Ducale, sœur de la place des Vosges."],
  ["11 h 30",150,"Les Ardennes s'ouvrent sur la plaine. Craie, vignes sur les coteaux, villages bas."],
  ["12 h 15",185,"REIMS. La cathédrale, l'ange au sourire, les vitraux de Chagall. Puis DÉJEUNER, et il doit durer.",1],
  ["15 h 00",185,"Une maison de champagne si l'envie est là : les crayères romaines, à 20 m sous la ville. Vérifier, c'est dimanche."],
  ["16 h 30",190,"Départ. A4 vers l'ouest, 145 km. Partir à 16 h 30 évite les retours de fin d'après-midi.",1],
  ["18 h 00",330,"PARIS. Fin du voyage. Vidange, décharge, et la bouteille de cidre du Hardanger.",1]
 ],
 bivouacs:[],
 planB:"Dimanche : poids lourds interdits, routes faciles. Commerces fermés en Belgique : prévoir le petit-déjeuner la veille.",
 note:"Statistiquement la journée la plus risquée : on connaît la route et on est pressé. Il n'y a rien à Paris qui justifie d'arriver une heure plus tôt."}
];

/* ─────────────── LES TRENTE RECETTES ─────────────── */
const RECETTES = [
{n:1,t:"Tartine au brunost",cat:"Petit-déjeuner",min:5,feux:0,cout:2,pays:"Norvège",
 ing:"Pain complet ou de seigle · beurre salé · brunost · confiture de myrtilles",
 m:"Griller le pain si l'on veut, beurrer généreusement. Passer le rabot sur le fromage brun pour obtenir des lamelles très fines — c'est la seule façon correcte. Une cuillère de confiture à côté, pas dessus.",
 tip:"Le 11 août au matin, sur le plateau de la Snøvegen, à quatre degrés."},
{n:2,t:"Porridge aux baies sauvages",cat:"Petit-déjeuner",min:10,feux:1,cout:2,pays:"partout",
 ing:"80 g de flocons d'avoine · 40 cl d'eau ou de lait · 1 pincée de sel · myrtilles · miel · amandes",
 m:"Porter à frémissement, verser les flocons, remuer cinq minutes à feu doux. Saler — c'est ce qui change tout. Hors du feu, ajouter les baies cueillies la veille, le miel, les amandes.",
 tip:"Le petit-déjeuner des journées de marche. Doubler les quantités le 7 août."},
{n:3,t:"Œufs brouillés à l'aneth",cat:"Petit-déjeuner",min:8,feux:1,cout:3,pays:"partout",
 ing:"4 œufs · 1 c. à s. de crème acide · aneth frais · beurre · sel, poivre · pain de seigle",
 m:"Battre les œufs avec la crème, saler. Beurre dans la poêle à feu TRÈS DOUX, verser, remuer lentement. Retirer du feu quand c'est encore brillant : la chaleur résiduelle finit la cuisson. Aneth au dernier moment.",
 tip:"Le secret est le feu doux : la plus petite flamme possible, et de la patience."},
{n:4,t:"Bol de skyr, granola et airelles",cat:"Petit-déjeuner",min:3,feux:0,cout:3,pays:"Suède, Norvège",
 ing:"400 g de skyr ou yaourt épais · granola · confiture d'airelles · graines de courge · une pomme",
 m:"Rien à cuire. Le skyr dans deux bols, une cuillère d'airelles, le granola au dernier moment pour qu'il reste croustillant, la pomme en fines lamelles.",
 tip:"Les matins pressés : le 12 août en redescendant de Dalsnibba, le 16 avant l'ouverture du Vasa."},
{n:5,t:"Pain perdu à la cardamome",cat:"Petit-déjeuner",min:12,feux:1,cout:2.5,pays:"partout",
 ing:"4 tranches de pain rassis · 2 œufs · 15 cl de lait · 1 c. à c. de cardamome · sucre · beurre",
 m:"Battre œufs, lait, cardamome, une cuillère de sucre. Tremper le pain 30 secondes par face. Poêle beurrée à feu moyen, trois minutes par face jusqu'à ce que ce soit doré et gonflé.",
 tip:"La recette anti-gaspillage : elle sauve le kanelbulle de la veille."},
{n:6,t:"Smørrebrød au hareng mariné",cat:"Déjeuner froid",min:10,feux:0,cout:6,pays:"Danemark, Suède",
 ing:"Pain de seigle · beurre salé · hareng mariné · oignon rouge au vinaigre · câpres · aneth · 1 œuf dur",
 m:"Beurrer généreusement — le beurre isole le pain. Disposer les filets de hareng, l'oignon, les câpres, les quartiers d'œuf. Aneth ciselé. Se mange à la fourchette et au couteau.",
 tip:"Le déjeuner du ferry de Rødby, le 21 août, préparé la veille."},
{n:7,t:"Toast Skagen",cat:"Déjeuner froid",min:12,feux:1,cout:12,pays:"Suède",
 ing:"300 g de crevettes cuites · 3 c. à s. de mayonnaise · 2 c. à s. de crème acide · 1 gros bouquet d'aneth · citron · pain de mie · beurre · œufs de poisson",
 m:"Mélanger crevettes, mayonnaise, crème, aneth abondant, jus de citron, poivre. Griller le pain au beurre jusqu'à ce qu'il soit doré. Monter généreusement, une cuillère d'œufs de poisson dessus.",
 tip:"Le meilleur déjeuner du voyage. Le 16 août au soir, au bord du Mälaren."},
{n:8,t:"Räkmacka de Göteborg",cat:"Déjeuner froid",min:10,feux:0,cout:10,pays:"Suède",
 ing:"Pain complet · beurre · salade · 300 g de crevettes · 2 œufs durs · mayonnaise · citron · aneth · concombre",
 m:"Une tartine ouverte montée en couches : beurre, salade, tranches d'œuf, une montagne de crevettes, une cuillère de mayonnaise au sommet, citron, aneth.",
 tip:"Ce n'est pas un en-cas : c'est un repas complet. Version van de la Feskekôrka."},
{n:9,t:"Tartine œuf-mayonnaise et cresson",cat:"Déjeuner froid",min:15,feux:1,cout:4,pays:"partout",
 ing:"4 œufs · mayonnaise · moutarde · ciboulette ou cresson · pain de seigle · beurre · concombre au vinaigre",
 m:"Œufs durs neuf minutes, refroidis à l'eau froide. Écraser grossièrement avec mayonnaise, une pointe de moutarde, sel, poivre. Sur pain beurré, cresson dessus.",
 tip:"Cuire six œufs plutôt que quatre : les deux autres partent en randonnée demain."},
{n:10,t:"Salade de pommes de terre à l'aneth",cat:"Déjeuner froid",min:25,feux:1,cout:4,pays:"partout",
 ing:"700 g de pommes de terre nouvelles · 15 cl de crème acide · 1 c. à s. de moutarde · vinaigre · aneth · oignon rouge",
 m:"Cuire les pommes de terre en robe des champs, vingt minutes. Les couper en deux ENCORE TIÈDES — elles absorbent mieux la sauce. Mélanger crème, moutarde, vinaigre, aneth généreux, oignon émincé.",
 tip:"Se garde deux jours. Le déjeuner des journées de route, les 13 et 22 août."},
{n:11,t:"Knäckebröd, fromage et pickles",cat:"Déjeuner froid",min:5,feux:0,cout:3,pays:"Suède",
 ing:"Knäckebröd · beurre · fromage à pâte dure · concombre au vinaigre · hareng ou maquereau fumé · radis",
 m:"Le déjeuner de secours, celui qui existe toujours parce que rien ne se périme. Beurre épais, lamelles de fromage au rabot, pickles, poisson fumé si l'on en a.",
 tip:"Toujours garder de quoi faire celui-là. Il a sauvé plus d'un dimanche norvégien."},
{n:12,t:"Soupe de pois jaunes",cat:"Un feu",min:45,feux:1,cout:3,pays:"Suède",
 ing:"300 g de pois cassés jaunes trempés · 1 oignon · 1 carotte · 1 l de bouillon de légumes · marjolaine · thym · moutarde forte",
 m:"Faire suer oignon et carotte. Ajouter les pois et le bouillon, couvrir, cuire 40 min jusqu'à ce que les pois s'écrasent. Écraser à moitié. SERVIR AVEC DE LA MOUTARDE FORTE À PART : c'est ainsi qu'on la mange en Suède, tous les jeudis, depuis le Moyen Âge.",
 tip:"Cuisson longue mais surveillance nulle : la recette du soir où l'on veut lire."},
{n:13,t:"Fiskesuppe des fjords",cat:"Un feu",min:25,feux:1,cout:12,pays:"Norvège",
 ing:"400 g de cabillaud ou saumon en cubes · 1 poireau · 2 carottes · 400 g de pommes de terre · 60 cl de bouillon · 20 cl de crème · aneth · moutarde",
 m:"Suer poireau et carottes. Ajouter pommes de terre et bouillon, cuire 15 min. Baisser le feu, verser crème et moutarde, puis LE POISSON EN DERNIER : quatre minutes, feu coupé. Il finit de cuire dans le bouillon.",
 tip:"Le plat le plus norvégien. Le 8 ou le 9 août, avec du poisson acheté le matin."},
{n:14,t:"Pytt i panna aux légumes",cat:"Un feu",min:25,feux:1,cout:4,pays:"Suède",
 ing:"600 g de pommes de terre cuites la veille · 1 oignon · 1 poivron ou courgette · champignons · 2 œufs · beurre · betterave au vinaigre",
 m:"Tout couper en dés de la même taille — c'est tout le secret. Poêle bien chaude, pommes de terre d'abord SANS Y TOUCHER cinq minutes, puis oignon et légumes. Dix minutes. Un œuf au plat par personne.",
 tip:"La recette des restes : elle recycle la n°10 et vide le bac à légumes avant une frontière."},
{n:15,t:"Pâtes crémeuses au brunost",cat:"Un feu",min:20,feux:1,cout:5,pays:"Norvège",
 ing:"250 g de pâtes courtes · 250 g de champignons · 40 g de brunost râpé · 15 cl de crème · 1 échalote · thym · noix",
 m:"Cuire les pâtes, réserver une louche d'eau. Dans la même casserole, faire dorer les champignons à sec puis au beurre, ajouter échalote, crème et LE FROMAGE BRUN RÂPÉ : il fond en une sauce dense, légèrement caramélisée.",
 tip:"L'usage le plus inattendu du brunost, et le meilleur. Quarante grammes suffisent."},
{n:16,t:"Chou rouge braisé aux pommes",cat:"Un feu",min:35,feux:1,cout:3,pays:"Danemark",
 ing:"1/2 chou rouge · 2 pommes · 1 oignon · 3 c. à s. de vinaigre · 2 c. à s. de sucre · 2 clous de girofle · beurre",
 m:"Émincer finement. Faire fondre au beurre avec l'oignon, ajouter vinaigre, sucre, girofle et un fond d'eau. Couvrir, 30 min à feu doux. Fondant et brillant, ni croquant ni en bouillie.",
 tip:"Se garde cinq jours et accompagne les n°21, 22 et 24. Une fois pour trois repas."},
{n:17,t:"Omelette aux chanterelles",cat:"Un feu",min:15,feux:1,cout:4,pays:"Suède, Norvège",
 ing:"6 œufs · 250 g de chanterelles · 1 échalote · beurre · aneth · crème acide",
 m:"Nettoyer les chanterelles au pinceau, JAMAIS À L'EAU. Les jeter dans la poêle à sec d'abord pour évacuer leur eau, puis ajouter beurre et échalote. Réserver. Cuire l'omelette baveuse, garnir, plier.",
 tip:"Dès la mi-août les chanterelles sont partout dans les forêts suédoises, et libres."},
{n:18,t:"Maquereau grillé au gros sel",cat:"Deux feux",min:25,feux:2,cout:8,pays:"Norvège",
 ing:"2 maquereaux entiers vidés · gros sel · poivre · 600 g de pommes de terre nouvelles · beurre · aneth · citron",
 m:"Pommes de terre à l'eau salée, 20 min. Inciser les maquereaux trois fois par côté, saler au gros sel dedans et dehors. POÊLE TRÈS CHAUDE, un filet d'huile, cinq minutes par face sans y toucher.",
 tip:"Le meilleur repas du voyage pour huit euros. Août est le mois du maquereau."},
{n:19,t:"Saumon poêlé, crème d'aneth",cat:"Deux feux",min:20,feux:2,cout:14,pays:"Norvège",
 ing:"2 pavés de saumon avec la peau · 200 g d'épinards · 15 cl de crème acide · moutarde · aneth · citron · beurre",
 m:"Saumon côté peau dans une poêle chaude, SIX MINUTES SANS Y TOUCHER, puis une minute sur l'autre face. La peau doit se détacher seule. Épinards deux minutes au beurre. Sauce à froid : crème, moutarde, aneth, citron.",
 tip:"Le saumon norvégien de supermarché est excellent et moins cher qu'en France."},
{n:20,t:"Janssons frestelse",cat:"Deux feux",min:50,feux:1,cout:6,pays:"Suède",
 ing:"800 g de pommes de terre · 2 oignons · 1 boîte d'ansjovis suédois avec le jus · 30 cl de crème · beurre · chapelure",
 m:"Pommes de terre en bâtonnets fins, oignons émincés. Alterner les couches dans une cocotte beurrée avec les ansjovis, verser crème et jus. Chapelure et beurre. Couvercle, FEU TRÈS DOUX 45 min, puis 5 min à découvert.",
 tip:"Les ansjovis suédois sont des sprats sucrés-épicés, pas des anchois."},
{n:21,t:"Boulettes de lentilles aux airelles",cat:"Deux feux",min:35,feux:2,cout:5,pays:"Suède",
 ing:"250 g de lentilles cuites · 1 oignon râpé · 60 g de chapelure · 1 œuf · piment de la Jamaïque · muscade · farine · crème acide · airelles",
 m:"Écraser les lentilles grossièrement, mélanger avec oignon, chapelure, œuf, épices, sel. REPOSER DIX MINUTES — c'est ce qui les tient. Former des boulettes, rouler dans la farine, poêler au beurre huit minutes. Déglacer à la crème.",
 tip:"La version sans viande du plat national. Le piment de la Jamaïque fait tout : ne pas le sauter."},
{n:22,t:"Raggmunk, galettes de pommes de terre",cat:"Deux feux",min:25,feux:1,cout:3,pays:"Suède",
 ing:"600 g de pommes de terre crues · 15 cl de lait · 3 c. à s. de farine · 1 œuf · sel · beurre · airelles",
 m:"Battre lait, farine, œuf et sel en pâte lisse. Râper les pommes de terre AU DERNIER MOMENT directement dedans — sinon elles noircissent. Beurre généreux, une louche par galette, quatre minutes par face.",
 tip:"Les airelles et une cuillère de crème acide : c'est ce qu'on mange en Dalécarlie."},
{n:23,t:"Orge perlé aux champignons",cat:"Deux feux",min:40,feux:1,cout:5,pays:"Suède, Norvège",
 ing:"200 g d'orge perlé · 300 g de champignons de forêt · 1 oignon · 80 cl de bouillon · thym · fromage râpé · beurre · noix",
 m:"Comme un risotto mais plus indulgent : l'orge ne colle pas. Faire dorer les champignons à sec puis au beurre, réserver. Nacrer l'orge avec l'oignon, mouiller louche par louche, 35 min. Remettre les champignons, le fromage, les noix.",
 tip:"Le dîner des soirs froids en altitude : le 11 sur la Snøvegen, le 13 à Dovrefjell."},
{n:24,t:"Truite en papillote au citron",cat:"Poisson",min:30,feux:1,cout:12,pays:"Norvège, Suède",
 ing:"1 truite entière vidée · 1 citron · aneth · beurre · 1 échalote · sel · papier cuisson",
 m:"Saler l'intérieur, y glisser citron, aneth, échalote et deux noix de beurre. Emballer serré dans deux couches de papier cuisson. POSER DANS LA POÊLE COUVERTE, feu doux, douze minutes par face. Pas besoin de four.",
 tip:"Marche aussi sur les braises d'un foyer aménagé, quand les interdictions de feu le permettent."},
{n:25,t:"Gravlaks du van",cat:"Poisson",min:15,feux:0,cout:14,pays:"Norvège",
 ing:"400 g de saumon avec la peau, très frais · 3 c. à s. de gros sel · 3 c. à s. de sucre · 1 gros bouquet d'aneth · poivre concassé",
 m:"Sel et sucre à parts égales. Saumon peau en bas, couvrir de la moitié du mélange, de tout l'aneth, du poivre, puis du reste. Emballer serré, POSER UN POIDS DESSUS, mettre au frais. Retourner à mi-parcours. Après 24 H : rincer, sécher, trancher très fin en biais.",
 tip:"Lancé le 8 août au soir à Odda, prêt le 9 au soir à Gudvangen. 24 h d'attente."},
{n:26,t:"Cabillaud poché au beurre noisette",cat:"Poisson",min:25,feux:2,cout:13,pays:"Norvège",
 ing:"2 dos de cabillaud · 60 g de beurre · 1 citron · câpres · aneth · 600 g de pommes de terre",
 m:"Pocher le cabillaud dans une eau FRÉMISSANTE ET BIEN SALÉE, jamais bouillante, 8 à 10 min. Pendant ce temps, chauffer le beurre jusqu'à ce qu'il mousse et sente la noisette : ajouter câpres et citron hors du feu.",
 tip:"Tout se joue sur deux choses : l'eau qui ne bout pas, et le beurre qu'on arrête à temps."},
{n:27,t:"Crevettes au beurre d'ail",cat:"Poisson",min:15,feux:2,cout:12,pays:"Suède, Norvège",
 ing:"500 g de crevettes cuites entières · 80 g de beurre · 3 gousses d'ail · aneth · citron · piment · pain de campagne",
 m:"Fondre le beurre avec l'ail écrasé et une pincée de piment, sans le laisser colorer. Jeter les crevettes deux minutes juste pour les réchauffer. Aneth, citron. Griller le pain et SAUCER : c'est tout l'intérêt.",
 tip:"Avec les doigts, dehors, avec du papier journal sur la table."},
{n:28,t:"Plättar, crêpes suédoises",cat:"Sucré",min:25,feux:1,cout:3,pays:"Suède",
 ing:"150 g de farine · 3 œufs · 50 cl de lait · 1 pincée de sel · 1 c. à s. de sucre · beurre · confiture d'airelles",
 m:"Battre farine, œufs, lait, sel, sucre ; reposer 20 min si l'on peut. Beurre dans la poêle bien chaude, DE PETITES LOUCHES — les plättar sont plus épaisses et plus petites que nos crêpes. 1 min 30 par face.",
 tip:"Traditionnellement servies le jeudi après la soupe de pois. Les deux : six euros."},
{n:29,t:"Compote éclair de baies sauvages",cat:"Sucré",min:15,feux:1,cout:1,pays:"partout",
 ing:"400 g de myrtilles, framboises ou airelles cueillies · 3 à 5 c. à s. de sucre · 1 c. à s. de citron · 1 c. à c. de fécule",
 m:"Baies et sucre dans la casserole, feu moyen, dix minutes en écrasant à moitié. Citron en fin de cuisson. Pour une texture de confiture, délayer la fécule et l'ajouter deux minutes avant la fin.",
 tip:"Les airelles demandent plus de sucre et se gardent plus longtemps : leur acidité les conserve."},
{n:30,t:"Chocolat chaud à la cardamome",cat:"Sucré",min:10,feux:1,cout:2,pays:"partout",
 ing:"50 cl de lait · 80 g de chocolat noir · 1/2 c. à c. de cardamome · 1 pincée de sel · cannelle",
 m:"Chauffer le lait sans le faire bouillir, y fondre le chocolat en fouettant. Cardamome, cannelle, ET UNE PINCÉE DE SEL — c'est elle qui fait la différence. Servir brûlant, dehors.",
 tip:"Le 11 août sur la Snøvegen et le 13 à Dovrefjell : les deux nuits à quatre degrés."}
];

/* ─────────────── URGENCES ─────────────── */
const URGENCES = {
 numeros:[
  {n:"112",t:"Urgence européenne",d:"Fonctionne dans les six pays, depuis n'importe quel téléphone, même sans réseau de l'opérateur et même sans carte SIM. En cas de doute, c'est celui-là.",p:1},
  {n:"113",t:"Norvège — urgence médicale",d:"Ambulance, secours en montagne, hélicoptère. Le 112 y correspond à la police, le 110 aux pompiers."},
  {n:"1177",t:"Suède — conseil médical",d:"Non urgent, 24 h/24, en anglais. Pour savoir s'il faut consulter, où et quand."},
  {n:"1813",t:"Danemark — médecin de garde",d:"Région de Copenhague. Pour ce qui n'est pas vital mais ne peut pas attendre."},
  {n:"110",t:"Allemagne — police",d:"Le 112 y couvre pompiers et secours."}
 ],
 quoiDire:["OÙ. Coordonnées GPS lues sur le téléphone, ou nom de la route et du village. Donnez-la EN PREMIER, avant même de dire ce qui se passe.",
  "QUOI. Ce qui est arrivé, combien de personnes, dans quel état.",
  "QUI. Votre nom et le numéro d'où vous appelez.",
  "NE RACCROCHEZ PAS avant qu'on vous le dise. Tous les opérateurs scandinaves parlent anglais."],
 fiches:[
  {t:"Bœuf musqué",d:"200 MÈTRES MINIMUM. Il ne fuit pas : il fait face, puis il charge à 60 km/h. Signes d'agacement : il cesse de brouter, se tourne vers vous, frotte son museau contre sa patte, secoue la tête. Reculer lentement, sans courir, sans tourner le dos, et mettre un obstacle entre l'animal et soi."},
  {t:"Élan sur la route",d:"500 kg, pattes hautes : en cas de choc la masse passe par le pare-brise. Lever le pied entre 5 h et 9 h et après 20 h, surtout entre Särna et Mora. Si l'on en voit un traverser, ralentir : il y en a souvent un second derrière."},
  {t:"Tiques",d:"Rogaland et Hordaland (J4 à J6) : zone très touchée. Inspection CHAQUE SOIR — creux des genoux, aine, aisselles, nuque, cuir chevelu. Retrait au tire-tique dans les 24 h, en tournant sans écraser. Ni éther, ni alcool, ni flamme. Consulter en cas de rougeur circulaire qui s'étend, même des semaines plus tard."},
  {t:"Hypothermie",d:"Dix degrés, du vent et des vêtements mouillés suffisent. Frissons incontrôlables, gestes maladroits, élocution ralentie, la personne affirme qu'elle va bien. Retirer le mouillé, isoler du sol, couverture de survie, boisson chaude sucrée si conscient. Ne pas frictionner, pas d'alcool. Réchauffer le tronc d'abord. Confusion ou somnolence : appeler."},
  {t:"Choc thermique en eau froide",d:"Entre 12 et 16 °C, l'entrée brutale déclenche un réflexe respiratoire incontrôlable : c'est la première cause de noyade, dans la PREMIÈRE MINUTE. Entrer progressivement, mouiller nuque et visage, respirer lentement. Ne jamais plonger sous 18 °C. Ne jamais se baigner seul dans un fjord."},
  {t:"Incident en tunnel",d:"Se garer à droite, laisser les clés sur le contact, prendre ses papiers et ÉVACUER À PIED vers la sortie la plus proche en suivant les balises vertes. Jamais rester dans le véhicule. Téléphones de secours tous les 250 m. En cas de fumée : se baisser, longer la paroi."},
  {t:"Sirènes d'Åkneset",d:"Versant instable au-dessus du Storfjord, sur le trajet du ferry du 11 août. Les sirènes et les panneaux d'évacuation sont OPÉRATIONNELS. En cas d'alarme : monter, tout de suite, et le plus haut possible, à pied si nécessaire."}
 ],
 joursRisque:[
  {j:"Jeudi 13 août",d:"Lever à 5 h 30, 405 km, deux parcs, une frontière. Se relayer toutes les deux heures."},
  {j:"Samedi 22 août",d:"640 km, la plus longue. Pause de 15 min toutes les deux heures, déjeuner léger à Aix-la-Chapelle."},
  {j:"Dimanche 23 août",d:"Le dernier jour, statistiquement le plus risqué : on connaît la route et on est pressé. Rien à Paris ne justifie d'arriver une heure plus tôt."}
 ]
};

/* ─────────────── LEXIQUE ─────────────── */
const LEXIQUE = [
 ["Bonjour","hei / god dag","hej / god dag","hej / goddag"],
 ["Merci","takk","tack","tak"],
 ["Merci beaucoup","tusen takk","tack så mycket","mange tak"],
 ["S'il vous plaît","vær så snill","snälla","venligst"],
 ["Pardon","unnskyld","ursäkta","undskyld"],
 ["Au revoir","ha det","hej då","farvel"],
 ["Oui / non","ja / nei","ja / nej","ja / nej"],
 ["Parlez-vous anglais ?","snakker du engelsk?","talar du engelska?","taler du engelsk?"],
 ["Je ne comprends pas","jeg forstår ikke","jag förstår inte","jeg forstår ikke"],
 ["Combien ?","hvor mye?","hur mycket?","hvor meget?"],
 ["Où est… ?","hvor er…?","var är…?","hvor er…?"],
 ["AU SECOURS !","hjelp!","hjälp!","hjælp!"],
 ["J'ai besoin d'un médecin","jeg trenger lege","jag behöver läkare","jeg har brug for læge"],
 ["Hôpital","sykehus","sjukhus","hospital"],
 ["Pharmacie","apotek","apotek","apotek"],
 ["Police","politi","polis","politi"],
 ["Attention !","se opp!","se upp!","pas på!"],
 ["Ouvert / fermé","åpent / stengt","öppet / stängt","åbent / lukket"],
 ["Gauche / droite","venstre / høyre","vänster / höger","venstre / højre"],
 ["Cher / bon marché","dyrt / billig","dyrt / billigt","dyrt / billigt"],
 ["— LA ROUTE —","","",""],
 ["Route","vei","väg","vej"],
 ["Ferry","ferje","färja","færge"],
 ["Tunnel / pont","tunnel / bru","tunnel / bro","tunnel / bro"],
 ["Péage","bompenger","vägavgift","bompenge"],
 ["Station-service","bensinstasjon","bensinstation","tankstation"],
 ["Stationnement","parkering","parkering","parkering"],
 ["Interdit","forbudt","förbjuden","forbudt"],
 ["Route fermée","veien er stengt","vägen är avstängd","vejen er lukket"],
 ["Aire de croisement","møteplass","mötesplats","vigeplads"],
 ["Éboulement","ras","ras","skred"],
 ["Eau potable","drikkevann","dricksvatten","drikkevand"],
 ["Vidange","tømmestasjon","tömningsstation","tømmestation"],
 ["— LA NATURE —","","",""],
 ["Sentier","sti","stig / led","sti"],
 ["Refuge","hytte","stuga","hytte"],
 ["Feu interdit","bålforbud","eldningsförbud","afbrændingsforbud"],
 ["Baies / champignons","bær / sopp","bär / svamp","bær / svamp"],
 ["Élan","elg","älg","elg"],
 ["Bœuf musqué","moskus","myskoxe","moskusokse"],
 ["Tique","flått","fästing","skovflåt"],
 ["— LES COURSES —","","",""],
 ["Pain","brød","bröd","brød"],
 ["Lait / beurre","melk / smør","mjölk / smör","mælk / smør"],
 ["Fromage","ost","ost","ost"],
 ["Œufs","egg","ägg","æg"],
 ["Crème acide","rømme","gräddfil","cremefraiche"],
 ["Poisson","fisk","fisk","fisk"],
 ["Saumon / maquereau","laks / makrell","lax / makrill","laks / makrel"],
 ["Cabillaud / hareng","torsk / sild","torsk / sill","torsk / sild"],
 ["Crevettes","reker","räkor","rejer"],
 ["Pomme de terre","potet","potatis","kartoffel"],
 ["Oignon","løk","lök","løg"],
 ["Aneth","dill","dill","dild"],
 ["SANS VIANDE","uten kjøtt","utan kött","uden kød"],
 ["Végétarien","vegetar","vegetarisk","vegetarisk"],
 ["Consigne","pant","pant","pant"],
 ["Prix soldé","tilbud","extrapris","tilbud"]
];

/* ─────────────── NOMS DE LIEUX ─────────────── */
const NOMS = [
 ["Preikestolen","« La chaire du prêcheur » — preike, le prêche ; stol, la chaise."],
 ["Lysefjord","Le fjord clair, du fait de ses parois de granit pâle."],
 ["Låtefossen","« La chute qui résonne » — låte, le son."],
 ["Nærøyfjord","« Le fjord de l'île étroite » — nær, étroit ; øy, l'île."],
 ["Snøvegen","« La route de la neige » — snø, la neige ; veg, la route."],
 ["Geiranger","Le fjord en pointe — geiri, la lance ; anger, un fjord étroit."],
 ["Dalsnibba","L'éperon de la vallée — dals, de la vallée ; nibba, l'éperon rocheux."],
 ["Trollstigen","« L'échelle des trolls » — stigen, l'échelle ou le sentier."],
 ["Åndalsnes","Le cap de la vallée au ruisseau — å, ruisseau ; dals ; nes, le cap."],
 ["Dovrefjell","Le haut plateau de Dovre. Le folklore y situe l'antre du roi de la Montagne."],
 ["Femundsmarka","« Les terres du Femund » — marka, la terre sauvage."],
 ["Stockholm","« L'îlot aux pieux » — stock, le pieu ; holm, l'îlot."],
 ["Visingsö","L'île de Vising — ö, l'île."],
 ["Trollhättan","« Le bonnet du troll » — hätta, le bonnet."],
 ["Göteborg","La forteresse des Goths — borg, la forteresse."],
 ["Helsingør","Le cap du peuple des Helsings — ør, le cap."],
 ["København","« Le port des marchands » — køpmann ; havn, le port."],
 ["Hirtshals","L'étranglement de terre — hjort, le cerf ; hals, le cou."],
 ["Vadstena","Le gué pierreux — vad, le gué ; sten, la pierre."],
 ["Allmannajuvet","« La gorge de tous » — allmann ; juv, la gorge."]
];

/* ─────────────── CHECKLISTS ─────────────── */
const LISTES = {
 van:{titre:"Le van",sections:[
  ["Véhicule",["Révision complète faite","Plaquettes et disques vérifiés","Pneus, pression, roue de secours","Niveaux : huile, refroidissement, lave-glace","Essuie-glaces neufs","Ampoules de rechange","Kit crevaison / compresseur","Câbles de démarrage","Cric et croix testés","Gilets ×2, triangle","Extincteur vérifié","Détecteur de monoxyde de carbone","Longueur et hauteur mesurées au ruban","Porte-vélos : serrage et plaque"]],
  ["Eau et sanitaires",["Réservoir rincé et rempli","Tuyau + raccords universels","Jerrican 10 L","Cassette WC vidée, produit","Liquide vaisselle biodégradable","Serviettes microfibre ×4"]],
  ["Électricité",["Batterie auxiliaire testée","Panneau solaire nettoyé","Rallonge 25 m","Adaptateur CEE ↔ Schuko","Multiprise","Chargeurs : téléphones, photo, drone","Batteries externes ×2 chargées","Frontales ×2 + piles"]],
  ["Cuisine",["Bouteille de gaz pleine + seconde","Détendeur et tuyau, dates vérifiées","Poêle 26 cm à couvercle","Casserole 18 cm","Cocotte fonte 24 cm","Saladier inox","Bouilloire","Couteaux + aiguiseur","Planche à découper","Boîtes hermétiques ×2","Thermos 1 L","Trois bocaux vides"]],
  ["Couchage",["Duvets chauds (4 °C sur les plateaux)","Draps, oreillers","Rideaux occultants","Moustiquaires de portes","Cales anti-dévers ×2","Chaises pliantes ×2, table"]],
  ["Divers",["Jumelles 8 × 42","Cadenas pour les vélos","Sacs poubelle et de tri","Ruban toilé, colliers de serrage","Boîte à outils","Corde 10 m","Papier journal"]]
 ]},
 vetements:{titre:"Vêtements",sections:[
  ["Les trois couches (par personne)",["2 t-shirts mérinos","2 hauts mérinos manches longues","1 collant mérinos","1 polaire fine","1 doudoune légère","1 veste imperméable et coupe-vent","1 surpantalon imperméable"]],
  ["Le reste",["3 pantalons dont 1 de randonnée","1 short","1 maillot de bain","Sous-vêtements 7 jours","4 paires de chaussettes de rando","Chaussettes chaudes pour la nuit","Bonnet fin","Gants légers","Tour de cou","Lunettes de soleil","Une tenue correcte pour les 3 dîners"]],
  ["Chaussures",["Rando tige haute, semelle crantée","Baskets ville et vélo","Sandales pour les douches","Chaussons pour le van"]],
  ["Sac de randonnée",["Sac 25–30 L","Housse de pluie","Gourdes 2 L par personne","Couverture de survie","Frontale","Bâtons télescopiques","Boîte hermétique pique-nique"]],
  ["Sac de cabine du ferry (à préparer SUR LE QUAI)",["Affaires de nuit","Trousse de toilette","Vêtements du lendemain","Chargeurs et batterie externe","Médicaments, antinauséeux","Papiers, cartes bancaires","Un livre"]]
 ]},
 depart:{titre:"Avant de partir",sections:[
  ["Six mois avant",["Ferry Hirtshals–Stavanger du 6 août + CABINE","Validité des pièces d'identité"]],
  ["Trois mois avant",["Camping Stockholm, 15 et 16 août","Camping Copenhague, 19 et 20 août","Kayak du 10 août","Compte AutoPASS créé, plaque déclarée"]],
  ["Deux mois avant",["Cartes européennes d'assurance maladie ×2","Carte verte couvrant la NORVÈGE","Pastille environnementale allemande","Pharmacie de bord constituée"]],
  ["Une semaine avant",["Cartes hors ligne Norvège et Suède téléchargées","Applications installées","Courses non périssables faites","Papiers photographiés et stockés en ligne"]],
  ["La veille",["Plein d'eau","Plein de gaz","Plein de gazole","Disque de sauvegarde photo formaté","Fiche d'urgence remplie","Réveil réglé"]]
 ]},
 retour:{titre:"À l'arrivée",sections:[
  ["Le soir même",["Vider eaux grises et eaux noires","Fermer la bouteille de gaz","Vider le réfrigérateur, porte ouverte","SAUVEGARDER LES PHOTOS sur deux supports","Noter le kilométrage","Relever la consommation réelle","Ouvrir le cidre du Hardanger"]]
 ]}
};

/* ─────────────── BUDGET PRÉVISIONNEL ─────────────── */
const BUDGET = [
 {p:"Carburant",m:1130},{p:"Ferries",m:740},{p:"Péages, stationnement",m:110},
 {p:"Campings & aires",m:450},{p:"Courses",m:700},{p:"Restaurants & cafés",m:700},
 {p:"Activités & visites",m:540},{p:"Divers & imprévus",m:300}
];
