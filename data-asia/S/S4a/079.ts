import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "テブリム",
		'zh-tw': "提布莉姆"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: {
		ja: "強い 感情を もつ ものは それが 誰であれ 黙らせる。 その手段は じつに 乱暴。",
		'zh-tw': "遇到情緒激昂的對手時，無論對方是誰，都會用粗暴的方式使其沉默。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "めいそう",
			'zh-tw': "冥想"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぶんまわす",
			'zh-tw': "狂舞揮打"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "30+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [857]
}

export default card
