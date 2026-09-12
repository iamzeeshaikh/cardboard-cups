/**
 * Quote configurator option sets, keyed by category slug.
 *
 * NO PRICING here, by design: every product page already shows the site-wide
 * "Starting from $0.30" figure and a second computed price would contradict it.
 * The configurator only assembles a specification and sends it as an inquiry
 * through the existing /api/quote/ endpoint.
 */

export type Option = { value: string; label: string; hint?: string };
export type Step = { key: string; title: string; question: string; options: Option[] };

const NOT_SURE: Option = { value: 'Not sure - please advise', label: 'Not sure', hint: 'We will recommend one on the quote' };

const DRINK_SIZES: Option[] = [
  { value: '4 oz', label: '4 oz', hint: 'Espresso, samples' },
  { value: '8 oz', label: '8 oz', hint: 'Small coffee, tea' },
  { value: '12 oz', label: '12 oz', hint: 'Latte, regular drip' },
  { value: '16 oz', label: '16 oz', hint: 'Large hot or cold' },
  { value: '20 oz', label: '20 oz', hint: 'Extra large, shakes' },
  { value: 'Mixed sizes', label: 'Mixed sizes', hint: 'Tell us the split in the message' },
];

const DRINK_WALL: Option[] = [
  { value: 'Single wall', label: 'Single wall', hint: 'Lowest cost, add a sleeve for hot drinks' },
  { value: 'Double wall', label: 'Double wall', hint: 'Insulated, no sleeve needed' },
  { value: 'Ripple wall', label: 'Ripple wall', hint: 'Corrugated grip, most insulation' },
  NOT_SURE,
];

const LINING: Option[] = [
  { value: 'PE lining', label: 'PE lining', hint: 'Standard barrier, longest hold' },
  { value: 'Aqueous coating', label: 'Aqueous coating', hint: 'Reduced plastic content' },
  { value: 'PLA lining', label: 'PLA lining', hint: 'Compostable in industrial facilities' },
  NOT_SURE,
];

const PRINTING: Option[] = [
  { value: 'Plain, no print', label: 'Plain stock', hint: 'White or kraft, no artwork' },
  { value: 'Logo, one or two colors', label: 'Logo print', hint: 'Spot-color logo or text' },
  { value: 'Full-color artwork', label: 'Full-color', hint: 'Pattern or full wrap' },
  { value: 'Need design help', label: 'Design help', hint: 'We prepare artwork from your brand' },
];

const BOARD: Option[] = [
  { value: 'White board', label: 'White', hint: 'True brand colors' },
  { value: 'Kraft board', label: 'Kraft', hint: 'Natural brown look' },
  { value: 'Colored or black board', label: 'Colored / black', hint: 'Solid flood color' },
  NOT_SURE,
];

const QUANTITY: Option[] = [
  { value: '100 - 250', label: '100 – 250' },
  { value: '250 - 500', label: '250 – 500' },
  { value: '500 - 1,000', label: '500 – 1,000' },
  { value: '1,000 - 5,000', label: '1,000 – 5,000' },
  { value: '5,000 - 10,000', label: '5,000 – 10,000' },
  { value: '10,000+', label: '10,000+' },
];

const drinkSteps = (sizes: Option[] = DRINK_SIZES): Step[] => [
  { key: 'size', title: 'Size', question: 'Which size do you need?', options: sizes },
  { key: 'wall', title: 'Wall', question: 'Which wall construction?', options: DRINK_WALL },
  { key: 'lining', title: 'Lining', question: 'Which lining suits your waste stream?', options: LINING },
  { key: 'printing', title: 'Printing', question: 'Plain or printed?', options: PRINTING },
  { key: 'board', title: 'Board', question: 'Which board color?', options: BOARD },
  { key: 'quantity', title: 'Quantity', question: 'How many units per order?', options: QUANTITY },
];

export const STEPS_BY_CATEGORY: Record<string, Step[]> = {
  'cup-types': drinkSteps(),
  'cup-sizes': drinkSteps(),
  'custom-printed-cups': drinkSteps(),
  'food-cups': [
    {
      key: 'size', title: 'Size', question: 'Which size do you need?',
      options: [
        { value: '1 - 2 oz', label: '1 – 2 oz', hint: 'Sauces, samples' },
        { value: '3 - 5 oz', label: '3 – 5 oz', hint: 'Sides, desserts' },
        { value: '8 oz', label: '8 oz', hint: 'Parfaits, scoops' },
        { value: '12 - 16 oz', label: '12 – 16 oz', hint: 'Snacks, pints' },
        { value: '24 - 32 oz', label: '24 – 32 oz', hint: 'Popcorn, sharing' },
        { value: 'Mixed sizes', label: 'Mixed sizes' },
      ],
    },
    {
      key: 'lids', title: 'Lids', question: 'Do you need lids?',
      options: [
        { value: 'Flat lids', label: 'Flat lids', hint: 'Low profile, stacks' },
        { value: 'Dome lids', label: 'Dome lids', hint: 'Room for toppings' },
        { value: 'No lids', label: 'No lids', hint: 'Open service' },
        NOT_SURE,
      ],
    },
    { key: 'lining', title: 'Lining', question: 'Which grease barrier?', options: LINING },
    { key: 'printing', title: 'Printing', question: 'Plain or printed?', options: PRINTING },
    { key: 'board', title: 'Board', question: 'Which board color?', options: BOARD },
    { key: 'quantity', title: 'Quantity', question: 'How many units per order?', options: QUANTITY },
  ],
  'baking-cups': [
    {
      key: 'size', title: 'Size', question: 'Which size do you need?',
      options: [
        { value: 'Mini', label: 'Mini', hint: 'Two-bite, petits fours' },
        { value: 'Standard', label: 'Standard', hint: 'Regular muffin or cupcake' },
        { value: 'Large / jumbo', label: 'Large / jumbo', hint: 'Bakery size' },
        { value: 'Loaf or square', label: 'Loaf / square', hint: 'Brownies, mini loaves' },
        { value: 'Mixed sizes', label: 'Mixed sizes' },
      ],
    },
    {
      key: 'wall', title: 'Style', question: 'Which wall style?',
      options: [
        { value: 'Fluted wall', label: 'Fluted', hint: 'Classic pleated edge' },
        { value: 'Smooth wall', label: 'Smooth', hint: 'Clean cylinder, flat print face' },
        NOT_SURE,
      ],
    },
    { key: 'printing', title: 'Printing', question: 'Plain or printed?', options: PRINTING },
    { key: 'board', title: 'Board', question: 'Which board color?', options: BOARD },
    { key: 'quantity', title: 'Quantity', question: 'How many units per order?', options: QUANTITY },
  ],
  'cup-sleeves': [
    {
      key: 'size', title: 'Fits', question: 'Which cups does it need to fit?',
      options: [
        { value: '8 oz cups (80 mm rim)', label: '8 oz cups', hint: '80 mm rim' },
        { value: '12 - 20 oz cups (90 mm rim)', label: '12 – 20 oz cups', hint: '90 mm rim' },
        { value: '4 oz cups (62 mm rim)', label: '4 oz cups', hint: '62 mm rim' },
        { value: 'Mixed cup sizes', label: 'Mixed sizes' },
        NOT_SURE,
      ],
    },
    {
      key: 'style', title: 'Style', question: 'Which style?',
      options: [
        { value: 'Corrugated wrap sleeve', label: 'Wrap sleeve', hint: 'Glued ring, corrugated' },
        { value: 'Die-cut or interlock sleeve', label: 'Die-cut / interlock', hint: 'Custom shape, no glue' },
        { value: 'Sip-through lid', label: 'Sip lid', hint: 'Hot drinks on the move' },
        { value: 'Flat or dome lid', label: 'Flat / dome lid', hint: 'Delivery, toppings' },
        { value: '2 or 4 cup carrier', label: 'Cup carrier', hint: '2 or 4 cups' },
      ],
    },
    { key: 'printing', title: 'Printing', question: 'Plain or printed?', options: PRINTING },
    { key: 'board', title: 'Board', question: 'Which board color?', options: BOARD },
    { key: 'quantity', title: 'Quantity', question: 'How many units per order?', options: QUANTITY },
  ],
};

export const stepsFor = (category: string): Step[] => STEPS_BY_CATEGORY[category] ?? drinkSteps();
