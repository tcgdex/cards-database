import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "The two heads have different likes and dislikes. Because the heads fight with each other, Zweilous gets stronger without needing to rely on others.",
		fr: "Ses deux têtes aiment des choses différentes. Comme elles se disputent constamment, elles se renforcent sans avoir besoin de qui que ce soit."
	},

	name: {
		en: "Zweilous",
		fr: "Diamat",
		de: "Duodino",
		es: "Zweilous",
		it: "Zweilous",
		'es-mx': "Zweilous",
		pt: "Zweilous"
	},

	illustrator: "IKEDA Saki",
	rarity: "Common",
	category: "Pokemon",
	dexId: [634],
	hp: 100,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			en: "Bite",
			fr: "Morsure",
			de: "Biss",
			es: "Mordisco",
			it: "Morso",
			'es-mx': "Mordida",
			pt: "Mordida"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			en: "Hammer In",
			fr: "Enfoncement",
			de: "Einhämmern",
			es: "Martillear",
			it: "Martello",
			'es-mx': "Martillar",
			pt: "Martelada"
		},

		damage: 50,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Deino",
		de: "Kapuno",
		fr: "Solochi",
		it: "Deino",
		es: "Deino",
		pt: "Deino"
	},
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907705,
				tcgplayer: 716491,
				cardtrader: 406759
			}
		}
	],
}

export default card
