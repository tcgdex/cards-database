import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Electrike LV. 20",
		de: "Elevoltek",
		it: "Electrike",
		es: "Electrike"
	},

	illustrator: "Shin Nagasawa",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [309],
	
	hp: 60,

	types: [
		"Lightning"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Bite",
				de: "Biss",
				it: "Morso",
				es: "Mordisco"
			},

			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Metal",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Using electricity stored in its fur, it stimulates its muscles to heighten its reaction speed.",
		de: "Die Elektrizität, die es im Fell speichert, nutzt es, um seine Muskeln zu stimulieren."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85143,
				cardmarket: 278935,
				cardtrader: 125810
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278935,
				tcgplayer: 85143,
				cardtrader: 125810
			}
		},
	],

}

export default card
