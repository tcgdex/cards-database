import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ザシアン",
		'zh-tw': "蒼響"
	},

	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: {
		ja: "かつての 得物で 武装した。 キョダイマックスポケモンも 一刀の もとに 切り捨てる。",
		'zh-tw': "用過去使用的兵器武裝自己。即使是超極巨化寶可夢，也能以一劍將之拿下。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "エナジーストリーム",
			'zh-tw': "能量湍流"
		},

		effect: {
			ja: "自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張【鋼】能量卡，附於這隻寶可夢身上。"
		},

		damage: 30,
		cost: ["Metal", "Colorless"]
	}, {
		name: {
			ja: "スマッシュエッジ",
			'zh-tw': "粉碎刀鋒"
		},

		effect: {
			ja: "コインを1回投げウラなら、このポケモンについているエネルギーを2個選び、トラッシュする。",
			'zh-tw': "擲1次硬幣若為反面，則選擇2個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 120,
		cost: ["Metal", "Metal", "Colorless"]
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
	regulationMark: "D",
	rarity: "None",
	dexId: [888]
}

export default card
