import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ダストダス",
		'zh-tw': "灰塵山"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "食った ゴミが 体内で 毒に 変化する。 食う ゴミ しだいで 毒の 主成分も 変わる。",
		'zh-tw': "吃掉的垃圾會在體內轉化為毒素。毒素的成分會隨著吃掉的垃圾而不同。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "どくだまり",
			'zh-tw': "浸毒之地"
		},

		effect: {
			ja: "場にスタジアムが出ているなら、自分の番に1回使える。相手のバトルポケモンをどくにする。",
			'zh-tw': "若場上有競技場卡，則在自己的回合時，可使用1次。將對手的戰鬥寶可夢【中毒】。"
		}
	}],

	attacks: [{
		name: {
			ja: "ヘドロばくだん",
			'zh-tw': "污泥炸彈"
		},

		damage: 80,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [569]
}

export default card
