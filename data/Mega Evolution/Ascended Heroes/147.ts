import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Bisharp",
		fr: "Scalproie",
		es: "Bisharp",
		'es-mx': "Bisharp",
		de: "Caesurio",
		it: "Bisharp",
		pt: "Bisharp"
	},

	evolveFrom: {
		en: "Pawniard",
		fr: "Scalpion",
		es: "Pawniard",
		'es-mx': "Pawniard",
		de: "Gladiantri",
		it: "Pawniard",
		pt: "Pawniard",
	},

	illustrator: "Scav",
	rarity: "Common",
	category: "Pokemon",
	dexId: [625],
	hp: 120,
	types: ["Metal"],
	stage: "Stage1",

	attacks: [{
		cost: ["Metal"],

		name: {
			en: "Rapid Draw",
			fr: "Pioche Rapide",
			es: "Robo Rápido",
			'es-mx': "Robo Rápido",
			de: "Schnellzieher",
			it: "Pescalesto",
			pt: "Retirada Rápida"
		},

		effect: {
			en: "Draw 2 cards.",
			fr: "Piochez 2 cartes.",
			es: "Roba 2 cartas.",
			'es-mx': "Roba 2 cartas.",
			de: "Ziehe 2 Karten.",
			it: "Pesca due carte.",
			pt: "Compre 2 cartas."
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Grass",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "Bisharp mercilessly cuts its opponents to pieces with the sharp blades covering its body. It will do anything to win.",
		fr: "Ce Pokémon découpe ses ennemis sans pitié à l'aide des lames tranchantes sur son corps. Il est prêt à tout pour remporter la victoire.",
		de: "Mit den scharfen Klingen an seinem Körper hackt es Gegner gnadenlos in Stücke. Um den Sieg zu erringen, ist ihm jedes Mittel recht."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869758,
			tcgplayer: 675959,
			cardtrader: 370785
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870366,
			tcgplayer: 676967,
			cardtrader: 371058
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870365,
			tcgplayer: 677107,
			cardtrader: 371199
		}
	},
],
}

export default card
