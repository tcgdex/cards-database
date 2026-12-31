import { Card } from '../../../interfaces'
import Set from '../Dark Explorers'

const card: Card = {
	name: {
		en: "Eevee",
		fr: "Évoli",
		es: "Eevee",
		it: "Eevee",
		pt: "Eevee",
		de: "Evoli"
	},

	illustrator: "Sumiyoshi Kizuki",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		133,
	],

	hp: 50,

	types: [
		"Colorless",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Smash Kick",
				fr: "Coud'Pattes",
				de: "Schmetterkick"
			},

			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tail Whap",
				fr: "Queue Battoir",
				de: "Schweifvertrimmer"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "Because its genetic makeup is irregular, it quickly changes its form due to a variety of causes.",
		de: "Aufgrund einer genetischen Anomalie kann es sehr schnell seine Form verändern."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280412,
				tcgplayer: 85091
			}
		},
		{
			type: 'reverse',
			foil: 'crosshatch',
			stamp: ['city-championships'],
			thirdParty: {
				cardmarket: 449458,
				tcgplayer: 209530
			}
		},
		{
			type: 'reverse',
			foil: 'crosshatch',
			stamp: ['city-championships', 'staff'],
			thirdParty: {
				tcgplayer: 232886
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280412,
				tcgplayer: 85091
			}
		},
	],
}

export default card
