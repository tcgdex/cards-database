import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Grass Energy",
		fr: "Énergie Plante",
		es: "Energía Planta",
		it: "Energia Erba",
		pt: "Energia de Grama",
		de: "Pflanze-Energie"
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
				cardmarket: 281469,
				tcgplayer: 85883
			}
		}
	]
}

export default card
