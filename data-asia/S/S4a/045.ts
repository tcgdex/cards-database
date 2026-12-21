import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "サシカマス",
		'zh-tw': "刺梭魚"
	},

	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: {
		ja: "鋭く 尖った 顎が 自慢。 少しでも 動くものを 見つけると 一直線に 突撃する。",
		'zh-tw': "尖銳的下巴是牠的驕傲。只要發現周圍有什麼小動作，就會一直線衝過去。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずかけ",
			'zh-tw': "潑水"
		},

		damage: 20,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [846]
}

export default card
