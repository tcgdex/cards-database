import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Psychic Energy",
		fr: "Énergie Psy",
		es: "Energía Psíquica",
		it: "Energia Psico",
		pt: "Energia Psíquica",
		de: "Psycho-Energie"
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
				cardmarket: 281473,
				tcgplayer: 88428
			}
		}
	]
}

export default card
