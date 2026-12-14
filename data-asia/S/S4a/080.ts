import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ブリムオン",
		'zh-tw': "布莉姆溫"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: {
		ja: "頭痛になるほどの サイコパワーを 周囲に 放って ほかの 生物を 遠ざけているのだ。",
		'zh-tw': "由於會朝四周釋放足以引起頭痛的精神力量，其他生物都躲得遠遠的。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "マインドハット",
			'zh-tw': "意志尖帽"
		},

		effect: {
			ja: "自分の番に1回使える。おたがいのプレイヤーは、それぞれ自分の手札を1枚選び、トラッシュする。（トラッシュは相手から行う。手札がないプレイヤーはトラッシュしない。）",
			'zh-tw': "在自己的回合時，可使用1次。雙方玩家各選擇1張自己的手牌，將其丟棄。（對手先丟棄。沒有手牌的玩家不丟棄。）"
		}
	}],

	attacks: [{
		name: {
			ja: "むねんのしずく",
			'zh-tw': "悔恨水滴"
		},

		effect: {
			ja: "自分のトラッシュにあるポケモンの枚数ぶんのダメカンを、相手のバトルポケモンにのせる。",
			'zh-tw': "將與自己的棄牌區的寶可夢的張數相同數量的傷害指示物，放置於對手的戰鬥寶可夢身上。"
		},

		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [858]
}

export default card
