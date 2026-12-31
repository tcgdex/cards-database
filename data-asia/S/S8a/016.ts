import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ソルガレオ",
		'zh-tw': "索爾迦雷歐"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],

	description: {
		ja: "遥か 大昔の 文献に 太陽を 喰らいし 獣と いう 名前で 記録が 残っている。",
		'zh-tw': "在遙遠過去的文獻中，留有牠是吞食太陽之獸的相關紀錄。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かけつける",
			'zh-tw': "急奔"
		},

		effect: {
			ja: "このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンを自分のバトルポケモンと入れ替える。",
			'zh-tw': "若這隻寶可夢在備戰區，則在自己的回合時可使用1次。將這隻寶可夢與自己的戰鬥寶可夢互換。"
		}
	}],

	attacks: [{
		name: {
			ja: "ソーラーゲイザー",
			'zh-tw': "日光噴湧"
		},

		effect: {
			ja: "自分のトラッシュから基本エネルギーを2枚まで選び、ベンチポケモン1匹につける。",
			'zh-tw': "從自己的棄牌區選擇最多2張基本能量卡，附於1隻備戰寶可夢身上。"
		},

		damage: 100,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	rarity: "None",
	dexId: [791]
}

export default card
