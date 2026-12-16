import React from 'react';
import { View, Image } from 'react-native';
import cocktailMap from './cocktailSvg/cocktailMap';

export const COCKTAIL_ICONS = [
  { key: 'cocktail', source: require('../../assets/icons/cocktail.png') },
  { key: 'coupe', source: require('../../assets/icons/coupe.png') },
  { key: 'rocks', source: require('../../assets/icons/rocks.png') },
  { key: 'highball', source: require('../../assets/icons/highball.png') },
  { key: 'flute', source: require('../../assets/icons/flute.png') },
  { key: 'wine', source: require('../../assets/icons/wine.png') },
  { key: 'hurricane', source: require('../../assets/icons/hurricane.png') },
  { key: 'copper', source: require('../../assets/icons/copper.png') },
  { key: 'julep', source: require('../../assets/icons/julep.png') },
  { key: 'coffee', source: require('../../assets/icons/coffee.png') },
  { key: 'margarita', source: require('../../assets/icons/margarita.png') },
  { key: 'tiki', source: require('../../assets/icons/pina-colada.png') },
];

const GLASS_ICONS = COCKTAIL_ICONS.reduce((acc, item) => {
  acc[item.key] = item.source;
  return acc;
}, {});

const FALLBACK = GLASS_ICONS.cocktail;

const CocktailIcon = ({ name, icon, size = 48 }) => {
  const config = cocktailMap[name] || { glass: 'cocktail' };
  const glassKey = icon || config.glass;
  const source = GLASS_ICONS[glassKey] || FALLBACK;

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

export default CocktailIcon;
