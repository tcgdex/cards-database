import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Graveler LV. 37",
		de: "Georok",
		it: "Graveler",
		es: "Graveler"
	},

	illustrator: "Sachiko Adachi",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [75],
	
	hp: 90,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Geodude",
		de: "Kleinstein",
		it: "Geodude",
		es: "Geodude"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tackle",
				de: "Tackle",
				it: "Azione",
				es: "Placaje"
			},

			damage: 30,

		},
		{
			cost: [
				"Fighting",
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Double-edge",
				de: "Risikotackle",
				it: "Sdoppiatore",
				es: "Doble Filo"
			},
			effect: {
				en: "Graveler does 10 damage to itself.",
				de: "Georok fügt sich selbst 10 Schadenspunkte zu."
			},
			damage: 70,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Lightning",
			value: "-20"
		},
	],

	retreat: 3,

	description: {
		en: "It rolls on mountain paths to move. Once it builds momentum, no Pokémon can stop it without difficulty.",
		de: "Rollt auf Bergpfaden, um sich fortzubewegen. Hat es erst mal Schwung geholt, kann man es kaum bremsen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85894,
				cardmarket: 278909,
				cardtrader: 125758
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278909,
				tcgplayer: 85894,
				cardtrader: 125758
			}
		},
	],

}

export default card
