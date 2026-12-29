import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ヤングース",
		"zh-tw": "貓鼬少",
	},

	illustrator: "Mékayu",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "胴体の ほとんどが 胃袋。 毎日 同じ ルートを うろつき 新鮮な エサを 探してまわる。",
		"zh-tw": "整個身體幾乎都是胃。 每天都徘徊在固定的路線上， 四處尋找新鮮的食物。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "もってくる", "zh-tw": "呼喚"}, "cost": ["Colorless"], "effect": {"ja": "自分の山札を1枚引く。", "zh-tw": "從自己的牌庫抽出1張卡。"}}, {"name": {"ja": "かじる", "zh-tw": "咬"}, "damage": 20, "cost": ["Colorless", "Colorless"]}],

	weaknesses: [{"type": "Fighting", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [734],

	thirdParty: {
		cardmarket: 840350,
		tcgplayer: 647164,
	},
};

export default card;