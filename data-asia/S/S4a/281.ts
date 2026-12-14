import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "フォクスライ"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		ja: "狙った 獲物は こっそり マーキング。 においを 辿って 油断 したころ 盗みに 来るぞ。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どろぼう"
		},

		effect: {
			ja: "相手の手札を見て、その中からカードを1枚選び、相手の山札の下にもどす。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "やみのキバ"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [828]
}

export default card
