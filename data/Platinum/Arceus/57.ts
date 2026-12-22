import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Burmy Sandy Cloak LV. 11",
		de: "Burmy Sandumhang",
		it: "Burmy Manto Sabbia",
		es: "Burmy Tronco Arena"
	},

	illustrator: "Tomokazu Komiya",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [412],
	
	hp: 40,

	types: [
		"Grass"
	],

	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Cloak Evolution",
				de: "Umhang-Evolution"
			},
			effect: {
				en: "Burmy Sandy Cloak can evolve during the turn you play it.",
				de: "Burmy Sandumhang kann in dem Zug entwickelt werden, in dem du es gespielt hast."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Tackle",
				de: "Tackle",
				it: "Azione",
				es: "Placaje"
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

	retreat: 1,

	description: {
		en: "Even if it is born where there are no cocooning materials, it somehow always ends up with a cloak.",
		de: "Es erschafft sich immer irgendwie einen schützenden Umhang, selbst wenn es kaum Materialien findet."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84055,
				cardmarket: 278929,
				cardtrader: 125798
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278929,
				tcgplayer: 84055,
				cardtrader: 125798
			}
		},
	],

}

export default card
