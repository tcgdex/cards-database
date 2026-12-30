import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Snorlax δ",
		fr: "Ronflex δ",
		de: "Relaxo δ"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		143,
	],

	hp: 80,

	types: [
		"Grass",
	],

	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Bedhead",
				fr: "Tête de lit",
				de: "Schlafmütze",
			},
			effect: {
				en: "As long as Snorlax remains Asleep between turns, put 2 damage counters on 1 of the Defending Pokémon.",
				fr: "Tant que Ronflex est Endormi entre deux tours, placez 2 marqueurs de dégât sur 1 des Pokémon Défenseurs.",
				de: "Wenn Relaxo schläft und zwischen zwei Zügen nicht aufwacht, lege 2 Schadensmarken auf 1 Verteidigendes Pokémon.",
			},
		},
		{
			type: "Poke-POWER",
			name: {
				fr: "Fainéantise",
			},
			effect: {
				fr: "Une seule fois lors de votre tour (avant votre attaque), si Ronflex est votre Pokémon Actif, vous pouvez lui retirer 2 marqueurs de dégât. Il est maintenant Endormi. Ce pouvoir ne peut pas être utilisé si Ronflex est affecté par un État Spécial.",
			},
		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],


	retreat: 3,

	thirdParty: {
		cardmarket: 277215
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 277215,
				tcgplayer: 89395,
				cardtrader: 115553
			}
		},
		{
			type: "holo",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277215,
				tcgplayer: 89395,
				cardtrader: 115553
			}
		}
	]
}

export default card
