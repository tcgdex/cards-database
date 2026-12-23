import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Master Ball",
		fr: "Master ball",
		de: "Meisterball"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Look at 7 cards from the top of your deck. You may choose a Basic Pokémon or Evolution card from those cards, show it your opponent, and put it into your hand. Shuffle the rest into your deck.",
		fr: "Regardez les 7 cartes du dessus de votre deck. Parmi ces cartes, vous pouvez choisir une carte de Pokémon de base ou d'Évolution. Montrez-la à votre adversaire et ajoutez-la à votre main. Mélangez le reste à votre deck.",
		de: "Schaue dir die sieben obersten Karten deines Decks an. Du kannst von diesen Karten eine Basis-Pokémonkarte oder eine Entwicklungskarte nehmen, sie deinem Gegner zeigen und auf deine Hand nehmen. Mische die anderen Karten in dein Deck."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87252,
				cardmarket: 275018,
				cardtrader: 118832
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 87252,
				cardmarket: 275018,
				cardtrader: 118832
			},
		},
	],
	types: [
		"Metal"
	],
}

export default card
