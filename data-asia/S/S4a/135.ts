import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ジュラルドン",
		'zh-tw': "鋁鋼龍"
	},

	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: {
		ja: "磨きあげた 金属の ような 体は 軽いうえに 硬いが 錆びやすいのが 欠点なのだ。",
		'zh-tw': "身體猶如打磨過的金屬，雖然輕而堅硬，卻有著容易生鏽的弱點。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "メタルシャープナー",
			'zh-tw': "金屬削卷"
		},

		effect: {
			ja: "自分のトラッシュからエネルギーを1枚選び、自分のポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張【鋼】能量卡，附於自己的寶可夢身上。"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "パワービーム",
			'zh-tw': "强力光束"
		},

		damage: 110,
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
	dexId: [884]
}

export default card
