import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Burmy Plant Cloak LV. 11",
		de: "Burmy Pflanzenumhang",
		it: "Burmy Manto Pianta",
		es: "Burmy Tronco Planta"
	},

	illustrator: "Kyoko Umemoto",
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
				en: "Burmy Plant Cloak can evolve during the turn you play it.",
				de: "Burmy Pflanzenumhang kann in dem Zug entwickelt werden, in dem du es gespielt hast."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Grass",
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
				tcgplayer: 84051,
				cardmarket: 278928,
				cardtrader: 125796
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278928,
				tcgplayer: 84051,
				cardtrader: 125796
			}
		},
	],

}

export default card
