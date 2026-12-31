import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "リザードンVMAX"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 330,
	types: ["Fire"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ツメできりさく"
		},

		damage: 100,
		cost: ["Colorless", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "キョダイゴクエン"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。"
		},

		damage: 300,
		cost: ["Fire", "Fire", "Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare VMAX",
	dexId: [6]
}

export default card
