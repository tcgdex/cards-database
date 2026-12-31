import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Panpour",
		fr: "Flotajou",
		es: "Panpour",
		it: "Panpour",
		pt: "Panpour",
		de: "Sodamak"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		515,
	],

	hp: 70,

	types: [
		"Water",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Collect",
				fr: "Collecte",
				de: "Sammeln",
				it: "Raccolta",
				es: "Coleccionar"
			},
			effect: {
				en: "Draw a card.",
				fr: "Piochez une carte.",
				de: "Ziehe 1 Karte."
			},

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Scratch",
				fr: "Griffe",
				de: "Kratzer",
				it: "Graffio",
				es: "Arañazo"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "It does not thrive in dry environments. It keeps itself damp by shooting water stored in its head tuft from its tail.",
		de: "Es wringt Wasser aus dem Büschel auf seinem Kopf und bespritzt damit Gegner. Kein Pokémon für trockene Gegenden."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279987,
				tcgplayer: 87928,
				cardtrader: 118141
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279987,
				tcgplayer: 87928,
				cardtrader: 118141
			}
		},
	],
}

export default card
