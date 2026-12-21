import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴースト",
		'zh-tw': "鬼斯通"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: {
		ja: "ガス状の 舌で なめられると 体の 震えが 止まらなくなり やがては 死 に いたるという。",
		'zh-tw': "據說如果被牠氣體狀的舌頭舔到，身體就會無法停止顫抖，最終將會導致死亡。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "あくむ",
			'zh-tw': "惡夢"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ホロウショット",
			'zh-tw': "陰森射擊"
		},

		damage: 40,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [93]
}

export default card
