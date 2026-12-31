import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Braviary",
		fr: "Gueriaigle",
		es: "Braviary",
		it: "Braviary",
		pt: "Braviary",
		de: "Washakwil"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		628,
	],

	hp: 100,

	types: [
		"Colorless",
	],

	evolveFrom: {
		en: "Rufflet",
		fr: "Furaiglon",
		de: "Geronimatz",
		it: "Rufflet",
		es: "Rufflet"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Wing Attack",
				fr: "Cru-Aile",
				de: "Flügelschlag",
				it: "Attacco d’Ala",
				es: "Ataque Ala"
			},

			damage: 40,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Brave Bird",
				fr: "Rapace",
				de: "Sturzflug",
				it: "Baldeali",
				es: "Pájaro Osado"
			},
			effect: {
				en: "This Pokémon does 30 damage to itself.",
				fr: "Ce Pokémon s'inflige 30 dégâts.",
				de: "Dieses Pokémon fügt sich selbst 30 Schadenspunkte zu."
			},
			damage: 90,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "The more scars they have, the more respect these brave soldiers of the sky get from their peers.",
		de: "Ein tapferer Krieger der Lüfte. Je mehr Narben es vorweisen kann, desto mehr Respekt zollen ihm seine Artgenossen."
	},

	variants: [
		{
			type: 'holo',
			thirdParty: {
				cardmarket: 280053,
				tcgplayer: 83950,
				cardtrader: 118276
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280053,
				tcgplayer: 83950,
				cardtrader: 118276
			}
		},
	],
}

export default card
