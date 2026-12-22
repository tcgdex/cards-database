import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Eco Arm",
		fr: "Bras Écologique",
		es: "Brazo Ecológico",
		it: "Braccio Ecologico",
		pt: "Braço de Eco",
		de: "Öko-Arm"
	},

	illustrator: "Toyste Beach",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Mélangez 3 cartes Outil Pokémon de votre pile de défausse avec votre deck.",
		en: "Shuffle 3 Pokémon Tool cards from your discard pile into your deck.",
		es: "Pon 3 cartas de Herramienta Pokémon de tu pila de descartes en tu baraja y barájalas todas.",
		it: "Rimischia tre carte Oggetto Pokémon dalla tua pila degli scarti nel tuo mazzo.",
		pt: "Embaralhe 3 cards de Ferramenta Pokémon da sua pilha de descarte no seu baralho.",
		de: "Mische 3 Pokémon-Ausrüstungen aus deinem Ablagestapel in dein Deck."
	},

	trainerType: "Item",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284252,
				tcgplayer: 101492,
				cardtrader: 109977
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284252,
				tcgplayer: 101492,
				cardtrader: 109977
			}
		}
	],
}

export default card
