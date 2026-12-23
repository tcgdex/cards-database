import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Metapod",
		fr: "Chrysacier",
		de: "Safcon"
	},

	illustrator: "Yuichi Sawayama",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [11],

	hp: 60,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Caterpie",
		fr: "Chenipan",
		de: "Raupy"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Exoskeleton",
				fr: "Exosquelette",
				de: "Exoskelett"
			},
			effect: {
				en: "All damage done by attacks to Metapod is reduced by 20 (after applying Weakness and Resistance).",
				fr: "Tous les dégâts infligés par des attaques sur Chrysacier sont réduits de 20 (après application de la Faiblesse et de la Résistance).",
				de: "Aller Schaden, der Safcon von Angriffen zugefügt wird, wird um 20 reduziert (nachdem Schwäche und Resistenz verrechnet wurden)."
			},
		},
	],

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Rollout",
				fr: "Roulade",
				de: "Walzer"
			},

			damage: 10,

		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-30"
		},
	],
	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	retreat: 2,


	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87388,
				cardmarket: 274962,
				cardtrader: 118720
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 87388,
				cardmarket: 274962,
				cardtrader: 118720
			},
		},
	],
}

export default card
