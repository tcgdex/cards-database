import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Gloom",
		fr: "Ortide",
		es: "Gloom",
		it: "Gloom",
		pt: "Gloom",
		de: "Duflor"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		44,
	],

	hp: 80,

	types: [
		"Grass",
	],

	evolveFrom: {
		en: "Oddish",
		fr: "Mystherbe",
		es: "Oddish",
		it: "Oddish",
		pt: "Oddish",
		de: "Myrapla"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Drool",
				fr: "Gluant",
				es: "Babeo",
				it: "Sbavare",
				pt: "Babar",
				de: "Sabbern"
			},

			damage: 30,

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
		en: "The honey it drools from its mouth smells so atrocious, it can curl noses more than a mile away.",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284183,
				tcgplayer: 100614,
				cardtrader: 109851
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284183,
				tcgplayer: 100614,
				cardtrader: 109851
			}
		}
	],
}

export default card
