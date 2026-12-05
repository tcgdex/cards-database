import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Maintenance",
		fr: "Entretien",
		es: "Mantenimiento",
		it: "Manutenzione",
		pt: "Manutenção",
		de: "Wartung"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Mélangez 2 cartes de votre main avec votre deck. (Si vous ne pouvez pas mélanger 2 cartes avec votre deck, vous ne pouvez pas jouer cette carte.) Ensuite, piochez une carte.",
		en: "Shuffle 2 cards from your hand into your deck. (If you can't shuffle 2 cards into your deck, you can't play this card.) Then, draw a card.",
		es: "Pon 2 cartas de tu mano en tu baraja y barájalas todas. (Si no puedes poner 2 cartas, no puedes jugar esta carta). Después, roba 1 carta.",
		it: "Rimischia due carte dalla tua mano nel tuo mazzo (se non puoi rimischiare due carte nel tuo mazzo, non potrai giocare questa carta). Poi, pesca una carta.",
		pt: "Embaralhe 2 cards da sua mão em seu baralho. (Se você não puder embaralhar 2 cards em seu baralho, não poderá jogar esse card.) Em seguida, compre um card.",
		de: "Mische 2 Karten von deiner Hand in dein Deck. (Wenn du keine 2 Karten in dein Deck mischen kannst, kannst du diese Karte nicht spielen.) Ziehe anschließend 1 Karte. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293441,
				tcgplayer: 124092
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293441,
				tcgplayer: 124092
			}
		},
	]
}

export default card
