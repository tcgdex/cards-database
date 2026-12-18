import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Fire Energy",
		fr: "Énergie Feu",
		es: "Energía Fuego",
		it: "Energia Fuoco",
		pt: "Energia de Fogo",
		de: "Feuer-Energie"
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
				cardmarket: 281470,
				tcgplayer: 85468
			}
		}
	]
}

export default card
