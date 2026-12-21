import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "カマスジョー"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "槍のように 尖った 顎は 鋼の 硬さ。 その 身は 驚くほど 美味しいらしい。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つつく"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "スクリュージェット"
		},

		effect: {
			ja: "自分の手札からエネルギーを2枚トラッシュする。2枚トラッシュできないなら、このワザは失敗。"
		},

		damage: 130,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [847]
}

export default card
