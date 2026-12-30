import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Weepinbell",
		fr: "Boustiflor",
		de: "Ultrigaria"
	},

	illustrator: "Miki Tanaka",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [70],

	hp: 70,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Bellsprout",
		fr: "Chétiflor",
		de: "Knofensa"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Growth",
				fr: "Croissance",
				de: "Wachstum"
			},
			effect: {
				en: "Attach up to 2 Grass Energy cards from your hand to Weepinbell.",
				fr: "Si c'est face, vous pouvez attacher jusqu'à 2 cartes Énergies {G} de votre main à Boustiflor.",
				de: "Lege bis zu zwei {G}-Energiekarten aus deiner Hand an Ultrigaria an."
			},

		},
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Double Razor Leaf",
				fr: "Double tranch'herb",
				de: "Doppelrasierblatt"
			},
			effect: {
				en: "Flip 2 coins. This attack does 30 damage times the number of heads.",
				fr: "Lancez 2 pièces. Cette attaque inflige 30 dégâts multipliés par le nombre de faces.",
				de: "Wirf 2 Münzen. Dieser Angriff fügt 30 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "30×",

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
				tcgplayer: 90551,
				cardmarket: 275138,
				cardtrader: 110201
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 90551,
				cardmarket: 275138,
				cardtrader: 110201
			}
		},
	]
}

export default card
