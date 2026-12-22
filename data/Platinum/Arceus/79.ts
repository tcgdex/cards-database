import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Treecko LV. 13",
		de: "Geckarbor",
		it: "Treecko",
		es: "Treecko"
	},

	illustrator: "Kouki Saitou",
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
			],
			name: {
				en: "Pound",
				de: "Pfund",
				it: "Botta",
				es: "Destructor"
			},

			damage: 10,

		},
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Slash",
				de: "Schlitzer",
				it: "Lacerazione",
				es: "Cuchillada"
			},

			damage: 20,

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
				tcgplayer: 90042,
				cardmarket: 278951,
				cardtrader: 125842
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278951,
				tcgplayer: 90042,
				cardtrader: 125842
			}
		},
	],

}

export default card
