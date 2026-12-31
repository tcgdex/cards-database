import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヒヒダルマ"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: {
		ja: "頭の 上の 雪玉に エサを しまって 持ち帰る。 吹雪の 日は 人里まで 降りてくる。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ふぶき"
		},

		effect: {
			ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］"
		},

		damage: 80,
		cost: ["Water", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "かちわりヘッド"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「かちわりヘッド」が使えない。"
		},

		damage: 170,
		cost: ["Water", "Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [555]
}

export default card
