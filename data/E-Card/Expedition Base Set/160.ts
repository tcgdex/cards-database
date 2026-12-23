import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Fighting Energy",
		fr: "Énergie Combat",
		de: "Kampfenergie"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85437,
				cardmarket: 275035,
				cardtrader: 118865
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 85437,
				cardmarket: 275035,
				cardtrader: 118865
			},
		},
	],
	types: [
		"Fighting"
	],
}

export default card
