import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "Victory Cup",
		fr: "Coupe Victoire",
	},
	illustrator: "5ban Graphics",
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [494, 495, 498, 501, 643, 644],

	effect: {
		en: "Flip a coin. If heads, search your deck for a Pokémon, reveal it, and put it into your hand. Shuffle your deck afterward. You may play as many Item cards as you like during your turn (before your attack).",
		fr: "Lancez une pièce. Si c’est face, cherchez un Pokémon dans votre deck, montrez-le, puis ajoutez-le à votre main. Mélangez ensuite votre deck.",
	},
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			stamp: ["battle-road-autumn-2011", "1st-place"],
			thirdParty: {
				cardmarket: 279943,
				tcgplayer: 90353
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-autumn-2012", "1st-place"],
			thirdParty: {
				cardmarket: 279943,
				tcgplayer: 96860
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2012", "1st-place"],
			thirdParty: {
				cardmarket: 279943,
				tcgplayer: 96865
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2013", "1st-place"],
			thirdParty: {
				cardmarket: 279943,
				tcgplayer: 96866
			},
		},
	],
}

export default card
