import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マルヤクデ"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "発熱時の 体温は およそ ８００度。 体を 鞭のように しならせて 跳びかかってくるぞ。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つらなるほのお"
		},

		effect: {
			ja: "このポケモンについているエネルギーの数ぶん、相手の山札を上からトラッシュする。"
		},
		cost: ["Fire"]
	}, {
		name: {
			ja: "やきこがす"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。"
		},

		damage: 110,
		cost: ["Fire", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [851]
}

export default card
