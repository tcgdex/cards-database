import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Fire Energy",
		fr: "Énergie Feu",
		de: "Feuerenergie"
	},

	illustrator: undefined,
	rarity: "Rare",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		tcgplayer: 85459,
		cardmarket: 276613
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 85459,
				cardmarket: 276613,
				cardtrader: 115929
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 276613,
				tcgplayer: 85459,
				cardtrader: 115929
			}
		},
	],
}

export default card
