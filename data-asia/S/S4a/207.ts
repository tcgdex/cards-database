import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "レドームシ"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: {
		ja: "殻の 中で 成長中。 サイコパワーで 外の 様子を うかがい 進化に 備えている。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "リフレクター"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぶつかる"
		},

		damage: 30,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [825]
}

export default card
