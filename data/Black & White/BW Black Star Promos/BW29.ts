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

	cameoDexIds: [494],

	effect: {
		en: "Flip a coin. If heads, search your deck for a Pokémon, reveal it, and put it into your hand. Shuffle your deck afterward. You may play as many Item cards as you like during your turn (before your attack).",
		fr: "Lancez une pièce. Si c’est face, cherchez un Pokémon dans votre deck, montrez-le, puis ajoutez-le à votre main. Mélangez ensuite votre deck.",
	},
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			stamp: ["battle-road-autumn-2011", "3rd-place"],
			thirdParty: {
				cardmarket: 279952,
				tcgplayer: 90355
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-autumn-2012", "3rd-place"],
			thirdParty: {
				cardmarket: 279952,
				tcgplayer: 96862
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2012", "3rd-place"],
			thirdParty: {
				cardmarket: 279952,
				tcgplayer: 96863
			},
		},
		{
			type: "holo",
			stamp: ["battle-road-spring-2013", "3rd-place"],
			thirdParty: {
				cardmarket: 279952,
				tcgplayer: 96868
			},
		},
	],
}

export default card
