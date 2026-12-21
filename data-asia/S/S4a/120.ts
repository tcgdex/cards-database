import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "フォクスライ",
		'zh-tw': "狐大盜"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		ja: "狙った 獲物は こっそり マーキング。 においを 辿って 油断 したころ 盗みに 来るぞ。",
		'zh-tw': "會偷偷在看中的獵物身上留下標記，追蹤目標的氣味，在對方放鬆警戒時偷盜。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どろぼう",
			'zh-tw': "小偷"
		},

		effect: {
			ja: "相手の手札を見て、その中からカードを1枚選び、相手の山札の下にもどす。",
			'zh-tw': "查看對手的手牌，選擇其中1張卡，放回對手的牌庫下方。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "やみのキバ",
			'zh-tw': "暗之牙"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [828]
}

export default card
