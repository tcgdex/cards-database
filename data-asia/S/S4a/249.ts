import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル サニゴーン"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: {
		ja: "霊力が 高まり 殻から 解き放たれた。 霊体で 核の 魂を 守っている。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ほろびのボディ"
		},

		effect: {
			ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、自分はコインを1回投げる。オモテなら、ワザを使ったポケモンをきぜつさせる。"
		}
	}],

	attacks: [{
		name: {
			ja: "おいつめる"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。"
		},

		damage: 60,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [864]
}

export default card
