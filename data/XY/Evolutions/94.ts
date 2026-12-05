import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Lightning Energy",
		fr: "Énergie Electrik",
		es: "Energía Rayo",
		it: "Energia Lampo",
		pt: "Energia de Raios",
		de: "Elektro-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293456,
				tcgplayer: 124107
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293456,
				tcgplayer: 124107
			}
		},
	]
}

export default card
