import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Lanturn",
		fr: "Lanturn",
		de: "Lanturn"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [171],

	hp: 80,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Chinchou",
		fr: "Loupio",
		de: "Lampi"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Lightning",
			],
			name: {
				en: "Lightning Ball",
				fr: "Boule éclair",
				de: "Kugelblitz"
			},

			damage: 20,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Conduction",
				fr: "Conduction",
				de: "Stromübertragung"
			},
			effect: {
				en: "Discard all Lightning Energy cards attached to Lanturn. Flip a number of coins equal to the number of Lightning Energy cards you discarded. This attack does 30 damage plus 40 more damage for each heads.",
				fr: "Défaussez-vous de toutes les cartes Énergie {L} attachées à Lanturn. Lancez un nombre de pièces égal au nombre de cartes Énergie {L} que vous avez défaussé. Cette attaque inflige 30 dégâts plus 40 dégâts supplémentaires pour chaque face.",
				de: "Lege alle an Lanturn angelegten {L}-Energiekarten auf deinen Ablagestapel. Wirf eine Anzahl Münzen gleich der Anzahl so abgelegter {L}-Energiekarten. Dieser Angriff fügt 30 Schadenspunkte plus 40 weitere Schadenspunkte pro geworfenem „Kopf“ zu."
			},
			damage: "30+",

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 86600,
				cardmarket: 275092,
				cardtrader: 110109
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 86600,
				cardmarket: 275092,
				cardtrader: 110109
			}
		},
	]
}

export default card
