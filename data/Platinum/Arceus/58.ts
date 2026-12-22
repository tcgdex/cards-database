import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Burmy Trash Cloak LV. 11",
		de: "Burmy Lumpenumhang",
		it: "Burmy Manto Scarti",
		es: "Burmy Tronco Basura"
	},

	illustrator: "Yukiko Baba",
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
				en: "Burmy Trash Cloak can evolve during the turn you play it.",
				de: "Burmy Lumpenumhang kann in dem Zug entwickelt werden, in dem du es gespielt hast."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Metal",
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
				tcgplayer: 84057,
				cardmarket: 278930,
				cardtrader: 125800
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278930,
				tcgplayer: 84057,
				cardtrader: 125800
			}
		},
	],

}

export default card
