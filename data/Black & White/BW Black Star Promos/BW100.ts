import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "N",
		fr: "N",
	},
	illustrator: "Yusuke Ohmura",
	rarity: "Uncommon",
	category: "Trainer",

	set: Set,











	effect: {
		en: "Each player shuffles his or her hand into his or her deck. Then, each player draws a card for each of his or her remaining Prize cards. You may play only 1 Supporter card during your turn (before your attack).",
		fr: "Chaque joueur mélange sa main avec son deck. Ensuite, chaque joueur pioche une carte pour chacune des cartes Récompense qu'il lui reste.",
	},
	trainerType: "Supporter",

	variants: [
		{
			type: "reverse",
			stamp: ["player-rewards-program"],
			thirdParty: {
				cardmarket: 371592,
				tcgplayer: 87677
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 279920,
				tcgplayer: 123622
			},
		},
	],
}

export default card
