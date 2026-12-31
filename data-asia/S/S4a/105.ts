import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル マタドガス",
		'zh-tw': "伽勒爾 雙彈瓦斯"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: {
		ja: "大気の 汚い 成分を 吸収し きれいな 空気を フンの 代わりに 吐き出している。",
		'zh-tw': "會吸收大氣中的污染成分，然後吐出新鮮的空氣，這就是牠的排泄方式。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かがくへんかガス",
			'zh-tw': "化學變化氣體"
		},

		effect: {
			ja: "このポケモンがバトル場にいるかぎり、相手の場のポケモンの特性（「かがくへんかガス」をのぞく）は、すべてなくなる。",
			'zh-tw': "只要這隻寶可夢在戰鬥場上，對手的場上寶可夢的特性（「化學變化氣體」除外）全部消除。"
		}
	}],

	attacks: [{
		name: {
			ja: "バッドポイズン",
			'zh-tw': "惡棍猛毒"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。このどくでのせるダメカンの数は4個になる。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。因這個【中毒】而放置的傷害指示物的數量改為4個。"
		},

		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "None",
	dexId: [110]
}

export default card
