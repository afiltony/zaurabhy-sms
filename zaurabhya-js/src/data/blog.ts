import type { BlogLanguageCode, BlogTranslation } from "@/data/blog-languages";
import { KERALA_PADDY_TRANSLATIONS } from "@/data/blog-translations/kerala-paddy";
import kuttanadPaddyMl from "@/data/blog-translations/kuttanad-paddy/ml";

/** A list item, optionally with its own sub-points. */
export type BlogListItem = string | { text: string; items: string[] };

/**
 * A paragraph, `{ heading }` to start a new section, `{ list }` for bullet or
 * numbered points, or `{ table }` for a small table of rows.
 */
export type BlogBlock =
  | string
  | { heading: string }
  | { list: BlogListItem[]; ordered?: boolean }
  | { table: string[][]; header?: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Search-result title; falls back to `title`. */
  seoTitle?: string;
  excerpt: string;
  /** Search-result description; falls back to `excerpt`. */
  seoDescription?: string;
  /** Byline shown next to the date. */
  author?: string;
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
    slug: "kuttanad-paddy-farmers-grow-what-you-eat",
    title: "Grow what you eat: the paradox of Kuttanad’s paddy farmers",
    seoTitle: "Why Kuttanad’s paddy farmers sell their rice at ₹31 and buy it back at ₹70",
    excerpt:
      "Kuttanad farmers sell every kilo of paddy to the government, then buy rice at the shop. Here is why, and how farmers can grow, eat and sell their own rice.",
    seoDescription:
      "Why do Kerala farmers never eat the rice they grow? Kuttanad farmers sell paddy at ₹31 and buy rice at ₹70. How to grow rice for your own family and sell the rest.",
    author: "Thomas",
    coverImage: "/blog/kuttanad-paddy/kerala-red-rice-bowl.jpg",
    coverAlt:
      "A wooden bowl heaped with Kerala red rice, a mix of red, brown and white grains, the kind of rice farmers can grow and eat at home",
    date: "2026-12-19",
    content: [
      "Every season, a Kuttanad farmer puts their own money, their own sweat and their own land into a crop of rice. They plough below sea level, fight the water, fight the pests, and bring in the harvest. Then they sell every last kilo to the government, walk to the shop, and buy rice to eat.",
      "That is the quiet paradox of Kerala’s rice bowl today. The people who grow our rice no longer eat their own rice. This post looks at why that happens, and what a farmer can do to change it, starting this season.",
      { heading: "Why Kuttanad grows Uma" },
      "Walk through Kuttanad today and almost every field you see is Uma. This red rice variety (Mo 16) came out of the Rice Research Station at Moncompu, under Kerala Agricultural University. It covers over 90% of Kuttanad’s paddy land.",
      "Uma won for a simple reason: it is reliable. A farmer can expect around 2 to 2.5 tonnes per acre in a good season. Even with little manure, uneven fertiliser or a bad pest year, Uma still gives a minimum yield. For a farmer who has borrowed money to plant, that guarantee feels like safety.",
      "But it is also a trap. Uma has a short, bold grain. It is red rice, but it is not the long Vadi Matta grain that Kerala households prefer, which grows best in Palakkad’s drier climate. Uma is grown to be sold in bulk, by weight, and not to be eaten at the farmer’s own table. In the last three years this pattern has only grown stronger.",
      { heading: "Sell at 31, buy back at 70" },
      "The government buys paddy at a fixed price. Until this season it was about ₹30 a kilo, and in November 2026 Kerala raised it to ₹31 a kilo. The same family then buys rice at the shop for ₹60 to ₹70 a kilo, all year round.",
      "Here is what that looks like for a family of four that eats about 30 kg of rice a month.",
      {
        header: ["", "Amount"],
        table: [
          ["Rice the family eats in a year", "about 360 kg"],
          ["Paddy needed to make that rice (about 65% milling recovery)", "about 550 kg"],
          ["What that paddy earns if sold to the government at ₹31/kg", "about ₹17,000"],
          ["What the family pays for the same rice at ₹70/kg", "about ₹25,200"],
        ],
      },
      "That is a loss of around ₹8,000 a year, before counting the better taste and freshness of your own rice. It is also only boiled rice. Add the raw rice a family buys for dosa, idli and appam, and the gap grows further. The farmer is paying twice: once to grow the rice, and again to eat it.",
      { heading: "The loading charges and the “bitter rice” story" },
      "When I asked an older farmer why families stopped eating their own harvest, the answer had two parts. The first is Uma itself. The second is less visible: the labour around the harvest.",
      "Workers who load and unload paddy onto trucks and country boats (vallam) are paid by the kilo. Take a farmer with 10 acres. At 2,000 kg an acre, that is 20,000 kg of paddy, and every one of those kilos earns a loading charge. Each sack a farmer keeps for the family is a sack nobody gets paid to carry.",
      "So a story spreads at harvest time: fresh rice from these fields is bitter, it is not good to eat, sell it all. Farmers who have put their own savings into the crop end up believing they cannot eat it. Nobody chooses this. It is a habit pushed onto farmers by the way the system pays everyone around them.",
      "In the older days, Kuttanad families kept their own paddy, parboiled it at home and ate it through the year. Nothing about the soil has changed. Only the habit has.",
      { heading: "What a Kuttanad farmer can do this season" },
      "My suggestion to every farmer is simple: grow your own food first. You eat rice 360 days a year. Every kilo you keep is a kilo you don’t buy at ₹70.",
      {
        ordered: true,
        list: [
          "Keep a year’s rice for your family. Set aside enough paddy for your household and closest relatives before the rest goes to procurement. Parboil some for daily boiled rice, and keep some raw for dosa, idli and appam.",
          "Make value-added products. Turn part of your harvest into beaten rice (aval), rice flour for appam and puttu, or dosa and idli rice. Use them at home first, then sell the surplus to neighbours, local shops or online. A kilo of rice flour sells for far more than a kilo of paddy.",
          {
            text: "Experiment with seeds on a small plot. If you have a slightly higher field (kandam) that drains well, try something different there.",
            items: [
              "Basmati: it may not suit our climate, but even 50 kg is enough for the biryani rice your family keeps buying.",
              "Traditional red rices: Njavara and Rakthashali are low-yield but high-value. They fetch a premium and are prized for health.",
            ],
          },
          "Use good practices on your own plot. Grain you will eat deserves careful drying, clean storage and less chemical spraying. That care is also what makes it worth selling at a better price.",
        ],
      },
      { heading: "Eat what you grow" },
      "This is the situation of Kuttanad’s farmers today. They grow rice below sea level with enormous skill, and then buy it back at more than double the price. The fix does not need a new scheme. It starts with one family keeping one year’s rice.",
      "At Zaurabhya, we believe the person who grows rice should be the first to enjoy it. If you are a farmer ready to keep your harvest, or a family who wants honest rice straight from the field, we would love to hear from you.",
      { heading: "Questions farmers ask" },
      "Why do Kerala farmers never eat the rice they grow?",
      "Most Kuttanad farmers grow Uma, a high-yield variety grown to be sold by weight, and sell every kilo to the government at ₹31. Loading labour is paid per kilo, and a harvest-time story that fresh rice is “bitter” keeps families from holding any back. So many Kerala farmers never eat their own rice and buy it at the shop for ₹60 to ₹70 a kilo.",
      "How much rice should a farmer grow for their own family?",
      "A family of four eats about 360 kg of rice a year. That needs about 550 kg of paddy, roughly a quarter of an acre of Uma in a good Kuttanad season. Keep that much before the rest goes to procurement.",
      "Can I grow rice for my own home in Kerala?",
      "Yes. Even a small, well-drained plot can grow enough for a family. Traditional varieties like Njavara and Rakthashali give less but are prized for taste and health, and grain you plan to eat should be dried carefully and stored clean.",
      { heading: "Sources" },
      {
        list: [
          "Keralam raises paddy procurement price to ₹31 per kg, Onmanorama, 7 Nov 2026",
          "Why some farmers in Kuttanad are shifting to new rice varieties",
          "Uma (MO 16) and Revathy (MO 17), Journal of Tropical Agriculture, KAU",
        ],
      },
    ],
    keywords: [
      "grow rice",
      "Kerala farmer never eat rice",
      "why Kerala farmers don't eat their own rice",
      "grow your own rice Kerala",
      "Kerala red rice",
      "Kuttanad paddy farmers",
      "Kerala rice farmers",
      "Uma rice",
      "paddy procurement price Kerala",
      "value-added rice products",
      "dosa rice",
      "Njavara rice",
    ],
    translations: { ml: kuttanadPaddyMl },
  },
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
