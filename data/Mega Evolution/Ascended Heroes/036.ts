import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Scorbunny",
		fr: "Flambino",
		es: "Scorbunny",
		'es-mx': "Scorbunny",
		de: "Hopplo",
		it: "Scorbunny",
		pt: "Scorbunny"
	},

	illustrator: "Cona Nitanda",
	rarity: "Common",
	category: "Pokemon",
	dexId: [813],
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Quick Attack",
			fr: "Vive-Attaque",
			es: "Ataque Rápido",
			'es-mx': "Ataque Rápido",
			de: "Ruckzuckhieb",
			it: "Attacco Rapido",
			pt: "Ataque Rápido"
		},

		effect: {
			en: "Flip a coin. If heads, this attack does 10 more damage.",
			fr: "Lancez une pièce. Si c'est face, cette attaque inflige 10 dégâts supplémentaires.",
			es: "Lanza 1 moneda. Si sale cara, este ataque hace 10 puntos de daño más.",
			'es-mx': "Lanza 1 moneda. Si sale cara, este ataque hace 10 puntos de daño más.",
			de: "Wirf 1 Münze. Bei Kopf fügt diese Attacke 10 Schadenspunkte mehr zu.",
			it: "Lancia una moneta. Se esce testa, questo attacco infligge 10 danni in più.",
			pt: "Jogue uma moeda. Se sair cara, este ataque causará 10 pontos de dano a mais."
		},

		damage: "10+"
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "Fire energy gathers in the pads of its feet, raising their temperature. Once hot, Scorbunny’s footpads can deal heavy damage to opponents.",
		fr: "Lorsqu'il concentre son énergie incandescente dans ses coussinets, ses pattes deviennent brûlantes et il peut infliger d'énormes dégâts.",
		de: "Die Ballen an seinen Läufen werden aufgrund der Feuer-Energie, die sich dort sammelt, sehr heiß und können Gegnern großen Schaden zufügen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869647,
			tcgplayer: 675848,
			cardtrader: 370674
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870196,
			tcgplayer: 676882,
			cardtrader: 370972
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870195,
			tcgplayer: 677022,
			cardtrader: 371113
		}
	},
],
}

export default card
