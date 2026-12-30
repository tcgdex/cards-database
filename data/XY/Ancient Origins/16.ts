import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Larvesta",
		fr: "Pyronille",
		es: "Larvesta",
		it: "Larvesta",
		pt: "Larvesta",
		de: "Ignivor"
	},

	illustrator: "Satoshi Shirai",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		636,
	],

	hp: 70,

	types: [
		"Fire",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Combustion",
				fr: "Fournaise",
				es: "Combustión",
				it: "Fuoco Continuo",
				pt: "Combustão",
				de: "Glühen"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],

	retreat: 2,

	description: {
		en: "The base of volcanoes is where they make their homes. They shoot fire from their five horns to repel attacking enemies.",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284197,
				tcgplayer: 101438,
				cardtrader: 109877
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284197,
				tcgplayer: 101438,
				cardtrader: 109877
			}
		}
	],
}

export default card
