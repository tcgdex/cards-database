import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Togetic",
		fr: "Togetic",
		es: "Togetic",
		'es-mx': "Togetic",
		de: "Togetic",
		it: "Togetic",
		pt: "Togetic"
	},

	evolveFrom: {
		en: "Togepi",
		fr: "Togepi",
		es: "Togepi",
		'es-mx': "Togepi",
		de: "Togepi",
		it: "Togepi",
		pt: "Togepi",
	},

	illustrator: "Teeziro",
	rarity: "Common",
	category: "Pokemon",
	dexId: [176],
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Draining Kiss",
			fr: "Vampibaiser",
			es: "Beso Drenaje",
			'es-mx': "Beso Drenador",
			de: "Diebeskuss",
			it: "Assorbibacio",
			pt: "Beijo Drenante"
		},

		effect: {
			en: "Heal 30 damage from this Pokémon.",
			fr: "Soignez 30 dégâts de ce Pokémon.",
			es: "Cura 30 puntos de daño a este Pokémon.",
			'es-mx': "Cura 30 puntos de daño a este Pokémon.",
			de: "Heile 30 Schadenspunkte bei diesem Pokémon.",
			it: "Cura questo Pokémon da 30 danni.",
			pt: "Cure 30 pontos de dano deste Pokémon."
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "They say that it will appear before kindhearted, caring people and shower them with happiness.",
		fr: "On dit qu'il se montre aux personnes dotées d'un cœur pur pour leur apporter joie et bonheur.",
		de: "Man sagt, es zeige sich nur gutherzigen und einfühlsamen Menschen und überschütte sie dann mit Freude."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869692,
			tcgplayer: 675893,
			cardtrader: 370719
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870262,
			tcgplayer: 676915,
			cardtrader: 371005
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870261,
			tcgplayer: 677055,
			cardtrader: 371146
		}
	},
],
}

export default card
