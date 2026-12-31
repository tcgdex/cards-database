import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Poochyena",
		fr: "Medhyèna",
		es: "Poochyena",
		'es-mx': "Poochyena",
		de: "Fiffyen",
		it: "Poochyena",
		pt: "Poochyena"
	},

	illustrator: "Miki Tanaka",
	rarity: "Common",
	category: "Pokemon",
	dexId: [261],
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		cost: ["Darkness", "Colorless"],

		name: {
			en: "Gnaw Off",
			fr: "Rongement",
			es: "Roer Completamente",
			'es-mx': "Mordisqueo Total",
			de: "Abnagen",
			it: "Rosicchia Via",
			pt: "Corroer"
		},

		effect: {
			en: "Flip a coin. If heads, this attack does 20 more damage.",
			fr: "Lancez une pièce. Si c'est face, cette attaque inflige 20 dégâts supplémentaires.",
			es: "Lanza 1 moneda. Si sale cara, este ataque hace 20 puntos de daño más.",
			'es-mx': "Lanza 1 moneda. Si sale cara, este ataque hace 20 puntos de daño más.",
			de: "Wirf 1 Münze. Bei Kopf fügt diese Attacke 20 Schadenspunkte mehr zu.",
			it: "Lancia una moneta. Se esce testa, questo attacco infligge 20 danni in più.",
			pt: "Jogue uma moeda. Se sair cara, este ataque causará 20 pontos de dano a mais."
		},

		damage: "30+"
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "A Pokémon with a persistent nature, it chases its chosen prey until the prey becomes exhausted.",
		fr: "Un Pokémon très obstiné qui poursuit sa proie jusqu'à ce qu'elle soit épuisée.",
		de: "Har dieses beharrliche Pokémon erst einmal eine bestimmte Beute ins Auge gefasst, jagt es dieser nach, bis sie völlig erschöpft ist."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869739,
			tcgplayer: 675940,
			cardtrader: 370766
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870338,
			tcgplayer: 676953,
			cardtrader: 371044
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870337,
			tcgplayer: 677093,
			cardtrader: 371185
		}
	},
],
}

export default card
