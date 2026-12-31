import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イシヘンジン",
		'zh-tw': "巨石丁"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: {
		ja: "大草原の 中で たたずみ 陽の 傾きを 眺めて 暮らす。 ダイナミックな 蹴り技が 得意。",
		'zh-tw': "佇立在大草原上，每天眺望著日升日落。擅長強而有力的踢技。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "メガトンキック",
			'zh-tw': "百萬噸重踢"
		},

		damage: 80,
		cost: ["Fighting", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "パワープレス",
			'zh-tw': "力量壓制"
		},

		effect: {
			ja: "このワザを使うためのエネルギーより、1個多くエネルギーがついているなら、60ダメージ追加。",
			'zh-tw': "若身上附有的能量比使用這個招式所需的能量多1個，則增加60點傷害。"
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
	rarity: "None",
	dexId: [874]
}

export default card
