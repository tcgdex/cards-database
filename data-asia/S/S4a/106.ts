import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イトマル",
		'zh-tw': "圓絲蛛"
	},

	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: {
		ja: "キバの 毒は さほど 強くないが 巣に かかって 動けない 獲物を 弱らせるには 充分。",
		'zh-tw': "總是一心一意地等待，直到愛吃的萌虻落入巢中。實在是很有耐心的寶可夢。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶらさがる",
			'zh-tw': "垂吊"
		},

		damage: 10,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "チクチクさす",
			'zh-tw': "刺刺痛痛"
		},

		damage: 20,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [167]
}

export default card
