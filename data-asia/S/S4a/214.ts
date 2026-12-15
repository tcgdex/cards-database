import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒバニー"
	},

	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: {
		ja: "戦う 準備が 整うと 鼻の 頭と 足の 裏の 肉球が 高熱を 発する。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひのこ"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。"
		},

		damage: 30,
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [813]
}

export default card
