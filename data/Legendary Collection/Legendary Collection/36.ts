import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Arcanine"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [59],

	hp: 100,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Growlithe"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
			],
			name: {
				en: "Flamethrower"
			},
			effect: {
				en: "Discard 1 Fire Energy card attached to Arcanine or this attack does nothing."
			},
			damage: 50,

		},
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Take Down"
			},
			effect: {
				en: "Arcanine does 30 damage to itself."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],
	retreat: 3,


	description: {
		en: "A Pokémon that has been long admired for its beauty. It runs gracefully, as if on wings."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274801,
				tcgplayer: 83581
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 83581,
				cardmarket: 274801,
				cardtrader: 121604
			}
		}
	],

}

export default card
