import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ジュナイパー",
		'zh-tw': "狙射樹梟"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: {
		ja: "翼に 仕込まれた 矢羽根を 弓矢のように つがえて 放つ。 狙った 的は 外さない。",
		'zh-tw': "會像射箭那樣射出藏在自己翅膀裡的箭羽。只要瞄準目標就絕不會射偏。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "みつりんめいさい",
			'zh-tw': "密林迷彩"
		},

		effect: {
			ja: "このポケモンは、相手の「ポケモンV・GX」からワザのダメージを受けない。",
			'zh-tw': "這隻寶可夢不會受到對手的「寶可夢【V】・【GX】」招式的傷害。"
		}
	}],

	attacks: [{
		name: {
			ja: "スプリットアロー",
			'zh-tw': "分岔箭"
		},

		effect: {
			ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的2隻備戰寶可夢也各受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 90,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [724]
}

export default card
