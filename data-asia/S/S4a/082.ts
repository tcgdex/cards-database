import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マホイップ",
		'zh-tw': "霜奶仙"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: {
		ja: "信頼する トレーナーには クリームで デコレーションした 木の実を ふるまって くれるのだ。",
		'zh-tw': "牠會把自己用鮮奶油裝飾過的樹果送給自己信任的訓練家。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "デコレーション",
			'zh-tw': "裝飾"
		},

		effect: {
			ja: "自分の手札から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。",
			'zh-tw': "從自己的手牌選擇任意數量的基本能量卡，以任意方式附於自己的寶可夢身上。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ドレインキッス",
			'zh-tw': "吸取之吻"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 50,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [869]
}

export default card
