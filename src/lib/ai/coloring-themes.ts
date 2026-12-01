/**
 * 100+ Modular Coloring Book Worlds, Characters, Professions & Object Nodes
 * Designed for bold-line children's coloring books (Ages 3-5, 4-8, 9-12).
 */

export interface ThemeWorld {
  id: string;
  label: string;
  emoji: string;
  tagline: string;
  subjects: string[];
  objectNodes: string[];
}

export const COLORING_WORLDS: ThemeWorld[] = [
  {
    id: "professions",
    label: "Professions & Everyday Heroes",
    emoji: "👩‍⚕️",
    tagline: "Doctors, pilots, teachers, mechanics, firefighters, chefs & their tools",
    subjects: [
      "Friendly Doctor",
      "Airline Pilot",
      "Kind School Teacher",
      "Car Mechanic",
      "Brave Firefighter",
      "Happy Chef & Baker",
      "Space Astronaut",
      "Animal Veterinarian",
      "Friendly Police Officer",
      "Hardworking Builder"
    ],
    objectNodes: [
      "Stethoscope",
      "Medicine Bag",
      "Airplane Cockpit",
      "Chalkboard & Apples",
      "Wrench & Toolbox",
      "Race Car Lift",
      "Fire Truck & Hose",
      "Chef Hat & Whisk",
      "Space Helmet & Rocket",
      "Hard Hat & Hammer",
      "Clipboard & Books",
      "Ambulance"
    ]
  },
  {
    id: "home-kitchen",
    label: "At Home & Kitchen Life",
    emoji: "🧁",
    tagline: "Mum & Dad in the kitchen, baking, cozy family rooms & garden helpers",
    subjects: [
      "Mum Baking in the Kitchen",
      "Dad Cooking Breakfast",
      "Little Helper Making Cupcakes",
      "Family Backyard Picnic",
      "Cozy Storytime Bedroom",
      "Watering the Home Garden",
      "Bubble Bath Fun",
      "Setting the Dinner Table"
    ],
    objectNodes: [
      "Mixing Bowl & Whisk",
      "Rolling Pin & Dough",
      "Cupcakes & Frosting",
      "Warm Oven & Apron",
      "Pots, Pans & Ladle",
      "Teapot & Teacups",
      "Fresh Fruit Basket",
      "Watering Can & Flowers",
      "Picnic Blanket & Sandwiches",
      "Rubber Duck & Bubbles",
      "Toaster & Pancakes",
      "Cookie Jar"
    ]
  },
  {
    id: "forest-animals",
    label: "Forest & Woodland Family",
    emoji: "🐻",
    tagline: "Biby Bear, Leo Lion, Luna Bunny, Hazel Hedgehog, owls, foxes & forest friends",
    subjects: [
      "Biby the Friendly Bear Cub",
      "Luna the Fluffy Bunny",
      "Hazel the Cute Hedgehog",
      "Oliver the Wise Owl",
      "Playful Baby Fox",
      "Gentle Woodland Deer",
      "Busy Little Squirrel",
      "Smiling Raccoon"
    ],
    objectNodes: [
      "Honey Pot",
      "Giant Mushrooms",
      "Pine Trees",
      "Picnic Basket",
      "Acorns & Pinecones",
      "Cozy Log Cabin",
      "Campfire & Marshmallows",
      "Wildflowers",
      "Wooden Bridge",
      "Berry Bushes",
      "Smiling Sun",
      "Hollow Treehouse"
    ]
  },
  {
    id: "ocean-animals",
    label: "Ocean & Water Family",
    emoji: "🐳",
    tagline: "Dolphins, friendly whales, octopuses, sea turtles & coral reef friends",
    subjects: [
      "Happy Baby Whale",
      "Jumping Dolphin",
      "Smiling Octopus",
      "Gentle Sea Turtle",
      "Cute Clownfish",
      "Playful Seahorse",
      "Cheerful Beach Crab",
      "Friendly Penguin"
    ],
    objectNodes: [
      "Coral Reef",
      "Floating Bubbles",
      "Sunken Treasure Chest",
      "Seashells & Starfish",
      "Yellow Submarine",
      "Wavy Seaweed",
      "Sandcastle & Bucket",
      "Sailboat",
      "Anchor",
      "Lighthouse"
    ]
  },
  {
    id: "sky-air",
    label: "Sky & Air Creatures",
    emoji: "🦋",
    tagline: "Butterflies, eagles, parrots, bumblebees, ladybugs & floating clouds",
    subjects: [
      "Giant Monarch Butterfly",
      "Busy Bumblebee",
      "Colorful Tropical Parrot",
      "Soaring Baby Eagle",
      "Cute Garden Ladybug",
      "Dancing Dragonfly",
      "Singing Bluebird",
      "Happy Toucan"
    ],
    objectNodes: [
      "Fluffy Clouds",
      "Big Rainbow",
      "Smiling Sun",
      "Hot Air Balloon",
      "Blooming Sunflowers",
      "Cozy Bird Nest",
      "Flying Kite",
      "Crescent Moon & Stars",
      "Honeycomb",
      "Tree Branch"
    ]
  },
  {
    id: "farm-barnyard",
    label: "Farm & Barnyard Family",
    emoji: "🚜",
    tagline: "Cows, piglets, tractors, red barns, horses, sheep & orchard harvests",
    subjects: [
      "Spotted Dairy Cow",
      "Happy Little Piglet",
      "Fluffy White Sheep",
      "Friendly Farm Horse",
      "Clucking Hen & Chicks",
      "Cute Farm Puppy",
      "Smiling Duckling",
      "Busy Farmer"
    ],
    objectNodes: [
      "Big Red Barn",
      "Farm Tractor",
      "Hay Bales",
      "Picket Fence",
      "Apple Orchard Tree",
      "Milk Pail",
      "Wheelbarrow & Carrots",
      "Windmill",
      "Scarecrow",
      "Duck Pond"
    ]
  },
  {
    id: "vehicles",
    label: "Vehicles & Things That Go",
    emoji: "🚗",
    tagline: "Race cars, monster trucks, trains, excavators, airplanes & rockets",
    subjects: [
      "Speedy Race Car",
      "Giant Monster Truck",
      "Chugging Steam Train",
      "Construction Excavator",
      "Jumbo Passenger Airplane",
      "Blasting Space Rocket",
      "Yellow School Bus",
      "Rescue Helicopter"
    ],
    objectNodes: [
      "Mechanic Garage",
      "Checkered Flag",
      "Traffic Light",
      "Train Tracks & Bridge",
      "Construction Cones",
      "Crane & Dump Truck",
      "Runway & Clouds",
      "Road Signs",
      "Gas Pump",
      "Wrench & Tires"
    ]
  },
  {
    id: "dinosaurs",
    label: "Dinosaurs & Prehistoric",
    emoji: "🦕",
    tagline: "Friendly T-Rex, Triceratops, Stegosaurus, baby dinos & volcanoes",
    subjects: [
      "Smiling Baby T-Rex",
      "Gentle Long-Neck Brontosaurus",
      "Playful Triceratops",
      "Spiky Stegosaurus",
      "Hatching Baby Dino",
      "Flying Pterodactyl"
    ],
    objectNodes: [
      "Bubbling Volcano",
      "Giant Palm Trees",
      "Spotted Dino Eggs",
      "Huge Footprints",
      "Prehistoric Ferns",
      "Winding River",
      "Puffy Clouds",
      "Big Rocks"
    ]
  },
  {
    id: "fantasy-magic",
    label: "Magical & Fantasy Worlds",
    emoji: "🦄",
    tagline: "Unicorns, friendly dragons, fairy castles, mermaids & space robots",
    subjects: [
      "Sparkling Baby Unicorn",
      "Friendly Baby Dragon",
      "Kind Fairy Princess",
      "Smiling Little Mermaid",
      "Sparky Toy Robot",
      "Cheerful Kid Pirate"
    ],
    objectNodes: [
      "Fairytale Castle",
      "Starry Magic Wand",
      "Rainbow Bridge",
      "Treasure Map & Chest",
      "Floating Stars",
      "Crystal Crown",
      "Rocket Boots & Gears",
      "Pirate Ship"
    ]
  },
  {
    id: "seasons-food",
    label: "Seasons, Food & Fun",
    emoji: "🍦",
    tagline: "Spring flowers, summer beach, winter snowmen, cupcakes & sweet treats",
    subjects: [
      "Happy Winter Snowman",
      "Smiling Ice Cream Cone",
      "Giant Birthday Cake",
      "Autumn Pumpkin Patch",
      "Summer Beach Castle",
      "Spring Flower Basket"
    ],
    objectNodes: [
      "Balloons & Confetti",
      "Snowflakes & Mittens",
      "Beach Ball & Umbrella",
      "Smiling Sun",
      "Strawberries & Cherries",
      "Gift Boxes",
      "Fall Leaves",
      "Watering Can"
    ]
  }
];

export const LINE_STYLES = [
  {
    id: "chunky-toddler",
    name: "🖍️ Extra-Thick Chunky",
    ageHint: "Best for Ages 3–5",
    desc: "Huge bold strokes, giant simple shapes, zero clutter"
  },
  {
    id: "bold-pixie",
    name: "✨ Bold Pixie Storybook",
    ageHint: "Best for Ages 4–8",
    desc: "Thick clean outlines, adorable large eyes, wide coloring spaces"
  },
  {
    id: "crisp-ink",
    name: "🖊️ Crisp Classic Ink",
    ageHint: "Best for Ages 9–12",
    desc: "Clean pure black ink outlines with fun themed scene props"
  }
] as const;

export type LineStyleId = typeof LINE_STYLES[number]["id"];
