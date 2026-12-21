import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル マッスグマ"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		ja: "とても 好戦的な 性質。 自分より 格上の 相手にも 平気で 挑む むこうみず。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つじぎり"
		},

		effect: {
			ja: "このポケモンをベンチポケモンと入れ替える。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ぶちかます"
		},

		damage: 70,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [264]
}

export default card
