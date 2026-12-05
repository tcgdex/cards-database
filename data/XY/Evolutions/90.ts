import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Double Colorless Energy",
		fr: "Double Énergie Incolore",
		es: "Doble Energía Incolora",
		it: "Energia Incolore doppia",
		pt: "Energia Incolor Dupla",
		de: "Doppel-Farblos-Energie"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Energy",
	set: Set,

	effect: {
		fr: "Double Énergie Incolore fournit de l'Énergie ColorlessColorless.",
		en: "Double Colorless Energy provides ColorlessColorless Energy.",
		es: "Doble Energía Incolora proporciona Energía ColorlessColorless.",
		it: "Un'Energia Incolore doppia fornisce ColorlessColorless.",
		pt: "A Energia Incolor Dupla fornece Energias ColorlessColorless.",
		de: "Doppel-Farblos-Energie liefert {C}{C}-Energie."
	},

	energyType: "Special",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293452,
				tcgplayer: 124103
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293452,
				tcgplayer: 124103
			}
		},
	]
}

export default card
