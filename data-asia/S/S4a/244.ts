import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "パッチラゴン"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: {
		ja: "古代では たくましい 下半身で 無敵だったが 餌の 植物を 食べつくしてしまい 絶滅した。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "アッパーでんりゅう"
		},

		effect: {
			ja: "次の自分の番、このポケモンの「アッパーでんりゅう」のダメージは「+90」される。"
		},

		damage: 30,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "ギガインパクト"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。"
		},

		damage: 200,
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [880]
}

export default card
