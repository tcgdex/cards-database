import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Energy Restore",
		de: "Energiewiederherstellung",
		it: "Ripristina Energia",
		es: "Recuperar Energía"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Flip 3 coins. For each heads, put a basic Energy card from your discard pile into your hand. If you don't have that many basic Energy cards in your discard pile, put all of them into your hand.",
		de: "Wirf 3 Münzen. Nimm für jedes Mal, wenn die Münze „Kopf“ gezeigt hat, eine Basis-Energiekarte von deinem Ablagestapel auf deine Hand. Falls du nicht genug Basis-Energiekarten in deinem Ablagestapel hast, nimm so viele wie möglich auf deine Hand."
	},

	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85229,
				cardmarket: 278958,
				cardtrader: 125856
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278958,
				tcgplayer: 85229,
				cardtrader: 125856
			}
		},
	],

	retreat: 0
}

export default card
