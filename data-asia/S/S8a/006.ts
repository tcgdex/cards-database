import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "グラードン",
		'zh-tw': "固拉多"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "カイオーガと 死闘の末 長い 眠りに ついた。大地の 化身と 言われる 伝説の ポケモン。",
		'zh-tw': "與蓋歐卡殊死戰鬥後，便一直沉睡著。被稱為大地化身的傳說的寶可夢。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "マグマボルケーノ",
			'zh-tw': "熔岩火山"
		},

		effect: {
			ja: "自分の山札を上から5枚トラッシュし、その中にあるエネルギーの枚数×80ダメージ。",
			'zh-tw': "將自己的牌庫上方5張卡丟棄，造成其中的能量卡的張數×80點傷害。"
		},

		damage: "80×",
		cost: ["Fighting", "Fighting", "Colorless"]
	}, {
		name: {
			ja: "だいせつだん",
			'zh-tw': "大切斷"
		},

		damage: 120,
		cost: ["Fighting", "Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	rarity: "None",
	dexId: [383]
}

export default card
