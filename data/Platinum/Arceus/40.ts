import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Gulpin LV. 21",
		de: "Schluppuck",
		it: "Gulpin",
		es: "Gulpin"
	},

	illustrator: "Sachiko Adachi",
	rarity: "Uncommon",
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
				en: "Endure",
				de: "Ausdauer",
				it: "Resistenza",
				es: "Aguante"
			},
			effect: {
				en: "Flip a coin. If heads, during your opponent's next turn, if Gulpin would be Knocked Out by damage from an attack, Gulpin is not Knocked Out and its remaining HP becomes 10 instead.",
				de: "Wirf 1 Münze. Bei „Kopf“ wird Schluppuck, wenn es im nächsten Zug deines Gegners durch Schaden eines Angriffs kampfunfähig würde, nicht kampfunfähig und hat stattdessen 10 verbliebene KP."
			},

		},
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Pound",
				de: "Pfund",
				it: "Botta",
				es: "Destructor"
			},

			damage: 10,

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
		en: "Almost all of its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows.",
		de: "Sein Körper besteht fast nur aus Magen. Seine starken Verdauungssäfte zersetzen alles sehr schnell."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85978,
				cardmarket: 278912,
				cardtrader: 125764
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278912,
				tcgplayer: 85978,
				cardtrader: 125764
			}
		},
	],

}

export default card
