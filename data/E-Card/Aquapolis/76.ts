import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Exeggcute",
		fr: "Nœufnœuf",
		de: "Owei"
	},

	illustrator: "Yukiko Baba",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [102],

	hp: 40,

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
				en: "Growth Spurt",
				fr: "Jaillissement",
				de: "Wachstumsschub"
			},
			effect: {
				en: "Attach an Energy card from your hand to Exeggcute.",
				fr: "Attachez une cartes Énergie de votre main à Nœufnœuf.",
				de: "Lege eine Energiekarte aus deiner Hand an Owei an."
			},

		},
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Sleep Powder",
				fr: "Poudre dodo",
				de: "Schlafpuder"
			},
			effect: {
				en: "The Defending Pokémon is now Asleep.",
				fr: "Le Pokémon Défenseur est maintenant Endormi.",
				de: "Das Verteidigende Pokémon schläft jetzt."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 85344,
				cardmarket: 275150,
				cardtrader: 110225
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 85344,
				cardmarket: 275150,
				cardtrader: 110225
			}
		},
	]
}

export default card
