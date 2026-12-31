import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴリランダー"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],

	description: {
		ja: "特別な 切り株の パワーを ドラミングで コントロール。 根っこを 操って 戦う。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ボルテージビート"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札からエネルギーを2枚まで選び、自分のポケモン1匹につける。そして山札を切る。"
		}
	}],

	attacks: [{
		name: {
			ja: "ぶちかます"
		},

		damage: 140,
		cost: ["Grass", "Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [812]
}

export default card
