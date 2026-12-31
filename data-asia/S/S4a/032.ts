import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ラプラスVMAX",
		'zh-tw': "拉普拉斯VMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "キョダイポンプ",
			'zh-tw': "超極巨高壓水泵"
		},

		effect: {
			ja: "このポケモンについているエネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【水】能量的數量×30點傷害。"
		},

		damage: "90+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Triple Rare",
	dexId: [131]
}

export default card
