import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Shelgon LV. 34",
		de: "Draschel",
		it: "Shelgon",
		es: "Shelgon"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [372],
	
	hp: 80,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Bagon",
		de: "Kindwurm",
		it: "Bagon",
		es: "Bagon"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Scrunch",
				de: "Zähneknirschen",
				it: "Schiacciamento",
				es: "Acurruque"
			},
			effect: {
				en: "Flip a coin. If heads, prevent all damage done to Shelgon during your opponent's next turn.",
				de: "Wirf 1 Münze. Bei „Kopf“ verhindere allen Schaden, der Draschel im nächsten Zug deines Gegners durch Angriffe zugefügt würde."
			},

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Dragon Bump",
				de: "Drachenrempler",
				it: "Dragoscontro",
				es: "Bote dragón"
			},
			effect: {
				en: "If Shelgon has any basic Fire Energy and any basic Water Energy attached to it, this attack does 40 damage plus 20 more damage.",
				de: "Wenn mindestens 1 {R}-Basis-Energiekarte und 1 {W}-Basis-Energiekarte an Draschel angelegt sind, fügt dieser Angriff 40 Schadenspunkte plus 20 weitere Schadenspunkte zu."
			},
			damage: "40+",

		},
	],

	weaknesses: [
		{
			type: "Colorless",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "Within its rugged shell, its cells have begun changing. The shell peels off the instant it evolves.",
		de: "Die Zellen seines Panzers fingen an, sich zu verändern. Er fällt ab, sobald sich das PKMN entwickelt."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89129,
				cardmarket: 278920,
				cardtrader: 125780
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278920,
				tcgplayer: 89129,
				cardtrader: 125780
			}
		},
	],

}

export default card
