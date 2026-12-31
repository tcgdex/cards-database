import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "スピード雷エネルギー",
		'zh-tw': "高速雷能量"
	},

	category: "Energy",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、エネルギー1個ぶんとしてはたらく。\nこのカードを手札からポケモンにつけたとき、自分の山札を2枚引く。",
		'zh-tw': "只要這張卡附於寶可夢身上，視為提供1個【雷】能量。 當從手牌將這張卡附於【雷】寶可夢身上時，從自己的牌庫抽出2張卡。"
	},

	energyType: "Special",
	regulationMark: "D",
	rarity: "None"
}

export default card
