import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Bronzor LV. 9",
		de: "Bronzel",
		it: "Bronzor",
		es: "Bronzor"
	},

	illustrator: "kawayoo",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [436],
	
	hp: 50,

	types: [
		"Metal"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Metal",
			],
			name: {
				en: "Speed Dive",
				de: "Tempohechtsprung",
				it: "Immersione Rapida",
				es: "Picado rápido"
			},

			damage: 10,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Extrasensory",
				de: "Sondersensor",
				it: "Extrasenso",
				es: "Paranormal"
			},
			effect: {
				en: "If you have the same number of cards in your hand as your opponent, this attack does 30 damage plus 30 more damage.",
				de: "Wenn du die gleiche Anzahl Karten auf der Hand hast wie dein Gegner, fügt dieser Angriff 30 Schadenspunkte plus 30 weitere Schadenspunkte zu."
			},
			damage: "30+",

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "There are researchers who believe this Pokémon reflected like a mirror in the distant past.",
		de: "Manche Forscher glauben, dass dieses Pokémon in der Vergangenheit wie ein Spiegel reflektierte."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84004,
				cardmarket: 278906,
				cardtrader: 125752
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278906,
				tcgplayer: 84004,
				cardtrader: 125752
			}
		},
	],

}

export default card
