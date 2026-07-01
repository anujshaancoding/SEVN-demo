import type { Destination } from "./types";

/**
 * SEVN's curated atlas. Eight design-led destinations, each tagged so the
 * deterministic engine can match a guest's *feeling* to a place. This same
 * list is handed to the LLM as grounding so it never invents a property.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: "paro-bhutan",
    name: "Paro Valley",
    region: "Western Bhutan",
    country: "Bhutan",
    moods: ["quiet", "restorative", "cultural"],
    terrains: ["mountain", "forest"],
    seasons: ["spring", "autumn"],
    essence: "Prayer flags, pine smoke, and the slow architecture of altitude.",
    narrative:
      "Bhutan asks nothing of you but presence. You wake to mist lifting off terraced rice, walk to a monastery clinging to a cliff, and end each day in a fire-lit room where the only schedule is the light. It is the rare place that feels both remote and deeply held.",
    moments: [
      {
        title: "The climb to Tiger's Nest",
        description:
          "A dawn ascent to Paro Taktsang before the trail wakes — tea waiting at the cantilevered teahouse halfway up.",
      },
      {
        title: "A private hot-stone ritual",
        description:
          "River stones heated over open fire, steeped with artemisia, in a farmhouse bath at the edge of the pines.",
      },
      {
        title: "Lunch with a textile master",
        description:
          "Hand-woven kira and the stories in their thread, over ema datshi cooked on a wood stove.",
      },
    ],
    stay: {
      name: "Five lodges, one valley",
      descriptor: "An Aman-style circuit of intimate lodges",
      detail:
        "Move between glass-walled rooms above the river and a restored farmhouse — never more than twelve guests, always a fire lit.",
    },
    pace: "Unhurried — two valleys across eight nights.",
    bestFor: "Anyone who needs the world to go quiet for a while.",
  },
  {
    id: "amalfi-italy",
    name: "The Amalfi Coast",
    region: "Campania",
    country: "Italy",
    moods: ["romantic", "design", "celebratory"],
    terrains: ["coastal", "city"],
    seasons: ["spring", "summer", "autumn"],
    essence: "Lemon groves over a cobalt sea, and dinners that forget the time.",
    narrative:
      "This is a coast built for slowness — pastel villages stacked above the Tyrrhenian, a wooden boat idling below, and a long lunch that becomes the afternoon. SEVN threads the famous and the hidden so the romance feels discovered, not booked.",
    moments: [
      {
        title: "A gozzo at golden hour",
        description:
          "Your own restored fishing boat from Positano to a sea cave only the captain knows, swimming as the cliffs turn amber.",
      },
      {
        title: "Dinner in a private lemon garden",
        description:
          "A chef's table beneath the trees above Ravello — five courses, the sea below going from blue to black.",
      },
      {
        title: "The empty path of the gods",
        description:
          "A guided ridge walk before the crowds, ending with espresso in a village square that hasn't changed in a century.",
      },
    ],
    stay: {
      name: "A cliffside villa, taken whole",
      descriptor: "A private villa with staff and a boat",
      detail:
        "Frescoed ceilings, a pool cut into the rock, and a household that anticipates rather than asks.",
    },
    pace: "Languid — one base, the coast as your garden.",
    bestFor: "A honeymoon, an anniversary, or a reason invented after the fact.",
  },
  {
    id: "kyoto-japan",
    name: "Kyoto & the Kii Peninsula",
    region: "Kansai",
    country: "Japan",
    moods: ["cultural", "quiet", "design"],
    terrains: ["city", "forest", "mountain"],
    seasons: ["spring", "autumn"],
    essence: "Moss, lacquer, and the precision of an autumn that knows it's beautiful.",
    narrative:
      "Kyoto rewards attention. SEVN opens doors that stay closed to most — a temple before opening, a tea master's home, a ryokan whose kaiseki is a quiet argument for craft. Then south to the cedar pilgrimage trails where the city falls away entirely.",
    moments: [
      {
        title: "A temple garden, alone",
        description:
          "Private access to a raked stone garden at first light, with the head priest and a bowl of matcha.",
      },
      {
        title: "The Kumano Kodo, walked",
        description:
          "A day on the thousand-year pilgrimage route through cedar forest, onsen and a ryokan dinner at the end of it.",
      },
      {
        title: "An evening with a geiko",
        description:
          "A private ozashiki in Gion — conversation, games, and dances usually reserved for old patrons.",
      },
    ],
    stay: {
      name: "Machiya & ryokan",
      descriptor: "A restored townhouse, then a mountain inn",
      detail:
        "A design-forward machiya in the old city, then tatami and cypress baths deep in the peninsula.",
    },
    pace: "Considered — city and forest across nine nights.",
    bestFor: "Travellers who collect craft and quiet in equal measure.",
  },
  {
    id: "faroe-islands",
    name: "The Faroe Islands",
    region: "North Atlantic",
    country: "Faroe Islands",
    moods: ["wild", "quiet", "adventurous"],
    terrains: ["island", "coastal", "mountain"],
    seasons: ["summer", "autumn"],
    essence: "Grass-roofed houses, sea cliffs, and weather that writes the day.",
    narrative:
      "Eighteen islands of green-black rock in the North Atlantic, where waterfalls fall into the sea and the light is never the same twice. This is solitude with a sharp edge — dramatic, elemental, and almost entirely yours.",
    moments: [
      {
        title: "A boat beneath the bird cliffs",
        description:
          "Out to Vestmanna's sea stacks at the hour the puffins return, the captain cutting the engine to let you hear it.",
      },
      {
        title: "A chef's table at the edge",
        description:
          "A seventeen-course tasting of fermented, foraged, and field-grown — the New Nordic, at the far end of nowhere.",
      },
      {
        title: "The lake above the ocean",
        description:
          "A guided walk to Sørvágsvatn, the optical-illusion lake that seems to hang over the Atlantic.",
      },
    ],
    stay: {
      name: "A turf-roofed retreat",
      descriptor: "A design lodge built into the hillside",
      detail:
        "Floor-to-ceiling glass onto the fjord, a wood sauna, and storm-watching as the evening's entertainment.",
    },
    pace: "Elemental — island-hopping over six nights.",
    bestFor: "Those who find luxury in weather, space, and silence.",
  },
  {
    id: "marrakech-atlas",
    name: "Marrakech & the Atlas",
    region: "Marrakech-Safi",
    country: "Morocco",
    moods: ["design", "cultural", "adventurous"],
    terrains: ["city", "desert", "mountain"],
    seasons: ["spring", "autumn", "winter"],
    essence: "Zellige, rose water, and a silence that begins where the city ends.",
    narrative:
      "Marrakech is a city for the senses — colour, spice, and craft pressed close together. SEVN gives you a riad to disappear into, the souks with someone who knows them, then the road up into the Atlas where the air thins and the quiet returns.",
    moments: [
      {
        title: "The souks, decoded",
        description:
          "A morning with a design historian through the dyers' and metalworkers' quarters — and the workshops tourists never find.",
      },
      {
        title: "Dinner under the stars in the Agafay",
        description:
          "A private camp at the desert's edge, lanterns and a fire, the High Atlas turning pink at dusk.",
      },
      {
        title: "A Berber village, on foot",
        description:
          "A walk through walnut groves to lunch with a family in the mountains, tagine cooked over coals.",
      },
    ],
    stay: {
      name: "A riad, then a kasbah",
      descriptor: "A private riad in the medina, a kasbah in the hills",
      detail:
        "Courtyards, plunge pools, and rooftops for breakfast — then a fortress-lodge with the mountains for a view.",
    },
    pace: "Sensory — city and mountains across seven nights.",
    bestFor: "Lovers of design, craft, and contrast.",
  },
  {
    id: "patagonia-chile",
    name: "Chilean Patagonia",
    region: "Magallanes",
    country: "Chile",
    moods: ["adventurous", "wild", "restorative"],
    terrains: ["mountain", "forest"],
    seasons: ["summer", "autumn"],
    essence: "Granite towers, glacial blue, and a wind that makes you feel small in the best way.",
    narrative:
      "At the bottom of the world, Torres del Paine rises out of the steppe like something imagined. SEVN pairs serious country — guanaco, condors, glaciers calving into milk-blue lakes — with a lodge that earns its remoteness in comfort.",
    moments: [
      {
        title: "Dawn at the base of the towers",
        description:
          "A guided hike to the lake beneath the granite spires, timed so first light hits them as you arrive.",
      },
      {
        title: "Grey Glacier by water",
        description:
          "A small-boat approach to a wall of ancient ice, whisky over a shard of it on the way back.",
      },
      {
        title: "An estancia evening",
        description:
          "Lamb on the cross over open fire with the gauchos, the Southern sky doing what it does down here.",
      },
    ],
    stay: {
      name: "An explora-style lodge",
      descriptor: "An all-inclusive lodge inside the park",
      detail:
        "A glass-fronted base on the lake, a roster of guided explorations, and a stargazing deck for the end of the day.",
    },
    pace: "Active — one lodge, the park as your range.",
    bestFor: "Walkers and wonder-seekers who want the wild done well.",
  },
  {
    id: "mani-greece",
    name: "The Mani Peninsula",
    region: "Peloponnese",
    country: "Greece",
    moods: ["quiet", "romantic", "restorative"],
    terrains: ["coastal", "mountain"],
    seasons: ["spring", "summer", "autumn"],
    essence: "Stone towers, wild thyme, and a sea with no postcard yet attached.",
    narrative:
      "The Mani is the Greece before the Greece you know — austere stone villages, hidden coves, and a quiet that the islands traded away years ago. SEVN takes you to its tower houses and sea caves with the unhurried feel of somewhere not yet discovered.",
    moments: [
      {
        title: "The sea caves of Diros",
        description:
          "A private boat through an underground river of stalactites before the day-trippers arrive.",
      },
      {
        title: "A long table by the water",
        description:
          "Lunch at a taverna with no menu — whatever the boats brought in, wine from the hills behind.",
      },
      {
        title: "Olive harvest, if the season's right",
        description:
          "A morning in the groves with a family who've pressed here for generations, the new oil tasted warm.",
      },
    ],
    stay: {
      name: "A restored tower house",
      descriptor: "A stone tower, sympathetically reborn",
      detail:
        "Thick walls, a private terrace over the bay, and the kind of stillness that recalibrates a person.",
    },
    pace: "Slow — one peninsula, no agenda but the light.",
    bestFor: "Couples and quiet-seekers allergic to a crowd.",
  },
  {
    id: "kerala-india",
    name: "Kerala Backwaters",
    region: "Malabar Coast",
    country: "India",
    moods: ["restorative", "quiet", "cultural"],
    terrains: ["coastal", "forest"],
    seasons: ["winter", "autumn"],
    essence: "Coconut palms over still water, Ayurveda, and the long exhale of the tropics.",
    narrative:
      "Kerala moves at the speed of water. SEVN traces it from the green hush of a tea estate down through spice forests to a private houseboat on the backwaters — with a serious Ayurvedic practitioner along the way, if rest is the real reason you came.",
    moments: [
      {
        title: "A houseboat, just yours",
        description:
          "A restored kettuvallam drifting the lagoons, a cook aboard, kingfishers for company and no engine after dark.",
      },
      {
        title: "Dawn in the tea hills",
        description:
          "A walk through Munnar's emerald terraces with a planter, breakfast laid out where the mist breaks.",
      },
      {
        title: "A true Ayurvedic consult",
        description:
          "Not a spa menu — a physician's reading and a treatment built around it, over several unrushed days.",
      },
    ],
    stay: {
      name: "Estate, then water",
      descriptor: "A tea-estate bungalow and a private houseboat",
      detail:
        "Colonial-era rooms in the hills, then teak and stillness on the backwaters — staffed, serene, and slow.",
    },
    pace: "Restorative — hills to water across eight nights.",
    bestFor: "Anyone arriving tired and hoping to leave new.",
  },
];
