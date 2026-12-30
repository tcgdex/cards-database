import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Vulpix",
		fr: "Goupix",
		de: "Vulpix"
	},

	illustrator: "Keiko Fukuyama",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [37],

	hp: 50,

	types: [
		"Fire"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fire",
			],
			name: {
				en: "Collect Fire",
				fr: "Quête du feu",
				de: "Feuersammeln"
			},
			effect: {
				en: "If there are any Fire Energy cards in your discard pile, flip a coin. If heads, attach 1 of them to Vulpix.",
				fr: "Si vous avez des cartes Énergie {R} dans votre pile de défausse, lancez une pièce. Si c'est face, attachez l'une d'elles à Goupix.",
				de: "Wenn mindestens eine {R}-Energiekarte in deinem Ablagestapel ist, wirf eine Münze. Lege bei „Kopf“ 1 davon an Vulpix an."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 90435,
				cardmarket: 275192,
				cardtrader: 110309
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 90435,
				cardmarket: 275192,
				cardtrader: 110309
			}
		},
	]
}

export default card
