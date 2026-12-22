import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Makuhita LV. 21",
		de: "Makuhita",
		it: "Makuhita",
		es: "Makuhita"
	},

	illustrator: "sui",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [296],
	
	hp: 70,

	types: [
		"Fighting"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Sand Attack",
				de: "Sandwirbel",
				it: "Turbosabbia",
				es: "Ataque arena"
			},
			effect: {
				en: "If the Defending Pokémon tries to attack during your opponent's next turn, your opponent flips a coin. If tails, that attack does nothing.",
				de: "Falls das Verteidigende Pokémon während des nächsten Zuges deines Gegners angreift, wirft dein Gegner 1 Münze. Bei „Zahl“ hat dieser Angriff keine Auswirkungen."
			},

		},
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Magnum Punch",
				de: "Magnum-Schlag",
				it: "Superpugno",
				es: "Puño magnum"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "+10"
		},
	],

	retreat: 2,

	description: {
		en: "It toughens its body by slamming into thick trees. Many snapped trees can be found near its nest.",
		de: "Es stärkt seinen Körper, indem es gegen Bäume rennt. In seiner Nähe finden sich viele umgekippte Bäume."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87132,
				cardmarket: 278940,
				cardtrader: 125820
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278940,
				tcgplayer: 87132,
				cardtrader: 125820
			}
		},
	],

}

export default card
