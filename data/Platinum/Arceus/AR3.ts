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

	hp: 80,

	types: [
		"Fire"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fire",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Bright Flame",
				de: "Helle Flamme",
				fr: "Flamme éclatante"
			},
			effect: {
				en: "Flip a coin. If tails, discard 2 Energy attached to Arceus.",
				de: "Wirf 1 Münze. Bei „Zahl“ entferne 2 Energien, die an Arceus angelegt sind, und lege sie auf deinen Ablagestapel.",
				fr: "Lancez une pièce. Si c'est pile, défaussez 2 Énergies attachées à Arceus."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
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
				cardmarket: 278863,
				tcgplayer: 83594,
				cardtrader: 125883
			}
		}
	]
}

export default card
