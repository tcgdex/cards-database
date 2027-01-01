import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Treecko",
		fr: "Arcko",
		de: "Geckarbor"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		252,
	],

	hp: 50,

	types: [
		"Grass",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Tail Smash",
				fr: "Éclate-queue",
				de: "Tail Smash"
			},
			effect: {
				en: "Flip a coin. If tails, this attack does nothing.",
				fr: "Lancez une pièce. Si c'est pile, cette attaque est sans effet.",
				de: "Flip a coin. If tails, this attack does nothing."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-30"
		},
	],

	
	retreat: 1,

	thirdParty: {
		tcgplayer: 90037,
		cardmarket: 276581
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90037,
				cardmarket: 276581,
				cardtrader: 115877
			},
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 90037,
				cardmarket: 276581,
				cardtrader: 115877
			},
		},
		{
			type: "normal",
			stamp: ["gen-con"],
			thirdParty: {
				tcgplayer: 213010,
			},
		},
	],
}

export default card
