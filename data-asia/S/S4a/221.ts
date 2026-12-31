import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "スイクン"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "一瞬で 汚く 濁った 水も 清める 力を 持つ。 北風の 生まれ変わり という。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "スプラッシュ"
		},

		damage: 20,
		cost: ["Water"]
	}, {
		name: {
			ja: "オーロラループ"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、手札にもどす。"
		},

		damage: 130,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [245]
}

export default card
