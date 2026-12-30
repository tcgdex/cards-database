import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Weakness Guard",
		fr: "Garde faiblesse",
		de: "Weakness Guard*"
	},

	illustrator: "Jungo Suzuki",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	cameoDexIds: [4],

	effect: {
		en: "Attach this card to 1 of your Pokémon. Discard it at the end of your opponent's next turn. As long as this card is attached, this Pokémon has no Weakness.",
		fr: "Attachez cette carte à l'un de vos Pokémon. Défaussez-vous en à la fin du prochain tour de votre adversaire.",
		de: "Lege diese Karte an 1 deiner Pokémon an. Lege sie am Ende des nächsten Zuges deines Gegners auf deinen Ablagestapel. Solange diese Karte an es angelegt ist, hat das Pokémon keine Schwäche."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90530,
				cardmarket: 275217,
				cardtrader: 110359
			}
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 90530,
				cardmarket: 275217,
				cardtrader: 110359
			}
		},
		{
			type: "normal",
			stamp: ["kevin-nguyen"],
			thirdParty: {
				tcgplayer: 477463
			}
		}
	]
}

export default card
