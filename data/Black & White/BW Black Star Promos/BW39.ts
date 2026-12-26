import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "Battle City",
		fr: "Ville Combat",
	},
	illustrator: "Hideaki Hakozaki",
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [150, 646],

	effect: {
		en: "Once during each player's turn, that player may flip a coin. If heads, the player draws a card. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
		fr: "Une seule fois pendant le tour de chaque joueur, ce joueur peut lancer une pièce. Si c’est face, ce joueur pioche une carte.",
	},
	trainerType: "Stadium",

	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 279941,
				tcgplayer: 83739
			},
		},
	],
}

export default card
