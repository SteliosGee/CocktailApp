import React from 'react';
import { View, Image } from 'react-native';
import cocktailMap from './cocktailSvg/cocktailMap';

const GLASS_ICONS = {
  cocktail: require('../../assets/icons/cocktail.png'),
  coupe: require('../../assets/icons/coupe.png'),
  rocks: require('../../assets/icons/rocks.png'),
  highball: require('../../assets/icons/highball.png'),
  flute: require('../../assets/icons/flute.png'),
  wine: require('../../assets/icons/wine.png'),
  hurricane: require('../../assets/icons/hurricane.png'),
  copper: require('../../assets/icons/copper.png'),
  julep: require('../../assets/icons/julep.png'),
  coffee: require('../../assets/icons/coffee.png'),
  margarita: require('../../assets/icons/margarita.png'),
  tiki: require('../../assets/icons/pina-colada.png'),
};

const FALLBACK = require('../../assets/icons/cocktail.png');

const CocktailIcon = ({ name, size = 48 }) => {
  const config = cocktailMap[name] || { glass: 'cocktail' };
  const source = GLASS_ICONS[config.glass] || FALLBACK;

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
