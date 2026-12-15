import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "レシラム",
		'zh-tw': "萊希拉姆"
	},

	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "レシラムの 尻尾が 燃えると 熱エネルギーで 大気が 動いて 世界の 天気が 変化する。",
		'zh-tw': "一旦萊希拉姆的尾部燃燒，產生的熱能將會影響大氣，使世界的天氣發生變化。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "しゃくねつのかぜ",
			'zh-tw': "灼熱之風"
		},

		effect: {
			ja: "相手のベンチポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的所有備戰寶可夢各受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ブラックフレイム",
			'zh-tw': "闇黑火焰"
		},

		effect: {
			ja: "自分のベンチに「ゼクロム」がいるなら、80ダメージ追加。",
			'zh-tw': "若自己的備戰區有「捷克羅姆」，則增加80點傷害。"
		},

		damage: "80+",
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	rarity: "None",
	dexId: [643]
}

export default card
