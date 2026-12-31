import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウ",
		'zh-tw': "皮卡丘"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: {
		ja: "ほっぺたの両側に小さい電気袋をもつ。ピンチのときに放電する。",
		'zh-tw': "臉頰兩側有著小小的電力袋。遇到危險時就會放電。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "でんげき",
			'zh-tw': "電流攻擊"
		},

		effect: {
			ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。",
			'zh-tw': "擲1次硬幣若為反面，則這隻寶可夢也受到10點傷害。"
		},

		damage: 30,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	rarity: "None",
	dexId: [25]
}

export default card
