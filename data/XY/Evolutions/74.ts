import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Brock's Grit",
		fr: "Vaillance de Pierre",
		es: "Valentía de Brock",
		it: "Tenacia di Brock",
		pt: "Valentia do Brock",
		de: "Rockos Durchhaltevermögen"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Choisissez une combinaison de 6 cartes de Pokémon et d'Énergies de base dans votre pile de défausse et mélangez-les avec votre deck.",
		en: "Shuffle 6 in any combination of Pokémon and basic Energy cards from your discard pile into your deck.",
		es: "Pon, en cualquier combinación, 6 cartas de Pokémon y de Energía Básica de tu pila de descartes en tu baraja y barájalas todas.",
		it: "Rimischia sei carte Pokémon e Energia base, in qualsiasi combinazione, dalla tua pila degli scarti nel tuo mazzo.",
		pt: "Embaralhe qualquer combinação de 6 cards entre Pokémon e Energia básica da sua pilha de descarte para o seu baralho.",
		de: "Mische eine beliebige Kombination aus 6 Pokémon- und Basis-Energiekarten von deinem Ablagestapel zurück in dein Deck. Du kannst während deines Zuges (vor deinem Angriff) nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293434,
				tcgplayer: 124087
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293434,
				tcgplayer: 124087
			}
		},
	]
}

export default card
