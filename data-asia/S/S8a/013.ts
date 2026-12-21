import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "イベルタル",
		'zh-tw': "伊裴爾塔爾"
	},

	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。",
		'zh-tw': "據說當生命走到盡頭時，會吸光所有生物的生命，回到繭的狀態。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "はかいのさけび",
			'zh-tw': "破壞呐喊"
		},

		effect: {
			ja: "相手の場のポケモンについている特殊エネルギーを3枚まで選び、トラッシュする。",
			'zh-tw': "選擇最多3張對手的場上寶可夢身上附加的特殊能量卡，將其丟棄。"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ダークフェザー",
			'zh-tw': "黑暗羽毛"
		},

		damage: 100,
		cost: ["Darkness", "Colorless", "Colorless"]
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
	regulationMark: "E",
	rarity: "None",
	dexId: [717]
}

export default card
