import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Cherubi LV. 12",
		de: "Kikugi",
		it: "Cherubi",
		es: "Cherubi"
	},

	illustrator: "Yuka Morii",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [420],
	
	hp: 50,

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
				en: "Ram",
				de: "Ramme",
				it: "Carica",
				es: "Apisonar"
			},

			damage: 10,

		},
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Solarbeam",
				de: "Solarstrahl",
				it: "Solarraggio",
				es: "Rayo solar"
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

	retreat: 1,

	description: {
		en: "The small ball is not only filled with nutrients, it is also tasty. Starly try to peck it off.",
		de: "Der kleine Ball ist nicht nur voller Nährstoffe, sondern auch noch schmackhaft. STARALILI pickt oft danach."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84263,
				cardmarket: 278932,
				cardtrader: 125804
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278932,
				tcgplayer: 84263,
				cardtrader: 125804
			}
		},
	],

}

export default card
