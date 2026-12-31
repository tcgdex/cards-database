import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Rufflet",
		fr: "Furaiglon",
		es: "Rufflet",
		it: "Rufflet",
		pt: "Rufflet",
		de: "Geronimatz"
	},

	illustrator: "Kouki Saitou",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		627,
	],

	hp: 60,

	types: [
		"Colorless",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Peck",
				fr: "Picpic",
				de: "Schnabel",
				it: "Beccata",
				es: "Picotazo"
			},

			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Slash",
				fr: "Tranche",
				de: "Schlitzer",
				it: "Lacerazione",
				es: "Cuchillada"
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

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "They will challenge anything, even strong opponents, without fear. Their frequent fights help them become stronger.",
		de: "Es zettelt willkürlich Kämpfe an, egal wie stark der Gegner auch ist. Es gewinnt an Stärke, indem es seine Fehler analysiert."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280051,
				tcgplayer: 88841,
				cardtrader: 118272
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280051,
				tcgplayer: 88841,
				cardtrader: 118272
			}
		},
	],
}

export default card
