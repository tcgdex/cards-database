import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Combee",
		fr: "Apitrini",
		es: "Combee",
		it: "Combee",
		pt: "Combee",
		de: "Wadribie"
	},

	illustrator: "Sumiyoshi Kizuki",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		415,
	],

	hp: 40,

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
				en: "Bug Bite",
				fr: "Piqûre",
				es: "Picadura",
				it: "Coleomorso",
				pt: "Picada",
				de: "Käferbiss"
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

	retreat: 1,

	description: {
		en: "It collects and delivers honey to its colony. At night, they cluster to form a beehive and sleep.",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284190,
				tcgplayer: 101434,
				cardtrader: 109863
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284190,
				tcgplayer: 101434,
				cardtrader: 109863
			}
		}
	],
}

export default card
