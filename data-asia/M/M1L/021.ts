import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "サンドパン",
		"zh-tw": "穿山王",
	},

	illustrator: "imoniii",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: {
		ja: "すばしっこく 走りまわり 背中の針と 鋭いツメでの 攻撃が 得意。",
		"zh-tw": "擅長敏捷地跑來跑去， 並且用背部的尖針和 銳利的爪子進行攻擊。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "すなかけ", "zh-tw": "潑沙"}, "damage": 50, "cost": ["Colorless", "Colorless"], "effect": {"ja": "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。", "zh-tw": "在下個對手的回合，受到這個招式的寶可夢使用招式時，對手擲1次硬幣。若為反面，則那個招式失敗。"}}, {"name": {"ja": "マッドショット", "zh-tw": "泥巴射擊"}, "damage": 100, "cost": ["Fighting", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "サンド",
		"zh-tw": "穿山鼠",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [28],

	thirdParty: {
		cardmarket: 840312,
		tcgplayer: 647130,
	},
};

export default card;