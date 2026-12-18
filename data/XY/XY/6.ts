import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Ledyba",
		fr: "Coxy",
		es: "Ledyba",
		it: "Ledyba",
		pt: "Ledyba",
		de: "Ledyba"
	},

	illustrator: "Mizue",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		165,
	],

	hp: 60,

	types: [
		"Grass",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Grass",
				"Grass",
			],
			name: {
				en: "Spinning Attack",
				fr: "Attaque Tournante",
				es: "Ataque Giratorio",
				it: "Attacco Rotante",
				pt: "Ataque Giratório",
				de: "Rundumangriff"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "When the weather turns cold, lots of Ledyba gather from everywhere to cluster and keep each other warm.",
		de: "Wird es kalt, versammeln sich viele Ledyba von nah und fern, um sich gegenseitig Wärme zu schenken."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281343,
				tcgplayer: 86706
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 281343,
				tcgplayer: 86706
			}
		}
	]
}

export default card
