import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "マルヤクデ",
		'zh-tw': "焚焰蚣"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "発熱時の 体温は およそ ８００度。 体を 鞭のように しならせて 跳びかかってくるぞ。",
		'zh-tw': "發熱時的體溫大約有８００度。會像鞭子那樣彎曲身體，朝著敵人彈跳過去。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つらなるほのお",
			'zh-tw': "連列火焰"
		},

		effect: {
			ja: "このポケモンについているエネルギーの数ぶん、相手の山札を上からトラッシュする。",
			'zh-tw': "將對手的牌庫上方與這隻寶可夢身上附加的【火】能量相同數量的卡丟棄。"
		},

		cost: ["Fire"]
	}, {
		name: {
			ja: "やきこがす",
			'zh-tw': "灼燒"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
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
	rarity: "None",
	dexId: [851]
}

export default card
