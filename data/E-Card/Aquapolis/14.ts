import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Houndoom",
		fr: "Démolosse",
		de: "Hundemon"
	},

	illustrator: "Naoyo Kimura",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [229],

	hp: 80,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Houndour",
		fr: "Malosse",
		de: "Hunduster"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Smokescreen",
				fr: "Brouillard",
				de: "Rauchwolke"
			},
			effect: {
				en: "If the Defending Pokémon tries to attack during your opponent's next turn, your opponent flips a coin. If tails, that attack does nothing.",
				fr: "Si le Pokémon Défenseur essaie d'attaquer pendant le prochain tour de votre adversaire, votre adversaire lance une pièce. Si c'est pile, cette attaque ne fait rien.",
				de: "Wenn das Verteidigende Pokémon versucht, während des nächsten Zuges deines Gegners anzugreifen, wirft dein Gegner eine Münze. Bei „Zahl“ hat dieser Angriff keine Auswirkungen."
			},
			damage: 10,

		},
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
			],
			name: {
				en: "Burn Up",
				fr: "Brûlure",
				de: "Wegbrennen"
			},
			effect: {
				en: "Flip a coin. If tails, discard all Fire Energy cards attached to Houndoom.",
				fr: "Lancez une pièce. Si c'est pile, défaussez-vous de toutes les cartes Énergie {R} attachée à Démolosse.",
				de: "Wirf eine Münze. Bei „Zahl“ lege alle an Hundemon angelegten {R}-Energiekarten auf deinen Ablagestapel."
			},
			damage: 60,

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
				tcgplayer: 86202,
				cardmarket: 275086,
				cardtrader: 110097
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 86202,
				cardmarket: 275086,
				cardtrader: 110097
			}
		},
	]
}

export default card
