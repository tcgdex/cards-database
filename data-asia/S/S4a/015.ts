import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタシラガ",
		'zh-tw': "白蓬蓬"
	},

	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。",
		'zh-tw': "棉絮的種子營養豐富。牠會藉由風散播種子，讓草木和寶可夢變得活力十足。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "めぐみのわたげ",
			'zh-tw': "恩澤棉絮"
		},

		effect: {
			ja: "自分の山札からエネルギーを3枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多3張【草】能量卡，以任意方式附於備戰寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "このは",
			'zh-tw': "樹葉"
		},

		damage: 30,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [830]
}

export default card
