import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラルマッギョ"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: {
		ja: "鉄分 たっぷりの 泥の 中で 生息していたため 頑丈な 鋼の 体に 変化した。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "トラバサミ"
		},

		effect: {
			ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンについているエネルギーを1個選び、トラッシュする。"
		}
	}],

	attacks: [{
		name: {
			ja: "ダメージラッシュ"
		},

		effect: {
			ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。"
		},

		damage: "30+",
		cost: ["Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [618]
}

export default card
