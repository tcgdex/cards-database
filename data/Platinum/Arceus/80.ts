import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Wingull LV. 5",
		de: "Wingull",
		it: "Wingull",
		es: "Wingull"
	},

	illustrator: "Kyoko Umemoto",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [278],
	
	hp: 40,

	types: [
		"Water"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Glide",
				de: "Gleiten",
				it: "Aliante",
				es: "Planeo"
			},

			damage: 10,

		},
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Slashing Strike",
				de: "Schlitzender Schlag",
				it: "Lacerattacco",
				es: "Golpe cuchillazo"
			},
			effect: {
				en: "During your next turn, Wingull can't use Slashing Strike.",
				de: "Wingull kann Schlitzender Schlag in deinem nächsten Zug nicht einsetzen."
			},
			damage: 30,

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
				tcgplayer: 90610,
				cardmarket: 278952,
				cardtrader: 125844
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278952,
				tcgplayer: 90610,
				cardtrader: 125844
			}
		},
	],

}

export default card
