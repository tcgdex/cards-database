import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "セキタンザン",
		'zh-tw': "巨炭山"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: {
		ja: "普段は 穏やかだが 人間が 鉱山を 荒らすと 怒りくるい １５００度の 炎で 焼きつくす。",
		'zh-tw': "平時性情溫和，但在人類破壞礦山時會大發雷霆，用１５００度的大火將他們燒盡。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "タールジェネレート",
			'zh-tw': "瀝青熱焰"
		},

		effect: {
			ja: "自分の番に1回使える。自分のトラッシュからエネルギーとエネルギーをそれぞれ1枚まで選び、自分のポケモンに好きなようにつける。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的棄牌區選擇【火】能量卡與【鬥】能量卡最多各1張，以任意方式附於自己的寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "やきなだれ",
			'zh-tw': "炭崩"
		},

		damage: 130,
		cost: ["Fighting", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "None",
	dexId: [839]
}

export default card
