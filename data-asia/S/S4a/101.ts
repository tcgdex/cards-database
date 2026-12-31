import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "タイレーツ",
		'zh-tw': "列陣兵"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: {
		ja: "ヘイチョーと 呼ばれる １匹と ヘイと 呼ばれる ５匹で ひとつ。 ヘイチョーの 命令は 絶対。",
		'zh-tw': "列陣兵由１個頭頭和５個跟班組成。頭頭的命令不可違抗。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "なかまをよぶ",
			'zh-tw': "呼朋引伴"
		},

		effect: {
			ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多2張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "チームアタック",
			'zh-tw': "團隊攻擊"
		},

		effect: {
			ja: "自分のベンチの、名前に「タイレーツ」とつくポケモンの数×30ダメージ。",
			'zh-tw': "造成自己的備戰區的，名稱中有「列陣兵」的寶可夢的數量×30點傷害。"
		},

		damage: "30×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [870]
}

export default card
