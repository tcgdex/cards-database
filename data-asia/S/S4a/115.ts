import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤブクロン",
		'zh-tw': "破破袋"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: {
		ja: "不衛生な 場所が 好き。 ゴミで 汚したまま 放っておくと 部屋にも 現れて 棲みつく。",
		'zh-tw': "喜歡不衛生的地方。如果不及時清理家裡的垃圾，破破袋就會過來居住。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ベノムショック",
			'zh-tw': "毒液衝擊"
		},

		effect: {
			ja: "相手のバトルポケモンがどくなら、50ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢【中毒】，則增加50點傷害。"
		},

		damage: "20+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [568]
}

export default card
