import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Psychic Energy",
		fr: "Énergie Psy",
		es: "Energía Psíquica",
		it: "Energia Psico",
		pt: "Energia Psíquica",
		de: "Psycho-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293457,
				tcgplayer: 124108
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293457,
				tcgplayer: 124108
			}
		},
	]
}

export default card
