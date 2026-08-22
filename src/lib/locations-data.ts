export type Location = {
  slug: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  badge?: string;
  isComingSoon?: boolean;
};

export const LOCATIONS: Location[] = [
  {
    slug: "model-colony",
    name: "Model Colony",
    badge: "Main Branch",
    address: "Plot 14-A, Main Jinnah Avenue, Model Colony, Karachi",
    phone: "(021) 3456-7890",
    hours: "Mon–Sun, 12pm till 2am",
    isComingSoon: false,
  },
  {
    slug: "karsaz",
    name: "Karsaz",
    address: "Habib Ibrahim Rehmatullah Road, Karsaz, Karachi",
    phone: "(021) 3456-7891",
    hours: "Mon–Sun, 12pm till 2am",
    isComingSoon: false,
  },
  {
    slug: "stadium-road",
    name: "Stadium Road",
    badge: "About to Launch",
    address: "Opposite National Stadium, Stadium Road, Karachi",
    phone: "Coming Soon",
    hours: "Opening Soon — Stay Tuned!",
    isComingSoon: true,
  },
];

export function locationBySlug(slug: string): Location | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
