import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ハイド悪エネルギー",
		'zh-tw': "潛行惡能量"
	},

	category: "Energy",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、エネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンのにげるためのエネルギーは、すべてなくなる。",
		'zh-tw': "只要這張卡附於寶可夢身上，視為提供1個【惡】能量。附有這張卡的【惡】寶可夢【撤退】所需的能量全部消除。"
	},

	energyType: "Special",
	regulationMark: "D",
	rarity: "None"
}

export default card
