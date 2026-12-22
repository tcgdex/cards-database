import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Tangela LV. 9",
		de: "Tangela",
		it: "Tangela",
		es: "Tangela"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [114],
	
	hp: 60,

	types: [
		"Grass"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Collect",
				de: "Sammeln",
				it: "Raccolta",
				es: "Coleccionar"
			},
			effect: {
				en: "Draw a card.",
				de: "Ziehe 1 Karte."
			},

		},
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Stun Spore",
				de: "Stachelspore",
				it: "Paralizzante",
				es: "Paralizador"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt gelähmt."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "The blue vines shrouding its body are covered in a growth of fine hair. It is known to be ticklish.",
		de: "Die blauen Ranken an seinem Körper sind von feinen Haaren bedeckt. Es gilt zudem als kitzlig."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89747,
				cardmarket: 278949,
				cardtrader: 125838
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278949,
				tcgplayer: 89747,
				cardtrader: 125838
			}
		},
	],

}

export default card
