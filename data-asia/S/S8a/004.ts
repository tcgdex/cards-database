import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ホウオウ",
		'zh-tw': "鳳王"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "心正しき トレーナーの 前に 七色の 翼を 光らせながら 姿を 現すと 伝えられる。",
		'zh-tw': "據說會閃耀著七彩翅膀，出現在正直的訓練家面前。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "せいなるほのお",
			'zh-tw': "神聖之火"
		},

		effect: {
			ja: "相手のポケモン1匹に、50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "だいもんじ",
			'zh-tw': "大字爆炎"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 120,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	rarity: "None",
	dexId: [250]
}

export default card
