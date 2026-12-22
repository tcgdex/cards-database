import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Cheren",
		fr: "Tcheren",
		es: "Cheren",
		it: "Komor",
		pt: "Cheren",
		de: "Cheren"
	},

	illustrator: "Yusuke Ohmura",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Piochez 3 cartes.",
		en: "Draw 3 cards.",
		es: "Roba 3 cartas.",
		it: "Pesca tre carte.",
		pt: "Compre 3 cards.",
		de: "Ziehe 3 Karten. Du kannst während deines Zuges (vor deinem Angriff) nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280056,
				tcgplayer: 84248,
				cardtrader: 118282
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280056,
				tcgplayer: 84248,
				cardtrader: 118282
			}
		},
	],
}

export default card
