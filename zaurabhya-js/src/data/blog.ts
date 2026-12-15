import type { BlogLanguageCode, BlogTranslation } from "@/data/blog-languages";
import { KERALA_PADDY_TRANSLATIONS } from "@/data/blog-translations/kerala-paddy";

/** A paragraph, or `{ heading }` to start a new section. */
export type BlogBlock = string | { heading: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Cover photo shown on the listing card and post header. */
  coverImage: string | null;
  /** Describes the cover photo for screen readers; falls back to the title. */
  coverAlt?: string;
  /** ISO date, e.g. "2026-07-20". */
  date: string;
  /** Optional video shown after the cover photo. Loads only when played. */
  video?: { src: string; poster?: string; caption: string };
  /** One entry per paragraph, or `{ heading }` to start a new section. */
  content: BlogBlock[];
  /** Extra search keywords for this post. */
  keywords?: string[];
  /** Translations, each served at /blog/[slug]/[language code]. */
  translations?: Partial<Record<BlogLanguageCode, BlogTranslation>>;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "kerala-paddy-farmers-drum-seeder-drone-technology",
    title: "Drum Seeders, Drones and the Courage to Change: The Real Struggle of Kerala's Paddy Farmers",
    excerpt:
      "A fixed paddy price, rising costs and the highest farm wages in India are squeezing Kerala's rice farmers. Some are taking the risk with drum seeders and drones. This is for them.",
    coverImage: "/blog/paddy-farming-technology/drum-seeded-paddy-field.jpg",
    coverAlt:
      "Young paddy growing in straight drum-seeded rows in a Kerala field, with coconut palms on the horizon",
    date: "2026-12-15",
    video: {
      src: "/blog/paddy-farming-technology/field-video.mp4",
      poster: "/blog/paddy-farming-technology/drum-seeded-paddy-field.jpg",
      caption: "From our paddy field in Kerala.",
    },
    keywords: [
      "Kerala paddy farming",
      "drum seeder paddy",
      "agricultural drone Kerala",
      "drone spraying paddy",
      "farm labour cost Kerala",
      "paddy procurement price Kerala",
      "farm mechanisation Kerala",
    ],
    translations: KERALA_PADDY_TRANSLATIONS,
    content: [
      "Look at the photo above. Those straight rows of young paddy were not planted by a line of workers bent over in the mud. They were sown with a drum seeder, and the field has been sprayed with herbicide and micronutrients by a drone. It is a healthy, even crop, and it cost a fraction of the labour of the old way.",
      "So why do so few farmers in Kerala farm like this? The answer has very little to do with the technology itself. It has to do with money, fear, and pressure from the people around the farmer.",
      { heading: "A fixed price and rising costs" },
      "The price a paddy farmer gets is fixed by the government, around ₹31–32 a kilo at best. The farmer cannot charge more when costs go up. Everything else keeps getting more expensive: preparing the land, selecting and buying good seed, fertilisers, weed control, pest control, and even transporting workers to the field.",
      "When the selling price is capped and every cost keeps climbing, the only thing that gets squeezed is the farmer's margin. And the biggest cost of all is labour.",
      { heading: "Labour: the biggest bill on the farm" },
      "Kerala pays among the highest daily farm wages in India. That is good for workers, and nobody begrudges a fair wage. But on a crop whose price is fixed, labour hours now eat up a big part, sometimes most, of what the farmer earns.",
      "The farmer carries all the risk. If the rain fails, if pests strike, if the crop lodges before harvest, the loss is the farmer's alone. The wage bill, though, must be paid in full whatever the season brings. Many farmers have done the sums this year and decided they cannot keep farming this way.",
      { heading: "The fear of the machine" },
      "When a farmer brings in a drum seeder or a drone, the resistance usually comes from the workers. Their fear is understandable: they believe the machine will take away their labour hours and their income.",
      "But in practice the work does not disappear. It changes. Someone still has to prepare the land, manage the water, run the machines, fly the drone and harvest. What goes away is the slowest, most back-breaking work, like transplanting seedlings by hand or carrying spray tanks across a flooded field and breathing in chemicals. Machines make the work lighter and safer, not just cheaper.",
      { heading: "Forced to follow the crowd" },
      "There is another quiet problem. Many farmers are not free to farm the way they think best. They are expected to follow what everyone else in the padasekharam does, and the person who tries something new is looked at with suspicion or discouraged outright.",
      "That has to change. A farmer's land, a farmer's money and a farmer's risk should come with a farmer's choice. If a farmer is ready to try a new method, no one should stand in the way.",
      { heading: "The farmers who took the risk" },
      "A few farmers have already stepped forward. Instead of raising a nursery and transplanting by hand, they sow pre-germinated seed straight into the puddled field with a drum seeder. The seed falls in neat, evenly spaced rows, which makes weeding, spraying and harvesting easier later on. It saves days of transplanting labour and the cost of a nursery.",
      "They use drones to spray herbicides, micronutrients and plant protection. A drone covers an acre in minutes, puts the spray exactly where it is needed, uses far less water, and keeps people out of the chemical mist. Some are also trying organic methods to cut their fertiliser bill and improve the soil.",
      "The field in our photo is the result: an even, healthy crop, grown with fewer labour hours and less stress.",
      { heading: "You cannot stop technology" },
      "Every big change in farming has been resisted at first: the tractor, the power tiller, the combine harvester. Today no one would go back to ploughing with bullocks to protect those jobs. Drum seeders and drones are the next step, and they are already here.",
      "The government is on the side of the farmer who modernises. Central and State schemes offer support and subsidies for farm machinery and agricultural drones. Your local Krishi Bhavan can tell you what is available for your area.",
      { heading: "To every paddy farmer: go ahead" },
      "If you have been thinking about a drum seeder, a drone, or a new way of farming, go ahead. Do the calculation for your own field. Talk to the farmers who have already done it. Ask your Krishi Bhavan about support. Then make the decision that is right for your land, not the one that others expect of you.",
      "Kerala's paddy fields have a future, but only if the people who own them can afford to keep farming. That future belongs to the farmers who are willing to take the risk.",
    ],
  },
  {
    slug: "crimson-harvest-rakthashali-rice",
    title: "The Crimson Harvest: My 4-Month Journey with Rakthashali Rice",
    excerpt:
      "A four-month, chemical-free journey growing Rakthashali (Red Rice) in Kerala — from sowing organic seeds to a bowl of crimson rice kanji with spicy fish and coconut chammanthi.",
    coverImage: "/blog/rakthashali-rice/rakthashali-paddy-panicle.jpg",
    coverAlt:
      "A ripening panicle of Rakthashali red rice bending under the weight of its golden-brown grains in a Kerala paddy field",
    date: "2026-07-20",
    content: [
      "In a world of fast food and processed grains, there is a profound satisfaction in returning to the soil. For the past four months, I decided to step away from the digital screen and into the paddy field to grow a grain that is as much medicine as it is food: Rakthashali (Red Rice).",
      "Known historically for its health benefits—particularly its low glycemic index and high antioxidant content—this rare variety is a treasure of Kerala's agricultural heritage. Here is the story of how a handful of seeds became a nourishing meal.",
      "Step 1: Sowing the Seeds of Health",
      "The journey began with selecting high-quality, organic Rakthashali seeds. Unlike commercial farming, I focused on organic preparation. The field was readied with natural compost and cow dung, ensuring the soil was rich and chemical-free. Watching the first green shoots break through the mud felt like witnessing a small miracle.",
      "Step 2: The Four-Month Vigil",
      "Rakthashali is a hardy but delicate variety. Over the next 120 days, the process was one of patience:",
      "Water Management: Maintaining the right level of water in the patches.",
      "Natural Protection: Using traditional methods like neem-based sprays to keep pests at bay.",
      "The Transformation: By the third month, the field transformed from a vibrant green to a deep, rustic gold with hints of crimson.",
      "Step 3: Reaping the Rewards",
      "Harvesting is back-breaking work, but there is a rhythmic beauty to it. We reaped the stalks manually, tied them into sheaves, and let them dry under the Kerala sun. The sound of the grain being threshed—the \"clack-clack\" against the wooden planks—marked the end of the labor and the beginning of the feast.",
      "Step 4: From Field to Table",
      "After milling, the result was a beautiful, deep-red grain, unpolished and full of life.",
      "There is no better way to celebrate this harvest than with a bowl of Rakthashali Kanji (Rice Soup). The starch is thick and creamy, carrying an earthy aroma that store-bought rice simply cannot replicate.",
      "The Final Reward",
      "Imagine a steaming cup of this crimson rice soup, paired with a piece of pan-seared spicy fish and a side of crushed coconut sauce (Thenga Chammanthi) spiked with bird's eye chilies and shallots. The heat of the sauce perfectly complements the mild, nutty sweetness of the rice.",
      "A Note on Zaurabhya Rakthashali: This project was born out of a desire for healthy eating and personal well-being. While I am passionate about preserving these traditional grains, this specific batch of Zaurabhya Rakthashali rice is grown for home use and is not for sale.",
      "Growing your own food changes your relationship with what you eat. On this day dedicated to healthy living, I can truly say that the best medicine is grown in the earth, nurtured by hand, and shared with family.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
