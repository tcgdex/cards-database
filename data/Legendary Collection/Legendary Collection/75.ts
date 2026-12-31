import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Exeggcute"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [102],

	hp: 50,

	types: [
		"Grass"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Hypnosis"
			},
			effect: {
				en: "The Defending Pokémon is now Asleep."
			},

		},
		{
			cost: [
				"Grass",
				"Grass",
			],
			name: {
				en: "Leech Seed"
			},
			effect: {
				en: "Unless all damage from this attack is prevented, you may remove 1 damage counter from Exeggcute."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],
	retreat: 1,


	description: {
		en: "Often mistaken for eggs. When disturbed, they quickly gather and attack in swarms."
	},

	thirdParty: {
		cardmarket: 274840,
		tcgplayer: 85343
	},

	variants: [		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85343,
				cardmarket: 274840,
				cardtrader: 121682
			}
		},
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				tcgplayer: 85343
			}
		},
		{
			type: "reverse",
			foil: "firework",
			subtype: "shifted-energy-cost",
		}
	]
}

export default card
