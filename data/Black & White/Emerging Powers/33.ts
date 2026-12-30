import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Joltik",
		fr: "Statitik",
		es: "Joltik",
		it: "Joltik",
		pt: "Joltik",
		de: "Wattzapf"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		595,
	],

	hp: 40,

	types: [
		"Lightning",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Gnaw",
				fr: "Ronge",
				de: "Nagen",
				it: "Rosicchiamento",
				es: "Roer"
			},

			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "Joltik that live in cities have learned a technique for sucking electricity from the outlets in houses.",
		de: "Wattzapf, die in der Stadt leben, haben die Fähigkeit, aus den Steckdosen von Wohnhäusern Strom abzuzapfen."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279998,
				tcgplayer: 86355,
				cardtrader: 118163
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279998,
				tcgplayer: 86355,
				cardtrader: 118163
			}
		},
	],
}

export default card
