import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Ponyta LV. 13",
		de: "Ponita",
		it: "Ponyta",
		es: "Ponyta"
	},

	illustrator: "Midori Harada",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [77],
	
	hp: 60,

	types: [
		"Fire"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Tackle",
				de: "Tackle",
				it: "Azione",
				es: "Placaje"
			},

			damage: 10,

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Stomp",
				de: "Stampfer",
				it: "Pestone",
				es: "Pisotón"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 10 damage plus 20 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 10 Schadenspunkte plus 20 weitere Schadenspunkte zu."
			},
			damage: "10+",

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "As a newborn, it can barely stand. However, through galloping, its legs are made tougher and faster.",
		de: "Neugeboren kann es kaum stehen. Durch das Galoppieren werden seine Beine aber schneller und kräftiger."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88290,
				cardmarket: 278944,
				cardtrader: 125828
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278944,
				tcgplayer: 88290,
				cardtrader: 125828
			}
		},
	],

}

export default card
