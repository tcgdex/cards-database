import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Ferroseed",
		fr: "Grindur",
		es: "Ferroseed",
		it: "Ferroseed",
		pt: "Ferroseed",
		de: "Kastadur"
	},

	illustrator: "MAHOU",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		597,
	],

	hp: 50,

	types: [
		"Metal",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Metal",
				"Metal",
			],
			name: {
				en: "Pierce",
				fr: "Transpercement",
				de: "Durchbohren",
				it: "Perforare",
				es: "Perforar"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "When threatened, it attacks by shooting a barrage of spikes, which gives it a chance to escape by rolling away.",
		de: "Fühlt es sich bedroht, wehrt es sich, indem es eine großzügige Salve Dornen abfeuert."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280036,
				tcgplayer: 85426,
				cardtrader: 118241
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280036,
				tcgplayer: 85426,
				cardtrader: 118241
			}
		},
	],
}

export default card
