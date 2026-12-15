import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ダイオウドウ",
		'zh-tw': "大王銅象"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 190,
	types: ["Metal"],

	description: {
		ja: "緑の皮膚は 水にも 強い。 昔 ほかの土地から やってきて 人と いっしょに 働いた。",
		'zh-tw': "綠色的皮膚非常耐水。在很久以前從其他地區過來，之後便一直與人類一起工作。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "こうきんスキン",
			'zh-tw': "抗菌皮膚"
		},

		effect: {
			ja: "このポケモンは特殊状態にならない。",
			'zh-tw': "這隻寶可夢不會陷入特殊狀態。"
		}
	}],

	attacks: [{
		name: {
			ja: "リベンジスタンプ",
			'zh-tw': "復仇踩踏"
		},

		effect: {
			ja: "自分のベンチポケモンにダメカンがのっているなら、120ダメージ追加。",
			'zh-tw': "若自己的備戰寶可夢身上放置有傷害指示物，則增加120點傷害。"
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
	rarity: "None",
	dexId: [879]
}

export default card
