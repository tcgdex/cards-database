import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Cottonee",
		fr: "Doudouvet",
		es: "Cottonee",
		it: "Cottonee",
		pt: "Cottonee",
		de: "Waumboll"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		546,
	],

	hp: 40,

	types: [
		"Grass",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Absorb",
				fr: "Vol-Vie",
				de: "Absorber",
				it: "Assorbimento",
				es: "Absorber"
			},
			effect: {
				en: "Heal 10 damage from this Pokémon.",
				fr: "Soignez 10 dégâts à ce Pokémon.",
				de: "Heile 10 Schadenspunkte bei diesem Pokémon."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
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
		en: "They go wherever the wind takes them. On rainy days, their bodies are heavier, so they take shelter beneath big trees.",
		de: "Lässt sich unbekümmert vom Wind treiben. Regen beschwert seinen Körper, sodass es unter großen Bäumen Schutz sucht."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279974,
				tcgplayer: 84445,
				cardtrader: 118115
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279974,
				tcgplayer: 84445,
				cardtrader: 118115
			}
		},
	],
}

export default card
