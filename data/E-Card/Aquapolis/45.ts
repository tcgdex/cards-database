import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Bellsprout",
		fr: "Chétiflor",
		de: "Knofensa"
	},

	illustrator: "Masako Yamashita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [69],

	hp: 50,

	types: [
		"Grass"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Blot",
				fr: "Pâté",
				de: "Klecks"
			},
			effect: {
				en: "Remove 1 damage counter from Bellsprout.",
				fr: "Retirez un marqueur de dégâts sur Chétiflor.",
				de: "Entferne eine Schadensmarke von Knofensa."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 83804,
				cardmarket: 275117,
				cardtrader: 110159
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 83804,
				cardmarket: 275117,
				cardtrader: 110159
			}
		},
	]
}

export default card
