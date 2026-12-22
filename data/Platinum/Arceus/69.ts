import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Nosepass LV. 13",
		de: "Nasgnet",
		it: "Nosepass",
		es: "Nosepass"
	},

	illustrator: "Midori Harada",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [299],
	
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
				en: "Harden",
				de: "Härtner",
				it: "Rafforzatore",
				es: "Fortaleza"
			},
			effect: {
				en: "During your opponent's next turn, if Nosepass would be damaged by an attack, prevent that attack's damage done to Nosepass if that damage is 30 or less.",
				de: "Wenn Nasgnet während des nächsten Zuges deines Gegners durch einen Angriff 30 oder weniger Schadenspunkte zugefügt wurden, verhindere diesen Schaden."
			},

		},
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Knock Away",
				de: "Zurückschlagen",
				it: "Scaraventa",
				es: "Noquear de lejos"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 20 damage plus 10 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 20 Schadenspunkte plus 10 weitere Schadenspunkte zu."
			},
			damage: "20+",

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
		en: "When endangered, it may protect itself by raising its magnetism and drawing iron objects to its body.",
		de: "Es schützt sich bei Gefahr durch Gegenstände aus Eisen, die es mit erhöhtem Magnetismus an sich zieht."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87803,
				cardmarket: 278941,
				cardtrader: 125822
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278941,
				tcgplayer: 87803,
				cardtrader: 125822
			}
		},
	],

}

export default card
