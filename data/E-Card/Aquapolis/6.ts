import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Blissey",
		fr: "Leuphorie",
		de: "Heiteira"
	},

	illustrator: "Naoyo Kimura",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [242],

	hp: 120,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Chansey",
		fr: "Leveinard",
		de: "Chaneira"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-POWER",
			name: {
				en: "Happy Healing",
				fr: "Joyeux soin",
				de: "Fröhliche Heilung"
			},
			effect: {
				en: "Once during your turn (before your attack), choose 1 of your Benched Pokémon and flip a coin. If heads, count the number of Energy attached to Blissey and then remove that many damage counters from the chosen Benched Pokémon. This power can't be used if Blissey is affected by a Special Condition.",
				fr: "Une fois pendant votre tour (avant votre attaque), choisissez 1 des Pokémon de votre Banc et lancez une pièce. Si c'est face, comptez le nombre d'Énergies attachées à Leuphorie et retirez ensuite autant de marqueurs de dégâts du Pokémon du Banc que vous avez choisi. Ce pouvoir ne peut pas être utilisé si Leuphorie est affecté par un État spécial.",
				de: "Wähle einmal während deines Zuges (vor deinem Angriff) 1 der Pokémon auf deiner Bank und wirf eine Münze. Zähle bei „Kopf“ die Anzahl der an Heiteira angelegten Energie und entferne so viele Schadensmarken vom gewählten Pokémon auf deiner Bank. Diese Fähigkeit kann nicht verwendet werden, falls Heiteira von einem Speziellen Zustand betroffen ist."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],

			name: {
				en: "Smash Bomber",
				fr: "Bombard'éclate",
				de: "Schmetterbombe"
			},

			effect: {
				en: "Flip a coin. If tails, this attack does nothing.",
				fr: "Lancez une pièce. Si c'est pile, cette attaque ne fait rien.",
				de: "Wirf eine Münze. Bei „Zahl“ hat dieser Angriff keine Auswirkungen."
			},

			damage: 50
		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "x2"
		},
	],
	retreat: 2,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 83919,
				cardmarket: 275078,
				cardtrader: 110081
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 83919,
				cardmarket: 275078,
				cardtrader: 110081
			}
		},
	]
}

export default card
