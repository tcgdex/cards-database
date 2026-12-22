import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Luxio LV. 25",
		de: "Luxio",
		it: "Luxio",
		es: "Luxio"
	},

	illustrator: "Suwama Chiaki",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [404],
	
	hp: 80,

	types: [
		"Lightning"
	],

	evolveFrom: {
		en: "Shinx",
		de: "Sheinux",
		it: "Shinx",
		es: "Shinx"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Kick",
				de: "Tritt",
				it: "Calcio",
				es: "Patada"
			},

			damage: 20,

		},
		{
			cost: [
				"Lightning",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Discharge",
				de: "Ladungsstoß",
				it: "Scarica",
				es: "Chispazo"
			},
			effect: {
				en: "Discard all Lightning Energy attached to Luxio. Flip a coin for each Energy card you discarded. This attack does 40 damage times the number of heads.",
				de: "Entferne alle {L}-Energien von Luxio und lege sie auf deinen Ablagestapel. Wirf für jede auf diese Weise auf deinen Ablagestapel gelegte Energiekarte 1 Münze. Dieser Angriff fügt 40 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "40×",

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+20"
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
		en: "Strong electricity courses through the tips of its sharp claws. A light scratch causes fainting in foes.",
		de: "Durch die Spitzen seiner scharfen Krallen strömt Elektrizität. Selbst kleine Kratzer verursachen Ohnmacht."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86942,
				cardmarket: 278915,
				cardtrader: 125770
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278915,
				tcgplayer: 86942,
				cardtrader: 125770
			}
		},
	],

}

export default card
