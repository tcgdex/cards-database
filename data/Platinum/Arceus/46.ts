import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Ponyta LV. 8",
		de: "Ponita",
		it: "Ponyta",
		es: "Ponyta"
	},

	illustrator: "Kanako Eo",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [77],
	
	hp: 40,

	types: [
		"Fire"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Ascension",
				de: "Aufstieg",
				it: "Ascensione",
				es: "Ascensión"
			},
			effect: {
				en: "Search your deck for a card that evolves from Ponyta and put it onto Ponyta. (This counts as evolving Ponyta.) Shuffle your deck afterward.",
				de: "Durchsuche dein Deck nach einer Karte, die sich aus Ponita entwickelt, und lege diese auf Ponita. (Dies zählt als Entwickeln von Ponita.) Mische dein Deck danach."
			},

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Combustion",
				de: "Glühen",
				it: "Fuoco Continuo",
				es: "Combustión"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "As a newborn, it can barely stand. However, through galloping, its legs are made tougher and faster.",
		de: "Neugeboren kann es kaum stehen. Durch das Galoppieren werden seine Beine aber schneller und kräftiger."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88289,
				cardmarket: 278918,
				cardtrader: 125776
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278918,
				tcgplayer: 88289,
				cardtrader: 125776
			}
		},
	],

}

export default card
