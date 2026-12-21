import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "レドームシ",
		'zh-tw': "天罩蟲"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: {
		ja: "殻の 中で 成長中。 サイコパワーで 外の 様子を うかがい 進化に 備えている。",
		'zh-tw': "雖然幾乎從來不動但還是活著的。牠的超能力似乎是在縮在殼裡不吃不喝的過程中覺醒的。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "リフレクター",
			'zh-tw': "反射壁"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-40」點。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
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
	rarity: "None",
	dexId: [825]
}

export default card
