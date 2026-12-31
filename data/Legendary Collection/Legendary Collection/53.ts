import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Meowth"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [52],

	hp: 50,

	types: [
		"Colorless"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Pay Day"
			},
			effect: {
				en: "Flip a coin. If heads, draw a card."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-30"
		},
	],
	retreat: 1,


	description: {
		en: "Adores circular objects. Wanders the streets on a nightly basis to look for dropped loose change."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274818,
				tcgplayer: 87311
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87311,
				cardmarket: 274818,
				cardtrader: 121638
			}
		}
	],

}

export default card
