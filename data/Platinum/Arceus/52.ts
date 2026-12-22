import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Bagon LV. 18",
		de: "Kindwurm",
		it: "Bagon",
		es: "Bagon"
	},

	illustrator: "Naoyo Kimura",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [371],
	
	hp: 60,

	types: [
		"Colorless"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Smash Kick",
				de: "Schmetterkick",
				it: "Calcio Esplosivo",
				es: "Patada Destrucción"
			},

			damage: 10,

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Super Singe",
				de: "Super-Versengung",
				it: "Super Scottata",
				es: "Superquemadura"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Burned.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt verbrannt."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Colorless",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "Dreaming of one day flying, it practices by leaping off cliffs every day.",
		de: "Es träumt davon, eines Tages fliegen zu können und springt daher jeden Tag von hohen Klippen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 83699,
				cardmarket: 278924,
				cardtrader: 125788
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278924,
				tcgplayer: 83699,
				cardtrader: 125788
			}
		},
	],

}

export default card
