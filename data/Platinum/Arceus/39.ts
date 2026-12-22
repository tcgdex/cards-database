import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Grovyle LV. 24",
		de: "Reptain",
		it: "Grovyle",
		es: "Grovyle"
	},

	illustrator: "Kouki Saitou",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [253],
	
	hp: 80,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Treecko",
		de: "Geckarbor",
		it: "Treecko",
		es: "Treecko"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Quick Attack",
				de: "Ruckzuckhieb",
				it: "Attacco Rapido",
				es: "Ataque rápido"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 20 damage plus 10 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 20 Schadenspunkte plus 10 weitere Schadenspunkte zu."
			},
			damage: "20+",

		},
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Cut",
				de: "Zerschneider",
				it: "Taglio",
				es: "Corte"
			},

			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "It lives in dense jungles. While closing in on its prey, it leaps from branch to branch.",
		de: "Es lebt im dichten Dschungel. Es springt von Ast zu Ast, wenn es sich einer Beute nähert."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85944,
				cardmarket: 278911,
				cardtrader: 125762
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278911,
				tcgplayer: 85944,
				cardtrader: 125762
			}
		},
	],

}

export default card
