import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Charizard",
		fr: "Dracaufeu",
		de: "Glurak"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [6],

	hp: 100,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Charmeleon",
		fr: "Reptincel",
		de: "Glutexo"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Colorless",
			],

			name: {
				en: "Tail Smash",
				fr: "Éclate-queue",
				de: "Schwanzschmetterer"
			},

			effect: {
				en: "Flip a coin. If tails, this attack does nothing.",
				fr: "Lancez une pièce. Si c'est pile, cette attaque ne fait rien.",
				de: "Wirf eine Münze. Bei „Zahl“ hat dieser Angriff keine Auswirkungen."
			},

			damage: 40,
		},
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
			],
			name: {
				en: "Flamethrower",
				fr: "Lance-flammes",
				de: "Flammenwurf"
			},
			effect: {
				en: "Discard 1 Fire Energy card attached to Charizard.",
				fr: "Défaussez-vous d'une carte Énergie {R} attachée à Dracaufeu.",
				de: "Lege 1 an Glurak angelegte {R}-Energiekarte auf deinen Ablagestapel."
			},
			damage: 60,

		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-30"
		},
	],
	weaknesses: [
		{
			type: "Water",
			value: "x2"
		},
	],
	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84184,
				cardmarket: 274914,
				cardtrader: 118624
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 84184,
				cardmarket: 274914,
				cardtrader: 118624
			},
		},
	],
}

export default card
