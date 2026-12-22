import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Kirlia δ",
		fr: "Kirlia δ",
		de: "Kirlia δ"
	},

	illustrator: "Kyoko Umemoto",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		281,
	],

	hp: 70,

	types: [
		"Fire",
	],

	evolveFrom: {
		en: "Ralts",
		fr: "Tarsal"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Flickering Flames",
				fr: "Flammes vacillantes",
				de: "Züngelnde Flammen"
			},
			effect: {
				en: "The Defending Pokémon is now Asleep.",
				fr: "Le Pokémon Défenseur est maintenant Endormi.",
				de: "Das Verteidigende Pokémon schläft jetzt."
			},
			damage: 20,

		},
		{
			cost: [
				"Fire",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Smack",
				fr: "Claque",
				de: "Klatscher"
			},

			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],


	retreat: 1,

	thirdParty: {
		cardmarket: 277238
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 277238,
				tcgplayer: 86473,
				cardtrader: 115599
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277238,
				tcgplayer: 86473,
				cardtrader: 115599
			}
		}
	]
}

export default card
