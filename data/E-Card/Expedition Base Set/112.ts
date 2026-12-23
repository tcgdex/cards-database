import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Hoppip",
		fr: "Granivol",
		de: "Hoppspross"
	},

	illustrator: "Toshinao Aoki",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [187],

	hp: 40,

	types: [
		"Grass"
	],

	stage: "Basic",

	attacks: [{
		cost: ["Water", "Colorless", "Colorless"],
		name: {
			en: "Sleep Powder",
			fr: "Poudre dodo",
			de: "Schlafpuder"
		},
		effect: {
			en: "Flip a coin. If heads, the Defending Pokémon is now Asleep.",
			fr: "Le Pokémon Défenseur est maintenant Endormi.",
			de: "Das Verteidigende Pokémon schläft jetzt."
		},
		damage: "20x",

	}, {
		name: {
			de: "Schlafpuder"
		},

		damage: 10,

		effect: {
			de: "Das Verteidigende Pokémon schläft jetzt."
		},

		cost: ["Grass"]
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	resistances: [
		{
			type: "Water",
			value: "-30"
		},
	],
	retreat: 1,


	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86179,
				cardmarket: 274987,
				cardtrader: 118770
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 86179,
				cardmarket: 274987,
				cardtrader: 118770
			},
		},
		{
			type: "normal",
			subtype: "japanese-back"
		}
	],
}

export default card
