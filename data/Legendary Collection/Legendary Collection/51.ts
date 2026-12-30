import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Machoke"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [67],

	hp: 80,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Machop"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fighting",
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Karate Chop"
			},
			effect: {
				en: "Does 50 damage minus 10 damage for each damage counter on Machoke."
			},

		},
		{
			cost: [
				"Fighting",
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Submission"
			},
			effect: {
				en: "Machoke does 20 damage to itself."
			},
			damage: 60,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],
	retreat: 3,


	description: {
		en: "Its muscular body is so powerful that it must wear a power-save belt to help regulate its motions."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274816,
				tcgplayer: 86976
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86976,
				cardmarket: 274816,
				cardtrader: 121634
			}
		}
	],

}

export default card
