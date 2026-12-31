import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゼクロム",
		'zh-tw': "捷克羅姆"
	},

	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: {
		ja: "尻尾で 電気を 作り出す。 全身を 雷雲に 隠して イッシュ地方の 空を 飛ぶ。",
		'zh-tw': "用尾巴製造電能。將全身藏在雷雲裡，在合眾地區的上空飛行。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "フィールドクラッシュ",
			'zh-tw': "場地粉碎"
		},

		effect: {
			ja: "場に出ている相手のスタジアムをトラッシュする。",
			'zh-tw': "將場上的對手的競技場卡丟棄。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ホワイトサンダー",
			'zh-tw': "皎白雷電"
		},

		effect: {
			ja: "自分のベンチに「レシラム」がいるなら、80ダメージ追加。",
			'zh-tw': "若自己的備戰區有「萊希拉姆」，則增加80點傷害。"
		},

		damage: "80+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	rarity: "None",
	dexId: [644]
}

export default card
