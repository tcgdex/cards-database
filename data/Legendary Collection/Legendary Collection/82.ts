import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Nidoran ♀"
	},
	illustrator: "Ken Sugimori",
	rarity: "Common",
	category: "Pokemon",

	set: Set,
	dexId: [29],
	hp: 60,
	types: [
		"Grass"
	],

	stage: "Basic",


	attacks: [
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Fury Swipes"
			},
			effect: {
				en: "Flip 3 coins. This attack does 10 damage times the number of heads."
			},
			damage: "10×",

		},
		{
			cost: [
				"Grass",
				"Grass",
			],
			name: {
				en: "Call for Family"
			},
			effect: {
				en: "Search your deck for a Basic Pokémon named Nidoran ♀ or Nidoran ♂ and put it onto your Bench. Shuffle your deck afterward. (You can't use this attack if your Bench is full.)"
			},

		},
	],
	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],
	retreat: 1,


	description: {
		en: "Although small, its venomous barbs make this Pokémon dangerous. The female has smaller horns."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				tcgplayer: 87715
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87715,
				cardmarket: 274847,
				cardtrader: 121696
			}
		},
	]
}

export default card
