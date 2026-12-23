export const colors = {
  primary: '#15803D',
  primaryDark: '#0F5F2D',
  primaryLight: '#1B9A4A',
  primarySoft: '#CBE8D3',
  background: '#F7F8F3',
  surface: '#FFFFFF',
  dark: '#14281D',
  textPrimary: '#14281D',
  textSecondary: '#4F6156',
  textOnDark: '#A9BBAF',
  dotInactive: '#CFD8D0',
  error: '#DC2626',
  favorite: '#E11D48',
  border: '#D5DDD6',
  chipBorder: '#E3E8E1',
  placeholder: '#8A978E',
  overlay: 'rgba(255, 255, 255, 0.2)',
};

// Pastel backgrounds behind the plant illustrations (used in turn).
export const tileColors = [
  '#FFF3CC',
  '#FDE4E4',
  '#E4F3E8',
  '#E6EEF9',
  '#F1E9FB',
  '#FFE8D6',
];

// Tints of the Profile menu rows (background of the icon tile + icon colour).
export const menuTints = [
  { background: '#E4F3E8', icon: '#15803D' },
  { background: '#E6EEF9', icon: '#2563EB' },
  { background: '#FFF3CC', icon: '#B45309' },
  { background: '#FDE4E4', icon: '#E11D48' },
  { background: '#F1E9FB', icon: '#7C3AED' },
];

// Tints of the small information cards and notices.
export const infoTints = {
  blue: { background: '#E6EEF9', icon: '#2563EB' },
  yellow: { background: '#FFF3CC', icon: '#B45309' },
  green: { background: '#E4F3E8', icon: '#15803D' },
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 12, md: 16, lg: 24, xl: 28, pill: 999 };

export const fontSize = {
  caption: 12,
  small: 14,
  body: 16,
  large: 18,
  heading: 20,
  banner: 22,
  title: 32,
};

export const shadow = {
  card: {
    shadowColor: '#14281D',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  floating: {
    shadowColor: '#14281D',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
};

export const layout = {
  tabBarHeight: 68,
  // Empty space kept at the bottom of a scrolling page, so that the
  // last element is not hidden behind the floating tab bar.
  tabBarSpace: 120,
};
