import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ホルビー"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: {
		ja: "耳で 穴を 掘るのが 得意。 地下１０メートルに とどく 巣穴を 一晩で つくってしまう。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "マッドパーティ"
		},

		effect: {
			ja: "自分のトラッシュにある、ワザ「マッドパーティ」を持つポケモンの数×20ダメージ。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [659]
}

export default card
