import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Level Ball",
		fr: "Niveau Ball",
		es: "Nivel Ball",
		it: "Level Ball",
		pt: "Bola de Nível",
		de: "Levelball"
	},

	illustrator: "Toyste Beach",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Cherchez dans votre deck un Pokémon avec 90 PV ou moins, montrez-le, puis ajoutez-le à votre main. Mélangez ensuite votre deck.",
		en: "Search your deck for a Pokémon with 90 HP or less, reveal it, and put it into your hand. Shuffle your deck afterward.",
		es: "Busca en tu baraja 1 Pokémon con 90 PS o menos, enséñalo y ponlo en tu mano. Baraja las cartas de tu baraja después.",
		it: "Cerca nel tuo mazzo un Pokémon con un massimo di 90 PS, mostralo e aggiungilo alle carte che hai in mano. Poi rimischia le carte del tuo mazzo.",
		pt: "Procure um Pokémon com 90 PS ou menos em seu baralho, revele-o e coloque-o na sua mão. Em seguida, embaralhe seus cards.",
		de: "Durchsuche dein Deck nach 1 Pokémon mit 90 oder weniger KP, zeige es deinem Gegner und nimm es auf deine Hand. Mische anschließend dein Deck."
	},

	trainerType: "Item",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284257,
				tcgplayer: 101498,
				cardtrader: 109987
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284257,
				tcgplayer: 101498,
				cardtrader: 109987
			}
		}
	],
}

export default card
