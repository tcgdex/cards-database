import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Buffer Piece",
		de: "Dämpfender Talisman",
		it: "Paracolpi",
		es: "Parachoques"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Attach Buffer Piece to 1 of your Pokémon that doesn't already have a Pokémon Tool attached to it. If that Pokémon is Knocked Out, discard this card. Any damage done to the Pokémon this card is attached to by an opponent's attack is reduced by 20 (after applying Weakness and Resistance). At the end of your opponent's turn after you played Buffer Piece, discard Buffer Piece.",
		de: "Lege Dämpfender Talisman an 1 deiner Pokémon an, an das noch keine Pokémon-Ausrüstung angelegt ist. Wenn dieses Pokémon kampfunfähig wird, lege Dämpfender Talisman auf den Ablagestapel. Schaden, der dem Pokémon, an das Dämpfender Talisman angelegt ist, durch einen gegnerischen Angriff zugefügt wird, wird um 20 Schadenspunkte reduziert (nachdem Schwäche und Resistenz verrechnet wurden). Nachdem du Dämpfender Talisman ausgespielt hast, lege Dämpfender Talisman am Ende des nächsten Zuges deines Gegners auf den Ablagestapel."
	},

	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84014,
				cardmarket: 278956,
				cardtrader: 125852
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278956,
				tcgplayer: 84014,
				cardtrader: 125852
			}
		},
	],

	retreat: 0
}

export default card
