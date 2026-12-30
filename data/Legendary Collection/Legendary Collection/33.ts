import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Pidgeot"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [18],

	hp: 80,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Pidgeotto"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Wing Attack"
			},

			damage: 20,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Hurricane"
			},
			effect: {
				en: "Unless this attack Knocks Out the Defending Pokémon, return the Defending Pokémon and all cards attached to it to your opponent's hand."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-30"
		},
	],

	description: {
		en: "When hunting, it skims the surface of water at high speed to pick off unwary prey such as Magikarp."
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274798,
				tcgplayer: 88028
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88028,
				cardmarket: 274798,
				cardtrader: 121598
			}
		}
	],

	retreat: 0
}

export default card
