import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Rapidash LV. 45",
		de: "Gallopa",
		it: "Rapidash",
		es: "Rapidash"
	},

	illustrator: "Midori Harada",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [78],

	hp: 90,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Ponyta",
		de: "Ponita",
		it: "Ponyta",
		es: "Ponyta"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fire",
			],
			name: {
				en: "Searing Flame",
				de: "Sengende Flammen",
				it: "Fiamme Ustionanti",
				es: "Llama abrasadora"
			},
			effect: {
				en: "The Defending Pokémon is now Burned.",
				de: "Das Verteidigende Pokémon ist jetzt verbrannt."
			},
			damage: 10,

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Flare",
				de: "Flackern",
				it: "Fiammata",
				es: "Llama"
			},

			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+20"
		},
	],

	description: {
		en: "When at an all-out gallop, its blazing mane sparkles, enhancing its beautiful appearance.",
		de: "In vollem Galopp funkelt seine leuchtende Mähne, was wiederum seine Schönheit unterstreicht."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88586,
				cardmarket: 278919,
				cardtrader: 125778
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278919,
				tcgplayer: 88586,
				cardtrader: 125778
			}
		},
	],

	retreat: 0
}

export default card
