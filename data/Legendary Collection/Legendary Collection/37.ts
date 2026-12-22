import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Charmeleon"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [5],

	hp: 80,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Charmander"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Slash"
			},

			damage: 30,

		},
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
			],
			name: {
				en: "Flamethrower"
			},
			effect: {
				en: "Discard 1 Fire Energy card attached to Charmeleon or this attack does nothing."
			},
			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],
	retreat: 1,


	description: {
		en: "When it swings its burning tail, it raises the temperature to unbearably high levels."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274802,
				tcgplayer: 84223
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84223,
				cardmarket: 274802,
				cardtrader: 121606
			}
		}
	],

}

export default card
