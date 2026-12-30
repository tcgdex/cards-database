import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Bianca",
		fr: "Bianca",
		es: "Bel",
		it: "Belle",
		pt: "Bianca",
		de: "Bell"
	},

	illustrator: "Yusuke Ohmura",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Piochez des cartes jusqu'à ce que vous ayez 6 cartes en main.",
		en: "Draw cards until you have 6 cards in your hand.",
		es: "Roba cartas hasta que tengas 6 cartas en tu mano.",
		it: "Pesca fino ad avere sei carte in mano.",
		pt: "Compre cards até ter 6 cards em sua mão.",
		de: "Ziehe so viele Karten, bis du 6 Karten auf der Hand hast. Du kannst während deines Zuges (vor deinem Angriff) nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280055,
				tcgplayer: 83814,
				cardtrader: 118280
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280055,
				tcgplayer: 83814,
				cardtrader: 118280
			}
		},
	],
}

export default card
