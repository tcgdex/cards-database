import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Omanyte LV. 38",
		de: "Amonitas",
		it: "Omanyte",
		es: "Omanyte"
	},

	illustrator: "Aya Kusube",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [138],
	
	hp: 80,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Helix Fossil",
		de: "Helixfossil",
		it: "Helixfossile",
		es: "Fósil Helix"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Water",
			],
			name: {
				en: "Collect",
				de: "Sammeln",
				it: "Raccolta",
				es: "Coleccionar"
			},
			effect: {
				en: "Draw 3 cards.",
				de: "Ziehe 3 Karten."
			},

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tickle",
				de: "Spaßkanone",
				it: "Solletico",
				es: "Cosquillas"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt gelähmt."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "A Pokémon that was resurrected from a fossil using modern science. It swam in ancient seas.",
		de: "Dieses PKMN wurde von der modernen Wissenschaft aus einem Fossil geschaffen. Es lebte im urzeitlichen Meer."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87861,
				cardmarket: 278942,
				cardtrader: 125824
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278942,
				tcgplayer: 87861,
				cardtrader: 125824
			}
		},
	],

}

export default card
