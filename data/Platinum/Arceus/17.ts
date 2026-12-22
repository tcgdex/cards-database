import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Gengar LV. 46",
		de: "Gengar",
		it: "Gengar",
		es: "Gengar"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [94],

	hp: 120,

	types: [
		"Psychic"
	],

	evolveFrom: {
		en: "Haunter",
		de: "Alpollo",
		it: "Haunter",
		es: "Haunter"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Sharpshooting",
				de: "Scharfschuss",
				it: "Tiratore Scelto",
				es: "Francotirador"
			},
			effect: {
				en: "Choose 1 of your opponent's Pokémon. This attack does 40 damage to that Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Wähle 1 Pokémon deines Gegners. Dieser Angriff fügt dem gewählten Pokémon 40 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},

		},
		{
			cost: [
				"Psychic",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Poison Jab",
				de: "Gifthieb",
				it: "Velenpuntura",
				es: "Puya nociva"
			},
			effect: {
				en: "The Defending Pokémon is now Poisoned.",
				de: "Das Verteidigende Pokémon ist jetzt vergiftet."
			},
			damage: 60,

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "+30"
		},
	],

	resistances: [
		{
			type: "Colorless",
			value: "-20"
		},
	],

	description: {
		en: "The leer that floats in darkness belongs to a Gengar delighting in casting curses on people.",
		de: "Der heimtückische Blick im Dunkel gehört einem GENGAR, das sich freut, Flüche auszustoßen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85678,
				cardmarket: 278889,
				cardtrader: 125718
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278889,
				tcgplayer: 85678,
				cardtrader: 125718
			}
		},
	],

	retreat: 0
}

export default card
