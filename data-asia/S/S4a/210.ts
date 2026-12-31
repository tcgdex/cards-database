import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタシラガ"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "めぐみのわたげ"
		},

		effect: {
			ja: "自分の山札からエネルギーを3枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "このは"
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
	rarity: "Shiny rare",
	dexId: [830]
}

export default card
