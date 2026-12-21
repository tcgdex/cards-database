import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "バチンウニ"
	},

	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		ja: "棘の 先から 電気を 放つ。 鋭い 歯で 岩に ついた 海藻を こそいで 食べる。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ビリビリニードル"
		},

		effect: {
			ja: "コインを4回投げ、オモテの数×30ダメージ。オモテが2回以上なら、相手のバトルポケモンをマヒにする。"
		},

		damage: "30×",
		cost: ["Lightning", "Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [871]
}

export default card
