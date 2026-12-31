import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゲンガー",
		'zh-tw': "耿鬼"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: {
		ja: "満月の夜 影が 勝手に 動きだして 笑うのは ゲンガーの しわざに 違いない。",
		'zh-tw': "滿月的夜晚，如果影子自己動起來並露出笑容，那肯定是耿鬼搞的鬼。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ライフシェイカー",
			'zh-tw': "生命混合器"
		},

		effect: {
			ja: "自分の番に何回でも使える。自分の場のポケモンにのっているダメカンを1個選び、自分の別のポケモンにのせ替える。",
			'zh-tw': "在自己的回合時，可不限次數使用。選擇1個自己的場上的【超】寶可夢身上放置的傷害指示物，改放於自己的其他【超】寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "さいみんはどう",
			'zh-tw': "催眠波動"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		damage: 90,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [94]
}

export default card
