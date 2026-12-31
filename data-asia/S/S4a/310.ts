import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マルヤクデVMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "キョダイヒャッカ"
		},

		effect: {
			ja: "このポケモンについているエネルギーの数×40ダメージ追加。のぞむなら、ダメージを与えたあとに、自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。"
		},

		damage: "40+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare VMAX",
	dexId: [851]
}

export default card
