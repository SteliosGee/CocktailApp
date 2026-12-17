const COCKTAILS = [
  {
    id: 1,
    name: 'Alexander',
    description: 'A classic creamy cocktail that combines the richness of cognac with the sweetness of crème de cacao. This elegant drink dates back to the late 19th century and remains a beloved after-dinner choice.',
    emoji: '🥃',
    image_url: require('../../assets/icons/alexander.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass.\n3. Garnish with freshly grated nutmeg.',
    ingredients: [
      { name: 'Cognac', quantity: '30', unit: 'ml' },
      { name: 'Creme de Cacao', quantity: '30', unit: 'ml' },
      { name: 'Cream', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 2,
    name: 'Americano',
    description: 'A bitter and refreshing aperitif that originated in Italy in the 1860s. It combines Campari with sweet vermouth and soda water for a light yet complex flavor profile.',
    emoji: '🍷',
    image_url: require('../../assets/icons/americano.png'),
    is_alcoholic: true,
    base_spirit: 'Campari',
    preparation_time: 3,
    steps: '1. Mix the Campari and sweet vermouth directly in an old fashioned glass filled with ice.\n2. Add a splash of soda water and stir gently.\n3. Garnish with half an orange slice and a lemon zest.',
    ingredients: [
      { name: 'Campari', quantity: '30', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '30', unit: 'ml' },
      { name: 'Soda Water', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 3,
    name: 'Angel Face',
    description: 'A smooth and balanced cocktail that blends gin, apricot brandy, and Calvados for a fruity yet sophisticated taste. This Prohibition-era drink has a mysterious charm.',
    emoji: '😇',
    image_url: require('../../assets/icons/angel-face.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice.\n2. Shake well until chilled.\n3. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Apricot Brandy', quantity: '30', unit: 'ml' },
      { name: 'Calvados', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 4,
    name: 'Aviation',
    description: 'A beautifully colored cocktail with a delicate floral flavor profile. Created in the early 20th century, it combines gin with maraschino liqueur and crème de violette.',
    emoji: '✈️',
    image_url: require('../../assets/icons/aviation.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with cracked ice.\n2. Shake well and strain into a chilled cocktail glass.\n3. Garnish with a maraschino cherry if desired.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '15', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Creme de Violette', quantity: '5', unit: 'ml' }
    ]
  },
  {
    id: 5,
    name: 'Between the Sheets',
    description: 'A potent and smooth cocktail that combines rum, cognac, triple sec, and lemon juice. This classic drink offers a balanced mix of sweet, sour, and strong flavors.',
    emoji: '🛏️',
    image_url: require('../../assets/icons/between-the-sheets.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'White Rum', quantity: '30', unit: 'ml' },
      { name: 'Cognac', quantity: '30', unit: 'ml' },
      { name: 'Triple Sec', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 6,
    name: 'Boulevardier',
    description: 'A sophisticated and bitter cocktail that is essentially a Negroni made with whiskey instead of gin. This elegant drink is perfect for sipping before dinner.',
    emoji: '🥂',
    image_url: require('../../assets/icons/boulevardier.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with an orange zest.',
    ingredients: [
      { name: 'Bourbon', quantity: '45', unit: 'ml' },
      { name: 'Campari', quantity: '30', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 7,
    name: 'Brandy Crusta',
    description: 'A classic New Orleans cocktail from the 1850s that is essentially an upgraded Sidecar. It features brandy with lemon juice, maraschino liqueur, and orange curaçao, served in a special sugar-rimmed glass.',
    emoji: '💎',
    image_url: require('../../assets/icons/brandy-crusta.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 5,
    steps: '1. Rub the rim of a slim cocktail glass with a slice of orange or lemon and dip it in sugar.\n2. Place a long lemon peel around the inside of the prepared glass.\n3. Mix all ingredients with ice in a mixing glass and stir well.\n4. Strain into the prepared glass.',
    ingredients: [
      { name: 'Cognac', quantity: '52.5', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '7.5', unit: 'ml' },
      { name: 'Orange Curacao', quantity: '5', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '5', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 8,
    name: 'Casino',
    description: 'A crisp, citrusy gin cocktail from the early 20th century. Old Tom gin is shaken with maraschino liqueur, lemon juice and orange bitters for a bright, aromatic drink.',
    emoji: '🎰',
    image_url: require('../../assets/icons/casino.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled rocks glass with ice.\n3. Garnish with a lemon zest and a maraschino cherry.',
    ingredients: [
      { name: 'Old Tom Gin', quantity: '40', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '10', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '10', unit: 'ml' },
      { name: 'Orange Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 9,
    name: 'Clover Club',
    description: 'A pre-Prohibition classic from Philadelphia that features gin, raspberry syrup, lemon juice, and egg white. This drink is known for its beautiful pink color and frothy texture.',
    emoji: '☘️',
    image_url: require('../../assets/icons/clover-club.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 5,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.\n3. Garnish with fresh raspberries.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Raspberry Syrup', quantity: '15', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Egg White', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 10,
    name: 'Daiquiri',
    description: 'A refreshing Cuban cocktail that is the perfect balance of sweet, sour, and strong. Created by American mining engineer Jennings Cox in the late 19th century.',
    emoji: '🍋',
    image_url: require('../../assets/icons/daiquiri.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker and stir well to dissolve the sugar.\n2. Add ice and shake until well chilled.\n3. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'White Rum', quantity: '60', unit: 'ml' },
      { name: 'Lime Juice', quantity: '20', unit: 'ml' },
      { name: 'Sugar', quantity: '2', unit: 'tsp' }
    ]
  },
  {
    id: 11,
    name: 'Dry Martini',
    description: 'The quintessential cocktail, beloved by James Bond and cocktail enthusiasts alike. A sophisticated blend of gin and dry vermouth, served ice-cold with an olive or twist.',
    emoji: '🍸',
    image_url: require('../../assets/icons/dry-martini.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Add gin and dry vermouth to a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Squeeze lemon peel oil over the drink or garnish with a green olive if requested.',
    ingredients: [
      { name: 'Gin', quantity: '60', unit: 'ml' },
      { name: 'Dry Vermouth', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 12,
    name: 'Gin Fizz',
    description: 'A light and effervescent cocktail that was popularized in New Orleans in the early 20th century. It combines gin with lemon juice, sugar, and soda water for a refreshing drink.',
    emoji: '🫧',
    image_url: require('../../assets/icons/gin-fizz.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Shake all ingredients except the soda water with ice.\n2. Strain into a thin tall tumbler glass without ice.\n3. Top with a splash of soda water.\n4. Garnish with a lemon slice.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '10', unit: 'ml' },
      { name: 'Soda Water', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 13,
    name: 'Hanky Panky',
    description: 'A classic cocktail created by Ada Coleman at the Savoy Hotel in the early 20th century. It features gin with sweet vermouth and Fernet-Branca for a complex, slightly bitter flavor.',
    emoji: '🎩',
    image_url: require('../../assets/icons/hanky-panky.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with an orange zest.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '45', unit: 'ml' },
      { name: 'Fernet-Branca', quantity: '7.5', unit: 'ml' }
    ]
  },
  {
    id: 14,
    name: 'Tom Collins',
    description: 'A tall, sparkling gin sour and the traditional partner of the John Collins. Made with Old Tom gin, lemon, sugar and soda water, it is crisp, lightly sweet and endlessly refreshing.',
    emoji: '🧃',
    image_url: require('../../assets/icons/tom-collins.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 3,
    steps: '1. Pour all ingredients directly into a highball glass filled with ice.\n2. Stir gently to combine.\n3. Garnish with a lemon slice and a maraschino cherry.',
    ingredients: [
      { name: 'Old Tom Gin', quantity: '45', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Soda Water', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 15,
    name: 'Last Word',
    description: 'A perfectly balanced cocktail that was created at the Detroit Athletic Club in the 1920s. It features equal parts gin, green Chartreuse, maraschino liqueur, and lime juice.',
    emoji: '📝',
    image_url: require('../../assets/icons/last-word.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Gin', quantity: '22.5', unit: 'ml' },
      { name: 'Green Chartreuse', quantity: '22.5', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '22.5', unit: 'ml' },
      { name: 'Lime Juice', quantity: '22.5', unit: 'ml' }
    ]
  },
  {
    id: 16,
    name: 'Manhattan',
    description: 'A classic whiskey cocktail that originated in the late 19th century. It combines rye whiskey with sweet vermouth and bitters for a smooth, sophisticated drink.',
    emoji: '🏙️',
    image_url: require('../../assets/icons/manhattan.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with a cocktail cherry.',
    ingredients: [
      { name: 'Rye Whiskey', quantity: '50', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '20', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '1', unit: 'dash' }
    ]
  },
  {
    id: 17,
    name: 'Martinez',
    description: 'A precursor to the modern Martini, this 19th-century cocktail combines gin with sweet vermouth and maraschino liqueur. It is smoother and sweeter than its famous descendant.',
    emoji: '🍸',
    image_url: require('../../assets/icons/martinez.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with a lemon zest.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '45', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '5', unit: 'ml' },
      { name: 'Orange Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 18,
    name: 'Mary Pickford',
    description: 'A tropical cocktail created in the 1920s and named after the famous actress. It combines rum with pineapple juice, grenadine, and maraschino liqueur for a sweet, fruity drink.',
    emoji: '🎬',
    image_url: require('../../assets/icons/mary-pickford.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'White Rum', quantity: '45', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '45', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '7.5', unit: 'ml' },
      { name: 'Grenadine', quantity: '5', unit: 'ml' }
    ]
  },
  {
    id: 19,
    name: 'Monkey Gland',
    description: 'An eccentric 1920s cocktail from Paris that combines gin with orange juice, grenadine and a generous splash of absinthe.',
    emoji: '🐒',
    image_url: require('../../assets/icons/monkey-gland.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 3,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Orange Juice', quantity: '45', unit: 'ml' },
      { name: 'Absinthe', quantity: '15', unit: 'ml' },
      { name: 'Grenadine', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 20,
    name: 'Negroni',
    description: 'A perfectly balanced Italian aperitif created in Florence in the 1920s. It combines equal parts gin, Campari, and sweet vermouth for a bitter, aromatic, and complex drink.',
    emoji: '🔴',
    image_url: require('../../assets/icons/negroni.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 3,
    steps: '1. Pour all ingredients directly into a chilled old fashioned glass filled with ice.\n2. Stir gently to combine.\n3. Garnish with half an orange slice.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Campari', quantity: '30', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 21,
    name: 'Old Fashioned',
    description: 'The original cocktail, dating back to the early 19th century. It is a simple yet elegant drink that highlights the flavors of bourbon or rye whiskey with sugar and bitters.',
    emoji: '🥃',
    image_url: require('../../assets/icons/old-fashioned.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Place the sugar cube in an old fashioned glass and saturate it with bitters and a few dashes of water.\n2. Muddle until dissolved.\n3. Fill the glass with ice cubes and add the whiskey.\n4. Stir gently and garnish with an orange slice or zest and a cocktail cherry.',
    ingredients: [
      { name: 'Bourbon', quantity: '45', unit: 'ml' },
      { name: 'Sugar', quantity: '1', unit: 'cube' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' },
      { name: 'Water', quantity: '3', unit: 'dashes' }
    ]
  },
  {
    id: 22,
    name: 'Paradise',
    description: 'A fruity and elegant cocktail from the 1920s that combines gin with apricot brandy and orange juice. It offers a delightful balance of sweet and tart flavors.',
    emoji: '🏝️',
    image_url: require('../../assets/icons/paradise.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Apricot Brandy', quantity: '20', unit: 'ml' },
      { name: 'Orange Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 23,
    name: 'Planter\'s Punch',
    description: 'A Caribbean classic from Jamaica that combines Jamaican rum with lime juice and sugar cane juice, finished with a hint of orange zest. Simple, strong and refreshing.',
    emoji: '🌴',
    image_url: require('../../assets/icons/planter-s-punch.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Pour all ingredients directly into a small tumbler or rocks glass.\n2. Stir and add dilution to taste with water or ice.\n3. Garnish with orange zest.',
    ingredients: [
      { name: 'Jamaican Rum', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Sugar Cane Juice', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 24,
    name: 'Porto Flip',
    description: 'A rich and creamy after-dinner cocktail that combines brandy with port wine and egg yolk. This classic drink has a smooth, velvety texture and sweet flavor.',
    emoji: '🍷',
    image_url: require('../../assets/icons/porto-flip.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.\n3. Sprinkle with freshly grated nutmeg.',
    ingredients: [
      { name: 'Brandy', quantity: '15', unit: 'ml' },
      { name: 'Tawny Port', quantity: '45', unit: 'ml' },
      { name: 'Egg Yolk', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 25,
    name: 'Ramos Fizz',
    description: 'A luxurious and frothy cocktail from New Orleans that combines gin with cream, egg white, and citrus juices. It requires vigorous shaking to achieve its signature texture.',
    emoji: '🍹',
    image_url: require('../../assets/icons/ramos-fizz.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 5,
    steps: '1. Pour all ingredients except the soda water into a shaker with ice.\n2. Shake well, then double strain back into the shaker.\n3. Shake hard again without ice for about a minute.\n4. Strain into a highball glass and top with soda water.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '30', unit: 'ml' },
      { name: 'Cream', quantity: '60', unit: 'ml' },
      { name: 'Egg White', quantity: '30', unit: 'ml' },
      { name: 'Orange Flower Water', quantity: '3', unit: 'dashes' },
      { name: 'Vanilla Extract', quantity: '2', unit: 'drops' },
      { name: 'Soda Water', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 26,
    name: 'Rusty Nail',
    description: 'A strong and warming cocktail that combines Scotch whisky with Drambuie, a honey-herbal liqueur. This classic drink is perfect for sipping on cold evenings.',
    emoji: '🍺',
    image_url: require('../../assets/icons/rusty-nail.png'),
    is_alcoholic: true,
    base_spirit: 'Scotch',
    preparation_time: 3,
    steps: '1. Pour all ingredients directly into an old fashioned glass with ice.\n2. Stir gently and garnish with a lemon zest.',
    ingredients: [
      { name: 'Scotch', quantity: '45', unit: 'ml' },
      { name: 'Drambuie', quantity: '25', unit: 'ml' }
    ]
  },
  {
    id: 27,
    name: 'Sazerac',
    description: 'The official cocktail of New Orleans, dating back to the 1850s. Traditionally made with cognac (rye whiskey is a popular modern alternative), Peychaud\'s bitters and an absinthe-rinsed glass.',
    emoji: '⚜️',
    image_url: require('../../assets/icons/sazerac.png'),
    is_alcoholic: true,
    base_spirit: 'Cognac',
    preparation_time: 5,
    steps: '1. Rinse a chilled old fashioned glass with the absinthe and set it aside.\n2. Muddle the sugar cube with the Peychaud\'s bitters in a mixing glass.\n3. Add the cognac (or rye whiskey) and ice, then stir until well chilled.\n4. Discard any excess absinthe from the prepared glass, strain the drink into it and garnish with lemon zest.',
    ingredients: [
      { name: 'Cognac', quantity: '50', unit: 'ml' },
      { name: 'Absinthe', quantity: '10', unit: 'ml' },
      { name: 'Sugar', quantity: '1', unit: 'cube' },
      { name: 'Peychauds Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 28,
    name: 'Sidecar',
    description: 'A classic Prohibition-era cocktail that combines cognac with triple sec and lemon juice. It offers a perfect balance of sweet, sour, and strong flavors.',
    emoji: '🚗',
    image_url: require('../../assets/icons/sidecar.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well until chilled.\n3. Strain into a chilled cocktail glass (optional: rim the glass with sugar).',
    ingredients: [
      { name: 'Cognac', quantity: '50', unit: 'ml' },
      { name: 'Triple Sec', quantity: '20', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 29,
    name: 'Stinger',
    description: 'A smooth and minty after-dinner cocktail that combines cognac with white crème de menthe. This classic drink is both refreshing and warming.',
    emoji: '🌿',
    image_url: require('../../assets/icons/stinger.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 3,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled martini glass.\n4. Garnish with a mint leaf if desired.',
    ingredients: [
      { name: 'Cognac', quantity: '50', unit: 'ml' },
      { name: 'White Creme de Menthe', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 30,
    name: 'Tuxedo',
    description: 'An elegant and complex cocktail from the early 20th century. It combines gin with various vermouths and liqueurs for a sophisticated, aromatic drink.',
    emoji: '🤵',
    image_url: require('../../assets/icons/tuxedo.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled martini glass.\n4. Garnish with a maraschino cherry and lemon zest.',
    ingredients: [
      { name: 'Old Tom Gin', quantity: '30', unit: 'ml' },
      { name: 'Dry Vermouth', quantity: '30', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '2.5', unit: 'ml' },
      { name: 'Absinthe', quantity: '1', unit: 'ml' },
      { name: 'Orange Bitters', quantity: '3', unit: 'dashes' }
    ]
  },
  {
    id: 31,
    name: 'Vieux Carré',
    description: 'A complex and aromatic cocktail from the French Quarter of New Orleans. It combines rye whiskey, cognac, and sweet vermouth with herbal liqueurs for a rich flavor profile.',
    emoji: '🎭',
    image_url: require('../../assets/icons/vieux-carre.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with orange zest and a maraschino cherry.',
    ingredients: [
      { name: 'Rye Whiskey', quantity: '30', unit: 'ml' },
      { name: 'Cognac', quantity: '30', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '30', unit: 'ml' },
      { name: 'Benedictine', quantity: '5', unit: 'ml' },
      { name: 'Peychauds Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 32,
    name: 'Whiskey Sour',
    description: 'A classic American cocktail that perfectly balances whiskey with lemon juice and sugar. This refreshing drink dates back to the 19th century and remains a crowd favorite.',
    emoji: '🍋',
    image_url: require('../../assets/icons/whiskey-sour.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice and shake well (shake a little harder if using egg white).\n2. Strain into a cobbler glass or an old fashioned glass filled with ice.\n3. Garnish with half an orange slice and a maraschino cherry.',
    ingredients: [
      { name: 'Bourbon', quantity: '45', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '25', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '20', unit: 'ml' },
      { name: 'Egg White', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 33,
    name: 'White Lady',
    description: 'An elegant and citrusy cocktail from the 1920s that combines gin with triple sec and lemon juice. This refined drink is known for its crisp, clean flavor.',
    emoji: '👸',
    image_url: require('../../assets/icons/white-lady.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Gin', quantity: '40', unit: 'ml' },
      { name: 'Triple Sec', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 34,
    name: 'Bellini',
    description: 'A sparkling Italian cocktail that combines Prosecco with peach puree. Created at Harry\'s Bar in Venice, this drink is perfect for brunch or celebrations.',
    emoji: '🍑',
    image_url: require('../../assets/icons/bellini.png'),
    is_alcoholic: true,
    base_spirit: 'Prosecco',
    preparation_time: 3,
    steps: '1. Pour the peach puree into a mixing glass with ice and add the Prosecco.\n2. Stir gently and pour into a chilled flute glass.',
    ingredients: [
      { name: 'Prosecco', quantity: '100', unit: 'ml' },
      { name: 'Peach Puree', quantity: '50', unit: 'ml' }
    ]
  },
  {
    id: 35,
    name: 'Black Russian',
    description: 'A simple yet strong cocktail that combines vodka with coffee liqueur. Created in the 1940s, this drink is perfect for those who enjoy a bold, coffee-flavored beverage.',
    emoji: '☕',
    image_url: require('../../assets/icons/black-russian.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 3,
    steps: '1. Pour the ingredients into an old fashioned glass filled with ice cubes.\n2. Stir gently to combine.',
    ingredients: [
      { name: 'Vodka', quantity: '50', unit: 'ml' },
      { name: 'Coffee Liqueur', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 36,
    name: 'Bloody Mary',
    description: 'A savory and refreshing cocktail that is popular as a brunch drink. It combines vodka with tomato juice and various spices for a complex, savory flavor profile.',
    emoji: '🍅',
    image_url: require('../../assets/icons/bloody-mary.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 5,
    steps: '1. Stir all ingredients gently in a mixing glass with ice and pour into a rocks glass (or a highball glass over ice if requested).\n2. Garnish with a celery stalk and a lemon wedge.',
    ingredients: [
      { name: 'Vodka', quantity: '45', unit: 'ml' },
      { name: 'Tomato Juice', quantity: '90', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Worcestershire Sauce', quantity: '2', unit: 'dashes' },
      { name: 'Tabasco', quantity: '1', unit: 'dash' },
      { name: 'Celery Salt', quantity: '1', unit: 'dash' },
      { name: 'Black Pepper', quantity: '1', unit: 'pinch' }
    ]
  },
  {
    id: 37,
    name: 'Caipirinha',
    description: 'The national cocktail of Brazil, made with cachaça, sugar, and lime. This refreshing drink is the perfect balance of sweet, sour, and strong flavors.',
    emoji: '🇧🇷',
    image_url: require('../../assets/icons/caipirinha.png'),
    is_alcoholic: true,
    base_spirit: 'Cachaca',
    preparation_time: 3,
    steps: '1. Place the lime wedges and sugar into a double old fashioned glass and muddle gently.\n2. Fill the glass with cracked ice and add the cachaça.\n3. Stir gently to combine all ingredients.',
    ingredients: [
      { name: 'Cachaca', quantity: '60', unit: 'ml' },
      { name: 'Lime', quantity: '1', unit: 'pc' },
      { name: 'Sugar', quantity: '4', unit: 'tsp' }
    ]
  },
  {
    id: 38,
    name: 'Champagne Cocktail',
    description: 'An elegant and festive cocktail that combines Champagne with cognac, a sugar cube, Angostura bitters and a touch of Grand Marnier. Perfect for celebrations and special occasions.',
    emoji: '🥂',
    image_url: require('../../assets/icons/champagne-cocktail.png'),
    is_alcoholic: true,
    base_spirit: 'Champagne',
    preparation_time: 3,
    steps: '1. Place the sugar cube with the bitters in a large Champagne glass and add the cognac.\n2. Pour the chilled Champagne gently over the sugar.\n3. Garnish with orange zest and a maraschino cherry.',
    ingredients: [
      { name: 'Champagne', quantity: '90', unit: 'ml' },
      { name: 'Cognac', quantity: '10', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' },
      { name: 'Grand Marnier', quantity: '5', unit: 'ml' },
      { name: 'Sugar', quantity: '1', unit: 'cube' }
    ]
  },
  {
    id: 39,
    name: 'Corpse Reviver #2',
    description: 'A classic "hair of the dog" cocktail from the 1930s. It combines gin with Cointreau, Lillet Blanc and lemon juice, with a hint of absinthe for a refreshing, slightly bitter drink.',
    emoji: '💀',
    image_url: require('../../assets/icons/corpse-reviver-2.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass.\n3. Garnish with an orange zest.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Cointreau', quantity: '30', unit: 'ml' },
      { name: 'Lillet Blanc', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Absinthe', quantity: '1', unit: 'dash' }
    ]
  },
  {
    id: 40,
    name: 'Cosmopolitan',
    description: 'A stylish and popular cocktail from the 1990s that combines citron vodka with Cointreau, cranberry juice and lime juice. This pink drink is both sweet and tart.',
    emoji: '💄',
    image_url: require('../../assets/icons/cosmopolitan.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker filled with ice.\n2. Shake well and strain into a large cocktail glass.\n3. Garnish with a lemon twist.',
    ingredients: [
      { name: 'Citron Vodka', quantity: '40', unit: 'ml' },
      { name: 'Cointreau', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Cranberry Juice', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 41,
    name: 'Cuba Libre',
    description: 'A refreshing and easy-to-make cocktail that combines rum with Coca-Cola and lime. This classic drink is popular worldwide and perfect for casual occasions.',
    emoji: '🇨🇺',
    image_url: require('../../assets/icons/cuba-libre.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 3,
    steps: '1. Build all ingredients in a highball glass filled with ice.\n2. Stir gently and garnish with a lime wedge.',
    ingredients: [
      { name: 'White Rum', quantity: '50', unit: 'ml' },
      { name: 'Cola', quantity: '120', unit: 'ml' },
      { name: 'Lime Juice', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 42,
    name: 'French 75',
    description: 'A sparkling and elegant cocktail that combines gin with Champagne, lemon juice, and sugar. Created during World War I, it is named after the powerful French 75mm field gun.',
    emoji: '🇫🇷',
    image_url: require('../../assets/icons/french-75.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the Champagne into a shaker with ice.\n2. Shake well and strain into a Champagne flute.\n3. Top up with Champagne and stir gently.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Champagne', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 43,
    name: 'French Connection',
    description: 'A simple yet sophisticated cocktail that combines cognac with amaretto. This two-ingredient drink offers a rich, nutty flavor profile that is perfect for sipping.',
    emoji: '🗼',
    image_url: require('../../assets/icons/french-connection.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 3,
    steps: '1. Add cognac and amaretto to a rocks glass with ice.\n2. Stir gently to combine.\n3. Serve without garnish.',
    ingredients: [
      { name: 'Cognac', quantity: '35', unit: 'ml' },
      { name: 'Amaretto', quantity: '35', unit: 'ml' }
    ]
  },
  {
    id: 44,
    name: 'Golden Dream',
    description: 'A sweet and creamy cocktail from the 1970s that combines Galliano with triple sec, orange juice, and cream. This dessert-like drink is smooth and indulgent.',
    emoji: '✨',
    image_url: require('../../assets/icons/golden-dream.png'),
    is_alcoholic: true,
    base_spirit: 'Galliano',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well until chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with freshly grated nutmeg.',
    ingredients: [
      { name: 'Galliano', quantity: '20', unit: 'ml' },
      { name: 'Triple Sec', quantity: '20', unit: 'ml' },
      { name: 'Orange Juice', quantity: '20', unit: 'ml' },
      { name: 'Cream', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 45,
    name: 'Grasshopper',
    description: 'A sweet and minty after-dinner cocktail that is bright green in color. It combines crème de menthe, crème de cacao, and cream for a dessert-like treat.',
    emoji: '🦗',
    image_url: require('../../assets/icons/grasshopper.png'),
    is_alcoholic: true,
    base_spirit: 'Creme de Menthe',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker filled with ice.\n2. Shake briskly and strain into a chilled cocktail glass.\n3. Garnish with a mint leaf if desired.',
    ingredients: [
      { name: 'White Creme de Cacao', quantity: '20', unit: 'ml' },
      { name: 'Green Creme de Menthe', quantity: '20', unit: 'ml' },
      { name: 'Cream', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 46,
    name: 'Hemingway Special',
    description: 'A refreshing and slightly bitter cocktail that was Ernest Hemingway\'s favorite drink at El Floridita in Havana. It combines rum with grapefruit juice and maraschino liqueur.',
    emoji: '📖',
    image_url: require('../../assets/icons/hemingway-special.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice.\n2. Shake well and strain into a large cocktail glass.',
    ingredients: [
      { name: 'White Rum', quantity: '60', unit: 'ml' },
      { name: 'Grapefruit Juice', quantity: '40', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 47,
    name: 'Horse\'s Neck',
    description: 'A simple and refreshing highball cocktail that combines cognac with ginger ale and a hint of Angostura bitters. This classic drink is easy to prepare and perfect for casual occasions.',
    emoji: '🐴',
    image_url: require('../../assets/icons/horse-s-neck.png'),
    is_alcoholic: true,
    base_spirit: 'Brandy',
    preparation_time: 3,
    steps: '1. Pour the cognac and ginger ale directly into a highball glass with ice.\n2. Stir gently and add a dash of Angostura bitters if preferred.\n3. Garnish with the rind of one lemon spiral.',
    ingredients: [
      { name: 'Cognac', quantity: '40', unit: 'ml' },
      { name: 'Ginger Ale', quantity: '120', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 48,
    name: 'Irish Coffee',
    description: 'A warming and comforting cocktail that combines Irish whiskey with hot coffee, sugar, and cream. Created in Ireland in the 1940s, it is perfect for cold weather.',
    emoji: '☕',
    image_url: require('../../assets/icons/irish-coffee.png'),
    is_alcoholic: true,
    base_spirit: 'Irish Whiskey',
    preparation_time: 5,
    steps: '1. Pour hot black coffee into a preheated Irish coffee glass.\n2. Add the Irish whiskey and sugar and stir until dissolved.\n3. Pour chilled fresh cream carefully over the back of a spoon held just above the surface so it floats on top.',
    ingredients: [
      { name: 'Irish Whiskey', quantity: '50', unit: 'ml' },
      { name: 'Hot Coffee', quantity: '120', unit: 'ml' },
      { name: 'Sugar', quantity: '1', unit: 'tsp' },
      { name: 'Cream', quantity: '50', unit: 'ml' }
    ]
  },
  {
    id: 49,
    name: 'Kir',
    description: 'A classic French aperitif that combines white wine with crème de cassis. Named after the mayor of Dijon, this drink is simple, elegant, and refreshing.',
    emoji: '🍷',
    image_url: require('../../assets/icons/kir.png'),
    is_alcoholic: true,
    base_spirit: 'White Wine',
    preparation_time: 3,
    steps: '1. Pour the crème de cassis into a wine glass.\n2. Top up with chilled dry white wine.',
    ingredients: [
      { name: 'White Wine', quantity: '90', unit: 'ml' },
      { name: 'Creme de Cassis', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 50,
    name: 'Long Island Iced Tea',
    description: 'A potent and refreshing cocktail that combines five different spirits with lemon juice, sugar syrup and a splash of cola. Despite its name, it contains no actual tea.',
    emoji: '🧊',
    image_url: require('../../assets/icons/long-island-iced-tea.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Add all ingredients to a highball glass filled with ice.\n2. Stir gently to combine.\n3. Garnish with a lemon slice if desired.',
    ingredients: [
      { name: 'Vodka', quantity: '15', unit: 'ml' },
      { name: 'Tequila', quantity: '15', unit: 'ml' },
      { name: 'White Rum', quantity: '15', unit: 'ml' },
      { name: 'Gin', quantity: '15', unit: 'ml' },
      { name: 'Cointreau', quantity: '15', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '25', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '30', unit: 'ml' },
      { name: 'Cola', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 51,
    name: 'Mai Tai',
    description: 'A tropical rum cocktail created in the 1940s in California. It combines amber Jamaican rum and Martinique molasses rum with lime juice, orange curaçao, orgeat and a touch of simple syrup for a complex, fruity flavor.',
    emoji: '🌺',
    image_url: require('../../assets/icons/mai-tai.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well and pour into a double rocks glass or highball glass.\n3. Garnish with a pineapple spear, mint leaves and lime peel.',
    ingredients: [
      { name: 'Amber Jamaican Rum', quantity: '30', unit: 'ml' },
      { name: 'Martinique Rum', quantity: '30', unit: 'ml' },
      { name: 'Lime Juice', quantity: '30', unit: 'ml' },
      { name: 'Orgeat', quantity: '15', unit: 'ml' },
      { name: 'Orange Curacao', quantity: '15', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '7.5', unit: 'ml' }
    ]
  },
  {
    id: 52,
    name: 'Margarita',
    description: 'The most popular tequila cocktail in the world, combining tequila with lime juice and triple sec. Served in a salt-rimmed glass, it is the perfect balance of sweet, sour, and salty.',
    emoji: '🍹',
    image_url: require('../../assets/icons/margarita.png'),
    is_alcoholic: true,
    base_spirit: 'Tequila',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass (or a rocks glass over ice).\n3. Optionally rim half the glass with salt and garnish with a lime wedge.',
    ingredients: [
      { name: 'Tequila', quantity: '50', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Triple Sec', quantity: '20', unit: 'ml' }
    ]
  },
  {
    id: 53,
    name: 'Mimosa',
    description: 'A sparkling and refreshing cocktail that is perfect for brunch. It combines Prosecco with orange juice for a light, fruity, and festive drink.',
    emoji: '🍊',
    image_url: require('../../assets/icons/mimosa.png'),
    is_alcoholic: true,
    base_spirit: 'Prosecco',
    preparation_time: 3,
    steps: '1. Pour the orange juice into a Champagne flute.\n2. Gently pour the chilled Prosecco down the side of the glass.\n3. Stir gently and garnish with an orange twist if desired.',
    ingredients: [
      { name: 'Prosecco', quantity: '75', unit: 'ml' },
      { name: 'Orange Juice', quantity: '75', unit: 'ml' }
    ]
  },
  {
    id: 54,
    name: 'Mint Julep',
    description: 'The official drink of the Kentucky Derby, this refreshing cocktail combines bourbon with fresh mint and sugar. Served in a silver cup, it is the perfect summer beverage.',
    emoji: '🌿',
    image_url: require('../../assets/icons/mint-julep.png'),
    is_alcoholic: true,
    base_spirit: 'Bourbon',
    preparation_time: 4,
    steps: '1. Gently muddle the mint with the sugar and water in a julep cup.\n2. Fill the cup with cracked ice, add the bourbon and stir well until the cup frosts.\n3. Garnish with a mint sprig.',
    ingredients: [
      { name: 'Bourbon', quantity: '60', unit: 'ml' },
      { name: 'Mint', quantity: '4', unit: 'sprigs' },
      { name: 'Sugar', quantity: '1', unit: 'tsp' },
      { name: 'Water', quantity: '2', unit: 'tsp' }
    ]
  },
  {
    id: 55,
    name: 'Mojito',
    description: 'A refreshing Cuban highball that combines white rum with lime, mint, sugar, and soda water. This classic cocktail is perfect for hot summer days.',
    emoji: '🍃',
    image_url: require('../../assets/icons/mojito.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 5,
    steps: '1. Mix the mint sprigs with the sugar and lime juice in a highball glass.\n2. Add a splash of soda water and fill the glass with ice.\n3. Pour in the rum and top with soda water.\n4. Stir lightly to combine and garnish with mint sprigs and a lime slice.',
    ingredients: [
      { name: 'White Rum', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '20', unit: 'ml' },
      { name: 'Mint', quantity: '6', unit: 'sprigs' },
      { name: 'Sugar', quantity: '2', unit: 'tsp' },
      { name: 'Soda Water', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 56,
    name: 'Moscow Mule',
    description: 'A refreshing and spicy cocktail that combines vodka with ginger beer and lime. Served in a copper mug, this drink is perfect for casual occasions.',
    emoji: '🍺',
    image_url: require('../../assets/icons/moscow-mule.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 3,
    steps: '1. Combine the vodka and ginger beer in a copper mug or rocks glass with ice.\n2. Add the lime juice and stir gently.\n3. Garnish with a lime slice.',
    ingredients: [
      { name: 'Vodka', quantity: '45', unit: 'ml' },
      { name: 'Ginger Beer', quantity: '120', unit: 'ml' },
      { name: 'Lime Juice', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 57,
    name: 'Pina Colada',
    description: 'A tropical and creamy cocktail that combines rum with coconut cream and pineapple juice. Created in Puerto Rico, this drink is synonymous with vacation and relaxation.',
    emoji: '🍹',
    image_url: require('../../assets/icons/pina-colada.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Blend all ingredients with ice in an electric blender.\n2. Pour into a large glass and serve with straws.\n3. Garnish with a slice of pineapple and a cocktail cherry.',
    ingredients: [
      { name: 'White Rum', quantity: '50', unit: 'ml' },
      { name: 'Coconut Cream', quantity: '30', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '50', unit: 'ml' }
    ]
  },
  {
    id: 58,
    name: 'Pisco Sour',
    description: 'A frothy and refreshing cocktail from South America that combines pisco with fresh lemon juice, sugar syrup and egg white. This drink is known for its smooth, creamy texture.',
    emoji: '🥃',
    image_url: require('../../assets/icons/pisco-sour.png'),
    is_alcoholic: true,
    base_spirit: 'Pisco',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake well and strain into a chilled goblet or coupe glass.\n3. Add a few dashes of Amargo bitters on top as an aromatic garnish.',
    ingredients: [
      { name: 'Pisco', quantity: '60', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '20', unit: 'ml' },
      { name: 'Egg White', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 59,
    name: 'Sea Breeze',
    description: 'A light and refreshing cocktail that combines vodka with cranberry and grapefruit juices. This popular drink is perfect for summer and beach gatherings.',
    emoji: '🌊',
    image_url: require('../../assets/icons/sea-breeze.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 3,
    steps: '1. Build all ingredients in a highball glass filled with ice.\n2. Stir gently and garnish with orange zest and a cherry.',
    ingredients: [
      { name: 'Vodka', quantity: '40', unit: 'ml' },
      { name: 'Cranberry Juice', quantity: '120', unit: 'ml' },
      { name: 'Grapefruit Juice', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 60,
    name: 'Sex on the Beach',
    description: 'A fruity and refreshing cocktail that combines vodka with peach schnapps, orange juice, and cranberry juice. This popular drink is perfect for summer parties.',
    emoji: '🏖️',
    image_url: require('../../assets/icons/sex-on-the-beach.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 3,
    steps: '1. Build all ingredients in a highball glass filled with ice.\n2. Stir gently and garnish with half an orange slice.',
    ingredients: [
      { name: 'Vodka', quantity: '40', unit: 'ml' },
      { name: 'Peach Schnapps', quantity: '20', unit: 'ml' },
      { name: 'Orange Juice', quantity: '40', unit: 'ml' },
      { name: 'Cranberry Juice', quantity: '40', unit: 'ml' }
    ]
  },
  {
    id: 61,
    name: 'Singapore Sling',
    description: 'A complex and fruity cocktail from the Raffles Hotel in Singapore. It combines gin with various fruit juices and liqueurs for a refreshing, tropical flavor.',
    emoji: '🦁',
    image_url: require('../../assets/icons/singapore-sling.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 5,
    steps: '1. Pour all ingredients into a shaker filled with ice.\n2. Shake well and strain into a hurricane glass.\n3. Garnish with pineapple and a maraschino cherry.',
    ingredients: [
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Cherry Heering', quantity: '15', unit: 'ml' },
      { name: 'Cointreau', quantity: '7.5', unit: 'ml' },
      { name: 'Benedictine', quantity: '7.5', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '120', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Grenadine', quantity: '10', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '1', unit: 'dash' }
    ]
  },
  {
    id: 62,
    name: 'Tequila Sunrise',
    description: 'A beautiful layered cocktail that combines tequila with orange juice and grenadine. The grenadine creates a sunrise effect as it settles at the bottom of the glass.',
    emoji: '🌅',
    image_url: require('../../assets/icons/tequila-sunrise.png'),
    is_alcoholic: true,
    base_spirit: 'Tequila',
    preparation_time: 3,
    steps: '1. Pour the tequila and orange juice directly into a highball glass filled with ice.\n2. Slowly add the grenadine so it settles at the bottom and creates a sunrise effect.\n3. Do not stir, and garnish with half an orange slice.',
    ingredients: [
      { name: 'Tequila', quantity: '45', unit: 'ml' },
      { name: 'Orange Juice', quantity: '90', unit: 'ml' },
      { name: 'Grenadine', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 63,
    name: 'Vesper',
    description: 'A strong and sophisticated cocktail ordered by James Bond in Casino Royale. It combines gin with vodka and Lillet Blanc for a potent, elegant drink.',
    emoji: '🔫',
    image_url: require('../../assets/icons/vesper.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker filled with ice.\n2. Shake well and strain into a chilled cocktail glass.\n3. Garnish with lemon zest.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Vodka', quantity: '15', unit: 'ml' },
      { name: 'Lillet Blanc', quantity: '7.5', unit: 'ml' }
    ]
  },
  {
    id: 64,
    name: 'Zombie',
    description: 'A potent tropical cocktail that combines multiple rums with fruit juices and spices. Created in the 1930s, this drink is known for its strong kick and complex flavor.',
    emoji: '🧟',
    image_url: require('../../assets/icons/zombie.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 5,
    steps: '1. Add all ingredients to an electric blender with about 170 g of cracked ice.\n2. Pulse blend for a few seconds.\n3. Pour into a tall tumbler glass and garnish with mint leaves.',
    ingredients: [
      { name: 'Jamaican Dark Rum', quantity: '45', unit: 'ml' },
      { name: 'Gold Rum', quantity: '45', unit: 'ml' },
      { name: 'Demerara Rum', quantity: '30', unit: 'ml' },
      { name: 'Lime Juice', quantity: '20', unit: 'ml' },
      { name: 'Falernum', quantity: '15', unit: 'ml' },
      { name: 'Grapefruit Juice', quantity: '10', unit: 'ml' },
      { name: 'Cinnamon Syrup', quantity: '5', unit: 'ml' },
      { name: 'Grenadine', quantity: '1', unit: 'tsp' },
      { name: 'Angostura Bitters', quantity: '1', unit: 'dash' },
      { name: 'Pernod', quantity: '6', unit: 'drops' }
    ]
  },
  {
    id: 65,
    name: 'Barracuda',
    description: 'A tropical sparkling cocktail created aboard an Italian cruise liner in the 1950s. Gold rum, Galliano, pineapple and lime are topped with sparkling wine for a fruity, herbal fizz.',
    emoji: '🐟',
    image_url: require('../../assets/icons/barracuda.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Shake the rum, Galliano, pineapple juice, lime juice and syrup with ice.\n2. Fine strain into a chilled coupe or cocktail glass.\n3. Top with the sparkling wine.\n4. Garnish with a pineapple wedge.',
    ingredients: [
      { name: 'Gold Rum', quantity: '45', unit: 'ml' },
      { name: 'Galliano', quantity: '15', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '7.5', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '5', unit: 'ml' },
      { name: 'Prosecco', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 66,
    name: 'Bee\'s Knees',
    description: 'A Prohibition-era cocktail that combines gin with honey syrup and lemon juice. The honey masks the harshness of bootleg gin, creating a smooth, sweet, and sour drink.',
    emoji: '🐝',
    image_url: require('../../assets/icons/bee-s-knees.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Stir the honey syrup with the lemon and orange juices until dissolved.\n2. Add the gin and shake with ice.\n3. Strain into a chilled cocktail glass.\n4. Garnish with a lemon or orange zest if desired.',
    ingredients: [
      { name: 'Gin', quantity: '52.5', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '10', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Orange Juice', quantity: '22.5', unit: 'ml' }
    ]
  },
  {
    id: 67,
    name: 'Bramble',
    description: 'A modern classic cocktail from the 1980s that combines gin with blackberry liqueur, lemon juice, and sugar. This drink is known for its beautiful dark color and fruity flavor.',
    emoji: '🫐',
    image_url: require('../../assets/icons/bramble.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the blackberry liqueur into a shaker and shake well with ice.\n2. Strain into a chilled old fashioned glass filled with crushed ice.\n3. Pour the blackberry liqueur over the top in a circular motion.\n4. Garnish with a lemon slice and blackberries.',
    ingredients: [
      { name: 'Gin', quantity: '50', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '25', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '12.5', unit: 'ml' },
      { name: 'Blackberry Liqueur', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 68,
    name: 'Canchanchara',
    description: 'A traditional Cuban cocktail from Trinidad that combines rum with lime juice and honey. This simple yet delicious drink is one of the oldest cocktails in Cuba.',
    emoji: '🇨🇺',
    image_url: require('../../assets/icons/canchanchara.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 3,
    steps: '1. Mix the honey with the water and lime juice and spread the mixture over the bottom and sides of the glass.\n2. Add cracked ice and then the rum.\n3. Stir energetically from bottom to top and garnish with a lime wedge.',
    ingredients: [
      { name: 'White Rum', quantity: '60', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Honey', quantity: '15', unit: 'ml' },
      { name: 'Water', quantity: '50', unit: 'ml' }
    ]
  },
  {
    id: 69,
    name: 'Dark \'n\' Stormy',
    description: 'A refreshing and spicy cocktail that combines dark rum with ginger beer. This popular drink originated in Bermuda and is known for its distinctive layered appearance.',
    emoji: '⛈️',
    image_url: require('../../assets/icons/dark-n-stormy.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 3,
    steps: '1. Fill a highball glass with ice and pour in the ginger beer.\n2. Top by floating the dark rum on top.\n3. Garnish with a lime wedge.',
    ingredients: [
      { name: 'Dark Rum', quantity: '60', unit: 'ml' },
      { name: 'Ginger Beer', quantity: '100', unit: 'ml' }
    ]
  },
  {
    id: 70,
    name: 'Espresso Martini',
    description: 'A modern classic cocktail that combines vodka with coffee liqueur and fresh espresso. Created in the 1980s, this energizing drink is perfect after dinner.',
    emoji: '☕',
    image_url: require('../../assets/icons/espresso-martini.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.\n3. Garnish with three coffee beans.',
    ingredients: [
      { name: 'Vodka', quantity: '50', unit: 'ml' },
      { name: 'Coffee Liqueur', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '10', unit: 'ml' },
      { name: 'Espresso', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 71,
    name: 'Fernandito',
    description: 'A simple and refreshing cocktail that combines Fernet-Branca with Coca-Cola. Popular in Argentina, this drink is known for its distinctive bitter-sweet flavor.',
    emoji: '🍷',
    image_url: require('../../assets/icons/fernandito.png'),
    is_alcoholic: true,
    base_spirit: 'Fernet-Branca',
    preparation_time: 3,
    steps: '1. Pour the Fernet-Branca into a double old fashioned glass with ice.\n2. Fill the glass up with cola and stir gently.',
    ingredients: [
      { name: 'Fernet-Branca', quantity: '50', unit: 'ml' },
      { name: 'Cola', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 72,
    name: 'French Martini',
    description: 'A sophisticated cocktail that combines vodka with raspberry liqueur and pineapple juice. Despite its name, this drink is shaken, not stirred.',
    emoji: '🇫🇷',
    image_url: require('../../assets/icons/french-martini.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.\n3. Squeeze lemon peel oil over the drink.',
    ingredients: [
      { name: 'Vodka', quantity: '45', unit: 'ml' },
      { name: 'Raspberry Liqueur', quantity: '15', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 73,
    name: 'Illegal',
    description: 'A smoky and complex cocktail that combines mezcal with various liqueurs and citrus juices. This modern classic offers a unique balance of sweet, sour, and smoky flavors.',
    emoji: '🚫',
    image_url: require('../../assets/icons/illegal.png'),
    is_alcoholic: true,
    base_spirit: 'Mezcal',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker.\n2. Shake vigorously with ice and strain into a chilled cocktail glass or over ice in a rocks glass.',
    ingredients: [
      { name: 'Mezcal', quantity: '30', unit: 'ml' },
      { name: 'Overproof White Rum', quantity: '15', unit: 'ml' },
      { name: 'Falernum', quantity: '15', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '5', unit: 'ml' },
      { name: 'Lime Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Egg White', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 74,
    name: 'Lemon Drop',
    description: 'A sweet and sour cocktail that is essentially a lemon-flavored martini. This popular drink combines vodka with triple sec and lemon juice for a refreshing treat.',
    emoji: '🍋',
    image_url: require('../../assets/icons/lemon-drop.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker with ice.\n2. Shake well and strain into a chilled cocktail glass.\n3. Optionally rim the glass with sugar and garnish with a lemon twist.',
    ingredients: [
      { name: 'Vodka', quantity: '30', unit: 'ml' },
      { name: 'Triple Sec', quantity: '20', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 75,
    name: 'Naked and Famous',
    description: 'A modern classic created by Joaquín Simó in 2011 at Death & Co in New York. Mezcal, yellow Chartreuse, Aperol and lime juice create a perfectly balanced mix of smoky, herbal and citrus flavors.',
    emoji: '🤪',
    image_url: require('../../assets/icons/naked-and-famous.png'),
    is_alcoholic: true,
    base_spirit: 'Mezcal',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Mezcal', quantity: '22.5', unit: 'ml' },
      { name: 'Yellow Chartreuse', quantity: '22.5', unit: 'ml' },
      { name: 'Aperol', quantity: '22.5', unit: 'ml' },
      { name: 'Lime Juice', quantity: '22.5', unit: 'ml' }
    ]
  },
  {
    id: 76,
    name: 'New York Sour',
    description: 'A variation of the classic Whiskey Sour that adds a float of red wine on top. This beautiful layered drink offers a perfect balance of sweet, sour, and fruity flavors.',
    emoji: '🍎',
    image_url: require('../../assets/icons/new-york-sour.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the red wine into a shaker.\n2. Shake vigorously with ice and strain into a chilled rocks glass filled with ice.\n3. Float the red wine on top.\n4. Garnish with lemon or orange zest and a cherry.',
    ingredients: [
      { name: 'Bourbon', quantity: '60', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '22.5', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Egg White', quantity: '15', unit: 'ml' },
      { name: 'Red Wine', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 77,
    name: 'Old Cuban',
    description: 'A modern classic cocktail that combines rum with lime juice, sugar, and Champagne. This elegant drink is like a sparkling Mojito with added sophistication.',
    emoji: '👴',
    image_url: require('../../assets/icons/old-cuban.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the sparkling wine into a shaker and shake well with ice.\n2. Strain into a chilled elegant cocktail glass.\n3. Top up with the sparkling wine and garnish with a mint sprig.',
    ingredients: [
      { name: 'Mint Leaves', quantity: '8', unit: 'leaves' },
      { name: 'Aged Rum', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '30', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' },
      { name: 'Champagne', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 78,
    name: 'Paloma',
    description: 'The most popular tequila cocktail in Mexico, combining tequila with grapefruit soda and lime. This refreshing drink is perfect for hot summer days.',
    emoji: '🕊️',
    image_url: require('../../assets/icons/paloma.png'),
    is_alcoholic: true,
    base_spirit: 'Tequila',
    preparation_time: 3,
    steps: '1. Pour the tequila into a highball glass and squeeze in the lime juice.\n2. Add ice and a pinch of salt, then fill up with pink grapefruit soda.\n3. Stir gently and garnish with a slice of lime.',
    ingredients: [
      { name: 'Tequila', quantity: '50', unit: 'ml' },
      { name: 'Lime Juice', quantity: '5', unit: 'ml' },
      { name: 'Salt', quantity: '1', unit: 'pinch' },
      { name: 'Pink Grapefruit Soda', quantity: '100', unit: 'ml' }
    ]
  },
  {
    id: 79,
    name: 'Paper Plane',
    description: 'A modern cocktail from the 2000s that combines bourbon with Aperol, Amaro Nonino, and lemon juice. This drink offers a perfect balance of sweet, bitter, and sour flavors.',
    emoji: '✈️',
    image_url: require('../../assets/icons/paper-plane.png'),
    is_alcoholic: true,
    base_spirit: 'Bourbon',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Bourbon', quantity: '30', unit: 'ml' },
      { name: 'Amaro Nonino', quantity: '30', unit: 'ml' },
      { name: 'Aperol', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 80,
    name: 'Penicillin',
    description: 'A modern classic cocktail from the 2000s that combines blended scotch with fresh lemon juice, honey syrup, muddled ginger and a float of smoky Islay whisky. Warming and refreshing.',
    emoji: '💊',
    image_url: require('../../assets/icons/penicillin.png'),
    is_alcoholic: true,
    base_spirit: 'Scotch',
    preparation_time: 4,
    steps: '1. Muddle the fresh ginger in a shaker and add all ingredients except the Islay whisky.\n2. Fill the shaker with ice and shake well.\n3. Fine strain into a chilled old fashioned glass with ice.\n4. Float the Islay whisky on top and garnish with a candied ginger slice.',
    ingredients: [
      { name: 'Blended Scotch', quantity: '60', unit: 'ml' },
      { name: 'Islay Scotch', quantity: '7.5', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '22.5', unit: 'ml' },
      { name: 'Ginger', quantity: '3', unit: 'slices' }
    ]
  },
  {
    id: 81,
    name: 'Russian Spring Punch',
    description: 'A sparkling, fruity punch created by legendary bartender Dick Bradsell in 1980s London. Vodka, lemon and crème de cassis are topped with sparkling wine for a light, celebratory drink.',
    emoji: '🌸',
    image_url: require('../../assets/icons/russian-spring-punch.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the sparkling wine into a shaker and shake well with ice.\n2. Strain into a chilled tall tumbler glass filled with ice.\n3. Top up with sparkling wine and garnish with blackberries and a lemon slice.',
    ingredients: [
      { name: 'Vodka', quantity: '25', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '25', unit: 'ml' },
      { name: 'Creme de Cassis', quantity: '15', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '10', unit: 'ml' },
      { name: 'Sparkling Wine', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 82,
    name: 'Spicy Fifty',
    description: 'A modern cocktail that combines vanilla vodka with elderflower cordial, lime juice, honey syrup and a hint of red chilli. It offers a unique balance of sweet, sour and spicy flavors.',
    emoji: '🌶️',
    image_url: require('../../assets/icons/spicy-fifty.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker and shake well with ice.\n2. Double strain into a chilled cocktail glass.\n3. Garnish with a red chili pepper.',
    ingredients: [
      { name: 'Vanilla Vodka', quantity: '50', unit: 'ml' },
      { name: 'Elderflower Cordial', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '10', unit: 'ml' },
      { name: 'Red Chili', quantity: '2', unit: 'slices' }
    ]
  },
  {
    id: 83,
    name: 'Spritz (Aperol Spritz)',
    description: 'An iconic Italian aperitif that combines Aperol with Prosecco and soda water. This light and refreshing drink is perfect for warm weather and social occasions.',
    emoji: '🥂',
    image_url: require('../../assets/icons/spritz-aperol-spritz.png'),
    is_alcoholic: true,
    base_spirit: 'Aperol',
    preparation_time: 3,
    steps: '1. Build all ingredients in a wine glass filled with ice.\n2. Stir gently and garnish with a slice of orange.',
    ingredients: [
      { name: 'Aperol', quantity: '60', unit: 'ml' },
      { name: 'Prosecco', quantity: '90', unit: 'ml' },
      { name: 'Soda Water', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 84,
    name: 'Suffering Bastard',
    description: 'A restorative gin and cognac highball created in Cairo during World War II. Ginger beer, lime and a dash of bitters make it refreshing and warming at once.',
    emoji: '🐪',
    image_url: require('../../assets/icons/suffering-bastard.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients except the ginger beer into a shaker and shake well with ice.\n2. Pour unstrained into a Collins glass or mug and top up with ginger beer.\n3. Garnish with a mint sprig and an orange slice if desired.',
    ingredients: [
      { name: 'Cognac', quantity: '30', unit: 'ml' },
      { name: 'Gin', quantity: '30', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' },
      { name: 'Ginger Beer', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 85,
    name: 'Tipperary',
    description: 'An Irish cocktail that combines whiskey with sweet vermouth and green Chartreuse. This balanced drink offers a complex mix of herbal and sweet flavors.',
    emoji: '☘️',
    image_url: require('../../assets/icons/tipperary.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice.\n2. Stir well and strain into a chilled martini glass.\n3. Garnish with a slice of orange.',
    ingredients: [
      { name: 'Irish Whiskey', quantity: '50', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '25', unit: 'ml' },
      { name: 'Green Chartreuse', quantity: '15', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 86,
    name: 'Tommy\'s Margarita',
    description: 'A simplified version of the classic Margarita that replaces triple sec with agave syrup. Created by Julio Bermejo in San Francisco, it highlights the tequila flavor.',
    emoji: '🍹',
    image_url: require('../../assets/icons/tommy-s-margarita.png'),
    is_alcoholic: true,
    base_spirit: 'Tequila',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a cocktail shaker and shake well with ice.\n2. Strain into a chilled rocks glass filled with ice.\n3. Garnish with a lime slice.',
    ingredients: [
      { name: 'Tequila', quantity: '60', unit: 'ml' },
      { name: 'Lime Juice', quantity: '30', unit: 'ml' },
      { name: 'Agave Syrup', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 87,
    name: 'Trinidad Sour',
    description: 'A bold and unique cocktail that uses Angostura bitters as the base spirit. This intense drink combines bitters with orgeat and lemon juice for a complex flavor profile.',
    emoji: '🇹🇹',
    image_url: require('../../assets/icons/trinidad-sour.png'),
    is_alcoholic: true,
    base_spirit: 'Angostura Bitters',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a cocktail shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.',
    ingredients: [
      { name: 'Angostura Bitters', quantity: '45', unit: 'ml' },
      { name: 'Orgeat', quantity: '30', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Rye Whiskey', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 88,
    name: 'Yellow Bird',
    description: 'A tropical cocktail from the Caribbean that combines rum with Galliano, triple sec, and lime juice. This fruity drink is perfect for beach parties and summer gatherings.',
    emoji: '🐤',
    image_url: require('../../assets/icons/yellow-bird.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a cocktail shaker and shake well with ice.\n2. Strain into a chilled cocktail glass.\n3. Garnish with a lime wheel if desired.',
    ingredients: [
      { name: 'White Rum', quantity: '30', unit: 'ml' },
      { name: 'Galliano', quantity: '15', unit: 'ml' },
      { name: 'Triple Sec', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 89,
    name: 'Pimm\'s Cup',
    description: 'A classic British summer drink that combines Pimm\'s No. 1 with lemonade and fresh fruit. This refreshing cocktail is a staple at Wimbledon and garden parties.',
    emoji: '🍸',
    image_url: require('../../assets/icons/pimm-s-cup.png'),
    is_alcoholic: true,
    base_spirit: 'Pimms No 1',
    preparation_time: 4,
    steps: '1. Add the Pimm\'s No. 1 to a highball or Collins glass filled with ice.\n2. Top with lemonade and stir gently.\n3. Add the cucumber, sliced strawberry, orange slice and mint leaves.\n4. Garnish with a mint sprig.',
    ingredients: [
      { name: 'Pimms No 1', quantity: '50', unit: 'ml' },
      { name: 'Lemonade', quantity: '150', unit: 'ml' },
      { name: 'Cucumber', quantity: '3', unit: 'slices' },
      { name: 'Strawberry', quantity: '1', unit: 'pc' },
      { name: 'Orange', quantity: '1', unit: 'slice' },
      { name: 'Mint Leaves', quantity: '4', unit: 'leaves' }
    ]
  },
  {
    id: 90,
    name: 'Rum Punch',
    description: 'A classic Caribbean punch built on the traditional formula of one part sour, two parts sweet, three parts strong and four parts weak. Overproof rum, lime, sugar syrup and bitters make a bright, boozy refresher.',
    emoji: '🍹',
    image_url: require('../../assets/icons/rum-punch.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Shake all ingredients with ice.\n2. Strain into an ice-filled Collins glass.\n3. Garnish with a skewered orange slice and a maraschino cherry.',
    ingredients: [
      { name: 'Overproof White Rum', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Sugar Syrup', quantity: '30', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' },
      { name: 'Water', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 91,
    name: 'Gimlet',
    description: 'A timeless gin cocktail made with lime cordial. Bright, tart and slightly sweet, it has been a British favorite since the days of the Royal Navy.',
    emoji: '🍸',
    image_url: require('../../assets/icons/gimlet.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 3,
    steps: '1. Shake the gin and lime cordial with ice.\n2. Fine strain into a chilled coupe or cocktail glass.\n3. Garnish with a lime wedge.',
    ingredients: [
      { name: 'Gin', quantity: '60', unit: 'ml' },
      { name: 'Lime Cordial', quantity: '30', unit: 'ml' }
    ]
  },
  {
    id: 92,
    name: 'Screwdriver',
    description: 'A simple and popular cocktail that combines vodka with orange juice. This easy-to-make drink is perfect for brunch and casual occasions.',
    emoji: '🪛',
    image_url: require('../../assets/icons/screwdriver.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 3,
    steps: '1. Add the vodka to a highball glass filled with ice.\n2. Top with orange juice and stir gently.\n3. Garnish with an orange slice.',
    ingredients: [
      { name: 'Vodka', quantity: '50', unit: 'ml' },
      { name: 'Orange Juice', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 93,
    name: 'Virgin Mojito',
    description: 'A refreshing non-alcoholic take on the Cuban classic. Combines lime, mint, sugar, and soda water for a crisp, hydrating drink perfect for any occasion.',
    emoji: '🌿',
    image_url: require('../../assets/icons/virgin-mojito.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 5,
    steps: '1. Add the mint leaves, lime juice and sugar to a Collins glass and muddle gently.\n2. Fill the glass with ice and top with soda water.\n3. Stir gently and garnish with a mint sprig.',
    ingredients: [
      { name: 'Lime Juice', quantity: '20', unit: 'ml' },
      { name: 'Sugar', quantity: '2', unit: 'tsp' },
      { name: 'Mint Leaves', quantity: '8', unit: 'leaves' },
      { name: 'Soda Water', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 94,
    name: 'Shirley Temple',
    description: 'A sweet and fizzy mocktail traditionally made with ginger ale and a splash of grenadine, garnished with a maraschino cherry.',
    emoji: '🍒',
    image_url: require('../../assets/icons/shirley-temple.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 3,
    steps: '1. Fill a highball glass with ice.\n2. Add the grenadine and top with ginger ale.\n3. Stir gently and garnish with a maraschino cherry.',
    ingredients: [
      { name: 'Ginger Ale', quantity: '150', unit: 'ml' },
      { name: 'Grenadine', quantity: '10', unit: 'ml' },
      { name: 'Maraschino Cherry', quantity: '1', unit: 'pc' }
    ]
  },
  {
    id: 95,
    name: 'Virgin Piña Colada',
    description: 'A tropical and creamy mocktail that combines pineapple juice, coconut cream and a squeeze of lime. All the flavor of the classic without the rum.',
    emoji: '🥥',
    image_url: require('../../assets/icons/virgin-pina-colada.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 4,
    steps: '1. Add all ingredients to a blender with ice.\n2. Blend until smooth and pour into a hurricane glass.\n3. Garnish with a pineapple wedge and a cherry.',
    ingredients: [
      { name: 'Pineapple Juice', quantity: '120', unit: 'ml' },
      { name: 'Coconut Cream', quantity: '60', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 96,
    name: 'Virgin Mary',
    description: 'A savory and refreshing mocktail made with tomato juice, lemon juice, and spices. The brunch classic without the vodka.',
    emoji: '🍅',
    image_url: require('../../assets/icons/virgin-mary.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 5,
    steps: '1. Stir all ingredients gently with ice in a mixing glass.\n2. Strain into a highball glass with ice.\n3. Garnish with a celery stalk and a lemon wedge.',
    ingredients: [
      { name: 'Tomato Juice', quantity: '150', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Worcestershire Sauce', quantity: '2', unit: 'dashes' },
      { name: 'Tabasco', quantity: '1', unit: 'dash' },
      { name: 'Celery Salt', quantity: '1', unit: 'dash' },
      { name: 'Black Pepper', quantity: '1', unit: 'pinch' }
    ]
  },
  {
    id: 97,
    name: 'Arnold Palmer',
    description: 'A refreshing half-and-half blend of iced tea and lemonade. Named after the legendary golfer, it is the perfect non-alcoholic refresher.',
    emoji: '🍋',
    image_url: require('../../assets/icons/arnold-palmer.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 3,
    steps: '1. Fill a highball glass with ice.\n2. Add equal parts chilled iced tea and lemonade.\n3. Stir gently to combine.\n4. Garnish with a lemon slice.',
    ingredients: [
      { name: 'Iced Tea', quantity: '120', unit: 'ml' },
      { name: 'Lemonade', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 98,
    name: 'Seedlip & Tonic',
    description: 'A sophisticated non-alcoholic spirit serve. Seedlip Garden with tonic water and a fresh herb garnish.',
    emoji: '🌱',
    image_url: require('../../assets/icons/seedlip-tonic.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 3,
    steps: '1. Fill a highball glass with ice.\n2. Add the Seedlip Garden and top with tonic water.\n3. Stir gently and garnish with a rosemary sprig and a cucumber slice.',
    ingredients: [
      { name: 'Seedlip Garden', quantity: '50', unit: 'ml' },
      { name: 'Tonic Water', quantity: '150', unit: 'ml' }
    ]
  },
  {
    id: 99,
    name: 'Cinderella',
    description: 'A fruity and vibrant mocktail that blends orange juice, pineapple juice, lemon juice, and grenadine. A colorfully layered non-alcoholic drink.',
    emoji: '🍊',
    image_url: require('../../assets/icons/cinderella.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 4,
    steps: '1. Add all juices to a shaker with ice.\n2. Shake well until chilled.\n3. Strain into a highball glass with ice.\n4. Add a splash of grenadine for color.\n5. Garnish with an orange slice and cherry.',
    ingredients: [
      { name: 'Orange Juice', quantity: '60', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '60', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Grenadine', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 100,
    name: 'Virgin Margarita',
    description: 'A tangy and refreshing mocktail that combines lime juice, agave syrup, and orange juice, served in a salt-rimmed glass.',
    emoji: '🍹',
    image_url: require('../../assets/icons/virgin-margarita.png'),
    is_alcoholic: false,
    base_spirit: 'None',
    preparation_time: 4,
    steps: '1. Rim a rocks glass with salt.\n2. Add the lime juice, orange juice and agave syrup to a shaker with ice.\n3. Shake well and strain into the prepared glass with ice.\n4. Garnish with a lime wedge.',
    ingredients: [
      { name: 'Lime Juice', quantity: '45', unit: 'ml' },
      { name: 'Orange Juice', quantity: '60', unit: 'ml' },
      { name: 'Agave Syrup', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 101,
    name: 'Cardinale',
    description: 'A crisp, bittersweet Italian aperitif cocktail created at Harry\'s Bar in Venice. Gin and dry vermouth are lifted with a touch of Campari for a refined, ruby-red drink.',
    emoji: '🍸',
    image_url: require('../../assets/icons/cardinale.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a mixing glass with ice and stir well.\n2. Strain into a chilled cocktail glass.\n3. Garnish with a lemon zest.',
    ingredients: [
      { name: 'Gin', quantity: '40', unit: 'ml' },
      { name: 'Dry Vermouth', quantity: '20', unit: 'ml' },
      { name: 'Campari', quantity: '10', unit: 'ml' }
    ]
  },
  {
    id: 102,
    name: 'Chartreuse Swizzle',
    description: 'A vibrant modern tiki classic. Herbal green Chartreuse meets pineapple, lime and falernum over crushed ice, finished with mint and nutmeg.',
    emoji: '🌿',
    image_url: require('../../assets/icons/chartreuse-swizzle.png'),
    is_alcoholic: true,
    base_spirit: 'Green Chartreuse',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a tall glass and add pebble ice.\n2. Swizzle vigorously with a swizzle stick or bar spoon until chilled and frothy.\n3. Fill the glass with more pebble ice.\n4. Garnish with mint leaves and freshly grated nutmeg.',
    ingredients: [
      { name: 'Green Chartreuse', quantity: '45', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '30', unit: 'ml' },
      { name: 'Lime Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Falernum', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 103,
    name: 'Don\'s Special Daiquiri',
    description: 'A tropical daiquiri variation from Don the Beachcomber, blending Jamaican and Cuban rums with passion fruit, lime and honey.',
    emoji: '🌺',
    image_url: require('../../assets/icons/dons-special-daiquiri.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Blend all ingredients with crushed ice for a few seconds in a milkshake mixer or blender.\n2. Pour into a footed copa glass.\n3. Fill the glass with more crushed ice.\n4. Garnish with half a passion fruit.',
    ingredients: [
      { name: 'Gold Jamaican Rum', quantity: '30', unit: 'ml' },
      { name: 'Cuban Rum', quantity: '15', unit: 'ml' },
      { name: 'Passion Fruit Syrup', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 104,
    name: 'Garibaldi',
    description: 'A refreshing two-ingredient Italian highball pairing bitter Campari with fluffy, freshly squeezed orange juice. A beloved aperitivo and brunch drink.',
    emoji: '🍊',
    image_url: require('../../assets/icons/garibaldi.png'),
    is_alcoholic: true,
    base_spirit: 'Campari',
    preparation_time: 3,
    steps: '1. Fill a highball glass with ice.\n2. Pour in the Campari and top with freshly squeezed orange juice.\n3. Stir gently, or aerate the juice for a fluffy texture.\n4. Garnish with an orange wedge.',
    ingredients: [
      { name: 'Campari', quantity: '45', unit: 'ml' },
      { name: 'Orange Juice', quantity: '120', unit: 'ml' }
    ]
  },
  {
    id: 105,
    name: 'Gin Basil Smash',
    description: 'A herbaceous modern classic from Hamburg, Germany. Gin, lemon and sugar are shaken hard with fresh basil for a vivid green, aromatic cocktail.',
    emoji: '🌿',
    image_url: require('../../assets/icons/gin-basil-smash.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice.\n2. Shake vigorously until well chilled.\n3. Strain into a chilled cocktail glass.\n4. Garnish with a basil leaf if desired.',
    ingredients: [
      { name: 'Gin', quantity: '60', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '22.5', unit: 'ml' },
      { name: 'Basil Leaves', quantity: '10', unit: 'leaves' }
    ]
  },
  {
    id: 106,
    name: 'Grand Margarita',
    description: 'A premium take on the Margarita, sweetened with Grand Marnier and served over ice in a salt-rimmed rocks glass.',
    emoji: '🍹',
    image_url: require('../../assets/icons/grand-margarita.png'),
    is_alcoholic: true,
    base_spirit: 'Tequila',
    preparation_time: 4,
    steps: '1. Rim a rocks glass with sea salt.\n2. Add all ingredients to a shaker with ice and shake hard for 10 seconds.\n3. Strain into the prepared glass with ice.\n4. Garnish with a lime slice.',
    ingredients: [
      { name: 'Tequila', quantity: '45', unit: 'ml' },
      { name: 'Grand Marnier', quantity: '30', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 107,
    name: 'IBA Tiki',
    description: 'A complex modern tiki cocktail created for the International Bartenders Association. Aged and smoky rums, passion fruit, pineapple and lime are lifted with amaretto, Frangelico and ginger.',
    emoji: '🗿',
    image_url: require('../../assets/icons/iba-tiki.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 5,
    steps: '1. Muddle a thin slice of ginger in a cocktail shaker.\n2. Add all other ingredients and shake vigorously with ice.\n3. Strain into a chilled tiki glass filled with pebble ice.\n4. Garnish with citrus and a dehydrated pineapple slice.',
    ingredients: [
      { name: 'Aged Rum', quantity: '30', unit: 'ml' },
      { name: 'Smoky Rum', quantity: '30', unit: 'ml' },
      { name: 'Amaretto', quantity: '15', unit: 'ml' },
      { name: 'Frangelico', quantity: '5', unit: 'ml' },
      { name: 'Maraschino Liqueur', quantity: '5', unit: 'drops' },
      { name: 'Passion Fruit Puree', quantity: '30', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '90', unit: 'ml' },
      { name: 'Lime Juice', quantity: '30', unit: 'ml' },
      { name: 'Ginger', quantity: '1', unit: 'slice' }
    ]
  },
  {
    id: 108,
    name: 'John Collins',
    description: 'A tall, sparkling gin sour and the close relative of the Tom Collins. Crisp, refreshing and lightly sweet, it is a classic highball.',
    emoji: '🍋',
    image_url: require('../../assets/icons/john-collins.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 3,
    steps: '1. Pour all ingredients directly into a highball glass filled with ice.\n2. Stir gently to combine.\n3. Garnish with a lemon slice and a maraschino cherry.',
    ingredients: [
      { name: 'Gin', quantity: '45', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Soda Water', quantity: '60', unit: 'ml' }
    ]
  },
  {
    id: 109,
    name: 'Jungle Bird',
    description: 'A bittersweet tropical classic created in Kuala Lumpur in the 1970s. Blackstrap rum and Campari are balanced by pineapple, lime and demerara syrup.',
    emoji: '🦜',
    image_url: require('../../assets/icons/jungle-bird.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 4,
    steps: '1. Add all ingredients to a shaker with ice and shake well.\n2. Strain into a rocks glass filled with ice.\n3. Garnish with a pineapple wedge.',
    ingredients: [
      { name: 'Blackstrap Rum', quantity: '45', unit: 'ml' },
      { name: 'Campari', quantity: '22.5', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '45', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Demerara Syrup', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 110,
    name: 'Missionary\'s Downfall',
    description: 'A minty, frozen tropical cocktail from tiki pioneer Don the Beachcomber. White rum, peach brandy, lime, honey, mint and pineapple are blended into a refreshing slush.',
    emoji: '🍍',
    image_url: require('../../assets/icons/missionarys-downfall.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 5,
    steps: '1. Blend all ingredients with half a cup of crushed ice.\n2. Pour into a large goblet (coppa grande).\n3. Garnish with a mint sprig and a slice of pineapple.',
    ingredients: [
      { name: 'White Rum', quantity: '30', unit: 'ml' },
      { name: 'Peach Brandy', quantity: '15', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '30', unit: 'ml' },
      { name: 'Mint Leaves', quantity: '10', unit: 'leaves' },
      { name: 'Pineapple Chunks', quantity: '4', unit: 'pc' }
    ]
  },
  {
    id: 111,
    name: 'Pisco Punch',
    description: 'A historic San Francisco punch from the 19th century. Pisco is brightened with pineapple, lemon and a splash of dry white wine, with a subtle hint of clove.',
    emoji: '🍇',
    image_url: require('../../assets/icons/pisco-punch.png'),
    is_alcoholic: true,
    base_spirit: 'Pisco',
    preparation_time: 4,
    steps: '1. Gently muddle the cloves with the simple syrup.\n2. Add the pisco, pineapple juice and lemon juice, then shake vigorously with ice.\n3. Double strain into a large goblet.\n4. Top with the dry white wine and stir gently.',
    ingredients: [
      { name: 'Pisco', quantity: '60', unit: 'ml' },
      { name: 'Pineapple Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '15', unit: 'ml' },
      { name: 'Dry White Wine', quantity: '30', unit: 'ml' },
      { name: 'Cloves', quantity: '3', unit: 'pc' }
    ]
  },
  {
    id: 112,
    name: 'Porn Star Martini',
    description: 'A glamorous modern classic from London. Vanilla vodka and passion fruit are shaken into a silky, tropical martini, served with a shot of Champagne on the side.',
    emoji: '⭐',
    image_url: require('../../assets/icons/porn-star-martini.png'),
    is_alcoholic: true,
    base_spirit: 'Vodka',
    preparation_time: 5,
    steps: '1. Pour all ingredients except the Champagne into a shaker and shake well with ice.\n2. Double strain into a large chilled cocktail glass.\n3. Serve with a shot of Champagne on the side.\n4. Garnish with half a passion fruit.',
    ingredients: [
      { name: 'Vanilla Vodka', quantity: '50', unit: 'ml' },
      { name: 'Passion Fruit Liqueur', quantity: '20', unit: 'ml' },
      { name: 'Passion Fruit Puree', quantity: '50', unit: 'ml' },
      { name: 'Vanilla Sugar', quantity: '2', unit: 'tsp' },
      { name: 'Champagne', quantity: '50', unit: 'ml' }
    ]
  },
  {
    id: 113,
    name: 'Rabo-de-Galo',
    description: 'A bold Brazilian stirred cocktail whose name means "rooster\'s tail". Cachaça is paired with sweet vermouth and Cynar for a bittersweet, grown-up drink.',
    emoji: '🐓',
    image_url: require('../../assets/icons/rabo-de-galo.png'),
    is_alcoholic: true,
    base_spirit: 'Cachaca',
    preparation_time: 3,
    steps: '1. Combine all ingredients in a rocks glass.\n2. Add ice and stir briefly.\n3. Garnish with an orange twist.',
    ingredients: [
      { name: 'Cachaca', quantity: '60', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '20', unit: 'ml' },
      { name: 'Cynar', quantity: '15', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'drops' }
    ]
  },
  {
    id: 114,
    name: 'Remember the Maine',
    description: 'A spirited pre-Prohibition cocktail named after the USS Maine. Rye whiskey, sweet vermouth and cherry brandy are finished with an absinthe-rinsed glass.',
    emoji: '⚓',
    image_url: require('../../assets/icons/remember-the-maine.png'),
    is_alcoholic: true,
    base_spirit: 'Whiskey',
    preparation_time: 4,
    steps: '1. Pour the absinthe into a coupe glass and swirl to coat the inside.\n2. Discard the excess absinthe and set the glass aside.\n3. Add the remaining ingredients to a mixing glass with ice and stir until chilled.\n4. Strain into the absinthe-rinsed glass and garnish with lemon zest.',
    ingredients: [
      { name: 'Rye Whiskey', quantity: '60', unit: 'ml' },
      { name: 'Sweet Vermouth', quantity: '22.5', unit: 'ml' },
      { name: 'Cherry Brandy', quantity: '15', unit: 'ml' },
      { name: 'Absinthe', quantity: '7.5', unit: 'ml' }
    ]
  },
  {
    id: 115,
    name: 'Sherry Cobbler',
    description: 'A refreshing 19th-century American cobbler. Two styles of sherry are shaken with citrus and sugar, then poured over crushed ice with fresh berries.',
    emoji: '🍓',
    image_url: require('../../assets/icons/sherry-cobbler.png'),
    is_alcoholic: true,
    base_spirit: 'Sherry',
    preparation_time: 5,
    steps: '1. Combine the sherries, sugar and 2 quarter wheels each of orange and lemon in a shaker with ice and shake briskly.\n2. Strain into a julep cup filled with crushed ice.\n3. Garnish with fresh berries and orange and lemon slices.\n4. Serve with straws.',
    ingredients: [
      { name: 'Amontillado Sherry', quantity: '45', unit: 'ml' },
      { name: 'Palo Cortado Sherry', quantity: '45', unit: 'ml' },
      { name: 'Sugar', quantity: '1', unit: 'tsp' },
      { name: 'Orange', quantity: '2', unit: 'slices' },
      { name: 'Lemon', quantity: '2', unit: 'slices' }
    ]
  },
  {
    id: 116,
    name: 'South Side',
    description: 'A crisp, minty gin sour with roots in Prohibition-era Chicago. London dry gin and lemon are lifted with fresh mint and an optional touch of egg white.',
    emoji: '🌿',
    image_url: require('../../assets/icons/south-side.png'),
    is_alcoholic: true,
    base_spirit: 'Gin',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a cocktail shaker and shake well with ice (if using egg white, shake vigorously).\n2. Double strain into a chilled cocktail glass.\n3. Garnish with a mint sprig.',
    ingredients: [
      { name: 'Gin', quantity: '60', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '30', unit: 'ml' },
      { name: 'Simple Syrup', quantity: '15', unit: 'ml' },
      { name: 'Mint Leaves', quantity: '6', unit: 'leaves' },
      { name: 'Egg White', quantity: '15', unit: 'ml' }
    ]
  },
  {
    id: 117,
    name: 'Three Dots and a Dash',
    description: 'A legendary tiki cocktail created by Don the Beachcomber during World War II. Martinique rhum, aged rum and warm spices are brightened with citrus and honey.',
    emoji: '🍹',
    image_url: require('../../assets/icons/three-dots-and-a-dash.png'),
    is_alcoholic: true,
    base_spirit: 'Rum',
    preparation_time: 5,
    steps: '1. Pour all ingredients into a blender with about 350 ml of crushed ice.\n2. Flash blend and pour into a footed copa glass.\n3. Fill the glass with more crushed ice.\n4. Garnish with three maraschino cherries and a pineapple chunk.',
    ingredients: [
      { name: 'Rhum Agricole', quantity: '45', unit: 'ml' },
      { name: 'Aged Rum', quantity: '15', unit: 'ml' },
      { name: 'Falernum', quantity: '7.5', unit: 'ml' },
      { name: 'Allspice Dram', quantity: '7.5', unit: 'ml' },
      { name: 'Lime Juice', quantity: '15', unit: 'ml' },
      { name: 'Orange Juice', quantity: '15', unit: 'ml' },
      { name: 'Honey Syrup', quantity: '15', unit: 'ml' },
      { name: 'Angostura Bitters', quantity: '2', unit: 'dashes' }
    ]
  },
  {
    id: 118,
    name: 'Ve.N.To',
    description: 'An elegant modern Italian sour from Venice. Smooth white grappa is shaken with lemon, chamomile honey and a delicate floral cordial.',
    emoji: '🍋',
    image_url: require('../../assets/icons/ven-to.png'),
    is_alcoholic: true,
    base_spirit: 'Grappa',
    preparation_time: 4,
    steps: '1. Pour all ingredients into a shaker.\n2. Shake vigorously with ice.\n3. Strain into a chilled small tumbler glass filled with ice.\n4. Garnish with lemon zest and white grapes.',
    ingredients: [
      { name: 'Grappa', quantity: '45', unit: 'ml' },
      { name: 'Lemon Juice', quantity: '22.5', unit: 'ml' },
      { name: 'Chamomile Honey Syrup', quantity: '15', unit: 'ml' },
      { name: 'Chamomile Cordial', quantity: '15', unit: 'ml' },
      { name: 'Egg White', quantity: '15', unit: 'ml' }
    ]
  },
];

export default COCKTAILS;
