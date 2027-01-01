import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Lanette's Net Search",
		fr: "Annette surfe sur le net",
		de: "Lanette's Internet Suche"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Supporter",

	effect: {
		en: "You can play only one Supporter card each turn. When you play this card, put it next to your Active Pokémon. When your turn ends, discard this card. Search your deck for up to 3 different types of Basic Pokémon cards (excluding Baby Pokémon), show them to your opponent, and put them into your hand. Shuffle your deck afterward.",
		fr: "Choisissez dans dans votre deck jusqu'à 3 types de cartes Pokémon de base différents (Bébé Pokémon exclus), montrez-les à votre adversaire et placez-les dans votre main. Ensuite, mélangez votre deck.",
		de: "Search your deck for up to 3 different types of Basic Pokémon cards (excluding Baby Pokémon), show them to your opponent, and put them into your hand. Shuffle your deck afterward.",
	},

	thirdParty: {
		tcgplayer: 86598,
		cardmarket: 276588
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86598,
				cardmarket: 276588,
				cardtrader: 115891
			},
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 86598,
				cardmarket: 276588,
				cardtrader: 115891
			},
		}
	],
}

export default card
