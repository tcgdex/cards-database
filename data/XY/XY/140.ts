import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Fairy Energy",
		fr: "Énergie Fée",
		es: "Energía Hada",
		it: "Energia Folletto",
		pt: "Energia de Fada",
		de: "Feen-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	types: ["Fairy"],

	set: Set,
	energyType: "Normal",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281477,
				tcgplayer: 85377
			}
		}
	]
}

export default card
