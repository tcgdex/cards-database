import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Munna",
		fr: "Munna",
		es: "Munna",
		it: "Munna",
		pt: "Munna",
		de: "Somniam"
	},

	illustrator: "Asako Ito",
	rarity: "Common",
	category: "Pokemon",
	set: Set,
	hp: 70,

	types: [
		"Psychic",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Moonlight",
				fr: "Rayon Lune",
				es: "Luz Lunar",
				it: "Lucelunare",
				pt: "Luar",
				de: "Mondschein"
			},
			effect: {
				en: "Heal 30 damage from this Pokémon.",
				fr: "Soignez 30 dégâts de ce Pokémon.",
				es: "Cura 30 puntos de daño a este Pokémon.",
				it: "Cura questo Pokémon da 30 danni.",
				pt: "Cure 30 pontos de dano deste Pokémon.",
				de: "Heile 30 Schadenspunkte bei diesem Pokémon."
			},

		},
		{
			cost: [
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Psychic Sphere",
				fr: "Sphère Psy",
				es: "Esfera Psíquica",
				it: "Psicosfera",
				pt: "Esfera Psíquica",
				de: "Psychosphäre"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-30"
		},
	],

	retreat: 1,
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 436559,
				tcgplayer: 208396,
				cardtrader: 129190
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436559,
				tcgplayer: 208396,
				cardtrader: 129190
			}
		}
	],

	description: {
		en: "It eats dreams and releases mist. The mist is pink when it's eating a good dream, and black when it's eating a nightmare.",
		de: "Während es Träume frisst, stößt es Dunst aus. Bei fröhlichen Träumen ist dieser rosafarben, bei Alpträumen schwärzlich."
	},

	dexId: [517],
}

export default card
