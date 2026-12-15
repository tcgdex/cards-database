import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒトツキ",
		'zh-tw': "獨劍鞘"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: {
		ja: "大昔 この 剣に よって 殺された 人間の 魂が ヒトツキの 魂に なっている。",
		'zh-tw': "很久以前因這把劍而喪命之人的靈魂成為了獨劍鞘的靈魂。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "スライスブレード",
			'zh-tw': "利刃切割"
		},

		damage: 30,
		cost: ["Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [679]
}

export default card
