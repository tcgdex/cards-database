import { Card } from "../../../interfaces"
import Set from "../SV9a"

const card: Card = {
	set: Set,

	name: {
		ja: "シロナのガブリアスex",
		'zh-tw': "<竹蘭的>烈咬陸鯊ex",
		'zh-cn': "<竹蘭的>烈咬陸鯊ex"
	},

	illustrator: "HICO KIM",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [445],
	hp: 330,
	types: ["Fighting"],

	evolveFrom: {
		ja: "シロナのガバイト"
	},

	stage: "Stage2",
	suffix: "ex",

	attacks: [{
		name: {
			ja: "スクリューダイブ",
			'zh-tw': "螺旋俯衝",
			'zh-cn': "螺旋俯衝"
		},

		effect: {
			ja: "のぞむなら、自分の手札が6枚になるように、山札を引く。",
			'zh-tw': "若希望，從牌庫抽卡直到自己的手牌滿6張為止。",
			'zh-cn': "若希望，從牌庫抽卡直到自己的手牌滿6張為止。"
		},

		damage: 100,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "リューノバスター",
			'zh-tw': "龍之爆發",
			'zh-cn': "龍之爆發"
		},

		effect: {
			ja: "このポケモンについているエネルギーを、すべてトラッシュする。",
			'zh-tw': "將這隻寶可夢身上附加的能量卡全部丟棄。",
			'zh-cn': "將這隻寶可夢身上附加的能量卡全部丟棄。"
		},

		damage: 260,
		cost: ["Fighting", "Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 816740,
				tcgplayer: 623335,
				cardtrader: 324273,
			},
		},
	]
}

export default card