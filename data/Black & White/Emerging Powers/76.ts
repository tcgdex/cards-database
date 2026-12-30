import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Klinklang",
		fr: "Cliticlic",
		es: "Klinklang",
		it: "Klinklang",
		pt: "Klinklang",
		de: "Klikdiklak"
	},

	illustrator: "Akira Komayama",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		601,
	],

	hp: 150,

	types: [
		"Metal",
	],

	evolveFrom: {
		en: "Klang",
		fr: "Clic",
		de: "Kliklak",
		it: "Klang",
		es: "Klang"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Metal",
			],
			name: {
				en: "Charge Beam",
				fr: "Rayon Chargé",
				de: "Ladestrahl",
				it: "Raggioscossa",
				es: "Rayo Carga"
			},
			effect: {
				en: "Attach an Energy card from your discard pile to this Pokémon.",
				fr: "Attachez une carte Énergie de votre pile de défausse à ce Pokémon.",
				de: "Nimm 1 Energiekarte von deinem Ablagestapel und lege sie an dieses Pokémon an."
			},
			damage: 30,

		},
		{
			cost: [
				"Metal",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Zap Cannon",
				fr: "Élecanon",
				de: "Blitzkanone",
				it: "Falcecannone",
				es: "Electrocañón"
			},
			effect: {
				en: "Flip a coin. If tails, this Pokémon can't use Zap Cannon during your next turn.",
				fr: "Lancez une pièce. Si c'est pile, ce Pokémon ne peut pas utiliser Élecanon pendant votre prochain tour.",
				de: "Wirf 1 Münze. Bei „Zahl“ kann dieses Pokémon Blitzkanone während deines nächsten Zuges nicht einsetzen."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 4,

	description: {
		en: "The gear with the red core is rotated at high speed for a rapid energy charge.",
		de: "Indem es das Rad mit dem roten Zentrum mit hohem Tempo zum Rotieren bringt, kann es eine Turboladung durchführen."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280041,
				tcgplayer: 86486,
				cardtrader: 118251
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280041,
				tcgplayer: 86486,
				cardtrader: 118251
			}
		},
	],
}

export default card
