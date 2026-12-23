import { CARE_PROFILES, GENERAL } from '../data/careGuides';

// Finds the care profile whose keyword appears in the plant name.
export function guideFor(name) {
  const text = (name || '').toLowerCase();
  const found = CARE_PROFILES.find((profile) =>
    profile.keywords.some((keyword) => text.includes(keyword)),
  );
  return found || GENERAL;
}

// The facts shown as rows on the Care guide screen.
export function careFacts(guide) {
  return [
    { id: 'light', icon: 'sunny-outline', label: 'Light', value: guide.light },
    { id: 'water', icon: 'water-outline', label: 'Water', value: guide.water },
    { id: 'soil', icon: 'layers-outline', label: 'Soil', value: guide.soil },
    {
      id: 'humidity',
      icon: 'cloud-outline',
      label: 'Humidity',
      value: guide.humidity,
    },
  ];
}
