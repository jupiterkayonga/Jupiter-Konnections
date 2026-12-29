// Intentional reading paths: a guide, its journey, or closely related work.
export const relatedArticles: Record<string, string[]> = {
  'forty-eight-hours-in-kathmandu': ['rajasthan-travel', 'festivals-from-india-my-journey-in-traditions-and-celebrations', 'kumbh-mela'],
  'forty-eight-hours-in-egypt': ['the-wonders-of-the-world-a-journey-of-wonder-and-discovery'],
  'climbing-mount-kilimanjaro': ['kilimanjaro-full-moon-climb', 'the-ultimate-zanzibar-travel-guide', 'travel-to-zanzibar'],
  'kilimanjaro-full-moon-climb': ['climbing-mount-kilimanjaro', 'travel-to-zanzibar', 'the-ultimate-zanzibar-travel-guide'],
  'the-ultimate-zanzibar-travel-guide': ['travel-to-zanzibar', 'kilimanjaro-full-moon-climb', 'climbing-mount-kilimanjaro'],
  'travel-to-zanzibar': ['the-ultimate-zanzibar-travel-guide', 'kilimanjaro-full-moon-climb', 'climbing-mount-kilimanjaro'],
  'kumbh-mela': ['festivals-from-india-my-journey-in-traditions-and-celebrations', 'rajasthan-travel', '10-things-to-do-in-jaipur', 'quarantine-diaries'],
  'festivals-from-india-my-journey-in-traditions-and-celebrations': ['kumbh-mela', 'rajasthan-travel', '10-things-to-do-in-jaipur', 'quarantine-diaries'],
  'rajasthan-travel': ['the-wonders-of-the-world-a-journey-of-wonder-and-discovery', '10-things-to-do-in-jaipur', 'festivals-from-india-my-journey-in-traditions-and-celebrations', 'kumbh-mela', 'quarantine-diaries'],
  '10-things-to-do-in-jaipur': ['rajasthan-travel', 'festivals-from-india-my-journey-in-traditions-and-celebrations', 'kumbh-mela', 'quarantine-diaries'],
  'todo-bien-en-habana': ['eight-days-in-cuba'],
  'eight-days-in-cuba': ['todo-bien-en-habana'],
  'portfolio/autumn-detours': ['portfolio/almendrones'],
  'portfolio/almendrones': ['portfolio/cuban-sports'],
  'portfolio/cuban-sports': ['portfolio/almendrones'],
  'portfolio/faces-of-india': ['portfolio/experiencing-holi', 'kumbh-mela'],
  'portfolio/experiencing-holi': ['portfolio/faces-of-india', 'kumbh-mela'],
  'travel-to-antarctica': ['from-rwanda-to-antarctica'],
  'from-rwanda-to-antarctica': ['travel-to-antarctica'],
  'iceland-roadtrip-top-camping-and-adventure-routes': ['travel-to-antarctica', 'the-wonders-of-the-world-a-journey-of-wonder-and-discovery'],
  'cambodia-angkor-wat': ['the-wonders-of-the-world-a-journey-of-wonder-and-discovery', 'forty-eight-hours-in-egypt'],
  'the-wonders-of-the-world-a-journey-of-wonder-and-discovery': ['cambodia-angkor-wat', 'rajasthan-travel', 'forty-eight-hours-in-egypt', '10-things-to-do-in-jaipur', 'iceland-roadtrip-top-camping-and-adventure-routes'],
  'the-art-of-taking-the-detour': ['iceland-roadtrip-top-camping-and-adventure-routes', 'todo-bien-en-habana'],
  'quarantine-diaries': ['10-things-to-do-in-jaipur', 'rajasthan-travel', 'festivals-from-india-my-journey-in-traditions-and-celebrations', 'kumbh-mela', 'from-rwanda-to-antarctica'],
};

// Cross-format connections appear as clearly labelled text links, separate from cards.
export const companionArticles: Record<string, string[]> = {
  'quarantine-diaries': ['portfolio/faces-of-india', 'portfolio/experiencing-holi'],
  'the-art-of-taking-the-detour': ['portfolio/autumn-detours'],
  'portfolio/autumn-detours': ['the-art-of-taking-the-detour'],
  'portfolio/faces-of-india': ['festivals-from-india-my-journey-in-traditions-and-celebrations', 'quarantine-diaries'],
  'portfolio/experiencing-holi': ['festivals-from-india-my-journey-in-traditions-and-celebrations', 'quarantine-diaries'],
  'festivals-from-india-my-journey-in-traditions-and-celebrations': ['portfolio/experiencing-holi', 'portfolio/faces-of-india'],
  'kumbh-mela': ['portfolio/faces-of-india'],
};
