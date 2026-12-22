import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Arceus",
		de: "Arceus",
		fr: "Arceus"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [493],

	hp: 80,

	types: [
		"Psychic"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Psychic",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Mind Bend",
				de: "Gedankenverbiegung",
				fr: "Contrôleur d'esprit"
			},
			effect: {
				en: "The Defending Pokémon is now Confused.",
				de: "Das Verteidigende Pokémon ist jetzt verwirrt.",
				fr: "Le Pokémon Défenseur est maintenant Confus."
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "It is told in mythology that this Pokémon was born before the universe even existed.",
		de: "Die Mythologie erzählt, dass dieses PKMN geboren wurde, bevor das Universum überhaupt existierte."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 278866,
				tcgplayer: 83598,
				cardtrader: 125887
			}
		}
	]
}

export default card
