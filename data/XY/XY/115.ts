import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Cassius",
		fr: "Olivier",
		es: "Olivier",
		it: "Oliviero",
		pt: "Cassius",
		de: "Olivier"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Mélangez l'un de vos Pokémon et toutes les cartes qui lui sont attachées avec votre deck.",
		en: "Shuffle 1 of your Pokémon and all cards attached to it into your deck.",
		es: "Pon 1 de tus Pokémon y todas las cartas unidas a él en tu baraja, y barájalas todas.",
		it: "Rimischia uno dei tuoi Pokémon e tutte le carte a esso assegnate nel tuo mazzo.",
		pt: "Embaralhe 1 dos seus Pokémon e todos os cards ligados a ele em seu baralho.",
		de: "Mische 1 deiner Pokémon und alle an es angelegten Karten zurück in dein Deck. Du kannst während deines Zuges (vor deinem Angriff) nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281452,
				tcgplayer: 84124
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 281452,
				tcgplayer: 84124
			}
		}
	]
}

export default card
