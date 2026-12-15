import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロンゲ"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],

	description: {
		ja: "髪の毛を 全身に 巻きつけると 筋力が アップ。 カイリキーを ねじ伏せる パワーを 発揮する。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "あくのせいやく"
		},

		effect: {
			ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンは、ワザを使うためのエネルギーが、エネルギー1個ぶん多くなる。"
		}
	}],

	attacks: [{
		name: {
			ja: "エナジープレス"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。"
		},

		damage: "100+",
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [861]
}

export default card
