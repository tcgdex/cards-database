import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マホイップ"
	},

	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: {
		ja: "信頼する トレーナーには クリームで デコレーションした 木の実を ふるまって くれるのだ。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "デコレーション"
		},

		effect: {
			ja: "自分の手札から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ドレインキッス"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。"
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
	rarity: "Shiny rare",
	dexId: [869]
}

export default card
