import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "レシラム",
		'zh-tw': "萊希拉姆"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: {
		ja: "レシラムの 尻尾が 燃えると 熱エネルギーで 大気が 動いて 世界の 天気が 変化する。",
		'zh-tw': "一旦萊希拉姆的尾部燃燒，產生的熱能將會影響大氣，使世界的天氣發生變化。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "アメイジングブレイズ",
			'zh-tw': "奇幻火焰"
		},

		effect: {
			ja: "このポケモンにも60ダメージ。",
			'zh-tw': "這隻寶可夢也受到60點傷害。"
		},

		damage: 270,
		cost: ["Fire", "Lightning", "Darkness"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [643]
}

export default card
