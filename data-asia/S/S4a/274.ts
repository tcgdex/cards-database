import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イシヘンジン"
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: {
		ja: "大草原の 中で たたずみ 陽の 傾きを 眺めて 暮らす。 ダイナミックな 蹴り技が 得意。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "メガトンキック"
		},

		damage: 80,
		cost: ["Fighting", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "パワープレス"
		},

		effect: {
			ja: "このワザを使うためのエネルギーより、1個多くエネルギーがついているなら、60ダメージ追加。"
		},

		damage: "120+",
		cost: ["Fighting", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [874]
}

export default card
