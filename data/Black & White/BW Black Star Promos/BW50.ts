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
				cardmarket: 279875,
				tcgplayer: 90049
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "champion"],
			thirdParty: {
				cardmarket: 279875
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "top-thirty-two"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96875
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "top-sixteen"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96876
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "quarter-finalist"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96877
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "semi-finalist"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96878
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "finalist"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96879
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "staff"],
			thirdParty: {
				cardmarket: 279875,
				tcgplayer: 96880
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "trent-orndorff"],
			thirdParty: {
				cardmarket: 867505,
				tcgplayer: 481005
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "haruto-kobayashi"],
			thirdParty: {
				cardmarket: 867504,
				tcgplayer: 481004
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "clement-lamberton"],
			thirdParty: {
				cardmarket: 867840,
				tcgplayer: 480755
			},
		},
		{
			type: "normal",
			stamp: ["worlds-2012", "ian-whiton"],
			thirdParty: {
				cardmarket: 867882,
				tcgplayer: 480754
			},
		},
	],
}

export default card
