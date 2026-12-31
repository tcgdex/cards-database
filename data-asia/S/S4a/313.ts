import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "パルスワンV"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 200,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "そうでん"
		},

		effect: {
			ja: "自分の山札からエネルギーを2枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。"
		},
		cost: ["Lightning"]
	}, {
		name: {
			ja: "ライトニングストーム"
		},

		effect: {
			ja: "自分の場のポケモンについているエネルギーの数×30ダメージ追加。"
		},

		damage: "10+",
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [836]
}

export default card
