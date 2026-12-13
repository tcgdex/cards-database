import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "カイオーガ",
		'zh-tw': "蓋歐卡"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: {
		ja: "大雨を 降らせる 能力で 海を 広げたと 言われている。 海溝の 底で 眠っていた。",
		'zh-tw': "據說會用降下大雨的能力擴張海洋。一直沉睡在海溝的底部。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "アクアストーム",
			'zh-tw': "水風暴"
		},

		effect: {
			ja: "自分の山札を上から5枚トラッシュし、その中にあるエネルギーの枚数×50ダメージを、相手のベンチポケモン2匹にそれぞれ与える。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "將自己的牌庫上方5張卡丟棄，對手的2隻備戰寶可夢各受到其中的能量卡的張數×50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Water", "Water", "Colorless"]
	}, {
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 120,
		cost: ["Water", "Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	rarity: "None",
	dexId: [382]
}

export default card
