import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤバチャ",
		'zh-tw': "來悲茶"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: {
		ja: "残され 冷えきった 紅茶に さみしがりやな 魂が 宿り ポケモンに なったと いわれている。",
		'zh-tw': "據說這隻寶可夢是因為害怕寂寞的靈魂住進了涼透的喝剩紅茶而誕生的。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっそりのせる",
			'zh-tw': "無聲加害"
		},

		effect: {
			ja: "相手のバトルポケモンに、ダメカンを2個のせる。",
			'zh-tw': "在對手的戰鬥寶可夢身上放置2個傷害指示物。"
		},

		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [854]
}

export default card
