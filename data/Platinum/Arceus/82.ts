import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Beginning Door",
		fr: "Porte de départ",
		de: "Tor des Ursprungs",
		it: "Portale d’Inizio",
		es: "Portalde inicio"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	cameoDexIds: [493],

	effect: {
		en: "Search your deck for Arceus, show it to your opponent, and put it into your hand. Shuffle your deck afterward.",
		de: "Durchsuche dein Deck nach 1 Arceus-Karte, zeige sie deinem Gegner und nimm sie auf die Hand. Mische dein Deck danach."
	},

	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 83777,
				cardmarket: 278954,
				cardtrader: 125848
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278954,
				tcgplayer: 83777,
				cardtrader: 125848
			}
		},
	],

	retreat: 0
}

export default card
