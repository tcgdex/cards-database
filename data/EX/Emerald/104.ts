import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Lightning Energy",
		fr: "Énergie Électrique",
		de: "Elektroenergie"
	},

	illustrator: undefined,
	rarity: "Rare",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		tcgplayer: 86762,
		cardmarket: 276615
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 86762,
				cardmarket: 276615,
				cardtrader: 115931
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 276615,
				tcgplayer: 86762,
				cardtrader: 115931
			}
		},
	],
}

export default card
