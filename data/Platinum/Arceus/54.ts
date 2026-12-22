import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Bronzor LV. 15",
		de: "Bronzel",
		it: "Bronzor",
		es: "Bronzor"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [436],
	
	hp: 60,

	types: [
		"Metal"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Metal",
			],
			name: {
				en: "Hypnosis",
				de: "Hypnose",
				it: "Ipnosi",
				es: "Hipnosis"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Asleep.",
				de: "Wirf 1 Münze. Bei „Kopf“ schläft das Verteidigende Pokémon jetzt."
			},
			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Spinning Attack",
				de: "Rundumangriff",
				it: "Attacco Rotante",
				es: "Ataque giratorio"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "There are researchers who believe this Pokémon reflected like a mirror in the distant past.",
		de: "Manche Forscher glauben, dass dieses Pokémon in der Vergangenheit wie ein Spiegel reflektierte."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84005,
				cardmarket: 278926,
				cardtrader: 125792
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278926,
				tcgplayer: 84005,
				cardtrader: 125792
			}
		},
	],

}

export default card
