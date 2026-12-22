import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Kabutops"
	},

	illustrator: "Ken Sugimori",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [141],

	hp: 60,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Kabuto"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Fighting",
				"Fighting",
			],
			name: {
				en: "Sharp Sickle"
			},

			damage: 30,

		},
		{
			cost: [
				"Fighting",
				"Fighting",
				"Fighting",
				"Fighting",
			],
			name: {
				en: "Absorb"
			},
			effect: {
				en: "Remove a number of damage counters from Kabutops equal to half the damage done to the Defending Pokémon (after applying Weakness and Resistance) (rounded up to the nearest 10). If Kabutops has fewer damage counters than that, remove all of them."
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "×2"
		},
	],
	retreat: 1,


	description: {
		en: "Its sleek shape is perfect for swimming. It slashes prey with its claws and drains the body fluids."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274792,
				tcgplayer: 86395
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86395,
				cardmarket: 274792,
				cardtrader: 121586
			}
		}
	],

}

export default card
