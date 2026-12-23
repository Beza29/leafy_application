export const ONBOARDING_SLIDES = [
  {
    id: 1,
    title: 'Bring nature\ninto your home',
    description:
      'Discover hand-picked indoor and outdoor plants that fit your space and your style.',
    image: require('../assets/images/onboarding-1.png'),
  },
  {
    id: 2,
    title: 'Plant care,\nmade simple',
    description:
      'Get friendly reminders for watering and light so every plant you own thrives.',
    image: require('../assets/images/onboarding-2.png'),
    tags: [
      {
        icon: 'water-outline',
        title: 'Water me',
        subtitle: 'Tomorrow, 8:00',
        tint: 'blue',
        position: { top: '8%', left: 0 },
      },
      {
        icon: 'sunny-outline',
        title: 'Bright light',
        subtitle: '4\u20136 hours a day',
        tint: 'yellow',
        position: { bottom: '18%', right: 0 },
      },
    ],
  },
  {
    id: 3,
    title: 'Delivered fresh\nto your door',
    description:
      'Carefully packed, ready to grow. Order in a few taps and let us do the rest.',
    image: require('../assets/images/onboarding-3.png'),
    tags: [
      {
        icon: 'cube-outline',
        title: 'Order on its way',
        subtitle: 'Arrives in 2 days',
        tint: 'green',
        position: { top: '8%', left: '4%' },
      },
    ],
  },
];
