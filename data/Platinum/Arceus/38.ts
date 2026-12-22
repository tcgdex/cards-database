import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Grovyle LV. 28",
		de: "Reptain",
		it: "Grovyle",
		es: "Grovyle"
	},

	illustrator: "Tomoaki Imakuni",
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
			],
			name: {
				en: "Detect",
				de: "Scanner",
				it: "Individua",
				es: "Detección"
			},
			effect: {
				en: "Flip a coin. If heads, prevent all effects of an attack, including damage, done to Grovyle during your opponent's next turn.",
				de: "Wirf 1 Münze. Bei „Kopf“ verhindere während des nächsten Zuges deines Gegners alle Effekte eines Angriffs, einschließlich Schaden, die Reptain zugefügt würden."
			},

		},
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Blade Arms",
				de: "Klingenarme",
				it: "Braccia-Lame",
				es: "Brazos cuchilla"
			},

			damage: 30,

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
				tcgplayer: 85943,
				cardmarket: 278910,
				cardtrader: 125760
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278910,
				tcgplayer: 85943,
				cardtrader: 125760
			}
		},
	],

}

export default card
