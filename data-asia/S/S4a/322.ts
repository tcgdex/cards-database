import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロンゲVMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Darkness"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "キョダイドリル"
		},

		effect: {
			ja: "このワザを使うためのエネルギーより、多くついているエネルギーの数×50ダメージ追加。追加できるダメージはエネルギー2個ぶんまで。"
		},

		damage: "170+",
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare VMAX",
	dexId: [861]
}

export default card
