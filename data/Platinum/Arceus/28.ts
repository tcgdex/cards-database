import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Rapidash LV. 41",
		de: "Gallopa",
		it: "Rapidash",
		es: "Rapidash"
	},

	illustrator: "Lee HyunJung",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [78],
	
	hp: 80,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Ponyta",
		de: "Ponita",
		it: "Ponyta",
		es: "Ponyta"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Wild Guard",
				de: "Wildheitsschutz"
			},
			effect: {
				en: "Prevent all effects of attacks, including damage, done to Rapidash by your opponent's Pokémon SP.",
				de: "Verhindere alle Effekte von Angriffen, einschließlich Schaden, die Gallopa von gegnerischen Pokémon SP zugefügt würden."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Fire",
			],
			name: {
				en: "Fire Mane",
				de: "Flammenmähne",
				it: "Criniera di Fuoco",
				es: "Crin de fuego"
			},

			damage: 20,

		},
		{
			cost: [
				"Fire",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Rising Lunge",
				de: "Aufwärtsstoß",
				it: "Elevazione",
				es: "Embestida ascendente"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 50 damage plus 20 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 50 Schadenspunkte plus 20 weitere Schadenspunkte zu."
			},
			damage: "50+",

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+20"
		},
	],

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88585,
				cardmarket: 278900,
				cardtrader: 125740
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278900,
				tcgplayer: 88585,
				cardtrader: 125740
			}
		},
	],

	retreat: 0
}

export default card
