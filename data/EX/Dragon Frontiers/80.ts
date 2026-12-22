import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Professor Oak's Research",
		fr: "La recherche du Prof. Chen",
		de: "Prof. Eichs Nachforschungen"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Supporter",

	effect: {
		en: "You can play only one Supporter card each turn. When you play this card, put it next to your Active Pokémon. When your turn ends, discard this card. Shuffle your hand into your deck, then draw 5 cards.",
		fr: "Mélangez votre main à votre deck. Ensuite, piochez 5 cartes.",
		de: "Mische deine Handkarten in dein Deck und ziehe dann 5 Karten.",
	},

	thirdParty: {
		cardmarket: 277285,
		tcgplayer: 88404
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 277285,
				tcgplayer: 88404,
				cardtrader: 115694
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277285,
				tcgplayer: 88404,
				cardtrader: 115694
			}
		}
	]
}

export default card
