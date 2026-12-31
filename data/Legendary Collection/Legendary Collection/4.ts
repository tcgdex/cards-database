import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Dark Blastoise"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [9],

	hp: 70,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Wartortle"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Water",
				"Water",
			],
			name: {
				en: "Hydrocannon"
			},
			effect: {
				en: "Does 30 damage plus 20 more damage for each Water Energy attached to Dark Blastoise but not used to pay for this attack's Energy cost. You can't add more than 40 damage in this way."
			},
			damage: "30+",

		},
		{
			cost: [
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Rocket Tackle"
			},
			effect: {
				en: "Dark Blastoise does 10 damage to itself. Flip a coin. If heads, prevent all damage done to Dark Blastoise during your opponent's next turn. (Any other effects of attacks still happen.)"
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],
	retreat: 2,


	description: {
		en: "An aggressive Pokémon that tackles anything it sees."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 125088
			}
		},
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274769,
				tcgplayer: 84569
			}
		},
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 84569,
				cardmarket: 274769,
				cardtrader: 121540
			}
		},
		{
			type: "reverse",
			foil: "firework",
			size: 'jumbo',
			thirdParty: {
				cardmarket: 274769,
				tcgplayer: 210842
			}
		},
	],

}

export default card
