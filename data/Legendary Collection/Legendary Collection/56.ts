import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Nidorino"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [33],

	hp: 60,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Nidoran♂"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Double Kick"
			},
			effect: {
				en: "Flip 2 coins. This attack does 30 damage times the number of heads."
			},
			damage: "30×",

		},
		{
			cost: [
				"Grass",
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Horn Drill"
			},

			damage: 50,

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
		en: "An aggressive Pokémon that is quick to attack. The horn on its head secretes a powerful venom."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274821,
				tcgplayer: 87743
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87743,
				cardmarket: 274821,
				cardtrader: 121644
			}
		}
	],

}

export default card
