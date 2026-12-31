import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Dark Wartortle"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [8],

	hp: 60,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Squirtle"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Water",
			],
			name: {
				en: "Doubleslap"
			},
			effect: {
				en: "Flip 2 coins. This attack does 10 damage times the number of heads."
			},
			damage: "10×",

		},
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Mirror Shell"
			},
			effect: {
				en: "If an attack does damage to Dark Wartortle during your opponent's next turn (even if Dark Wartortle is Knocked Out), Dark Wartortle does an equal amount of damage to the Defending Pokémon."
			},

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],
	retreat: 1,


	description: {
		en: "A Pokémon with a negative attitude, it hides in its shell whenever it's in a bad mood—which is often."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274804,
				tcgplayer: 84669
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84669,
				cardmarket: 274804,
				cardtrader: 121610
			}
		}
	],

}

export default card
