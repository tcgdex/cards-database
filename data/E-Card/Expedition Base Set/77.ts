import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Flaaffy",
		fr: "Lainergie",
		de: "Waaty"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [180],

	hp: 80,

	types: [
		"Lightning"
	],

	evolveFrom: {
		en: "Mareep",
		fr: "Wattouat",
		de: "Voltilamm"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Headbutt",
				fr: "Coup d'boule",
				de: "Kopfnuss"
			},

			damage: 20,

		},
		{
			cost: [
				"Lightning",
				"Lightning",
				"Colorless",
			],
			name: {
				en: "Thunder Jolt",
				fr: "Secousse tonnerre",
				de: "Donnerrüttler"
			},
			effect: {
				en: "Flip a coin. If tails, Flaaffy does 20 damage to itself.",
				fr: "Lancez une pièce. Si c'est pile, Lainergie s'inflige 20 dégâts.",
				de: "Wirf eine Münze. Bei „Zahl“ fügt sich Waaty selber 20 Schadenspunkte zu."
			},
			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85475,
				cardmarket: 274952,
				cardtrader: 118700
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 85475,
				cardmarket: 274952,
				cardtrader: 118700
			},
		},
	],
}

export default card
