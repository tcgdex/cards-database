import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Fire Energy",
		fr: "Énergie Feu",
		es: "Energía Fuego",
		it: "Energia Fuoco",
		pt: "Energia de Fogo",
		de: "Feuer-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",
	
	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293454,
				tcgplayer: 124105
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293454,
				tcgplayer: 124105
			}
		},
	]
}

export default card
