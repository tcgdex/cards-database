import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Bayleef",
		fr: "Macronium",
		es: "Bayleef",
		'es-mx': "Bayleef",
		de: "Lorblatt",
		it: "Bayleef",
		pt: "Bayleef"
	},

	evolveFrom: {
		en: "Chikorita",
		fr: "Germignon",
		es: "Chikorita",
		'es-mx': "Chikorita",
		de: "Endivie",
		it: "Chikorita",
		pt: "Chikorita",
	},

	illustrator: "Tomomi Ozaki",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [153],
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		cost: ["Grass", "Grass"],

		name: {
			en: "Leaf Step",
			fr: "Enjambée de Feuillage",
			es: "Paso Hoja",
			'es-mx': "Paso de Hoja",
			de: "Blattschritt",
			it: "Passofoglia",
			pt: "Passo de Folha"
		},

		damage: 60
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "J",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869620,
				tcgplayer: 675821,
				cardtrader: 370648
			}
		},
		{
			type: "reverse",
			foil: "friendball",
			thirdParty: {
				cardmarket: 870150,
				tcgplayer: 676859,
				cardtrader: 370949
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870149,
				tcgplayer: 676999,
				cardtrader: 371090
			}
		},
	],
}

export default card
