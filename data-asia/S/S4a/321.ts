import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロンゲV"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "かみつく"
		},

		damage: 40,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "スパイキーナックル"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、手札にもどす。"
		},

		damage: 200,
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [861]
}

export default card
