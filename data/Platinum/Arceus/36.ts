import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Gastly LV. 16",
		de: "Nebulak",
		it: "Gastly",
		es: "Gastly"
	},

	illustrator: "kawayoo",
	rarity: "Uncommon",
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
				"Psychic",
			],
			name: {
				en: "Lick",
				de: "Schlecker",
				it: "Leccata",
				es: "Lengüetazo"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt gelähmt."
			},
			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Night Shade",
				de: "Nachtnebel",
				it: "Ombra Notturna",
				es: "Tinieblas"
			},
			effect: {
				en: "Does 10 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Dieser Angriff fügt 1 Pokémon auf der Bank deines Gegners 10 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},
			damage: 10,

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
				tcgplayer: 85654,
				cardmarket: 278908,
				cardtrader: 125756
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278908,
				tcgplayer: 85654,
				cardtrader: 125756
			}
		},
	],

}

export default card
