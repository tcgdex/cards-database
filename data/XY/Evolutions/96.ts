import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Fighting Energy",
		fr: "Énergie Combat",
		es: "Energía Lucha",
		it: "Energia Lotta",
		pt: "Energia de Luta",
		de: "Kampf-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293458,
				tcgplayer: 124109
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293458,
				tcgplayer: 124109
			}
		},
	]
}

export default card
