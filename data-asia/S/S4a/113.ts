import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "グレッグル",
		'zh-tw': "不良蛙"
	},

	illustrator: "otumami",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "頬の 毒袋を 鳴らして 敵を 威嚇。 ひるんだ 隙に 毒突きを おみまいする。",
		'zh-tw': "會從自己臉頰上的毒囊發出聲音來威嚇對手，趁對手畏懼的時候使出毒擊。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふむ",
			'zh-tw': "踩"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "つきたおし",
			'zh-tw': "撞倒"
		},

		damage: 30,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [453]
}

export default card
