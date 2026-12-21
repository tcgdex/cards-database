import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "スワンナ"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: {
		ja: "夜明けと ともに スワンナたちは 踊りはじめる。 真ん中で 踊る スワンナが 群れの リーダー。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "スカイサーカス"
		},

		effect: {
			ja: "この番、自分の手札から「とりつかい」を出して使っていたなら、このポケモンがワザを使うためのエネルギーは、すべてなくなる。"
		}
	}],

	attacks: [{
		name: {
			ja: "フェザースラッシュ"
		},

		effect: {
			ja: "のぞむなら、自分の手札を1枚選び、トラッシュする。その場合、70ダメージ追加。"
		},

		damage: "70+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 0,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [581]
}

export default card
