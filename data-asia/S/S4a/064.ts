import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "パッチルドン",
		'zh-tw': "雷鳥海獸"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: {
		ja: "氷漬けの 上半身が 震えると 電気が つくられる。 歩くことが 非常に 苦手。",
		'zh-tw': "牠凍成冰的上半身在顫抖時可以產生電能。非常不擅長走路。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かじかむうず",
			'zh-tw': "凍僵旋渦"
		},

		effect: {
			ja: "このポケモンがいるかぎり、相手は手札からエネルギーをポケモンにつけるたび、そのポケモンにダメカンを2個のせる。",
			'zh-tw': "只要這隻寶可夢在場上，每次對手從手牌將能量附於寶可夢身上，在那隻寶可夢身上放置2個傷害指示物。"
		}
	}],

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 70,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [881]
}

export default card
