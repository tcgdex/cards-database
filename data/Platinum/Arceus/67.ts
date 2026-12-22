import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Kabuto LV. 33",
		de: "Kabuto",
		it: "Kabuto",
		es: "Kabuto"
	},

	illustrator: "Hironobu Yoshida",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [140],
	
	hp: 80,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Dome Fossil",
		de: "Domfossil",
		it: "Domofossile",
		es: "Fósil Domo"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Fast Evolution",
				de: "Schnelle Evolution",
				it: "Evoluzione Veloce",
				es: "Evolución veloz"
			},
			effect: {
				en: "Search your deck for up to 2 Evolution cards, show them to your opponent, and put them into your hand. Shuffle your deck afterward.",
				de: "Durchsuche dein Deck nach bis zu 2 Evolutionskarten, zeige sie deinem Gegner und nimm sie auf die Hand. Mische dein Deck danach."
			},

		},
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Speed Attack",
				de: "Tempoangriff",
				it: "Attacco in Velocità",
				es: "Ataque fugaz"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "It is thought to have inhabited beaches 300 million years ago. It is protected by a stiff shell.",
		de: "Man geht davon aus, dass dieses PKMN vor 300 Millionen Jahren die Strände bevölkerte."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86387,
				cardmarket: 278939,
				cardtrader: 125818
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278939,
				tcgplayer: 86387,
				cardtrader: 125818
			}
		},
	],

}

export default card
