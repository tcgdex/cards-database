import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴリランダーVMAX",
		'zh-tw': "轟擂金剛猩VMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Grass"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 50,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ダイレンダ",
			'zh-tw': "極巨連打"
		},

		effect: {
			ja: "のぞむなら、このポケモンについているエネルギーを3枚まで選び、トラッシュする。その場合、トラッシュした枚数×50ダメージ追加。",
			'zh-tw': "若希望，選擇最多3張這隻寶可夢身上附加的【草】能量卡，將其丟棄。這個情況下，增加丟棄的張數×50點傷害。"
		},

		damage: "130+",
		cost: ["Grass", "Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Triple Rare",
	dexId: [812]
}

export default card
