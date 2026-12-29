import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ドンメル",
		"zh-tw": "呆火駝",
	},

	illustrator: "Wintr Wandr",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "１２００度の マグマが 体内で 燃えている。 寒くなると マグマが 固まるので 動きが 鈍くなる。",
		"zh-tw": "體內燃燒著１２００度的熔岩。 一旦氣溫變低，熔岩就會凝固， 動作也會因此變得遲緩。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "なかまをよぶ", "zh-tw": "呼朋引伴"}, "cost": ["Fire"], "effect": {"ja": "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。", "zh-tw": "從自己的牌庫選擇最多2張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"}}, {"name": {"ja": "ほのお", "zh-tw": "火焰"}, "damage": 30, "cost": ["Fire", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [322],

	thirdParty: {
		cardmarket: 840161,
		tcgplayer: 647121,
	},
};

export default card;