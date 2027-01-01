import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Fighting Energy",
		fr: "Énergie Combat",
		de: "Kampfenergie"
	},

	illustrator: undefined,
	rarity: "Rare",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		tcgplayer: 85439,
		cardmarket: 276617
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 85439,
				cardmarket: 276617,
				cardtrader: 115933
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 276617,
				tcgplayer: 85439,
				cardtrader: 115933
			}
		},
	],
}

export default card
