import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Sandile",
		fr: "Mascaïman",
		es: "Sandile",
		it: "Sandile",
		pt: "Sandile",
		de: "Ganovil"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		551,
	],

	hp: 70,

	types: [
		"Fighting",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Bite",
				fr: "Morsure",
				de: "Biss",
				it: "Morso",
				es: "Mordisco"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],

	retreat: 2,

	description: {
		en: "They live buried in the sands of the desert. The sun-warmed sands prevent their body temperature from dropping.",
		de: "Es lebt im Wüstensand. Der durch die Sonne erhitzte Sand gewährleistet, dass es immer schön warm eingepackt ist."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280025,
				tcgplayer: 88914,
				cardtrader: 118218
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280025,
				tcgplayer: 88914,
				cardtrader: 118218
			}
		},
	],
}

export default card
