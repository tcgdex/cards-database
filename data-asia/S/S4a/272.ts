import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "オトスパス"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "全身が 筋肉の 塊。 触手を 使って 繰りだす 絞め技の 威力は 凄まじい。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "たこがため"
		},

		effect: {
			ja: "このワザを受けたポケモンは、ワザを使うためのエネルギーがエネルギー2個ぶん多くなり、にげられない。この効果は、この「オトスパス」がバトル場をはなれるまで続き、重ならない。"
		},
		cost: ["Fighting", "Fighting"]
	}, {
		name: {
			ja: "ハードスイング"
		},

		effect: {
			ja: "このワザのダメージは抵抗力を計算しない。"
		},

		damage: 130,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [853]
}

export default card
