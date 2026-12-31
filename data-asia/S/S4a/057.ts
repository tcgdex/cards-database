import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "エレズン",
		'zh-tw': "毒電嬰"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: {
		ja: "体内の 毒袋に 溜めた 毒素を 皮膚から 分泌。 触ると ピリピリと 痺れる。",
		'zh-tw': "會從皮膚把體內的毒囊裡儲存著的毒素分泌出來。一旦觸碰牠就會感到麻麻的。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ビンタ",
			'zh-tw': "巴掌"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "バチバチ",
			'zh-tw': "劈哩啪啦"
		},

		damage: 20,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [848]
}

export default card
