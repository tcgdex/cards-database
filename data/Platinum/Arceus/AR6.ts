import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Arceus",
		de: "Arceus",
		fr: "Arceus"
	},

	illustrator: "Wataru Kawahara",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [493],

	hp: 70,

	types: [
		"Lightning"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Lightning",
				"Colorless",
			],
			name: {
				en: "Lightning Turn",
				de: "Blitzartige Drehung",
				fr: "Tour éclair"
			},
			effect: {
				en: "Switch Arceus with 1 of your Benched Pokémon.",
				de: "Tausche Arceus gegen 1 Pokémon auf deiner Bank aus.",
				fr: "Échangez Arceus avec 1 des Pokémon de votre Banc."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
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
		en: "It is described in mythology as the Pokémon that shaped the universe with its 1,000 arms.",
		de: "Die Mythologie nennt dieses PKMN als Former des Universums, wobei es seine tausend Arme eingesetzt hat."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 278862,
				tcgplayer: 83597,
				cardtrader: 125886
			}
		}
	]
}

export default card
