import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ネギガナイト",
		'zh-tw': "伽勒爾 蔥遊兵"
	},

	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "歴戦を 生き抜いた ものが この姿に 進化する。 ネギが 枯れるとき 戦場を 去る。",
		'zh-tw': "只有歷經過無數戰鬥的大蔥鴨才能進化成這個樣子。當大蔥枯萎了就會離開戰場。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つきさす",
			'zh-tw': "突刺"
		},

		damage: 40,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "スターアサルト",
			'zh-tw': "流星突擊"
		},

		effect: {
			ja: "このワザを使ったなら、このポケモンは、バトル場をはなれるまで「スターアサルト」が使えない。",
			'zh-tw': "若使用了這個招式，則這隻寶可夢離開戰鬥場前無法使用「流星突擊」。"
		},

		damage: 180,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [865]
}

export default card
