import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ウオチルドン"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: {
		ja: "周囲を 凍りつかせて 獲物を 捕まえるが 口が 頭の 上に あるので 食べづらい。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かたいかお"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-60」される。"
		},

		damage: 90,
		cost: ["Water", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "コールドブレス"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。"
		},

		damage: 130,
		cost: ["Water", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [883]
}

export default card
