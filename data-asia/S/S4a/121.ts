import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ベロバー",
		'zh-tw': "搗蛋小妖"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "人や ポケモンが 嫌がる ときに 発する マイナスエネルギーを 鼻から 吸いこみ 元気になる。",
		'zh-tw': "會用鼻子吸收人類或寶可夢情緒糟糕時產生的負能量，來為自己補充活力。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 10,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ふむ",
			'zh-tw': "踩"
		},

		damage: 20,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [859]
}

export default card
