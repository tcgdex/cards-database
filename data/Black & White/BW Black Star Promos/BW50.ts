import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "Tropical Beach",
		fr: "Plage Tropicale",
	},
	illustrator: undefined,
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [25, 54, 511, 513, 515],

	effect: {
		en: "Once during each player's turn, that player may draw cards until he or she has 7 cards in his or her hand. If he or she does, that player's turn ends. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
		fr: "Une seule fois pendant le tour de chaque joueur, ce joueur peut piocher des cartes jusqu'à ce qu'il ait 7 cartes dans sa main. Dans ce cas, son tour est terminé.",
	},
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2012"],
			thirdParty: {
				cardmarket: 279875
			},
		}
	]
}

export default card
