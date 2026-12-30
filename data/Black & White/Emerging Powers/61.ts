import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Krokorok",
		fr: "Escroco",
		es: "Krokorok",
		it: "Krokorok",
		pt: "Krokorok",
		de: "Rokkaiman"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		552,
	],

	hp: 90,

	types: [
		"Fighting",
	],

	evolveFrom: {
		en: "Sandile",
		fr: "Mascaïman",
		de: "Ganovil",
		it: "Sandile",
		es: "Sandile"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Bite",
				fr: "Morsure",
				de: "Biss",
				it: "Morso",
				es: "Mordisco"
			},

			damage: 20,

		},
		{
			cost: [
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Crunch",
				fr: "Mâchouille",
				de: "Knirscher",
				it: "Sgranocchio",
				es: "Triturar"
			},
			effect: {
				en: "Flip a coin. If heads, discard an Energy attached to the Defending Pokémon.",
				fr: "Lancez une pièce. Si c'est face, défaussez une Énergie attachée au Pokémon Défenseur.",
				de: "Wirf 1 Münze. Lege bei „Kopf“ 1 an das Verteidigende Pokémon angelegte Energie auf den Ablagestapel."
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],

	retreat: 2,

	description: {
		en: "They live in groups of a few individuals. Protective membranes shield their eyes from sandstorms.",
		de: "Bildet mit mehreren Artgenossen ein Rudel. Eine Membran schützt seine Augen vor Sandstürmen."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280026,
				tcgplayer: 86537,
				cardtrader: 118220
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280026,
				tcgplayer: 86537,
				cardtrader: 118220
			}
		},
	],
}

export default card
