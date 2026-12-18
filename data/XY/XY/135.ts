import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Lightning Energy",
		fr: "Énergie Electrik",
		es: "Energía Rayo",
		it: "Energia Lampo",
		pt: "Energia de Raios",
		de: "Elektro-Energie"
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
				cardmarket: 281472,
				tcgplayer: 86784
			}
		}
	]
}

export default card
