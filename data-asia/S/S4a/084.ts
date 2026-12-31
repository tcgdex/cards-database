import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イエッサンV",
		'zh-tw': "愛管侍V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "こころくばり",
			'zh-tw': "貼心"
		},

		effect: {
			ja: "自分の番に1回使える。自分のバトルポケモンのHPを「20」回復する。",
			'zh-tw': "在自己的回合時，可使用1次。將自己的戰鬥寶可夢恢復「20」HP。"
		}
	}],

	attacks: [{
		name: {
			ja: "サイコキネシス",
			'zh-tw': "精神強念"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×60ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上附加的能量的數量×60點傷害。"
		},

		damage: "10+",
		cost: ["Psychic", "Colorless", "Colorless"]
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
	rarity: "Double rare",
	dexId: [876]
}

export default card
