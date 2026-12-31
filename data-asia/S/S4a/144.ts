import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "コアルヒー",
		'zh-tw': "鴨寶寶"
	},

	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: {
		ja: "飛ぶよりも 泳ぐのが 得意で 水中に 潜っては 大好きな 水ゴケを うれしそうに 食べる。",
		'zh-tw': "比起飛行更擅長游泳。一潛入水中就會開心地吃起最愛的水苔。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "はばたく",
			'zh-tw': "羽擊"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [580]
}

export default card
