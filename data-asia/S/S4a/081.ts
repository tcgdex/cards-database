import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マホミル",
		'zh-tw': "小仙奶"
	},

	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: {
		ja: "クリームで できた 体を もつ。 空気中の 甘い 香りの 成分が 集まって 生まれた。",
		'zh-tw': "空氣中甜甜香氣的成分集中之後誕生。身體由鮮奶油構成。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "アロマセラピー",
			'zh-tw': "芳香治療"
		},

		effect: {
			ja: "自分のポケモン全員のHPを、それぞれ「10」回復する。",
			'zh-tw': "將自己的所有寶可夢各恢復「10」HP。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 20,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [868]
}

export default card
