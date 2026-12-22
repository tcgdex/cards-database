import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Professor Oak's Visit",
		de: "Professor Eichs Besuch",
		it: "Visita del Professor Oak",
		es: "Visita del Prof. Oak"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "You can play only one Supporter card each turn. When you play this card, put it next to your Active Pokémon. When your turn ends, discard this card. Draw 3 cards. Then, choose a card from your hand and put it on the bottom of your deck.",
		de: "Du kannst in jedem Zug nur eine Unterstützerkarte spielen. Wenn du diese Karte ausspielst, lege sie neben dein Aktives Pokémon. Lege diese Karte am Ende deines Zuges auf deinen Ablagestapel. Ziehe 3 Karten. Danach wähle 1 Karte von deiner Hand und lege sie unter dein Deck."
	},

	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88406,
				cardmarket: 278962,
				cardtrader: 125864
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278962,
				tcgplayer: 88406,
				cardtrader: 125864
			}
		},
	],

	retreat: 0
}

export default card
