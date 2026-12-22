import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Electrike LV. 22",
		de: "Elevoltek",
		it: "Electrike",
		es: "Electrike"
	},

	illustrator: "Yukiko Baba",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [309],
	
	hp: 60,

	types: [
		"Lightning"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Lightning",
			],
			name: {
				en: "Zap Kick",
				de: "Stromtritt",
				it: "Zap Calcio",
				es: "Electropatada"
			},

			damage: 10,

		},
		{
			cost: [
				"Lightning",
				"Colorless",
			],
			name: {
				en: "Thunder Jolt",
				de: "Donnerrüttler",
				it: "Scoppiotuono",
				es: "Sacudida atronadora"
			},
			effect: {
				en: "Flip a coin. If tails, Electrike does 10 damage to itself.",
				de: "Wirf 1 Münze. Bei „Zahl“ fügt Frizelbliz sich selbst 10 Schadenspunkte zu."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Metal",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Using electricity stored in its fur, it stimulates its muscles to heighten its reaction speed.",
		de: "Die Elektrizität, die es im Fell speichert, nutzt es, um seine Muskeln zu stimulieren."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85142,
				cardmarket: 278934,
				cardtrader: 125808
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278934,
				tcgplayer: 85142,
				cardtrader: 125808
			}
		},
	],

}

export default card
