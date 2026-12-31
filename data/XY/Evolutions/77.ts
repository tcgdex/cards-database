import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Energy Retrieval",
		fr: "Récupération d'Énergie",
		es: "Recuperación de Energía",
		it: "Recupero di Energia",
		pt: "Recuperação de Energia",
		de: "Energie-Zugewinn"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Prenez 2 cartes Énergie de base dans votre pile de défausse et ajoutez-les à votre main.",
		en: "Put 2 basic Energy cards from your discard pile into your hand.",
		es: "Pon 2 cartas de Energía Básica de tu pila de descartes en tu mano.",
		it: "Prendi due carte Energia base dalla tua pila degli scarti e aggiungile alle carte che hai in mano.",
		pt: "Coloque 2 cards de Energias básicas da pilha de descarte em sua mão.",
		de: "Nimm 2 Basis-Energiekarten von deinem Ablagestapel auf deine Hand. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293437,
				tcgplayer: 124090
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293437,
				tcgplayer: 124090
			}
		},
	]
}

export default card
