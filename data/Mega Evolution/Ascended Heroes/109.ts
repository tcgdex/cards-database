import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Cynthia's Gible",
		fr: "Griknot de Cynthia",
		es: "Gible de Cintia",
		'es-mx': "Gible de Cynthia",
		de: "Cynthias Kaumalat",
		it: "Gible di Camilla",
		pt: "Gible da Cíntia"
	},

	illustrator: "Tomomi Ozaki",
	rarity: "Common",
	category: "Pokemon",
	dexId: [443],
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Fighting"],

		name: {
			en: "Rock Hurl",
			fr: "Lance-Pierre",
			es: "Lanzamiento de Rocas",
			'es-mx': "Lanzamiento de Rocas",
			de: "Steinschleuderer",
			it: "Scaglia Pietre",
			pt: "Lançamento de Pedras"
		},

		effect: {
			en: "This attack's damage isn't affected by Resistance.",
			fr: "Les dégâts de cette attaque ne sont pas affectés par la Résistance.",
			es: "El daño de este ataque no se ve afectado por Resistencia.",
			'es-mx': "El daño de este ataque no se ve afectado por Resistencia.",
			de: "Der Schaden dieser Attacke wird durch Resistenz nicht verändert.",
			it: "I danni di questo attacco non sono influenzati dalla resistenza.",
			pt: "O dano deste ataque não é afetado por Resistência."
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "It skulks in caves, and when prey or an enemy passes by, it leaps out and chomps them. The force of its attack sometimes chips its teeth.",
		fr: "Il attend qu'une proie passe pour bondir hors de son trou et la croquer. Dans son élan, il se casse parfois les dents.",
		de: "Es verbirgt sich in kleinen Höhlen, aus denen es herausspringt und vorbeilaufende Gegner oder Beute beißt. Manchmal bricht dabei ein Zahn ab."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869720,
			tcgplayer: 675921,
			cardtrader: 370747
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870312,
			tcgplayer: 676940,
			cardtrader: 371031
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870311,
			tcgplayer: 677080,
			cardtrader: 371172
		}
	},
],
}

export default card
