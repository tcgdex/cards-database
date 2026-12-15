import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴリランダーVMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Grass"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ひっかく"
		},

		damage: 50,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ダイレンダ"
		},

		effect: {
			ja: "のぞむなら、このポケモンについているエネルギーを3枚まで選び、トラッシュする。その場合、トラッシュした枚数×50ダメージ追加。"
		},

		damage: "130+",
		cost: ["Grass", "Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare VMAX",
	dexId: [812]
}

export default card
