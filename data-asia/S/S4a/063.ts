import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "パッチラゴン",
		'zh-tw': "雷鳥龍"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: {
		ja: "古代では たくましい 下半身で 無敵だったが 餌の 植物を 食べつくしてしまい 絶滅した。",
		'zh-tw': "在遠古時代曾憑藉自己強大的下半身而所向無敵，但因吃光了賴以為生的植物而滅絕了。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "アッパーでんりゅう",
			'zh-tw': "衝天電流"
		},

		effect: {
			ja: "次の自分の番、このポケモンの「アッパーでんりゅう」のダメージは「+90」される。",
			'zh-tw': "在下個自己的回合，這隻寶可夢「衝天電流」的傷害「+90」點。"
		},

		damage: 30,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "ギガインパクト",
			'zh-tw': "終極衝擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 200,
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "None",
	dexId: [880]
}

export default card
