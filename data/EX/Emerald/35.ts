import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Loudred",
		fr: "Ramboum",
		de: "Krakeelo"
	},

	illustrator: "Hajime Kusajima",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		294,
	],

	hp: 80,

	types: [
		"Colorless",
	],

	evolveFrom: {
		en: "Whismur",
		fr: "Chuchmur"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Body Slam",
				fr: "Plaquage",
				de: "Body Slam"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				fr: "Lancez une pièce. Si c'est face, le Pokémon Défenseur est maintenant Paralysé.",
				de: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed."
			},
			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Double-edge",
				fr: "Damoclès",
				de: "Double-edge"
			},
			effect: {
				en: "Loudred does 10 damage to itself.",
				fr: "Ramboum s'inflige 10 dégâts.",
				de: "Loudred does 10 damage to itself."
			},
			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	
	retreat: 2,

	thirdParty: {
		tcgplayer: 86841,
		cardmarket: 276546
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86841,
				cardmarket: 276546,
				cardtrader: 115807
			},
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 86841,
				cardmarket: 276546,
				cardtrader: 115807
			},
		},
		{
			type: "normal",
			stamp: ["regional-championships"],
			thirdParty: {
				cardmarket: 449698
			},
		},
		{
			type: "normal",
			stamp: ["state-championships"],
			thirdParty: {
				tcgplayer: 247287,
				cardmarket: 449703
			},
		}
	],
}

export default card
