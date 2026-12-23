import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Dual Ball",
		fr: "Double balle",
		de: "Dual Ball*"
	},

	illustrator: undefined,
	rarity: "Uncommon",
	category: "Trainer",
	trainerType: "Stadium",
	set: Set,

	effect: {
		en: "Flip 2 coins. For each heads, search your deck for a Basic Pokémon card other than a Baby Pokémon card, show it to your opponent, and put it into your hand. Shuffle your deck afterward.",
		fr: "Lancez 2 pièces. Pour chaque face, cherchez une carte Pokémon de base dans votre deck, montrez-la à votre adversaire et placez-la dans votre main. Mélangez ensuite votre deck.",
		de: "Wirf 2 Münzen. Durchsuche für jeden „Kopf“ dein Deck nach einer Basis-Pokémonkarte (allerdings keiner Baby-Pokémonkarte), zeige sie deinem Gegner und nimm sie auf deine Hand. Mische dein Deck danach."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84984,
				cardmarket: 275014,
				cardtrader: 118824
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 84984,
				cardmarket: 275014,
				cardtrader: 118824
			},
		},
	],
}

export default card
