import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Natu δ",
		fr: "Natu δ",
		de: "Natu δ"
	},

	illustrator: "Yukiko Baba",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		177,
	],

	hp: 40,

	types: [
		"Darkness",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Darkness",
			],
			name: {
				en: "Flop",
				fr: "Flop",
				de: "Plumps"
			},

			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],


	retreat: 1,

	thirdParty: {
		cardmarket: 277260
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 277260,
				tcgplayer: 87689,
				cardtrader: 115643
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277260,
				tcgplayer: 87689,
				cardtrader: 115643
			}
		}
	]
}

export default card
