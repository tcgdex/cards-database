import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ドクロッグ",
		'zh-tw': "毒骷蛙"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: {
		ja: "跳ねるように 敵に 近づくと 毒のツメで えぐるように 打つ！ かすり傷でも 相手は ＫＯだ。",
		'zh-tw': "一躍而起接近敵人，用有毒的爪子狠抓對方！光是擦傷就能將對手ＫＯ。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ポイズンアップ",
			'zh-tw': "加強毒性"
		},

		effect: {
			ja: "このポケモンがいるかぎり、相手のバトルポケモンは、どくでのせるダメカンの数が2個多くなる。",
			'zh-tw': "只要這隻寶可夢在場上，對手的戰鬥寶可夢因【中毒】而放置的傷害指示物的數量增加2個。"
		}
	}],

	attacks: [{
		name: {
			ja: "どくのツメ",
			'zh-tw': "毒之爪"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【中毒】。"
		},

		damage: 70,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [454]
}

export default card
