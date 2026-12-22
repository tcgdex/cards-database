import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Gastly LV. 15",
		de: "Nebulak",
		it: "Gastly",
		es: "Gastly"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [92],
	
	hp: 50,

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
				en: "Gnaw",
				de: "Nagen",
				it: "Rosicchiamento",
				es: "Roer"
			},

			damage: 10,

		},
		{
			cost: [
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Suffocating Gas",
				de: "Würgegas",
				it: "Gas Soffocante",
				es: "Gas asfixiante"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Colorless",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Born from gases, anyone would faint if engulfed by its gaseous body, which contains poison.",
		de: "Eingehüllt in seinen gasförmigen, Gift enthaltenden Körper würde jeder in Ohnmacht fallen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85655,
				cardmarket: 278936,
				cardtrader: 125812
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278936,
				tcgplayer: 85655,
				cardtrader: 125812
			}
		},
	],

}

export default card
