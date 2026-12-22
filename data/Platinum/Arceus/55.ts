import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Buneary LV. 17",
		de: "Haspiror",
		it: "Buneary",
		es: "Buneary"
	},

	illustrator: "sui",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [427],
	
	hp: 50,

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
				en: "Bunny Hop",
				de: "Häschenhüpfer",
				it: "Saltolepre",
				es: "Saltito de conejo"
			},
			effect: {
				en: "Choose 1 of your opponent's Pokémon that doesn't have any damage counters on it. This attack does 20 damage to that Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Wähle 1 Pokémon deines Gegners, auf dem keine Schadensmarken liegen. Dieser Angriff fügt dem gewählten Pokémon 20 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "Its ears are always rolled up. They can be forcefully extended to shatter even a large boulder.",
		de: "Seine Ohren sind immer aufgerollt. Mit ihnen kann es selbst große Felsbrocken zertrümmern."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84044,
				cardmarket: 278927,
				cardtrader: 125794
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278927,
				tcgplayer: 84044,
				cardtrader: 125794
			}
		},
	],

}

export default card
