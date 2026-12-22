import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Dratini δ",
		fr: "Minidraco δ",
		de: "Dratini δ"
	},

	illustrator: "Tomokazu Komiya",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		147,
	],

	hp: 40,

	types: [
		"Grass",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Ram",
				fr: "Collision",
				de: "Ramme"
			},

			damage: 10,

		},
	],


	retreat: 1,

	thirdParty: {
		cardmarket: 277251
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 277251,
				tcgplayer: 84942,
				cardtrader: 115625
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277251,
				tcgplayer: 84942,
				cardtrader: 115625
			}
		}
	]
}

export default card
