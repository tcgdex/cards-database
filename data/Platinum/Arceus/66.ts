import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Gulpin LV. 19",
		de: "Schluppuck",
		it: "Gulpin",
		es: "Gulpin"
	},

	illustrator: "Sumiyoshi Kizuki",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [316],
	
	hp: 60,

	types: [
		"Psychic"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Collect",
				de: "Sammeln",
				it: "Raccolta",
				es: "Coleccionar"
			},
			effect: {
				en: "Draw a card.",
				de: "Ziehe 1 Karte."
			},

		},
		{
			cost: [
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Drool",
				de: "Sabbern",
				it: "Sbavare",
				es: "Babeo"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "Almost all of its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows.",
		de: "Sein Körper besteht fast nur aus Magen. Seine starken Verdauungssäfte zersetzen alles sehr schnell."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85979,
				cardmarket: 278938,
				cardtrader: 125816
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278938,
				tcgplayer: 85979,
				cardtrader: 125816
			}
		},
	],

}

export default card
