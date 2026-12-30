/*
 * Recipes and machine facts for the Panasonic SD-YR2540, taken from the Dutch manual (pages NL2 to NL23).
 *
 * Ingredient lines read:  where:ingredient:amounts ~note =what to buy
 *   where    y yeast dispenser, p bread pan, d raisin-nut dispenser, h by hand at the beep or later,
 *            b mixing bowl before the pan, c sourdough cup, x oven or finishing
 *   amounts  one per size, separated by |   A dash means: not in this version
 * The order is the order in which things go in.
 */

/* id: [English, Dutch, colour in the pan, shelf] */
const ING = {
  wflour: ['Strong white flour', 'Witte broodbloem', '#F4EAD6', 'flour'], whole: ['Strong wholemeal flour', 'Volkoren broodmeel', '#CDA776', 'flour'],
  rye: ['Rye flour', 'Roggebloem', '#B89B7C', 'flour'], spelt: ['White spelt flour', 'Witte speltbloem', '#EBDDBE', 'flour'],
  plain: ['Plain flour', 'Gewone bloem', '#F6F0E2', 'flour'], selfr: ['Self-raising flour', 'Zelfrijzend bakmeel', '#F6EEDC', 'flour'],
  mix: ['White bread mix', 'Broodmix (wit)', '#F0E2C4', 'flour'], gfmix: ['Gluten-free bread mix', 'Glutenvrije broodmix', '#EFE6D2', 'flour'],
  ricew: ['White rice flour', 'Witte rijstbloem', '#F8F5EC', 'flour'], riceb: ['Brown rice flour', 'Bruin rijstmeel', '#DCC6A0', 'flour'],
  potato: ['Potato starch', 'Aardappelzetmeel', '#FAF8F2', 'flour'], corn: ['Cornflour', 'Maïzena', '#FBF3D4', 'flour'],
  almond: ['Ground almonds', 'Gemalen amandelen', '#E8CFA2', 'flour'], bran: ['Bran', 'Zemelen', '#B98A57', 'flour'],
  oats: ['Oats', 'Havermout', '#E2CDA3', 'flour'], maize: ['Maize meal', 'Maïsmeel', '#F5D670', 'flour'],

  yeast: ['Dry yeast', 'Droge gist', '#C9A66B', 'basic'], salt: ['Salt', 'Zout', '#FFFFFF', 'basic'], sugar: ['Sugar', 'Suiker', '#FBFAF6', 'basic'],
  brown: ['Light brown sugar', 'Lichtbruine basterdsuiker', '#CF9A5B', 'basic'],
  honey: ['Honey', 'Honing', '#EDA93A', 'basic'], maple: ['Maple syrup', 'Ahornsiroop', '#B4651F', 'basic'],
  oil: ['Oil', 'Olie', '#EBC94F', 'basic'], olive: ['Olive oil', 'Olijfolie', '#BFAE3C', 'basic'], fry: ['Oil for frying', 'Frituurolie', '#E9C95A', 'basic'],
  bpow: ['Baking powder', 'Bakpoeder', '#FFFFFF', 'basic'], xan: ['Xanthan gum', 'Xanthaangom', '#F3EFE2', 'basic'],
  pectin: ['Powdered pectin', 'Gepoederde pectine', '#F1E3C8', 'basic'], cider: ['Cider vinegar', 'Ciderazijn', '#DFA24A', 'basic'],
  milkp: ['Skimmed milk powder', 'Mager melkpoeder', '#FDF9EE', 'basic'],

  butter: ['Butter', 'Boter', '#FFDF7E', 'fridge'], milk: ['Milk', 'Melk', '#FCFBF7', 'fridge'], egg: ['Eggs', 'Eieren', '#F9BE4B', 'fridge'],
  yog: ['Plain yoghurt', 'Gewone yoghurt', '#FBF9F4', 'fridge'], starter: ['Sourdough starter', 'Zuurdesem starter', '#D9C3A0', 'fridge'],
  bacon: ['Fried bacon', 'Gebakken bacon', '#C3523F', 'fridge'], cheese: ['Cheese', 'Kaas', '#F8C64A', 'fridge'],
  parm: ['Parmesan', 'Parmezaanse kaas', '#F3DE9E', 'fridge'], marz: ['Marzipan', 'Marsepein', '#EBD09A', 'fridge'],
  tjuice: ['Tomato juice', 'Tomatensap', '#D9492F', 'fridge'], vjuice: ['Vegetable juice', 'Groentesap', '#D9702F', 'fridge'],

  raisin: ['Raisins', 'Rozijnen', '#5B3440', 'fruit'], sultana: ['Sultanas', 'Sultana rozijnen', '#A8692F', 'fruit'],
  currant: ['Currants', 'Krenten', '#33222C', 'fruit'], mfruit: ['Mixed dried fruit', 'Gemengde droge vruchten', '#A65A2B', 'fruit'],
  peel: ['Candied orange peel', 'Geglaceerde sinaasappelschil', '#EE8A25', 'fruit'], cherry: ['Glacé cherries', 'Geglaceerde kersen', '#C2263A', 'fruit'],
  lemon: ['Lemons', 'Citroenen', '#F6DB4C', 'fruit'], banana: ['Bananas', 'Bananen', '#F6E08A', 'fruit'],
  straw: ['Strawberries', 'Aardbeien', '#D8323F', 'fruit'], apri: ['Apricots', 'Abrikozen', '#F2953A', 'fruit'],
  apple: ['Cooking apples', 'Bramley appels', '#D6DC8E', 'fruit'], peach: ['Peaches', 'Perziken', '#F7AE6B', 'fruit'],
  tomato: ['Sun-dried tomatoes in oil', 'Zongedroogde tomaten in olie', '#B5341F', 'fruit'], olives: ['Olives', 'Olijven', '#6E7436', 'fruit'],

  pecan: ['Pecans', 'Pecannoten', '#8A5229', 'nuts'], walnut: ['Walnuts', 'Walnoten', '#A87B4B', 'nuts'], flaked: ['Flaked almonds', 'Geschaafde amandelen', '#EBCF9D', 'nuts'],
  chest: ['Sweet chestnuts', 'Zoete kastanjes', '#B98348', 'nuts'], sesame: ['Sesame seeds', 'Sesamzaad', '#EBD8AC', 'nuts'],
  poppy: ['Poppy seeds', 'Papaverzaad', '#3D4654', 'nuts'], linseed: ['Linseed', 'Lijnzaad', '#8C5A33', 'nuts'],
  pumpkin: ['Pumpkin seeds', 'Pompoenzaden', '#6F8B4E', 'nuts'], sunfl: ['Sunflower seeds', 'Zonnebloempitten', '#C9C0A6', 'nuts'],

  cinn: ['Cinnamon', 'Kaneel', '#A0602F', 'taste'], spice: ['Mixed spice', 'Gemengde kruiden', '#96643A', 'taste'],
  matcha: ['Matcha', 'Matcha', '#8DB04C', 'taste'], tea: ['Tea leaves', 'Theebladeren', '#5B4636', 'taste'],
  choc: ['Dark chocolate', 'Donkere chocolade', '#4B2B20', 'taste'], cocoa: ['Cocoa powder', 'Cacaopoeder', '#6B4028', 'taste'],
  van: ['Vanilla pod', 'Vanillestokje', '#4A3426', 'taste'],

  water: ['Water', 'Water', '#A5D3EA', ''],
};
const SHELF = { flour: 'Flour and grain', basic: 'Baking basics', fridge: 'Fridge', fruit: 'Fruit and vegetables', nuts: 'Nuts and seeds', taste: 'Flavour' };

/*
 * Menus. min/max: total minutes. ph: resting, kneading, rising, baking, as the middle of the range in the manual.
 * timer: longest delay in hours. blade: none, bread or rye. beep: when to come back.
 */
const MENU = {
  1: { n: 'Basic', max: 245, ph: [45, 25, 125, 50], timer: 13, size: 1 },
  2: { n: 'Basic quick', max: 120, ph: [0, 18, 64, 38], size: 1 },
  3: { n: 'Basic raisin', max: 240, ph: [45, 22, 123, 50], timer: 13, size: 1 },
  4: { n: 'Basic stuffed', max: 245, ph: [45, 28, 120, 52], timer: 13, size: 1, beep: { do: 'add' } },
  5: { n: 'Bread mix', max: 150, ph: [0, 30, 75, 45] },
  6: { n: 'Bread mix raisin', max: 150, ph: [0, 30, 75, 45] },
  7: { n: 'Wholemeal', max: 300, ph: [80, 20, 150, 50], timer: 13, size: 1 },
  8: { n: 'Wholemeal quick', max: 180, ph: [20, 20, 95, 45], size: 1 },
  9: { n: 'Wholemeal raisin', max: 300, ph: [80, 20, 150, 50], timer: 13, size: 1 },
  10: { n: 'Brioche', max: 210, ph: [20, 60, 85, 45], beep: { at: 55, to: 65, do: 'add', win: 5 } },
  11: { n: 'French', max: 340, ph: [0, 20, 270, 50], timer: 13 },
  12: { n: 'Rye', max: 210, ph: [52, 10, 88, 60], timer: 13, blade: 'rye' },
  13: { n: 'Sourdough bread', max: 300, ph: [28, 50, 167, 55], timer: 9 },
  14: { n: 'Spelt', max: 270, ph: [52, 28, 135, 55], timer: 13, size: 1 },
  15: { n: 'Gluten-free bread', max: 115, ph: [0, 23, 38, 54], beep: { at: 6, do: 'scrape', win: 3 } },
  16: { n: 'Gluten-free cake', max: 110, ph: [0, 20, 0, 90], beep: { at: 2, do: 'scrape', win: 3, then: 'After about 12 minutes it beeps again. Scrape the batter off the sides within 3 minutes, then baking starts' } },
  17: { n: 'Gluten-free pizza dough', max: 30, ph: [0, 22, 8, 0], beep: { at: 5, do: 'scrape', win: 3 } },
  18: { n: 'Gluten-free pasta dough', max: 15, ph: [0, 15, 0, 0], beep: { at: 2, do: 'scrape', win: 3 } },
  19: { n: 'Basic dough', max: 140, ph: [40, 22, 78, 0] },
  20: { n: 'Basic raisin dough', max: 140, ph: [40, 22, 78, 0] },
  21: { n: 'Wholemeal dough', max: 195, ph: [70, 20, 105, 0] },
  22: { n: 'Wholemeal raisin dough', max: 195, ph: [70, 20, 105, 0] },
  23: { n: 'Sourdough dough', max: 150, ph: [20, 50, 80, 0] },
  24: { n: 'Sourdough starter', max: 1440, ph: [0, 0, 1440, 0], blade: 'none' },
  25: { n: 'Pizza dough', max: 45, ph: [0, 24, 21, 0], timer: 13 },
  26: { n: 'Cake', max: 115, ph: [0, 20, 0, 95], beep: { at: 12, do: 'scrape', win: 3 } },
  27: { n: 'Bake only', ph: [0, 0, 0, 1], blade: 'none', set: [30, 90] },
  28: { n: 'Jam', ph: [0, 0, 0, 1], set: [90, 150], cook: 1 },
  29: { n: 'Compote', ph: [0, 0, 0, 1], blade: 'none', set: [60, 100], cook: 1 },
  30: { n: 'Cake kneading', ph: [0, 1, 0, 0], set: [1, 20] },
  31: { n: 'Bread kneading', ph: [0, 1, 0, 0], set: [1, 20] },
};

const W = (o) => o; // keeps the long list below readable
const MULTI = ['M', 'L', 'XL'];
const base = (flour, water, yeast = '1 tsp|1 tsp|1¼ tsp', f = '400 g|500 g|600 g') => `y:yeast:${yeast}
p:${flour}:${f}
p:butter:20 g|30 g|40 g
p:sugar:1 tbsp|1½ tbsp|2 tbsp
p:salt:1½ tsp|1½ tsp|2 tsp
${water}`;
const GFB = `p:water:430 mL|-
p:oil:1 tbsp|-
p:gfmix:500 g|-
p:yeast:2 tsp|-
p:milk:-|310 mL
p:egg:-|2 (100 g) ~2 medium, beaten
p:cider:-|1 tbsp
p:oil:-|2 tbsp
p:honey:-|60 g
p:salt:-|1¼ tsp
p:riceb:-|150 g
p:potato:-|300 g
p:xan:-|2 tsp
p:yeast:-|2½ tsp`;
const GFV = ['Bread mix', 'From scratch'];
const CAKE = `p:butter:200 g ~In 1 cm cubes
p:sugar:180 g
p:milk:2 tbsp
p:egg:4 (200 g) ~4 medium, beaten
p:plain:300 g ~Mixed and sieved with the baking powder
p:bpow:13 g`;
const OVEN_PIZZA = ['Divide the dough with a scraper and roll it into balls', 'Cover with a damp cloth and rest for 10 minutes', 'Press into flat rounds and prick with a fork', 'Add sauce and toppings, then bake in the oven'];
const SHAPE = ['Shape the dough', 'Let it rise until doubled in size', 'Bake in the oven'];

/* id, English, Dutch, menu, page, category, shape for the picture, then the rest */
const RECIPES = [
  /* ---------- bread */
  W({ id: 'white', n: 'White bread', nl: 'Wit brood', m: 1, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LMD', t: 1, i: base('wflour', 'p:water:280 mL|340 mL|400 mL') }),
  W({ id: 'milk', n: 'Milk bread', nl: 'Melkbrood', m: 1, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LMD', i: base('wflour', 'p:milk:290 mL|360 mL|430 mL'), tip: 'No delayed start with this one, because milk can spoil' }),
  W({ id: 'whiteq', n: 'Quick white bread', nl: 'Wit-snel brood', m: 2, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LMD', i: base('wflour', 'p:water:280 mL|350 mL|420 mL', '2 tsp|2 tsp|2½ tsp') }),
  W({ id: 'italian', n: 'Italian bread', nl: 'Italiaans brood', m: 2, pg: 14, c: 'bread', a: 'loaf', sz: ['M'], crust: 'M', min: 115, i: `y:yeast:2 tsp
p:wflour:400 g
p:olive:1½ tbsp
p:salt:1½ tsp
p:water:260 mL` }),
  W({ id: 'raisin', n: 'Raisin bread', nl: 'Rozijnenbrood', m: 3, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LM', t: 1, i: base('wflour', 'p:water:280 mL|340 mL|400 mL\nd:raisin:80 g|100 g|120 g ~In 5 mm pieces') }),
  W({ id: 'seeds', n: 'Five-seed bread', nl: '5 Brood met zaden', m: 3, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LM', t: 1, i: `y:yeast:1 tsp|1 tsp|1¼ tsp
p:wflour:400 g|475 g|550 g
p:butter:20 g|30 g|40 g
p:sugar:1 tbsp|1½ tbsp|2 tbsp
p:salt:1 tsp|1½ tsp|2 tsp
p:sesame:1 tbsp|1½ tbsp|2 tbsp
p:poppy:1 tbsp|1½ tbsp|2 tbsp
p:water:280 mL|330 mL|380 mL
d:linseed:1 tbsp|1½ tbsp|2 tbsp
d:pumpkin:1 tbsp|1½ tbsp|2 tbsp
d:sunfl:1 tbsp|1½ tbsp|2 tbsp` }),
  W({ id: 'stuffed', n: 'Bacon and cheese bread', nl: 'Gevuld brood', m: 4, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LMD', t: 1, i: base('wflour', `p:water:280 mL|350 mL|400 mL
d:bacon:50 g|65 g|75 g ~In small pieces, about 5 mm
h:cheese:50 g|65 g|75 g ~In small pieces, about 5 mm`, undefined, '400 g|500 g|580 g') }),
  W({ id: 'olive', n: 'Olive and tomato bread', nl: 'Haver en zemelen brood (menu 4)', m: 4, pg: 14, c: 'bread', a: 'loaf', sz: MULTI, crust: 'LMD', t: 1, tip: 'The manual calls this “oat and bran bread”, but the ingredients are olives and tomato', i: base('wflour', `p:water:140 mL|175 mL|200 mL
p:tjuice:140 mL|175 mL|200 mL
d:olives:70 g|85 g|100 g ~Cut in four
h:tomato:30 g|40 g|50 g ~Chopped`, undefined, '400 g|500 g|580 g') }),
  W({ id: 'mix', n: 'Bread from a mix', nl: 'All-in broodmix', m: 5, pg: 14, c: 'bread', a: 'loaf', crust: 'LMD', tip: 'Go by the amounts on the pack', i: `p:mix:500 g ~For white bread
p:water:300 mL ~As the pack says` }),
  W({ id: 'vjuice', n: 'Vegetable juice bread', nl: 'Groentesap brood', m: 5, pg: 14, c: 'bread', a: 'loaf', crust: 'LMD', i: `p:mix:500 g ~For white bread
p:water:150 mL ~Half of what the pack says
p:vjuice:150 mL ~The other half` }),
  W({ id: 'mixraisin', n: 'Raisin bread from a mix', nl: 'All-in broodmix met rozijnen', m: 6, pg: 14, c: 'bread', a: 'loaf', crust: 'LMD', i: `p:mix:500 g ~For white bread
p:water:300 mL ~As the pack says
d:raisin:100 g ~In 5 mm pieces` }),
  W({ id: 'matcha', n: 'Matcha chestnut bread', nl: 'Matcha Kastanje Brood', m: 6, pg: 14, c: 'bread', a: 'loaf', crust: 'LMD', i: `p:mix:500 g ~For white bread
p:matcha:10 g
p:water:300 mL ~As the pack says
d:chest:100 g ~In 5 mm pieces` }),
  W({ id: 'whole', n: 'Wholemeal bread', nl: 'Volkoren brood', m: 7, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, t: 1, i: base('whole', 'p:water:280 mL|350 mL|420 mL') }),
  W({ id: 'oat', n: 'Oat and bran bread', nl: 'Haver en zemelen brood (menu 7)', m: 7, pg: 15, c: 'bread', a: 'loaf', sz: ['L'], t: 1, i: `y:yeast:1 tsp
p:wflour:400 g
p:bran:50 g
p:oats:50 g
p:oil:2 tbsp
p:sugar:1½ tsp
p:salt:1¼ tsp
p:water:350 mL` }),
  W({ id: 'wholeq', n: 'Quick wholemeal bread', nl: 'Volkoren brood snel', m: 8, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, i: base('whole', 'p:water:280 mL|350 mL|420 mL', '1½ tsp|1½ tsp|2 tsp') }),
  W({ id: 'half', n: 'Quick half wholemeal', nl: 'Snel volkoren brood 50%', m: 8, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, i: `y:yeast:1½ tsp|1½ tsp|2 tsp
p:whole:200 g|250 g|300 g
p:wflour:200 g|250 g|300 g
p:butter:20 g|30 g|40 g
p:sugar:1 tbsp|1½ tbsp|2 tbsp
p:salt:1½ tsp|1½ tsp|2 tsp
p:water:300 mL|370 mL|430 mL` }),
  W({ id: 'wholeraisin', n: 'Wholemeal raisin bread', nl: 'Volkoren met rozijnen brood', m: 9, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, t: 1, i: base('whole', 'p:water:280 mL|350 mL|420 mL\nd:raisin:80 g|100 g|120 g ~In 5 mm pieces') }),
  W({ id: 'pecan', n: 'Maple pecan bread', nl: 'Ahorn en pecannoten brood', m: 9, pg: 15, c: 'bread', a: 'loaf', sz: ['M'], t: 1, i: `y:yeast:1 tsp
p:whole:200 g
p:wflour:200 g
p:butter:20 g ~In 2 to 3 cm cubes, from the fridge
p:maple:3 tbsp
p:salt:1½ tsp
p:water:280 mL
d:pecan:75 g ~In 5 mm pieces` }),
  W({ id: 'brioche', n: 'Brioche', nl: 'Basis brioche', m: 10, pg: 15, c: 'bread', a: 'bun', crust: 'LM', i: `y:yeast:1¼ tsp
p:wflour:400 g
p:butter:60 g
p:sugar:50 g
p:milkp:2 tbsp
p:salt:1½ tsp
p:egg:270 mL ~Beat 2 medium eggs, 2 yolks and water to this total =4
h:butter:80 g ~In 1 to 2 cm cubes, from the fridge`, tip: 'Easy way: put all the butter in at the start and skip the beep. The result is a little different' }),
  W({ id: 'panettone', n: 'Panettone', nl: 'Pannettone', m: 10, pg: 15, c: 'bread', a: 'bun', crust: 'LM', i: `y:yeast:1½ tsp
p:wflour:400 g
p:butter:60 g ~In 2 to 3 cm cubes, from the fridge
p:sugar:50 g
p:salt:1½ tsp
p:egg:290 mL ~Beat 2 medium eggs, 2 yolks and water to this total =4
h:butter:60 g ~In 1 to 2 cm cubes, from the fridge
h:peel:50 g ~In 5 mm pieces
h:sultana:50 g ~In 5 mm pieces
h:currant:50 g` }),
  W({ id: 'french', n: 'French bread', nl: 'Frans brood', m: 11, pg: 15, c: 'bread', a: 'loaf', t: 1, i: `y:yeast:1 tsp
p:wflour:400 g
p:salt:1½ tsp
p:water:290 mL` }),
  W({ id: 'country', n: 'Country bread', nl: 'Plattelandsbrood', m: 11, pg: 15, c: 'bread', a: 'loaf', t: 1, i: `y:yeast:1 tsp
p:wflour:320 g
p:whole:80 g
p:salt:1½ tsp
p:water:300 mL ~Cold, 5 °C` }),
  W({ id: 'rye', n: 'Rye bread', nl: 'Rogge 100%', m: 12, pg: 15, c: 'bread', a: 'loaf', t: 1, i: `y:yeast:2½ tsp
p:rye:500 g
p:oil:2 tbsp
p:sugar:2 tsp
p:salt:2 tsp
p:water:440 mL` }),
  W({ id: 'ryewhite', n: 'Rye and white bread', nl: 'Rogge en wit', m: 12, pg: 15, c: 'bread', a: 'loaf', t: 1, i: `y:yeast:2 tsp
p:rye:250 g
p:wflour:250 g
p:oil:2 tbsp
p:sugar:2 tsp
p:salt:2 tsp
p:water:360 mL` }),
  W({ id: 'sour', n: 'Sourdough bread', nl: 'Zuurdesem', m: 13, pg: 15, c: 'bread', a: 'loaf', t: 1, i: `p:starter:1 cup ~One whole batch, made a day ahead on menu 24
p:wflour:400 g
p:salt:1 tsp
p:water:150 mL
y:yeast:¾ tsp`, tip: 'Pour the starter in first' }),
  W({ id: 'spelt', n: 'White spelt bread', nl: 'Wit speltbrood', m: 14, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, t: 1, i: `y:yeast:1 tsp|1¼ tsp|1½ tsp
p:spelt:400 g|500 g|600 g
p:butter:5 g|10 g|10 g
p:sugar:1½ tsp|2 tsp|2 tsp
p:salt:1¼ tsp|1½ tsp|1¾ tsp
p:water:260 mL|340 mL|400 mL` }),
  W({ id: 'speltlemon', n: 'Lemon poppy spelt bread', nl: 'Spelt met citroen en maanzaad', m: 14, pg: 15, c: 'bread', a: 'loaf', sz: MULTI, t: 1, i: `y:yeast:1 tsp|1¼ tsp|1½ tsp
p:spelt:400 g|500 g|600 g
p:butter:5 g|10 g|10 g
p:sugar:1½ tsp|2 tsp|2 tsp
p:salt:1¼ tsp|1½ tsp|1¾ tsp
p:lemon:1|1|1 ~Grated zest of 1 lemon
p:lemon:20 mL|20 mL|30 mL ~Juice =0
p:poppy:2 tbsp|3 tbsp|3 tbsp
p:water:250 mL|330 mL|380 mL` }),

  /* ---------- gluten free */
  W({ id: 'gf', n: 'Gluten-free bread', nl: 'Glutenvrij brood', m: 15, pg: 16, c: 'gf', a: 'loaf', crust: 'MD', i: `p:water:430 mL
p:oil:1 tbsp
p:gfmix:500 g
p:yeast:2 tsp`, tip: 'Go by the amounts on the pack' }),
  W({ id: 'gfw', n: 'Gluten and wheat-free bread', nl: 'Gluten- en tarwevrij brood', m: 15, pg: 16, c: 'gf', a: 'loaf', crust: 'MD', i: `p:milk:310 mL
p:egg:2 (100 g) ~2 medium, beaten
p:cider:1 tbsp
p:oil:2 tbsp
p:honey:60 g
p:salt:1¼ tsp
p:riceb:150 g
p:potato:300 g
p:xan:2 tsp
p:yeast:2½ tsp` }),
  W({ id: 'gffruit', n: 'Gluten-free spiced fruit bread', nl: 'Pittig vruchtenbrood', m: 15, pg: 16, c: 'gf', a: 'loaf', sz: GFV, crust: 'M', min: 110, i: `${GFB}
p:mfruit:100 g|100 g
p:cinn:2 tsp|2 tsp` }),
  W({ id: 'gfpecan', n: 'Gluten-free maple pecan bread', nl: 'Ahorn en pecannoten brood (glutenvrij)', m: 15, pg: 16, c: 'gf', a: 'loaf', sz: GFV, crust: 'M', i: `${GFB}
p:maple:2 tbsp|2 tbsp
p:pecan:50 g|50 g` }),
  W({ id: 'gfseeds', n: 'Gluten-free five-seed bread', nl: 'Brood met vijf zaden', m: 15, pg: 16, c: 'gf', a: 'loaf', sz: GFV, crust: 'D', i: `${GFB}
p:linseed:1 tbsp|1 tbsp
p:sesame:2 tbsp|2 tbsp
p:pumpkin:1 tbsp|1 tbsp
p:poppy:1 tbsp|1 tbsp
p:sunfl:1 tbsp|1 tbsp` }),
  W({ id: 'gftomato', n: 'Gluten-free tomato parmesan bread', nl: 'Zongedroogde tomaat en parmezaan brood', m: 15, pg: 16, c: 'gf', a: 'loaf', sz: GFV, crust: 'D', i: `${GFB}
p:parm:50 g|50 g ~Grated
p:tomato:50 g|50 g ~Chopped` }),
  W({ id: 'gfchoc', n: 'Gluten-free chocolate cake', nl: 'Glutenvrije chocoladecake', m: 16, pg: 16, c: 'gf', a: 'cake', i: `p:butter:150 g ~In 1 to 2 cm cubes
p:sugar:150 g
p:egg:3 (180 g) ~3 large, beaten
p:choc:120 g ~Melted
p:ricew:120 g
p:cocoa:30 g
p:bpow:10 g` }),
  W({ id: 'gftea', n: 'Gluten-free tea cake', nl: 'Glutenvrij Theegebak', m: 16, pg: 16, c: 'gf', a: 'cake', i: `p:butter:80 g ~In 1 to 2 cm cubes
p:sugar:160 g
p:egg:3 (180 g) ~3 large, beaten
p:ricew:160 g
p:almond:80 g
p:tea:2 tsp ~Chopped
p:bpow:10 g` }),
  W({ id: 'gfbanana', n: 'Gluten-free banana cake', nl: 'Glutenvrije bananencake', m: 16, pg: 16, c: 'gf', a: 'cake', i: `p:butter:80 g ~In 1 cm cubes
p:sugar:120 g
p:egg:3 (180 g) ~3 large, beaten
p:ricew:160 g
p:almond:50 g
p:banana:80 g ~In 1 to 2 cm cubes
p:bpow:10 g` }),
  W({ id: 'gfpizza', n: 'Gluten-free pizza dough', nl: 'Glutenvrij pizzadeeg', m: 17, pg: 16, c: 'gf', a: 'pizza', i: `p:water:380 mL
p:ricew:475 g
p:oil:1¾ tbsp ~Vegetable oil
p:salt:1 tsp
p:yeast:1 tsp`, after: ['Divide the dough in two with a scraper', 'Roll each piece into a round of about 20 cm', 'Add sauce and toppings, then bake in the oven'] }),
  W({ id: 'gfpasta', n: 'Gluten-free pasta dough', nl: 'Glutenvrij pastadeeg', m: 18, pg: 16, c: 'gf', a: 'dough', i: `p:egg:260 g ~Beat 2 medium eggs and water until very smooth, to this total =2
p:ricew:220 g ~Mix and sieve the flour, starches and gum first
p:potato:80 g
p:corn:100 g
p:xan:1½ tbsp
p:oil:2 tbsp
p:salt:1 tsp`, after: ['Wrap the dough and leave it in the fridge for 1 hour', 'Dust with a little flour and cut the shapes you like', 'Boil the pasta and serve with sauce'] }),

  /* ---------- dough */
  W({ id: 'dough', n: 'Basic dough', nl: 'Basis Deeg', m: 19, pg: 16, c: 'dough', a: 'dough', i: `y:yeast:1 tsp
p:wflour:500 g
p:butter:30 g
p:sugar:1½ tbsp
p:salt:1½ tsp
p:water:310 mL`, after: SHAPE }),
  W({ id: 'rolls', n: 'Soft rolls', nl: 'Zachte broodjes / bolletjes', m: 19, pg: 16, c: 'dough', a: 'bun', i: `y:yeast:1¼ tsp
p:wflour:450 g
p:butter:30 g
p:sugar:1 tbsp
p:salt:1 tsp
p:egg:1 (50 g) ~1 medium, beaten
p:water:250 mL`, tip: 'For richer rolls, use 125 g water and 130 g milk', after: ['Divide into 8 to 10 pieces and shape into balls', 'Put on a greased tray and let rise at 40 °C until doubled, about 20 minutes', 'Dust with flour', 'Bake at 220 °C in a preheated oven for 15 minutes, or until golden brown'] }),
  W({ id: 'raisindough', n: 'Raisin dough', nl: 'Basis met rozijnen Deeg', m: 20, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:1 tsp
p:wflour:500 g
p:butter:30 g
p:sugar:1½ tbsp
p:salt:1½ tsp
p:water:310 mL
d:raisin:100 g ~In 5 mm pieces`, after: SHAPE }),
  W({ id: 'cross', n: 'Hot cross buns', nl: 'Hete Kruisbroodjes', m: 20, pg: 17, c: 'dough', a: 'bun', i: `y:yeast:½ tsp
p:wflour:250 g
p:butter:25 g
p:sugar:1 tsp
p:milkp:1 tbsp
p:salt:½ tsp
p:cinn:1 tsp
p:spice:½ tsp
p:egg:1 (50 g) ~1 medium, beaten
p:water:100 mL
d:mfruit:100 g`, after: ['Divide into 8 balls on a lightly greased tray and let rise at 40 °C until doubled, about 20 minutes', 'Mix 15 g flour with 30 g water and pipe a cross on each bun', 'Bake at 220 °C in a preheated oven for 15 to 20 minutes, or until golden brown', 'Boil 40 g sugar in 60 g water for about 5 minutes and brush the syrup on while hot'] }),
  W({ id: 'wdough', n: 'Wholemeal dough', nl: 'Volkoren Deeg', m: 21, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:1½ tsp
p:whole:500 g
p:butter:30 g
p:sugar:1½ tbsp
p:salt:2 tsp
p:water:340 mL`, after: SHAPE }),
  W({ id: 'wdough70', n: 'Wholemeal dough 70%', nl: 'Volkoren Deeg 70%', m: 21, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:1½ tsp
p:whole:350 g
p:wflour:150 g
p:butter:30 g
p:sugar:1½ tbsp
p:salt:2 tsp
p:water:330 mL`, after: SHAPE }),
  W({ id: 'wdough50', n: 'Wholemeal dough 50%', nl: 'Volkoren Deeg 50%', m: 21, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:1½ tsp
p:whole:250 g
p:wflour:250 g
p:butter:30 g
p:sugar:1½ tsp
p:salt:2 tsp
p:water:320 mL`, after: SHAPE }),
  W({ id: 'wraisin', n: 'Wholemeal raisin dough', nl: 'Volkoren met rozijnen deeg', m: 22, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:1½ tsp
p:whole:500 g
p:butter:30 g
p:sugar:1½ tbsp
p:salt:2 tsp
p:water:340 mL
d:raisin:100 g ~In 5 mm pieces`, after: SHAPE }),
  W({ id: 'walnut', n: 'Wholemeal walnut rolls', nl: 'Volkoren walnotenbroodjes 70%', m: 22, pg: 17, c: 'dough', a: 'bun', i: `y:yeast:1½ tsp
p:whole:350 g
p:wflour:100 g
p:oats:50 g ~Medium
p:oil:2 tbsp
p:maple:2 tbsp
p:salt:1½ tsp
p:water:320 mL
d:walnut:100 g ~In 5 mm pieces`, after: ['Divide into 12 large rolls or 20 small ones', 'Put on a greased tray, dust with flour and let rise at 40 °C until doubled, about 20 minutes', 'Bake at 220 °C in a preheated oven for 12 to 15 minutes, or until golden brown'] }),
  W({ id: 'sourdough', n: 'Rye sourdough dough', nl: 'Zuurdesem Deeg (Rogge)', m: 23, pg: 17, c: 'dough', a: 'dough', i: `y:yeast:¾ tsp
p:starter:1 cup ~One whole batch, made a day ahead on menu 24
p:wflour:360 g
p:rye:40 g
p:salt:1 tsp
p:water:150 mL`, after: SHAPE }),
  W({ id: 'starter', n: 'Sourdough starter', nl: 'Zuurdesem starter', m: 24, pg: 17, c: 'dough', a: 'cup', i: `c:rye:80 g
c:salt:½ tsp
c:yog:60 g
c:water:80 mL ~At 20 °C
c:yeast:1 (0.1 g) ~The small starter spoon holds this much`, tip: 'Above 30 °C in the kitchen the starter spoils. A good one smells sour and a bit like alcohol', after: ['Take the cup out right after the 8 beeps', 'Use it now, or keep it in the fridge for up to 1 week', 'Never mix new starter with old'] }),
  W({ id: 'pizza', n: 'Pizza dough', nl: 'Pizza deeg', m: 25, pg: 17, c: 'dough', a: 'pizza', t: 1, i: `y:yeast:1 tsp
p:wflour:450 g
p:oil:4 tbsp
p:salt:2 tsp
p:water:240 mL`, after: OVEN_PIZZA }),
  W({ id: 'donut', n: 'Doughnuts', nl: 'Donut', m: 25, pg: 17, c: 'dough', a: 'ring', t: 1, i: `y:yeast:1 tsp
p:wflour:450 g
p:oil:4 tbsp
p:salt:2 tsp
p:water:240 mL
x:fry:For frying =0
x:cinn:To dust =0
x:sugar:To dust =0`, tip: 'Made with pizza dough. Bread dough that did not rise works too', after: ['Shape 35 g pieces into balls, cover and rest for 10 to 20 minutes', 'Roll them flat and press with a doughnut cutter', 'Let rise at 30 to 35 °C until doubled, 20 to 30 minutes', 'Fry in oil at 170 °C, then dust with cinnamon and sugar'] }),
  W({ id: 'focaccia', n: 'Focaccia', nl: 'Focaccia', m: 25, pg: 17, c: 'dough', a: 'pizza', t: 1, i: `y:yeast:½ tsp
p:wflour:300 g
p:olive:1 tbsp
p:salt:1 tsp
p:water:170 mL`, tip: 'Also have olives, tomatoes or another topping ready', after: ['Roll into a 30 × 25 cm rectangle on a greased tray', 'Press dimples all over with your fingertips', 'Add toppings such as olives and tomatoes', 'Let rise at 40 °C until doubled, about 30 minutes', 'Drizzle with olive oil and bake at 190 °C in a preheated oven for 20 to 30 minutes, until the edges are golden and the middle is cooked'] }),

  /* ---------- sweet */
  W({ id: 'cake', n: 'Butter cake', nl: 'Botercake', m: 26, pg: 18, c: 'sweet', a: 'cake', i: CAKE }),
  W({ id: 'teacake', n: 'Earl Grey fruit cake', nl: 'Theegebak', m: 26, pg: 18, c: 'sweet', a: 'cake', i: `${CAKE}
p:tea:1 tbsp ~Earl Grey
h:mfruit:100 g ~Add while you scrape the sides` }),
  W({ id: 'fruitcake', n: 'Fruit cake', nl: 'Vruchtencake', m: 27, pg: 18, c: 'sweet', a: 'cake', min: 70, i: `b:butter:150 g
b:sugar:130 g
b:egg:3 (150 g) ~3 medium, beaten
b:milk:1 tbsp
b:plain:250 g ~Mixed and sieved with the baking powder
b:bpow:10 g
b:mfruit:70 g`, tip: 'The manual says 1 h 10 above the recipe but 1 h 20 in its steps. This page uses 1 h 10. Test with a skewer and bake longer if it comes out wet', pre: ['Beat the butter and sugar until soft, then beat in the eggs one by one', 'Add the milk, sieved flour and fruit and beat well', 'Line the pan with greaseproof paper and pour the batter in'] }),
  W({ id: 'marzipan', n: 'Cherry marzipan cake', nl: 'Kersen- en marsepeincake', m: 27, pg: 18, c: 'sweet', a: 'cake', min: 60, i: `b:brown:50 g
b:butter:175 g
b:egg:3 (150 g) ~3 medium, beaten
b:selfr:225 g
b:cherry:100 g ~Chopped
b:marz:75 g ~Grated
b:milk:60 mL
x:flaked:15 g ~Toasted, on top`, pre: ['Beat the butter and sugar until soft, then beat in the eggs one by one', 'Add the flour, cherries and marzipan and mix with the milk until soft', 'Line the pan with greaseproof paper and pour the batter in', 'Scatter the almonds on top'], after: ['Push in a skewer: dry means done. If not, bake 3 to 5 minutes more on menu 27', 'Leave the cake in the pan for 5 to 10 minutes to cool, then take it out'] }),
  W({ id: 'strawjam', n: 'Strawberry jam', nl: 'Aardbeienjam', m: 28, pg: 18, c: 'sweet', a: 'jar', min: 100, i: `p:straw:600 g ~Finely chopped
p:sugar:400 g
p:pectin:13 g ~Sprinkle on top, last` }),
  W({ id: 'aprijam', n: 'Apricot jam', nl: 'Abrikozenjam', m: 28, pg: 18, c: 'sweet', a: 'jar', min: 90, i: `p:apri:500 g ~Finely chopped
p:sugar:250 g
p:pectin:6 g (1¾ tsp) ~Sprinkle on top, last` }),
  W({ id: 'applesauce', n: 'Apple sauce', nl: 'Appelmoes', m: 29, pg: 18, c: 'sweet', a: 'jar', min: 80, i: `p:apple:1000 g ~Peeled, cored and cubed
p:water:2 tbsp`, after: ['Stir once the cooking is done'] }),
  W({ id: 'peach', n: 'Peaches in vanilla syrup', nl: 'Perzik In Vanillesiroop', m: 29, pg: 18, c: 'sweet', a: 'jar', min: 60, i: `p:peach:1000 g ~Stoned, each cut in 8
p:sugar:100 g
p:van:½ ~Half a pod
p:water:125 mL`, after: ['Lift the peaches out with a slotted spoon', 'Pour the syrup over the fruit and let it cool'] }),

  /* ---------- by hand */
  W({ id: 'cakebatter', n: 'Cake batter', nl: 'Taartdeeg', m: 30, pg: 19, c: 'hand', a: 'cake', min: 20, i: CAKE, after: ['Pour into a cake tin', 'Bake in a preheated oven'] }),
  W({ id: 'gfpoppy', n: 'Gluten-free poppy seed cake', nl: 'Glutenvrije maanzaadcake', m: 30, pg: 19, c: 'hand', a: 'cake', min: 10, i: `p:oil:150 g ~Vegetable oil
p:egg:3 (150 g) ~3 medium, beaten
p:milk:110 mL
p:sugar:180 g
p:ricew:210 g
p:almond:75 g
p:bpow:1½ tbsp
p:lemon:1½ tbsp ~Juice =1
p:poppy:23 g`, after: ['Pour into a cake tin and bake in a preheated oven', 'For icing, mix 15 g lemon juice with 75 g icing sugar and spread it on the baked cake'] }),
  W({ id: 'handdough', n: 'Bread dough, by hand', nl: 'Brood Deeg', m: 31, pg: 19, c: 'hand', a: 'dough', min: 20, i: `p:yeast:1½ tsp
p:wflour:500 g
p:sugar:1 tbsp
p:salt:1½ tsp
p:egg:25 g ~Beaten =1
p:water:320 mL
h:butter:15 g ~After the first kneading`, tip: 'The recipe assumes 28 °C while kneading', after: ['After 20 minutes of kneading, add the butter and close the lid', 'Rest for 5 minutes', 'Knead for 12 minutes more on menu 31', 'Shape the dough and let it rise in the oven, or take the blade out and let it rise on menu 32'] }),
  W({ id: 'muffin', n: 'English muffins, rice flour', nl: 'Engels muffindeeg van rijstmeel', m: 31, pg: 19, c: 'hand', a: 'bun', min: 20, i: `p:yeast:1 tsp
p:egg:430 g ~Beat 1 egg, 1 egg white and lukewarm water to this total =2
p:butter:60 mL ~Melted
p:cider:1 tsp
p:riceb:300 g
p:potato:100 g
p:milkp:50 g ~Can be left out
p:xan:1 tbsp
p:sugar:1 tbsp
p:salt:1 tsp
x:maize:To dust =0`, tip: 'Makes 10 muffins of about 9 cm. The recipe assumes 28 °C while kneading', after: ['After 20 minutes of kneading, scrape the flour off the sides', 'Rest for 5 minutes', 'Knead for 12 minutes more on menu 31', 'Take the blade out and let the dough rise for 20 minutes on menu 32', 'Put about 90 g in each muffin mould and sprinkle with maize meal', 'Let rise in the oven at 40 °C for about 30 minutes, until the dough fills 80% of the mould', 'Sprinkle with maize meal, cover the moulds and bake at 180 °C for about 15 minutes'] }),
];

/* Troubleshooting, pages NL20 to NL23: [question, [cause, what to do], ...] */
const HELP = [
  ['It did not rise well', 'bread', [['Weak or wrong flour', 'Use strong bread flour, or try another brand'], ['Dough too stiff', 'Add 10 to 20 g more water'], ['Old or too little yeast', 'Check the date, weigh it on a 0.1 g scale and keep dry yeast in the fridge'], ['Yeast touched the water too early', 'Keep the order of the recipe'], ['Too much salt or too little sugar', 'Weigh them again']]],
  ['It did not rise at all, pale and sticky', 'bread', [['No yeast, or old yeast', 'Weigh it again and check the date'], ['Power cut, or stopped halfway', 'Take the dough out and start again with new ingredients']]],
  ['It rose too much', 'bread', [['Too much yeast or water', 'Weigh both, and check for water in other ingredients'], ['Too much flour', 'Weigh the flour on a scale']]],
  ['Full of holes', 'bread', [['Too much yeast', 'Weigh it on a 0.1 g scale'], ['Too much liquid', 'Use 10 to 20 g less water']]],
  ['It sank after rising', 'bread', [['Poor flour', 'Try another brand'], ['Too much liquid', 'Use 10 to 20 g less water']]],
  ['Sides caved in, damp bottom', 'bread', [['Left in the pan too long', 'Take the bread out as soon as it is done'], ['Power cut or stopped halfway', 'The machine gives up after more than 10 minutes without power']]],
  ['Crust went soft or wrinkled', 'crust', [['Steam moves into the crust while cooling', 'Use 10 to 20 g less water'], ['Want it crisper', 'Choose the dark crust, or bake 5 to 10 minutes more in an oven at 200 °C']]],
  ['Sticky, will not slice evenly', 'crust', [['Cut while warm', 'Let it cool on a rack first so the steam can escape']]],
  ['Flour left on the sides', 'crust', [['Too much flour or too little liquid', 'Weigh the flour and the liquid']]],
  ['Brioche is greasy with big holes', 'crust', [['Butter went in too late', 'Add it within 5 minutes of the beep, while the hand symbol flashes']]],
  ['Bread will not come out', 'machine', [['Stuck to the pan', 'Let it cool for 5 to 10 minutes, keep an eye on the hot pan, then shake it out with oven gloves, handle down']]],
  ['Blade stays in the bread', 'machine', [['Stiff dough', 'Let the bread cool completely, then take the blade out. Next time add 10 to 20 g water'], ['Crust under the blade', 'Wash the blade and its holder after every use']]],
  ['Yeast did not drop', 'machine', [['Dispenser is damp or static', 'Wipe it with a damp cloth and let it air dry'], ['Damp yeast', 'Use fresh dry yeast']]],
  ['Raisins or nuts did not drop', 'machine', [['Dispenser too full', 'Stay below the rim, 150 g at most']]],
  ['Not mixed at all', 'machine', [['No blade in the pan', 'Put the blade in before the ingredients']]],
  ['It smells burnt', 'machine', [['Something fell on the heating element', 'Let the machine cool, then wipe the element. Take the pan out before you fill it']]],
  ['Jam is too thin', 'sweet', [['Fruit not ripe or overripe, too little sugar, or cooked too short', 'Let it cool first, it keeps thickening. Otherwise use it as a sauce']]],
  ['Jam boiled over or burnt', 'sweet', [['Wrong amounts of fruit or sugar', 'Keep to the recipe. Soak the pan with warm water to loosen it']]],
  ['Which sugar for jam', 'sweet', [['Works', 'White caster sugar or granulated sugar'], ['Does not work', 'Brown sugar, diet sugar or sweetener']]],
  ['Frozen fruit', 'sweet', [['Allowed', 'Only for jam and compote']]],
  ['Display shows 1', 'code', [['Power was interrupted', 'Take everything out and start again with new ingredients']]],
  ['Display shows U50', 'code', [['Machine is hotter than 40 °C', 'Let it cool down until the code goes away'], ['While kneading by hand', 'The dough is too stiff or too much. Use at most 400 to 600 g flour and wait a while']]],
  ['Display shows H01 or H02', 'code', [['Fault in the machine', 'Contact the shop or Panasonic service']]],
  ['Rescue a failed dough', 'code', [['Yeast still in its dispenser', 'Start again on the pizza menu and make pizza or doughnuts'], ['Yeast mixed in, not baked', 'Use the dough for pizza or doughnuts'], ['Half risen or half baked', 'Bake 40 minutes in an oven at 170 °C and watch that it does not burn']]],
];

/*
 * The list above keeps the manual's own measures, so it can be checked against the book. The page shows grams.
 * GRAM: weight of 1 mL. The machine's spoons are 5 mL (tsp) and 15 mL (tbsp).
 */
const GRAM = { water: 1, yeast: .6, salt: 1.2, sugar: .84, oil: .92, olive: .92, maple: 1.33, milk: 1.03, tjuice: 1.03, vjuice: 1.03, lemon: 1.03, cider: 1, butter: .91, egg: 1, milkp: .47, xan: .6, bpow: .8, sesame: .6, poppy: .6, linseed: .6, sunfl: .6, pumpkin: .67, cinn: .52, spice: .4, tea: .4 };
const WHOLE = { starter: 223, lemon: 6, van: 4 }; // one cup of starter, the zest of one lemon, one vanilla pod
const FRAC = { '½': .5, '¼': .25, '¾': .75 };
const numOf = (t) => { const m = t.match(/^(\d*\.?\d*)\s*([½¼¾]?)/); return (+m[1] || 0) + (FRAC[m[2]] || 0); };
const neat = (id, g) => (g < 10 && id === 'yeast' ? Math.round(g * 10) / 10 : g < 12 ? Math.round(g * 2) / 2 : Math.round(g));
function grams(id, t) {
  const inside = t.match(/^\d+ \(([\d.]+ g)\)/); // eggs: 2 (100 g)
  if (inside) return inside[1];
  if (/^[\d.]+ g/.test(t)) return t.match(/^[\d.]+ g/)[0];
  if (!/^[\d½¼¾]/.test(t)) return t;
  const u = (t.match(/tbsp|tsp|mL/) || [''])[0], ml = { tbsp: 15, tsp: 5, mL: 1 }[u];
  return neat(id, numOf(t) * (ml ? ml * GRAM[id] : WHOLE[id])) + ' g';
}

for (const r of RECIPES) {
  r.sizes = r.sz || [''];
  r.min = r.min || MENU[r.m].max;
  r.ing = r.i.trim().split('\n').map((l) => {
    const [, where, id, amt, note, shop] = l.match(/^(\w):(\w+):([^~=]+?)\s*(?:~([^=]+?))?\s*(?:=(\d+))?$/);
    const man = amt.split('|').map((x) => x.trim());
    return { where, id, man, amt: man.map((x) => grams(id, x)), note, shop: shop === undefined ? null : +shop };
  });
}
if (typeof module !== 'undefined') module.exports = { grams, ING, SHELF, MENU, RECIPES, HELP };
