import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Wingull LV. 8",
		de: "Wingull",
		it: "Wingull",
		es: "Wingull"
	},

	illustrator: "Naoyo Kimura",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [278],
	
	hp: 50,

	types: [
		"Water"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Water",
			],
			name: {
				en: "Rain Splash",
				de: "Regenplatscher",
				it: "Spruzzapioggia",
				es: "Golpe de lluvia"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "+10"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "It soars high in the sky, riding on updrafts like a glider. It carries food tucked in its bill.",
		de: "Es nutzt Aufwinde, um hoch oben in den Lüften zu schweben. Es trägt Futter in seinem Schnabel umher."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90611,
				cardmarket: 278953,
				cardtrader: 125846
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278953,
				tcgplayer: 90611,
				cardtrader: 125846
			}
		},
	],

}

export default card
