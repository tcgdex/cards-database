import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Shinx LV. 13",
		de: "Sheinux",
		it: "Shinx",
		es: "Shinx"
	},

	illustrator: "sui",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [403],
	
	hp: 60,

	types: [
		"Lightning"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Gnaw",
				de: "Nagen",
				it: "Rosicchiamento",
				es: "Roer"
			},

			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Swagger",
				de: "Angeberei",
				it: "Bullo",
				es: "Contoneo"
			},
			effect: {
				en: "Flip a coin. If heads, discard an Energy card attached to the Defending Pokémon.",
				de: "Wirf 1 Münze. Bei „Kopf“ lege 1 Energiekarte, die am Verteidigenden Pokémon angelegt ist, auf den Ablagestapel deines Gegners."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Metal",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "The extension and contraction of its muscles generates electricity. It glows when in trouble.",
		de: "Es erzeugt Elektrizität durch das Strecken und Zusammenziehen seiner Muskeln. Bei Bedrohung glüht es."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89177,
				cardmarket: 278946,
				cardtrader: 125832
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278946,
				tcgplayer: 89177,
				cardtrader: 125832
			}
		},
	],

}

export default card
