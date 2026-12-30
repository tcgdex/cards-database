import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Dewgong"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [87],

	hp: 80,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Seel"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Water",
				"Water",
				"Colorless",
			],
			name: {
				en: "Aurora Beam"
			},

			damage: 50,

		},
		{
			cost: [
				"Water",
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Ice Beam"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],
	retreat: 3,


	description: {
		en: "Stores thermal energy in its body. Swims at a steady 8 knots even in intensely cold waters."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274805,
				tcgplayer: 84788
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84788,
				cardmarket: 274805,
				cardtrader: 121612
			}
		}
	],

}

export default card
