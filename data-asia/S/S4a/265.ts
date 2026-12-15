import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル デスバーン"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: {
		ja: "強い 呪いを こめて 描かれた 古代の 絵が デスマスの 魂を 取り込み 動きだした。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "うらみをばらまく"
		},

		effect: {
			ja: "この「ガラル デスバーン」にのっているダメカンの数×2個ぶんのダメカンを、相手のポケモンに好きなようにのせる。"
		},
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "マッドハンマー"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。"
		},

		damage: 120,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [867]
}

export default card
