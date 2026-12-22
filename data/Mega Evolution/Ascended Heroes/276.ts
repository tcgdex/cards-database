import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Pikachu ex",
		fr: "Pikachu-ex",
		es: "Pikachu ex",
		'es-mx': "Pikachu ex",
		de: "Pikachu-ex",
		it: "Pikachu-ex",
		pt: "Pikachu ex"
	},

	suffix: "ex",
	illustrator: "booota",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [25],
	hp: 200,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		cost: ["Lightning", "Lightning", "Colorless"],

		name: {
			en: "Thunderbolt",
			fr: "Tonnerre",
			es: "Rayo",
			'es-mx': "Atactrueno",
			de: "Donnerblitz",
			it: "Fulmine",
			pt: "Relâmpago"
		},

		damage: 120
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 869888,
				tcgplayer: 676088,
				cardtrader: 370915
			}
		}
	],
}

export default card
