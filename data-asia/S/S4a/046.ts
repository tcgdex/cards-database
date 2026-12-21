import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "カマスジョー",
		'zh-tw': "戽斗尖梭"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "槍のように 尖った 顎は 鋼の 硬さ。 その 身は 驚くほど 美味しいらしい。",
		'zh-tw': "像長矛一樣尖銳的下巴擁有鋼鐵般的硬度。據說牠的肉好吃得驚人。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つつく",
			'zh-tw': "啄"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "スクリュージェット",
			'zh-tw': "螺旋飛衝"
		},

		effect: {
			ja: "自分の手札からエネルギーを2枚トラッシュする。2枚トラッシュできないなら、このワザは失敗。",
			'zh-tw': "將自己的手牌的2張【水】能量卡丟棄。若無法丟棄2張，則這個招式失敗。"
		},

		damage: 130,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [847]
}

export default card
