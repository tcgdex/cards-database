import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Haunter LV. 37",
		de: "Alpollo",
		it: "Haunter",
		es: "Haunter"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [93],
	
	hp: 80,

	types: [
		"Psychic"
	],

	evolveFrom: {
		en: "Gastly",
		de: "Nebulak",
		it: "Gastly",
		es: "Gastly"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Psyshot",
				de: "Psychoschock",
				it: "Psicosparo",
				es: "Disparo psi"
			},

			damage: 20,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Shadow Bind",
				de: "Schattenbindung",
				it: "Legami d’Ombra",
				es: "Atadura sombría"
			},
			effect: {
				en: "The Defending Pokémon can't retreat during your opponent's next turn.",
				de: "Das Verteidigende Pokémon kann sich im nächsten Zug deines Gegners nicht zurückziehen."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "+20"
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
		en: "It likes to lurk in the dark and tap shoulders with a gaseous hand. Its touch causes endless shuddering.",
		de: "Lauert in der Dunkelheit. Die Berührung seiner gasförmigen Hand erzeugt endloses Schaudern."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86030,
				cardmarket: 278914,
				cardtrader: 125768
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278914,
				tcgplayer: 86030,
				cardtrader: 125768
			}
		},
	],

}

export default card
