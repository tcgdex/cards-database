import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ウオノラゴン",
		'zh-tw': "鰓魚龍"
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: {
		ja: "ずば抜けた 脚力と 顎の 力で 古代では 無敵だったが 獲物を 獲り尽くし 絶滅した。",
		'zh-tw': "超乎尋常的腳力和顎力讓牠在古代所向無敵。但由於捕盡獵物，導致牠們自己也滅絕了。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "げんしのおきて",
			'zh-tw': "原始之律"
		},

		effect: {
			ja: "このポケモンがバトル場にいるかぎり、相手は手札からポケモンを出して進化させられない。",
			'zh-tw': "只要這隻寶可夢在戰鬥場上，對手無法從手牌使出寶可夢並完成進化。"
		}
	}],

	attacks: [{
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 120,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "None",
	dexId: [882]
}

export default card
