import React from 'react';
import { View, Image } from 'react-native';

const ICONS = {
  // Citrus & fruit
  lime: require('../../assets/icons/lime.png'),
  'lime juice': require('../../assets/icons/lime.png'),
  lemon: require('../../assets/icons/lemon.png'),
  'lemon juice': require('../../assets/icons/lemon.png'),
  lemonade: require('../../assets/icons/lemonade.png'),
  citrus: require('../../assets/icons/lemon.png'),
  orange: require('../../assets/icons/orange.png'),
  'orange juice': require('../../assets/icons/orange.png'),
  grapefruit: require('../../assets/icons/grapefruit.png'),
  'grapefruit juice': require('../../assets/icons/grapefruit.png'),
  pineapple: require('../../assets/icons/pineapple.png'),
  'pineapple juice': require('../../assets/icons/pineapple.png'),
  coconut: require('../../assets/icons/coconut.png'),
  'coconut cream': require('../../assets/icons/coconut.png'),
  'cream of coconut': require('../../assets/icons/coconut.png'),
  strawberry: require('../../assets/icons/strawberry.png'),
  cranberry: require('../../assets/icons/cranberry.png'),
  'cranberry juice': require('../../assets/icons/cranberry.png'),
  cherry: require('../../assets/icons/cherry.png'),
  'maraschino cherry': require('../../assets/icons/cherry.png'),
  'maraschino liqueur': require('../../assets/icons/cherry.png'),
  raspberry: require('../../assets/icons/raspberry.png'),
  'raspberry syrup': require('../../assets/icons/raspberry.png'),
  'raspberry liqueur': require('../../assets/icons/liquor-bottle.png'),
  blackberry: require('../../assets/icons/raspberry.png'),
  'blackberry liqueur': require('../../assets/icons/liquor-bottle.png'),
  blueberry: require('../../assets/icons/blueberry.png'),
  apple: require('../../assets/icons/apple.png'),
  banana: require('../../assets/icons/banana.png'),
  grape: require('../../assets/icons/grape.png'),
  peach: require('../../assets/icons/peach.png'),
  'peach puree': require('../../assets/icons/peach.png'),
  'peach schnapps': require('../../assets/icons/peach.png'),

  // Dairy, eggs & sweets
  cream: require('../../assets/icons/cream.png'),
  'heavy cream': require('../../assets/icons/cream.png'),
  'whipped cream': require('../../assets/icons/cream.png'),
  'half and half': require('../../assets/icons/cream.png'),
  milk: require('../../assets/icons/milk.png'),
  egg: require('../../assets/icons/egg.png'),
  'egg white': require('../../assets/icons/egg.png'),
  'egg yolk': require('../../assets/icons/egg.png'),
  sugar: require('../../assets/icons/sugar.png'),
  'powdered sugar': require('../../assets/icons/sugar.png'),
  'simple syrup': require('../../assets/icons/sugar.png'),
  'agave syrup': require('../../assets/icons/sugar.png'),
  honey: require('../../assets/icons/honey.png'),
  'honey syrup': require('../../assets/icons/honey.png'),
  'honey-ginger syrup': require('../../assets/icons/honey.png'),
  'maple syrup': require('../../assets/icons/maple-syrup.png'),
  grenadine: require('../../assets/icons/cherry.png'),
  'cinnamon syrup': require('../../assets/icons/cinnamon.png'),
  orgeat: require('../../assets/icons/almond.png'),
  amaretto: require('../../assets/icons/almond.png'),

  // Mixers, coffee & tea
  cola: require('../../assets/icons/cola.png'),
  'coca-cola': require('../../assets/icons/cola.png'),
  'coca cola': require('../../assets/icons/cola.png'),
  soda: require('../../assets/icons/soda.png'),
  'soda water': require('../../assets/icons/soda.png'),
  'club soda': require('../../assets/icons/soda.png'),
  water: require('../../assets/icons/soda.png'),
  tonic: require('../../assets/icons/tonic.png'),
  'tonic water': require('../../assets/icons/tonic.png'),
  'ginger beer': require('../../assets/icons/ginger.png'),
  'ginger ale': require('../../assets/icons/ginger.png'),
  'iced tea': require('../../assets/icons/iced-tea.png'),
  coffee: require('../../assets/icons/coffee.png'),
  espresso: require('../../assets/icons/coffee.png'),
  'hot coffee': require('../../assets/icons/coffee.png'),
  'coffee liqueur': require('../../assets/icons/cocoa.png'),
  kahlua: require('../../assets/icons/cocoa.png'),
  'creme de cacao': require('../../assets/icons/cocoa.png'),
  cocoa: require('../../assets/icons/cocoa.png'),

  // Spirits
  vodka: require('../../assets/icons/vodka.png'),
  'absolut vodka': require('../../assets/icons/vodka.png'),
  'grey goose': require('../../assets/icons/vodka.png'),
  aquavit: require('../../assets/icons/vodka.png'),
  rum: require('../../assets/icons/rum.png'),
  'white rum': require('../../assets/icons/rum.png'),
  'dark rum': require('../../assets/icons/rum.png'),
  'amber jamaican rum': require('../../assets/icons/rum.png'),
  'martinique rum': require('../../assets/icons/rum.png'),
  'jamaican rum': require('../../assets/icons/rum.png'),
  'puerto rican rum': require('../../assets/icons/rum.png'),
  'gold rum': require('../../assets/icons/rum.png'),
  'overproof rum': require('../../assets/icons/rum.png'),
  cachaca: require('../../assets/icons/rum.png'),
  gin: require('../../assets/icons/gin.png'),
  seedlip: require('../../assets/icons/gin.png'),
  tequila: require('../../assets/icons/tequila.png'),
  mezcal: require('../../assets/icons/tequila.png'),
  whiskey: require('../../assets/icons/whiskey.png'),
  bourbon: require('../../assets/icons/whiskey.png'),
  scotch: require('../../assets/icons/whiskey.png'),
  'islay scotch': require('../../assets/icons/whiskey.png'),
  'rye whiskey': require('../../assets/icons/whiskey.png'),
  'irish whiskey': require('../../assets/icons/whiskey.png'),
  drambuie: require('../../assets/icons/whiskey.png'),
  brandy: require('../../assets/icons/brandy.png'),
  cognac: require('../../assets/icons/brandy.png'),
  'apricot brandy': require('../../assets/icons/brandy.png'),
  calvados: require('../../assets/icons/apple.png'),
  pisco: require('../../assets/icons/grape.png'),

  // Wine & sparkling
  champagne: require('../../assets/icons/champagne.png'),
  prosecco: require('../../assets/icons/champagne.png'),
  wine: require('../../assets/icons/wine-bottle.png'),
  'white wine': require('../../assets/icons/wine-bottle.png'),
  'red wine': require('../../assets/icons/wine-bottle.png'),
  'sweet vermouth': require('../../assets/icons/wine-bottle.png'),
  'dry vermouth': require('../../assets/icons/wine-bottle.png'),
  'lillet blanc': require('../../assets/icons/wine-bottle.png'),
  port: require('../../assets/icons/wine-bottle.png'),

  // Liqueurs & bitters
  'triple sec': require('../../assets/icons/orange.png'),
  cointreau: require('../../assets/icons/orange.png'),
  'orange curacao': require('../../assets/icons/orange.png'),
  'orange flower water': require('../../assets/icons/orange.png'),
  'orange bitters': require('../../assets/icons/orange.png'),
  aperol: require('../../assets/icons/orange.png'),
  campari: require('../../assets/icons/orange.png'),
  'creme de violette': require('../../assets/icons/grape.png'),
  'creme de cassis': require('../../assets/icons/grape.png'),
  'creme de menthe': require('../../assets/icons/mint.png'),
  midori: require('../../assets/icons/lime.png'),
  'cherry heering': require('../../assets/icons/liquor-bottle.png'),
  'elderflower liqueur': require('../../assets/icons/liquor-bottle.png'),
  'st-germain': require('../../assets/icons/liquor-bottle.png'),
  absinthe: require('../../assets/icons/liquor-bottle.png'),
  'fernet-branca': require('../../assets/icons/liquor-bottle.png'),
  'green chartreuse': require('../../assets/icons/liquor-bottle.png'),
  'yellow chartreuse': require('../../assets/icons/liquor-bottle.png'),
  chartreuse: require('../../assets/icons/liquor-bottle.png'),
  'amaro nonino': require('../../assets/icons/liquor-bottle.png'),
  amaro: require('../../assets/icons/liquor-bottle.png'),
  benedictine: require('../../assets/icons/liquor-bottle.png'),
  strega: require('../../assets/icons/liquor-bottle.png'),
  galliano: require('../../assets/icons/liquor-bottle.png'),
  ouzo: require('../../assets/icons/liquor-bottle.png'),
  sambuca: require('../../assets/icons/liquor-bottle.png'),
  pastis: require('../../assets/icons/liquor-bottle.png'),
  'angostura bitters': require('../../assets/icons/liquor-bottle.png'),
  'peychauds bitters': require('../../assets/icons/liquor-bottle.png'),
  bitters: require('../../assets/icons/liquor-bottle.png'),
  'pimms no 1': require('../../assets/icons/liquor-bottle.png'),
  pimms: require('../../assets/icons/liquor-bottle.png'),

  // Produce
  cucumber: require('../../assets/icons/cucumber.png'),
  olive: require('../../assets/icons/olive.png'),
  tomato: require('../../assets/icons/tomato.png'),
  'tomato juice': require('../../assets/icons/tomato.png'),
  celery: require('../../assets/icons/celery.png'),
  'celery salt': require('../../assets/icons/celery.png'),
  ginger: require('../../assets/icons/ginger.png'),
  jalapeno: require('../../assets/icons/jalapeno.png'),
  chili: require('../../assets/icons/chili.png'),
  cayenne: require('../../assets/icons/cayenne.png'),
  pepper: require('../../assets/icons/pepper.png'),
  'black pepper': require('../../assets/icons/pepper.png'),
  salt: require('../../assets/icons/salt.png'),

  // Herbs & spices
  mint: require('../../assets/icons/mint.png'),
  'mint leaves': require('../../assets/icons/mint.png'),
  basil: require('../../assets/icons/basil.png'),
  parsley: require('../../assets/icons/parsley.png'),
  cilantro: require('../../assets/icons/cilantro.png'),
  dill: require('../../assets/icons/dill.png'),
  oregano: require('../../assets/icons/oregano.png'),
  rosemary: require('../../assets/icons/rosemary.png'),
  sage: require('../../assets/icons/sage.png'),
  thyme: require('../../assets/icons/thyme.png'),
  'bay leaf': require('../../assets/icons/bay-leaf.png'),
  vanilla: require('../../assets/icons/vanilla.png'),
  cinnamon: require('../../assets/icons/cinnamon.png'),
  nutmeg: require('../../assets/icons/nutmeg.png'),
  cardamom: require('../../assets/icons/cardamom.png'),
  clove: require('../../assets/icons/clove.png'),
  cumin: require('../../assets/icons/cumin.png'),
  paprika: require('../../assets/icons/paprika.png'),
  'curry powder': require('../../assets/icons/curry-powder.png'),
  turmeric: require('../../assets/icons/turmeric.png'),

  // Condiments
  tabasco: require('../../assets/icons/tabasco.png'),
  'worcestershire sauce': require('../../assets/icons/worcestershire-sauce.png'),
};

const FALLBACK = require('../../assets/icons/liquor-bottle.png');

const IngredientIcon = ({ name, size = 52 }) => {
  const lower = name?.toLowerCase() || '';
  let matchedKey = null;

  const sortedKeys = Object.keys(ICONS).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    if (lower.includes(key)) {
      matchedKey = key;
      break;
    }
  }

  const source = matchedKey ? ICONS[matchedKey] : FALLBACK;

  return (
    <View style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Image source={source} style={{ width: size, height: size }} />
    </View>
  );
};

export default IngredientIcon;
