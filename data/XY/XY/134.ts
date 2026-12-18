import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Water Energy",
		fr: "Énergie Eau",
		es: "Energía Agua",
		it: "Energia Acqua",
		pt: "Energia de Água",
		de: "Wasser-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281471,
				tcgplayer: 90528
			}
		}
	]
}

export default card
