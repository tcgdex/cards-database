import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Salandit",
		fr: "Tritox",
		es: "Salandit",
		'es-mx': "Salandit",
		de: "Molunk",
		it: "Salandit",
		pt: "Salandit"
	},

	illustrator: "Felicia Chen",
	rarity: "Common",
	category: "Pokemon",
	dexId: [757],
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Fire"],

		name: {
			en: "Ember",
			fr: "Flammèche",
			es: "Ascuas",
			'es-mx': "Brasas",
			de: "Glut",
			it: "Braciere",
			pt: "Brasa"
		},

		effect: {
			en: "Discard an Energy from this Pokémon.",
			fr: "Défaussez une Énergie de ce Pokémon.",
			es: "Descarta 1 Energía de este Pokémon.",
			'es-mx': "Descarta 1 Energía de este Pokémon.",
			de: "Lege 1 Energie von diesem Pokémon auf deinen Ablagestapel.",
			it: "Scarta un'Energia da questo Pokémon.",
			pt: "Descarte uma Energia deste Pokémon."
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "Only female Salandit can produce gas laden with pheromones. Males entranced by this gas will do whatever the females tell them.",
		fr: "Les Tritox femelles sont capables de produire un gaz chargé de phéromones. Sous l'effet de ce dernier, les mâles obéissent aveuglément.",
		de: "Die Weibchen produzieren ein pheromonhaltiges Gas. Kommt ein Männchen damit in Kontakt, gehorcht es dem Weibchen aufs Wort."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869645,
			tcgplayer: 675846,
			cardtrader: 370672
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870192,
			tcgplayer: 676880,
			cardtrader: 370970
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870191,
			tcgplayer: 677020,
			cardtrader: 371111
		}
	},
],
}

export default card
