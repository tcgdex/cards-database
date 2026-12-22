import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Cubchoo",
		fr: "Polarhume",
		es: "Cubchoo",
		it: "Cubchoo",
		pt: "Cubchoo",
		de: "Petznief"
	},

	illustrator: "Kanako Eo",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		613,
	],

	hp: 70,

	types: [
		"Water",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Water",
				"Water",
			],
			name: {
				en: "Icicle Punch",
				fr: "Poing Stalactite",
				de: "Eiswatsche",
				it: "Freddopugno",
				es: "Puñetazo Gélido"
			},

			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Metal",
			value: "×2"
		},
	],

	retreat: 2,

	description: {
		en: "Its nose is always running. It sniffs the snot back up because the mucus provides the raw material for its moves.",
		de: "Der Schleim, der stets aus seiner Nase hängt, treibt seine Attacken an. Zieht es ihn hoch, steht ein Angriff bevor."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279994,
				tcgplayer: 84524,
				cardtrader: 118155
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279994,
				tcgplayer: 84524,
				cardtrader: 118155
			}
		},
	],
}

export default card
