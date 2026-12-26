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

	cameoDexIds: [494, 495, 498, 501],

	effect: {
		en: "Flip a coin. If heads, search your deck for a Pokémon, reveal it, and put it into your hand. Shuffle your deck afterward. You may play as many Item cards as you like during your turn (before your attack).",
		fr: "Lancez une pièce. Si c’est face, cherchez un Pokémon dans votre deck, montrez-le, puis ajoutez-le à votre main. Mélangez ensuite votre deck.",
	},
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			stamp: ["battle-road-autumn-2011", "2nd-place"],
			thirdParty: {
				cardmarket: 279947,
				tcgplayer: 90354
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-autumn-2012", "2nd-place"],
			thirdParty: {
				cardmarket: 279947,
				tcgplayer: 96861
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2012", "2nd-place"],
			thirdParty: {
				cardmarket: 279947,
				tcgplayer: 96864
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2013", "2nd-place"],
			thirdParty: {
				cardmarket: 279947,
				tcgplayer: 96867
			},
		},
	],
}

export default card
