import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Copycat",
		fr: "Copieuse",
		de: "Nachahmerin"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	trainerType: "Supporter",
	set: Set,

	cameoDexIds: [25],

	effect: {
		en: "You can play only one Supporter card each turn. When you play this card, put it next to your Active Pokémon. When your turn ends, discard this card. Shuffle your hand into your deck. Then, count the number of cards in your opponent's hand and draw that many cards.",
		fr: "Mélangez votre main avec votre deck. Comptez ensuite le nombre de cartes dans la main de votre adversaire et piochez autant de cartes.",
		de: "Du kannst in jedem Zug nur eine Unterstützerkarte spielen. Wenn du diese Karte ausspielst, lege sie neben dein Aktives Pokémon. Lege diese Karte am Ende deines Zuges auf deinen Ablagestapel. Mische deine Hand in dein Deck. Zähle dann die Anzahl an Karten auf der Hand deines Gegners und ziehe so viele Karten.",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84423,
				cardmarket: 275013,
				cardtrader: 118822
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 84423,
				cardmarket: 275013,
				cardtrader: 118822
			},
		},
		{
			type: "normal",
			stamp: ["chris-fulop"],
			thirdParty: {
				cardmarket: 871837,
				tcgplayer: 477371,
			},
		},
		{
			type: "normal",
			stamp: ["tsuguyoshi-yamato"],
			thirdParty: {
				cardmarket: 871839,
				tcgplayer: 477372,
			},
		},
		{
			type: "normal",
			stamp: ["reed-weichler"],
			thirdParty: {
				cardmarket: 871838,
				tcgplayer: 477373,
			},
		},
		{
			type: "normal",
			stamp: ["takashi-yoneda"],
			thirdParty: {
				cardmarket: 871565,
				tcgplayer: 477503,
			},
		},
	],
}

export default card
