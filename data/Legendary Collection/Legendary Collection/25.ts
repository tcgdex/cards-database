import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Hypno"
	},

	illustrator: "Ken Sugimori",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [97],

	hp: 90,

	types: [
		"Psychic"
	],

	evolveFrom: {
		en: "Drowzee"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Prophecy"
			},
			effect: {
				en: "Look at up to 3 cards from the top of either player's deck and rearrange them as you like."
			},

		},
		{
			cost: [
				"Psychic",
				"Psychic",
				"Psychic",
			],
			name: {
				en: "Dark Mind"
			},
			effect: {
				en: "If your opponent has any Benched Pokémon, choose 1 of them and this attack does 10 damage to it. (Don't apply Weakness and Resistance for Benched Pokémon.)"
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],
	retreat: 2,


	description: {
		en: "When it locks eyes with an enemy, it will use a mix of psi moves such as Hypnosis and Confusion."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274790,
				tcgplayer: 86251
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86251,
				cardmarket: 274790,
				cardtrader: 121582
			}
		}
	],

}

export default card
