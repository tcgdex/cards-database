import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Minccino",
		fr: "Chinchidou",
		es: "Minccino",
		it: "Minccino",
		pt: "Minccino",
		de: "Picochilla"
	},

	illustrator: "sowsow",
	rarity: "Common",
	category: "Pokemon",
	set: Set,
	cameoDexIds: [100],
	hp: 60,

	types: [
		"Colorless",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Tail Whap",
				fr: "Queue Battoir",
				es: "Coletón",
				it: "Codabotta",
				pt: "Surra de Cauda",
				de: "Schweifvertrimmer"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	retreat: 1,
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 436824,
				tcgplayer: 208466,
				cardtrader: 129299
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436824,
				tcgplayer: 208466,
				cardtrader: 129299
			}
		}
	],

	description: {
		en: "The way it brushes away grime with its tail can be helpful when cleaning. But its focus on spotlessness can make cleaning more of a hassle.",
		de: "Es entfernt Schmutz mit seinem Schweif. Beim Hausputz ist es eine große Hilfe, aber sein Putzfimmel kann auch anstrengend werden."
	},

	dexId: [572],
}

export default card
