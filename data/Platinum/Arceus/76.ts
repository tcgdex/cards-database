import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Tangela LV. 15",
		de: "Tangela",
		it: "Tangela",
		es: "Tangela"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [114],
	
	hp: 70,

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
				en: "Absorb",
				de: "Absorber",
				it: "Assorbimento",
				es: "Absorber"
			},
			effect: {
				en: "Remove 1 damage counter from Tangela.",
				de: "Entferne 1 Schadensmarke von Tangela."
			},
			damage: 10,

		},
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Sleep Powder",
				de: "Schlafpuder",
				it: "Sonnifero",
				es: "Somnífero"
			},
			effect: {
				en: "The Defending Pokémon is now Asleep.",
				de: "Das Verteidigende Pokémon schläft jetzt."
			},
			damage: 20,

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

	retreat: 2,

	description: {
		en: "The blue vines shrouding its body are covered in a growth of fine hair. It is known to be ticklish.",
		de: "Die blauen Ranken an seinem Körper sind von feinen Haaren bedeckt. Es gilt zudem als kitzlig."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 89746,
				cardmarket: 278948,
				cardtrader: 125836
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278948,
				tcgplayer: 89746,
				cardtrader: 125836
			}
		},
	],

}

export default card
