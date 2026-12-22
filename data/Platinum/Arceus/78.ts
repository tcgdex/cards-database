import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Treecko LV. 14",
		de: "Geckarbor",
		it: "Treecko",
		es: "Treecko"
	},

	illustrator: "TOKIYA",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [252],
	
	hp: 60,

	types: [
		"Grass"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tail Crush",
				de: "Zerquetschender Schweif",
				it: "Coda Spaccaossa",
				es: "Apretón cola"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 20 damage plus 10 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 20 Schadenspunkte plus 10 weitere Schadenspunkte zu."
			},
			damage: "20+",

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "The soles of its feet are covered by countless tiny spikes, enabling it to walk on walls and ceilings.",
		de: "Seine Fußsohlen sind mit kleinen Stacheln bedeckt, so dass es an Wänden und Decken Halt findet."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90041,
				cardmarket: 278950,
				cardtrader: 125840
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278950,
				tcgplayer: 90041,
				cardtrader: 125840
			}
		},
	],

}

export default card
