import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イベルタル",
		'zh-tw': "伊裴爾塔爾"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: {
		ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。",
		'zh-tw': "據說當生命走到盡頭時，會吸光所有生物的生命，回到繭的狀態。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "アメイジングデス",
			'zh-tw': "奇幻之死"
		},

		effect: {
			ja: "相手のバトルポケモンをきぜつさせる。",
			'zh-tw': "將對手的戰鬥寶可夢【氣絕】。"
		},

		cost: ["Fire", "Psychic", "Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "₋30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [717]
}

export default card
