import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒート炎エネルギー",
		'zh-tw': "高溫火能量"
	},

	category: "Energy",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、エネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンの最大HPは「20」大きくなる。",
		'zh-tw': "只要這張卡附於寶可夢身上，視為提供1個【火】能量。附有這張卡的【火】寶可夢的最大HP增加「20」。"
	},

	energyType: "Special",
	regulationMark: "D",
	rarity: "None"
}

export default card
