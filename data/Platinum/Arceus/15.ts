import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Cherrim LV. 33",
		de: "Kinoso",
		it: "Cherrim",
		es: "Cherrim"
	},

	illustrator: "Midori Harada",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [421],
	
	hp: 80,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Cherubi",
		de: "Kikugi",
		it: "Cherubi",
		es: "Cherubi"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Cloudy Sky",
				de: "Bedeckter Himmel"
			},
			effect: {
				en: "If any of your Grass Pokémon or Fire Pokémon would be damaged by an attack, reduce that damage by 10 (after applying Weakness and Resistance).",
				de: "Schaden, der deinen {G}- oder {R}-Pokémon durch Angriffe zugefügt würde, wird um 10 Schadenspunkte reduziert (nachdem Schwäche und Resistenz verrechnet wurden)."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Grass",
				"Colorless",
			],
			name: {
				en: "Worry Seed",
				de: "Sorgensamen",
				it: "Affannoseme",
				es: "Abatidoras"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Confused.",
				de: "Wirf 1 Münze. Bei „Kopf“ ist das Verteidigende Pokémon jetzt verwirrt."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+20"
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
		en: "If it senses strong sunlight, it opens its folded petals to absorb the sun's rays with its whole body.",
		de: "Spürt es Sonnenlicht, öffnet es seine Blütenblätter und nimmt die Energie der Sonnenstrahlen auf."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84255,
				cardmarket: 278887,
				cardtrader: 125714
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278887,
				tcgplayer: 84255,
				cardtrader: 125714
			}
		},
	],

}

export default card
