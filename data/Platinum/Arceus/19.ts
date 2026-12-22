import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Golem LV. 56",
		de: "Geowaz",
		it: "Golem",
		es: "Golem"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [76],
	
	hp: 140,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Graveler",
		de: "Georok",
		it: "Graveler",
		es: "Graveler"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Lunge Out",
				de: "Sprungangriff",
				it: "Affondo Lungo",
				es: "Embestida"
			},

			damage: 50,

		},
		{
			cost: [
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tumble Down",
				de: "Hinabstürzen",
				it: "Ruzzolagiù",
				es: "Zancadilla y derribo"
			},
			effect: {
				en: "Discard as many Fighting Energy cards as you like from your hand. The attack does 30 damage times the number of Fighting Energy cards you discarded.",
				de: "Lege beliebig viele {F}-Energiekarten von deiner Hand auf deinen Ablagestapel. Dieser Angriff fügt für jede auf diese Weise auf den Ablagestapel gelegte {F}-Energiekarte 30 Schadenspunkte zu."
			},
			damage: "30×",

		},
		{
			cost: [
				"Fighting",
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Rock Tumble",
				de: "Rollende Felsen",
				it: "Tiramassi",
				es: "Avalancha de rocas"
			},
			effect: {
				en: "This attack's damage isn't affected by Resistance.",
				de: "Der Schaden dieses Angriffs wird durch Resistenz nicht verändert."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+30"
		},
	],

	resistances: [
		{
			type: "Lightning",
			value: "-20"
		},
	],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85829,
				cardmarket: 278891,
				cardtrader: 125722
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278891,
				tcgplayer: 85829,
				cardtrader: 125722
			}
		},
	],

}

export default card
