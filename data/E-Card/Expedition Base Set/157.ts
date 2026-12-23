import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Switch",
		fr: "Transfert",
		de: "Tausch"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Common",
	category: "Trainer",
	set: Set,

	cameoDexIds: [110, 187, 202, 233],

	effect: {
		en: "Switch your Active Pokémon with 1 of your Benched Pokémon.",
		fr: "Échangez votre Pokémon Actif contre l'un des Pokémon de votre Banc.",
		de: "Tausche dein Aktives Pokémon mit 1 der Pokémon auf deiner Bank aus."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89711,
				cardmarket: 275032,
				cardtrader: 118860
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 89711,
				cardmarket: 275032,
				cardtrader: 118860
			},
		},
	],
}

export default card
