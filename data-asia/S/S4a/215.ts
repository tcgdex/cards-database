import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ラビフット"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: {
		ja: "手を 使わずに 木の 枝から 木の実を 摘み取り リフティング。 足技を 磨く 練習。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ニトロチャージ"
		},

		effect: {
			ja: "自分の山札からエネルギーを1枚選び、このポケモンにつける。そして山札を切る。"
		},

		damage: 20,
		cost: ["Fire"]
	}, {
		name: {
			ja: "マグナムキック"
		},

		damage: 70,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [814]
}

export default card
