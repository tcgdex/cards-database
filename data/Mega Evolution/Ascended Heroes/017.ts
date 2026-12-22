import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Grubbin",
		fr: "Larvibule",
		es: "Grubbin",
		'es-mx': "Grubbin",
		de: "Mabula",
		it: "Grubbin",
		pt: "Grubbin"
	},

	illustrator: "Jerky",
	rarity: "Common",
	category: "Pokemon",
	dexId: [736],
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Ambush",
			fr: "Embuscade",
			es: "Emboscada",
			'es-mx': "Emboscada",
			de: "Hinterhalt",
			it: "Imboscata",
			pt: "Emboscada"
		},

		effect: {
			en: "Flip a coin. If heads, this attack does 30 more damage.",
			fr: "Lancez une pièce. Si c'est face, cette attaque inflige 30 dégâts supplémentaires.",
			es: "Lanza 1 moneda. Si sale cara, este ataque hace 30 puntos de daño más.",
			'es-mx': "Lanza 1 moneda. Si sale cara, este ataque hace 30 puntos de daño más.",
			de: "Wirf 1 Münze. Bei Kopf fügt diese Attacke 30 Schadenspunkte mehr zu.",
			it: "Lancia una moneta. Se esce testa, questo attacco infligge 30 danni in più.",
			pt: "Jogue uma moeda. Se sair cara, este ataque causará 30 pontos de dano a mais."
		},

		damage: "10+"
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "H",

	description: {
		en: "It spits sticky threads and winds them around branches, then swings nimbly from tree to tree in a pendulum-like motion.",
		fr: "Il sécrète un fil gluant qu'il enroule autour des branches, ce qui lui permet de se déplacer d'un arbre à l'autre à la manière d'un balancier.",
		de: "Es spuckt klebrige Fäden, die es um Äste wickelt, um sich dann mit pendelnden Bewegungen geschickt von Baum zu Baum zu schwingen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869628,
				tcgplayer: 675829,
				cardtrader: 370656
			}
		},
		{
			type: "reverse",
			foil: "quickball",
			thirdParty: {
				cardmarket: 870164,
				tcgplayer: 676866,
				cardtrader: 370956
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870163,
				tcgplayer: 677006,
				cardtrader: 371097
			}
		},
	],
}

export default card
