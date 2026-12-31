import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ストリンダーV",
		'zh-tw': "顫弦蠑螈V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "どくづき",
			'zh-tw': "毒擊"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。"
		},

		damage: 20,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "エレキライオット",
			'zh-tw': "電氣狂暴"
		},

		effect: {
			ja: "相手のバトルポケモンがどくなら、90ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢【中毒】，則增加90點傷害。"
		},

		damage: "90+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Double rare",
	dexId: [849]
}

export default card
