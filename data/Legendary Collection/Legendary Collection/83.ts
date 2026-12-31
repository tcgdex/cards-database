import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Nidoran ♂"
	},
	illustrator: "Ken Sugimori",
	rarity: "Common",
	category: "Pokemon",

	set: Set,
	dexId: [32],
	hp: 40,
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
				en: "Horn Hazard"
			},
			effect: {
				en: "Flip a coin. If tails, this attack does nothing."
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
		en: "Stiffens its ears to sense danger. The larger, more powerful of its horns secretes venom."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				tcgplayer: 87724
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87724,
				cardmarket: 274848,
				cardtrader: 121698
			}
		},
	]
}

export default card
