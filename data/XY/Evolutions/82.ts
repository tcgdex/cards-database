import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Pokédex",
		fr: "Pokédex",
		es: "Pokédex",
		it: "Pokédex",
		pt: "Pokédex",
		de: "Pokédex"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Regardez les 5 cartes du dessus de votre deck et replacez-les dans l'ordre de votre choix.",
		en: "Look at the top 5 cards of your deck and put them back in any order.",
		es: "Mira las 5 primeras cartas de tu baraja y vuelve a ponerlas en la parte superior de tu baraja en el orden que quieras.",
		it: "Guarda le prime cinque carte del tuo mazzo e rimettile a posto nell'ordine che preferisci.",
		pt: "Olhe os 5 primeiros cards do seu baralho e coloque-os de volta em qualquer ordem.",
		de: "Schau dir die obersten 5 Karten deines Decks an und lege sie in beliebiger Reihenfolge zurück in dein Deck. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293444,
				tcgplayer: 124095
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293444,
				tcgplayer: 124095
			}
		},
	]
}

export default card
