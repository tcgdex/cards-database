import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Wormadam Sandy Cloak LV. 45",
		de: "Burmadame Sandumhang",
		it: "Wormadam Manto Sabbia",
		es: "Wormadam Tronco Arena"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [413],
	
	hp: 90,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Burmy Sandy Cloak",
		de: "Burmy Sandumhang",
		it: "Burmy Manto Sabbia",
		es: "Burmy Tronco Arena"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fighting",
			],
			name: {
				en: "Hang Down",
				de: "Herunterhängen",
				it: "Tirar Giù",
				es: "Prender"
			},

			damage: 30,

		},
		{
			cost: [
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Cloak Headbutt",
				de: "Umhang-Kopfnuss",
				it: "Manto Bottintensta",
				es: "Cabezazo tronco"
			},
			effect: {
				en: "If you have Wormadam Trash Cloak in play, this attack does 60 damage plus 30 more damage.",
				de: "Wenn du Burmadame Lumpenumhang im Spiel hast, fügt dieser Angriff 60 Schadenspunkte plus 30 weitere Schadenspunkte zu."
			},
			damage: "60+",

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
			type: "Lightning",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "When evolving, its body takes in surrounding materials. As a result, there are many body variations.",
		de: "Es nimmt während der Entwicklung Dinge aus der Umgebung auf, daher gibt es viele Variationen von ihm."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90644,
				cardmarket: 278922,
				cardtrader: 125784
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278922,
				tcgplayer: 90644,
				cardtrader: 125784
			}
		},
	],

}

export default card
