import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Swadloon",
		fr: "Couverdure",
		es: "Swadloon",
		it: "Swadloon",
		pt: "Swadloon",
		de: "Folikon"
	},

	illustrator: "Naoki Saito",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		541,
	],

	hp: 80,

	types: [
		"Grass",
	],

	evolveFrom: {
		en: "Sewaddle",
		fr: "Larveyette",
		de: "Strawickl",
		it: "Sewaddle",
		es: "Sewaddle"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Gnaw",
				fr: "Ronge",
				de: "Nagen",
				it: "Rosicchiamento",
				es: "Roer"
			},

			damage: 20,

		},
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Double Razor Leaf",
				fr: "Double Tranch'Herbe",
				de: "Doppel-Rasierblatt",
				it: "Doppie Foglielama",
				es: "Doble Hoja Afilada"
			},
			effect: {
				en: "Flip 2 coins. This attack does 50 damage times the number of heads.",
				fr: "Lancez 2 pièces. Cette attaque inflige 50 dégâts multipliés par le nombre de côtés face.",
				de: "Wirf 2 Münzen. Dieser Angriff fügt 50 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "50×",

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "It protects itself from the cold by wrapping up in leaves. It stays on the move, eating leaves in forests.",
		de: "Es schützt sich vor Kälte, indem es sich in Blätter einwickelt. Es durchstreift Wälder und frisst herabgefallenes Laub."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279970,
				tcgplayer: 89665,
				cardtrader: 118106
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279970,
				tcgplayer: 89665,
				cardtrader: 118106
			}
		},
	],
}

export default card
