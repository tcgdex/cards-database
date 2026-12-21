import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "バチンウニ",
		'zh-tw': "啪嚓海膽"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		ja: "棘の 先から 電気を 放つ。 鋭い 歯で 岩に ついた 海藻を こそいで 食べる。",
		'zh-tw': "能從刺的尖端放電。會用銳利的牙齒刮取附在岩石上的海藻來吃。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ビリビリニードル",
			'zh-tw': "麻麻尖刺"
		},

		effect: {
			ja: "コインを4回投げ、オモテの数×30ダメージ。オモテが2回以上なら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲4次硬幣，造成正面出現的次數×30點傷害。若出現2次以上正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: "30×",
		cost: ["Lightning", "Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [871]
}

export default card
