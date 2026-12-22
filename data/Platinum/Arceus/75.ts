import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Snorunt LV. 16",
		de: "Schneppke",
		it: "Snorunt",
		es: "Snorunt"
	},

	illustrator: "Yuka Morii",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [361],
	
	hp: 50,

	types: [
		"Water"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Ice Breath",
				de: "Eishauch",
				it: "Ghiacciospiro",
				es: "Aliento gélido"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt gelähmt."
			},

		},
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Double Headbutt",
				de: "Doppelte Kopfnuss",
				it: "Doppio Bottintesta",
				es: "Cabezazo doble"
			},
			effect: {
				en: "Flip 2 coins. This attack does 20 damage times the number of heads.",
				de: "Wirf 2 Münzen. Dieser Angriff fügt 20 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "20×",

		},
	],

	weaknesses: [
		{
			type: "Metal",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "It is said that several Snorunt gather under giant leaves and live together in harmony.",
		de: "Gerüchten zufolge sammeln sich SCHNEPPKE unter riesigen Blättern und leben dort friedlich zusammen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89403,
				cardmarket: 278947,
				cardtrader: 125834
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278947,
				tcgplayer: 89403,
				cardtrader: 125834
			}
		},
	],

}

export default card
