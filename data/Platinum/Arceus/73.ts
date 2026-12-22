import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Rattata LV. 12",
		de: "Rattfratz",
		it: "Rattata",
		es: "Rattata"
	},

	illustrator: "Miki Tanaka",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [19],

	hp: 30,

	types: [
		"Colorless"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Lunge",
				de: "Ausfall",
				it: "Affondo",
				es: "Embestida"
			},
			effect: {
				en: "Flip a coin. If tails, this attack does nothing.",
				de: "Wirf 1 Münze. Bei „Zahl“ hat dieser Angriff keine Auswirkungen."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+10"
		},
	],

	description: {
		en: "Cautious in the extreme, its hardy vitality lets it live in any kind of environment.",
		de: "Es strotzt vor Lebenskraft und kann in jeder Umgebung leben. Es ist extrem vorsichtig."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88619,
				cardmarket: 278945,
				cardtrader: 125830
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278945,
				tcgplayer: 88619,
				cardtrader: 125830
			}
		},
	],

	retreat: 0
}

export default card
