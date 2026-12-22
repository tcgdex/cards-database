import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Manectric LV. 44",
		de: "Voltenso",
		it: "Manectric",
		es: "Manectric"
	},

	illustrator: "Shin Nagasawa",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [310],

	hp: 90,

	types: [
		"Lightning"
	],

	evolveFrom: {
		en: "Electrike",
		de: "Frizelbliz",
		it: "Electrike",
		es: "Electrike"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Tackle",
				de: "Tackle",
				it: "Azione",
				es: "Placaje"
			},

			damage: 20,

		},
		{
			cost: [
				"Lightning",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Head Bolt",
				de: "Kopf-Blitz",
				it: "Zuccalampo",
				es: "Rayo de cabeza"
			},

			damage: 60,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Metal",
			value: "-20"
		},
	],

	description: {
		en: "It discharges electricity from its mane. It creates a thundercloud overhead to drop lightning bolts.",
		de: "Aus seiner Mähne entlädt es Elektrizität. Es generiert eine Gewitterwolke, aus der es Blitze entlädt."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87164,
				cardmarket: 278916,
				cardtrader: 125772
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278916,
				tcgplayer: 87164,
				cardtrader: 125772
			}
		},
	],

	retreat: 0
}

export default card
