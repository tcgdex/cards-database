import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ボーマンダex",
		'zh-tw': "暴飛龍ex",
		'zh-cn': "暴飛龍ex"
	},

	illustrator: "toriyufu",
	rarity: "Double rare",
	category: "Pokemon",
	dexId: [373],
	hp: 320,
	types: ["Dragon"],

	evolveFrom: {
		ja: "コモルー"
	},

	stage: "Stage2",
	suffix: "ex",

	attacks: [{
		name: {
			ja: "ワイドブラスト",
			'zh-tw': "廣域爆破",
			'zh-cn': "廣域爆破"
		},

		effect: {
			ja: "相手のベンチポケモン全員に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的所有備戰寶可夢各受到50點傷害。[在備戰區不計算弱點・抵抗力。]",
			'zh-cn': "對手的所有備戰寶可夢各受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},
		cost: ["Fire", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ドラゴンインパクト",
			'zh-tw': "狂龍衝擊",
			'zh-cn': "狂龍衝擊"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的能量，將其丟棄。",
			'zh-cn': "選擇2個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 300,
		cost: ["Fire", "Water", "Colorless", "Colorless"]
	}],

	retreat: 2,
	regulationMark: "I",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807659,
				tcgplayer: 614923,
				cardtrader: 318150,
			},
		},
	],
}

export default card