import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "フォクスライ",
		"zh-tw": "狐大盜",
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "身軽な 体と 鋭い ツメで  エサや タマゴを 盗んで まわる。  パルスワンが 天敵。",
		"zh-tw": "靠著輕盈的身體和銳利的 爪子到處去偷食物和蛋。 逐電犬是牠的天敵。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "よくばりハント", "zh-tw": "貪慾狩獵"}, "damage": 20, "cost": ["Colorless"], "effect": {"ja": "のぞむなら、自分の手札が6枚になるように、山札を引く。", "zh-tw": "若希望，從牌庫抽卡直到自己的手牌滿6張為止。"}}, {"name": {"ja": "しっこくのキバ", "zh-tw": "漆黑之牙"}, "damage": 60, "cost": ["Darkness", "Colorless"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "クスネ",
		"zh-tw": "偷兒狐",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [828],

	thirdParty: {
		cardmarket: 840337,
		tcgplayer: 647151,
	},
};

export default card;