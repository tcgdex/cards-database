import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "カプ・コケコ",
		'zh-tw': "卡璞・鳴鳴"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: {
		ja: "雷を 操る メレメレの 守り神。 好奇心旺盛で 時折 人前に 現れる。",
		'zh-tw': "擁有旺盛的好奇心，是美樂美樂的守護神。會呼喚雷雨雲，把雷儲存在體內。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひきつける",
			'zh-tw': "吸引"
		},

		effect: {
			ja: "自分の山札を2枚引く。",
			'zh-tw': "從自己的牌庫抽出2張卡。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ライトニングボール",
			'zh-tw': "雷電球"
		},

		damage: 110,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "D",
	rarity: "None",
	dexId: [785]
}

export default card
