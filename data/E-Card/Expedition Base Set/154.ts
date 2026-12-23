import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Full Heal",
		fr: "Guérison totale",
		de: "Hyperheiler"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Common",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Remove all Special Conditions from your Active Pokémon.",
		fr: "Retirez tous les États spéciaux de votre Pokémon Actif.",
		de: "Entferne alle Speziellen Zustände von deinem Aktiven Pokémon."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85582,
				cardmarket: 275029,
				cardtrader: 118854
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 85582,
				cardmarket: 275029,
				cardtrader: 118854
			},
		},
	],
}

export default card
