import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ダイオウドウ"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 190,
	types: ["Metal"],

	description: {
		ja: "緑の皮膚は 水にも 強い。 昔 ほかの土地から やってきて 人と いっしょに 働いた。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "こうきんスキン"
		},

		effect: {
			ja: "このポケモンは特殊状態にならない。"
		}
	}],

	attacks: [{
		name: {
			ja: "リベンジスタンプ"
		},

		effect: {
			ja: "自分のベンチポケモンにダメカンがのっているなら、120ダメージ追加。"
		},

		damage: "120+",
		cost: ["Metal", "Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [879]
}

export default card
