import { Card } from '../../../interfaces'
import Set from '../Legendary Collection'

const card: Card = {
	name: {
		en: "Full Heal Energy"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Energy",
	set: Set,
	energyType: "Special",

	effect: {
		en: "If you play this card from your hand, the Pokémon you attach it to is no longer affected by a Special Condition. Full Heal Energy provides Colorless energy. (Doesn't count as a basic Energy card.)"
	},

	variants: [
		{
			type: "reverse",
			foil: "firework",
			thirdParty: {
				cardmarket: 274865,
				tcgplayer: 85585
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85585,
				cardmarket: 274865,
				cardtrader: 121732
			}
		}
	],

	retreat: 0
}

export default card
