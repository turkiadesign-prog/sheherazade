// Allergens and nutrition per 100 g, copied from the restaurant's own document (meniucomplet.pdf).
// name | grams | lei | additives | ingredients (^ = contains an allergen, * = frozen) | allergens | kJ | kcal | fat | saturated | carbs | sugars | protein | salt | to confirm
const NUTRITION=[["Aperitive reci","Cold starters",`
Salata de masline|150|44|4|Masline feliate, ^Miez de nuca, Patrunjel verde, Rosii, Ulei de masline extravirgin|N|981.67|234.63|19.83|0.81|11.24|3.36|2.47|0.01
Hummus Extra Trufe|200|65|0|^Hummus Simplu, Crema Tartufata - ReTartu|S|1534.45|366.73|20.08|1.92|31.73|9.87|12.73|0.97
Hummus Avocado|190|45|0|^Hummus Simplu, Avocado*|S|1421.76|339.81|18.8|1.42|33.66|11.03|12.77|0.93
Kabbis|200|34|0|Castraveti murati, Masline negre, Ridiche, Conopida murata, Morcovi, Masline verzi, Ardei gras verde, Sare de masa||205.13|49.03|3.45|0.31|4.31|1.3|1.1|1.44
Sarmalute|180|37|0|Frunze de vita de vie, Rosii, Ulei de masline extravirgin, Sare de masa||343.1|82.01|5.17|0.73|7.69|0.51|0.9|1.1
Hummus Carne Snoubar|240|49|0|^Hummus Simplu, Carne de vita|S|1354.78|323.8|16.85|1.33|29.85|9.11|16.03|0.88
Airan|200|18|0|^Iaurt 2,8%, Sare|L|214.35|51.23|2.76|1.67|4.04|3.84|3.05|1.58
Magdous|150|38|0|Vinete, Ulei de masline, ^Miez de nuca, Sare de masa|N|830.81|198.57|19.39|0.01|7.67|3.08|2.87|1.16
Hummus Beirut|180|39|0|^Hummus Simplu|S|1466.16|350.42|17.57|1|37.68|11.4|13.66|1.07
Moutabal|180|38|0|Vinete coapte*, ^Pasta de susan (tahini), Ulei de masline extravirgin, Sare de masa|S|695.65|166.26|13.38|0.7|10.57|2.1|3.55|1.1
Baba Kanoj|180|38|3|Vinete coapte*, Rosii, Ulei de masline extravirgin, Sare de masa||375.15|89.66|5.13|0.71|10.88|2.28|0.94|1.07
Lubia|180|35|0|Fasole verde pastai*, Rosii decojite bucati Mutti, Ulei de masline extravirgin, Sare de masa||223.18|53.34|2.78|0.37|4.51|1.77|1.61|1.15
Hummus Snoubar|190|47|0|^Hummus Simplu|S|1579.17|377.43|20.23|1.26|37.7|11.51|14.72|1.07
Hummus Carne|230|48|0|^Hummus Simplu, Carne de vita|S|1307.83|312.57|15.37|1.18|30.45|9.32|15.73|0.92
Hummus Simplu|180|38|0|Naut, ^Pasta de susan (tahini), Apa, Ulei de masline extravirgin, Sare de masa|S|1534.17|366.67|18.57|1.06|39|11.94|14.25|1.13
Labneh|180|35|0|^Iaurt grecesc 10%, Ulei de masline extravirgin, Sare de masa|L|681.85|162.97|14.37|6.31|3.27|0|5.14|1.1
Hummus Trufe|190|58|0|^Hummus Simplu, Crema Tartufata - ReTartu|S|1609.04|384.56|21.08|2.02|33.36|10.38|12.35|1.02
Platou Mezze|750|130|4|^Labneh, ^Hummus Carne, Baba Kanoj, Zacusca de vinete, Kabbis, Sarmalute|L,S|603.32|144.2|9.19|1.91|11.35|2.43|4.82|0.89
Bamia|180|36|0|Bame congelate Casa Taraneasca*, Rosii decojite bucati Mutti, Ulei de masline extravirgin, Sare de masa||223.18|53.34|2.65|0.37|6.43|0.1|1.61|1.15
Iaurt Castraveti|220|33|0|^Iaurt 5% Covalact, Castraveti, Ulei de masline extravirgin, Sare de masa|L|451|107.79|8.41|0.58|4.44|0.05|3.65|0.9
Masline|150|28|4|Masline verzi, Masline negre||583.67|139.5|13.01|1|5.05|0.25|0.9|1.95
Sanclis|150|38|0|^Telemea de oaie Olympus, Rosii, Ulei de masline extravirgin, Sare de masa|L|971.07|232.09|20.43|0.84|2.17|0.44|10.11|1.96
Zacusca de vinete|180|38|0|Vinete, Rosii decojite bucati Mutti, Ulei de masline extravirgin, Sare de masa||207.58|49.61|2.66|0.38|5.85|2.17|1.17|1.15
Labneh Usturoi|180|36|0|^Labneh|L|680.23|162.58|13.99|6.13|4.09|0.06|5.18|1.07`],
["Aperitive calde","Hot starters",`
Sambousek Branza|50|8|0|^Telemea de vaca, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Oua proaspete, ^Unt 82% President, Zahar Coronita, ^Iaurt 5% Covalact, Sare de masa|L,G,O|1269.78|303.48|20.83|3.02|16.74|0.02|10.64|1.74
Suguk|120|38|0|Miel, oaie (carne slaba), Carne de vita, Ulei de floarea soarelui - Raza Soarelui, Sare de masa||872.47|208.52|15.64|1.63|1.36|0.34|15.41|1.93
Kibbeh Prajit|50|9|0|Carne de vita, ^Bulgur, Ulei de floarea soarelui - Raza Soarelui, Sare de masa|G|903.89|216.04|8.02|1.51|22.18|5.2|15.65|1.93
Makanic|160|38|0|Miel, oaie (carne slaba), Carne de vita, Ulei de floarea soarelui - Raza Soarelui, Sare de masa||905.72|216.47|16.38|1.71|1|0.27|16.07|2.02
Ficatei de pui|250|44|0|Ficat de pui Fragedo, Ulei de floarea soarelui - Raza Soarelui, Sare de masa||556.37|132.98|5.59|1.06|3.65|0.21|17.22|0.96
Arrayes cu carne|200|45|0|^Lipie libaneza, Carne de vita tocata, Piept de oaie, Sare de masa|G|1007.69|240.84|8.73|2.05|25.26|0.12|15.46|1.18
Roll cu Branza|50|8|0|^Telemea de vaca, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Oua proaspete, ^Unt 82% President, Zahar Coronita, ^Iaurt 5% Covalact, Sare de masa|L,G,O|1269.78|303.48|20.83|3.02|16.74|0.02|10.64|1.74
Foul Madamas|200|34|2|Fasole Conserva Liban, Rosii, Naut, Ulei de masline extra virgin, Sare de masa||616.48|147.34|5.05|0.69|19.1|3.03|6.95|1.72
Sambousek Carne|50|8|0|Carne de vita, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Oua proaspete, ^Unt 82% President, Zahar Coronita, Sare de masa|G,O,L|993.84|237.53|13.76|3.71|16.74|0.02|11.33|1.81
Arrayes cascaval si pui|220|43|0|^Cascaval, ^Lipie libaneza, Carne pasare|L,G|1123.21|268.45|11.23|0.76|22.6|0.71|17.93|0.49
Arrayes cu cascaval|200|38|0|^Cascaval, ^Lipie libaneza, Sare de masa|L,G|1183.95|282.97|11.42|0.04|23.67|0.77|19.86|1.19
Branza Halloumi pe gratar|130|47|0|^Branza halloumi Mediterranea|L|1313.78|314|24.6|14.8|1.8|0|21.3|2.1
Falafel (6 buc)|200|46|0|Naut, ^Sos Tarator 80 gr, Ceapa, Ulei de palmier, Sare de masa|S|1453.59|347.42|19.73|4.62|34.02|9.89|11.84|1.17
Platou Sambousek|600|70|0|^Kibbeh Prajit, ^Sambousek Branza, ^Sambousek Spanac, ^Sambousek Carne, ^Roll cu Branza|G,L,O|1058.56|253.01|15.18|2.87|18.24|1.37|10.45|1.8
Sambousek Spanac|50|8|0|Spanac congelat*, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Oua proaspete, ^Unt 82% President, Zahar Coronita, ^Iaurt 5% Covalact, Sare de masa|G,O,L|855.52|204.48|12.43|3.1|18.81|1.62|4|1.78
Cascaval Pane|150|35|0|^Cascaval, Ulei de palmier, ^Oua proaspete, ^Faina alba, Sare de masa|L,O,G|1322.1|315.99|20.94|3.31|10|0.3|20.52|1.3
Limba|150|48|0|Miel, oaie (carne slaba), Ulei de floarea soarelui - Raza Soarelui, ^Unt 82% President, Sare de masa|L|1061.94|253.81|20.24|3.96|1.95|0.32|15.27|1.16`],
["Supe","Soups",`
Supa crema de ceapa|250|38|1|Apa, ^Smantana lichida pentru gatit 32% - LaDorna, Ceapa, ^Cascaval, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Lipie, ^Unt 82% President, Sare de masa|L,G|660.65|157.9|13|5.33|6.65|0.22|3.33|0.84
Supa de Ciuperci|250|38|1|Apa, ^Smantana lichida pentru gatit 32% - LaDorna, ^Cascaval, Ciuperci champignon, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, ^Lipie, ^Unt 82% President, Sare de masa|L,G|655.96|156.78|13.03|5.34|6.24|0.26|3.44|0.84
Supa de linte|250|38|0|Linte rosie, Apa, Lamaie, ^Lipie, Ulei de masline extravirgin, Sare de masa|G|738.96|176.61|3.76|0.55|27.75|4.74|9.47|0.64`],
["Fel principal","Main courses",`
Ras Asfour Vita|200|85|3|Muschi de vita, Ceapa, Sos Rodie Nar Eksili, Ulei de floarea soarelui - Simplu, Sare de masa||824.35|197.02|8.76|1.99|17.97|6.62|11.81|0.72
Sarhat de Pui|200|67|0|Piept de pui, Sparanghel*, Orez basmati, Ulei de floarea soarelui - Simplu, Ulei floarea soarelui, Sare de masa||846.47|202.31|7.81|1.14|12.2|0.66|19.78|0.63
Sarhat de Vita|200|90|0|Muschi de vita, Sparanghel*, Orez basmati, Ulei de floarea soarelui - Simplu, Ulei floarea soarelui, Sare de masa||910.82|217.69|11.37|2.6|12.2|0.66|16.85|0.9
Sacshuka Orientala|200|87|0|Muschi de vita, Rosii, Ceapa, Ulei floarea soarelui, Sare de masa||656.02|156.79|10.64|2.16|3.4|0.69|12.4|0.86
Ras Asfour cu Pui|200|67|3|Piept de pui, Ceapa, Sos Rodie Nar Eksili, Ulei floarea soarelui, Sare de masa||713.66|170.57|4.13|0.69|17.54|6.46|15.13|0.51`],
["Gratar","From the grill",`
Shis Kebab|300|92|0|Muschi de vita, ^Bulgur, Ceapa, ^Lipie, Sare de masa|G|685.99|163.96|7.37|2.43|6.52|1.09|18.21|1.23
Adana Kebab|400|93|0|Piept de miel, Carne de vita, ^Bulgur, Ceapa, ^Lipie, Sare de masa|G|633.33|151.37|7.64|0.47|6.2|1.03|14.78|0.69
Platou mixt 2 pers|1000|195|4|^Kafta, ^Aripioare la gratar, ^Castaleta, ^Shis Tauk, ^Shis Kebab, ^Bulgur, Rosii, Varza, Maioneza|G,O,M|750.17|179.3|11.33|2.18|7.01|1.64|12.82|0.83
Mixed Grill Miel|330|105|0|^Castaleta, ^Kafta, ^Shis Kebab de Miel|G|755.48|180.57|9.07|2.92|6.13|1.08|18.92|0.78
Mixed Grill|410|102|4|^Shis Tauk, ^Kafta, ^Shis Kebab|O,M,G|659.62|157.66|7.31|1.23|6.02|1.3|17.31|1.05
Shis Tauk|300|75|4|Carne de pui, ^Bulgur, ^Maioneza Univer, Rosii, Varza|G,M,O|649.38|155.21|6.68|0.78|5.72|1.8|18.5|1.2
Castaleta|420|135|0|Cotlet de miel, ^Bulgur, Ceapa, ^Lipie, Sare de masa|G|814.87|194.76|10.72|4.59|6.05|1.14|18.85|0.69
Muschiulet de berbecut|350|98|0|Muschi de berbec, Orez basmati, Ceapa, Varza (rosie), ^Lipie, Sare de masa|G|769.65|183.95|7.55|3.44|5.82|0.34|23.21|0.8
Aripioare la gratar|350|73|4|Aripioare de pui Fragedo, ^Bulgur, ^Maioneza Univer, Rosii, Varza, Sare de masa|G,M,O|756.96|180.92|12.17|2.95|5.27|1.56|12.82|0.94
Pui la Gratar|350|78|4|Pulpa superioara de pui fara os cu piele, ^Bulgur, ^Maioneza Univer, Rosii, Varza|G,M,O|798.39|190.82|13.39|2.6|6.72|1.57|11.64|0.65
Kafta|400|89|0|Piept de miel, Carne de vita, ^Bulgur, Ceapa, ^Lipie, Sare de masa|G|643.86|153.89|7.9|0.49|5.82|1.01|15.18|0.72
Shis Kebab de Miel|300|89|0|Muschi de miel, ^Bulgur, Ceapa, ^Lipie, Sare de masa|G|804.03|192.17|8.29|3.49|6.59|1.09|23.11|0.96
Kafta Speciala|400|92|0|Piept de miel, Carne de vita, ^Bulgur, Rosii pasate brik Mutti, Ceapa, ^Lipie, Sare de masa|G|583.03|139.35|6.99|0.42|5.14|0.74|13.93|0.66`],
["Garnituri","Sides",`
Bulgur|160|24|0|Apa, ^Bulgur, Pasta de tomate SULTAN, Ulei de floarea soarelui - Raza Soarelui, Sare de masa|G|591.14|141.29|5.36|0.63|21.36|4.87|3.44|1.17
Orez basmati|170|27|0|Apa, Orez Basmati, Sare de masa||428.86|102.5|0.29|0.06|22.5|0|2.47|1.16
Orez basmati cu legume|170|29|0|Orez basmati||374.97|89.62|0.31|0.05|19.48|0.38|2.25|0.95
Cartofi Prajiti|250|24|0|Cartofi (congelati)*, Ulei de palmier, Sare de masa||773.09|184.77|11.98|5.84|17.57|0.34|1.73|0.79
Batata Harra|300|35|0|Cartofi albi, Ulei de palmier, Sare de masa||518.1|123.83|6.85|3.34|14.57|2.22|1.66|0.69`],
["Salate","Salads",`
Salata libaneza|300|39|3|Salata iceberg, Rosii, Castraveti, Ulei de masline extravirgin, Sare de masa||190.46|45.52|3.16|0.42|3.21|0.79|0.93|0.67
Salata Asortata|300|39|4|Salata iceberg, Rosii, Castraveti, Varza (rosie), Varza, Ulei de masline extravirgin, Sare de masa, Sare||181.89|43.47|3|0.4|3.12|0.96|0.9|0.94
Taboule|200|43|3|Patrunjel verde, Rosii, Ulei de masline extravirgin, ^Bulgur, Sare de masa|G|322.59|77.1|4.98|0.68|6.92|2.72|2.29|1
Salata Greceasca|300|49|5|Salata iceberg, Rosii, Castraveti, ^Telemea de vaca, Masline Kalamata, Ulei de masline extravirgin, Sare de masa|L|320.33|76.56|5.33|0.4|2.43|0.67|3.06|0.6
Fattouche|350|43|5|Salata iceberg, Castraveti, Rosii, Varza, Varza (rosie), Sos Rodie Nar Eksili, Lipie, Ulei de masline extravirgin, Sare de masa||327.52|78.28|3.03|0.41|11.04|3.02|1.46|0.66|G`],
["Specialitati la cuptor","From the oven",`
Lahme Bajeen|200|54|1|^Faina alba, Piept de oaie, Carne de vita, Lamaie, Rosii, Ulei de floarea soarelui - Raza Soarelui, Zahar Coronita, Sare de masa|G|885.93|211.74|7.73|0.79|25.95|1.91|9.73|1
Manakish Branza|200|50|1|^Telemea de vaca, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, Zahar Coronita, Sare de masa|L,G|1415.19|338.24|17.66|0.63|27.58|1.38|14.97|1.14
Manakish Cascaval|200|50|1|^Cascaval, ^Faina alba, Ulei de floarea soarelui - Raza Soarelui, Zahar Coronita, Sare de masa|L,G|1438.97|343.92|16.87|0.63|28.15|1.38|18.15|1.14
Paine libaneza|120|12|1|^Faina alba, Apa, Ulei de floarea soarelui - Raza Soarelui, ^Seminte de susan, Zahar Coronita, Sare de masa|G,S|1150.01|274.86|9.39|0.79|40.66|1.85|6.51|1.41
Manakish Zaatar|200|47|1|^Faina alba, Ulei de masline extravirgin, Zatar verde arabesc, Ulei de floarea soarelui - Raza Soarelui, Zahar Coronita, Sare de masa, ^Seminte susan|G,S|2214.86|529.36|28.23|3.66|35.52|1.88|5.2|2.72`],
["Peste","Fish",`
File Lup de Mare|200|82|0|^Lup de mare - peste*, Broccoli*, Lamaie, Orez Basmati, Rosii cherry, Ulei de masline extravirgin, Sare de masa|P|441.23|105.46|2.58|0.2|8.87|0.8|11.44|0.57
File Dorada|200|82|0|^Dorada*, Broccoli*, Lamaie, Orez Basmati, Rosii cherry, Ulei de masline extravirgin, Sare de masa|P|424.82|101.54|1.96|0.2|8.87|0.8|11.89|0.57
Creveti Black Tiger|330|108|0|^Creveti black Tiger*, Lamaie, Maioneza, Ketchup, Ulei de masline extravirgin, Sare de masa|P|526.44|125.82|6.6|0.83|2.47|0.35|14.47|0.75|C,O,M`],
["Sosuri si extra","Sauces and extras",`
Sos Tarator|80|9|0|^Pasta de susan (tahini), Sare de masa|S|1813.66|433.48|37.29|0|18.38|8.9|13.44|1.25
Pasta Usturoi|50|8|0|Ulei de floarea soarelui - Raza Soarelui, ^Oua proaspete, Sare de masa|O|2446.41|584.71|60.75|7.1|6.55|0.47|3.61|2.04
Sos de rodie|50|8|3|Sos Rodie Nar Eksili||1267.76|303|0|0|75|31|0.8|0
Snoubar|15|16|0|||2389.07|571|50|4.93|14.33|3.73|23.2|0
Pasta Ardei|50|8|0|Ardei rosu iute, Ulei de floarea soarelui - Raza Soarelui, Sare de masa||736.38|176|16|1.76|7.2|0|1.6|4`],
["Desert","Desserts",`
Baklava|120|39|0|Amidon, ^Faina alba, Apa de flori, ^Miez de nuca, ^Fistic, Zahar Coronita, Sare de masa|G,N|1747.08|417.56|20.74|0.81|49.32|9.16|7.42|0.9
Kunafe|150|39|0|Mozarella, ^Faina alba, Apa de flori, Zahar Coronita, ^Fistic|G,N|1370.11|327.46|13.26|4.18|37.68|12.67|9.75|0.15|L
Kataif|150|39|0|^Miez de nuca, ^Faina alba, Apa de flori, Zahar Coronita, Apa, ^Lapte de vaca 3%, Sare de masa|N,G,L|1678.79|401.24|27.44|0|31.12|10.97|8.73|0.83
Kachtalia|150|39|2|Apa de flori, Smantana lichida pentru gatit 32% - LaDorna, Amidon, ^Lapte praf Dr Oetker, Zahar vanilinat 8g, ^Miez de nuca, ^Fistic, Zahar Coronita|L,N|1388.91|331.96|19.25|6.97|29.24|10.04|6.91|0.11`]
].map(([ro,en,t])=>[ro,en,t.trim().split('\n').map(l=>l.split('|'))]);
const ALLERGEN={G:['Gluten','Gluten'],L:['Lapte','Milk'],O:['Oua','Eggs'],S:['Seminte de susan','Sesame seeds'],N:['Fructe cu coaja lemnoasa','Nuts'],P:['Peste','Fish'],M:['Mustar','Mustard'],C:['Crustacee','Crustaceans']};
// One dish as HTML. l = 0 Romanian, 1 English
const nutritionDish=(d,l)=>{
  const names=s=>s.split(',').filter(Boolean).map(k=>ALLERGEN[k][l]).join(', '), T=(r,e)=>l?e:r;
  const [n,g,lei,add,ing,al,kj,kc,f,sat,c,su,p,salt,ask]=d;
  const cell=(k,v)=>`<div><dt>${k}</dt><dd>${v} g</dd></div>`;
  return `<details><summary><h3>${n}</h3><span class="m">${g} g</span><p class="al"><span>${T('Alergeni','Allergens')}</span> ${names(al)||T('niciunul declarat','none declared')}</p>${ask?`<p class="ask">${T('De confirmat','To confirm')}: ${names(ask)}. ${T('Intrebati personalul.','Please ask our staff.')}</p>`:''}</summary>
${ing?`<p>${ing.split(/, (?![^(]*\))/).map(x=>x[0]==='^'?`<b>${x.slice(1)}</b>`:x).join(', ')}</p>`:''}${+add?`<p>${add} E</p>`:''}
<dl><div class="e"><dt>${T('Energie','Energy')}</dt><dd>${kj} kJ / ${kc} kcal</dd></div>${cell(T('Grasimi','Fat'),f)}${cell(T('din care saturate','of which saturated'),sat)}${cell(T('Glucide','Carbohydrates'),c)}${cell(T('din care zaharuri','of which sugars'),su)}${cell(T('Proteine','Protein'),p)}${cell(T('Sare','Salt'),salt)}</dl></details>`;
};

// The same data as A4 sheets. box: where to put them, l: 0 Romanian, 1 English, img: folder of the artwork
const nutritionSheets=(box,l,img)=>{
  const T=(r,e)=>l?e:r, wm='<svg viewBox="0 0 4278.09 709.25" role="img" aria-label="Sheherazade"><use href="#wm"/></svg>', title=T('Alergeni si valori nutritionale','Allergens and nutrition');
  const names=s=>s.split(',').filter(Boolean).map(k=>ALLERGEN[k][l]).join(', ');
  const row=d=>{const [n,g,lei,add,ing,al,kj,kc,...v]=d, ask=v[6];
    return `<div class="tr g"><div><h3>${n}<span>${g} g${+add?`, ${add} E`:''}</span></h3><p>${ing.split(/, (?![^(]*\))/).map(x=>x[0]==='^'?`<b>${x.slice(1)}</b>`:x).join(', ')}</p></div><div class="al">${names(al)||T('niciunul declarat','none declared')}${ask?`<em>${T('De confirmat','To confirm')}: ${names(ask)}</em>`:''}</div><div>${kj} kJ<br>${kc} kcal</div>${v.slice(0,6).map(x=>`<div>${x}</div>`).join('')}</div>`};
  const head=`<div class="th g"><div>${T('Preparat si ingrediente','Dish and ingredients')}</div><div>${T('Alergeni','Allergens')}</div><div>${T('Energie','Energy')}</div>${T(['Grasimi','din care saturate','Glucide','din care zaharuri','Prote&shy;ine','Sare'],['Fat','of which satur.','Carbs','of which sugars','Protein','Salt']).map(x=>`<div>${x}</div>`).join('')}</div>`;
  const first=`<div class="top"><div>${wm}<strong>${title}</strong></div><img src="${img}peacocks.webp" alt="" width="837" height="1100"><p>${T('Valori pentru 100 g. Ingredientele subliniate contin alergeni. * provine din produse congelate. E este numarul de aditivi. Daca aveti o alergie, anuntati personalul inainte de a comanda.','Values per 100 g. Underlined ingredients contain allergens. * comes from frozen products. E is the number of additives. Ingredients are listed in Romanian. If you have an allergy, please tell our staff before you order.')}</p></div>`;
  box.innerHTML='';let pg,end,n=0;
  const page=()=>{n++;pg=document.createElement('div');pg.className='a4';pg.innerHTML=(n===1?first:`<div class="mini">${wm}<span>${title}</span></div>`)+head+`<div class="ft"><span>0753 900 400</span><span>${n}</span></div>`;box.append(pg);end=pg.lastChild};
  page();
  NUTRITION.forEach((s,i)=>s[2].forEach((d,k)=>{
    const add=()=>{const t=document.createElement('template');t.innerHTML=(k?'':`<h2 id="sheet-${i}">${s[l]}</h2>`)+row(d);const e=[...t.content.children];end.before(t.content);return e};
    const e=add();if(e.at(-1).offsetTop+e.at(-1).offsetHeight>end.offsetTop-8){e.forEach(x=>x.remove());page();add()}
  }));
  // the letters close the last sheet, where there is room for them
  const from=end.previousElementSibling, y=from.offsetTop+from.offsetHeight+45, h=Math.min(end.offsetTop-40-y,360);
  if(h>170)pg.insertAdjacentHTML('beforeend',`<div class="last" aria-hidden="true" style="top:${end.offsetTop-40-h}px;height:${h}px">${[['A',49,4],['Table',49,18],['Full',20,39],['of',79,39],['S',18,79],['T',28,61],['o',38.5,79],['r',49,96],['i',59.5,79],['e',70,61],['s',80,79]].map(([t,x,v])=>`<span style="left:${x}%;top:${v}%">${t}</span>`).join('')}</div>`);
  return n;
};
