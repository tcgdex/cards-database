import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "アーマーガア"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],

	description: {
		ja: "ガラル地方の 空では 敵なし。 黒光りする 鋼の 姿は 相手を 威圧し 恐れさせる。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "つつく"
		},

		damage: 50,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "くろがねのつばさ"
		},

		effect: {
			ja: "のぞむなら、このポケモンについているエネルギーを2個選び、トラッシュする。その場合、次の相手の番、このポケモンが受けるワザのダメージは「-100」される。"
		},

		damage: 130,
		cost: ["Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [823]
}

export default card
