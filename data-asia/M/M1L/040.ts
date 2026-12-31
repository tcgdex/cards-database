import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "イベルタル",
		"zh-tw": "伊裴爾塔爾",
	},

	illustrator: "akagi",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: {
		ja: "寿命が つきるとき あらゆる  生き物の 命を 吸いつくし  繭の 姿に 戻るという。",
		"zh-tw": "據說當生命走到盡頭時， 會吸光所有生物的生命， 回到繭的狀態。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "わしづかみ", "zh-tw": "緊抓"}, "damage": 20, "cost": ["Darkness"], "effect": {"ja": "次の相手の番、このワザを受けたポケモンは、にげられない。", "zh-tw": "在下個對手的回合，受到這個招式的寶可夢無法撤退。"}}, {"name": {"ja": "ダークフェザー", "zh-tw": "黑暗羽毛"}, "damage": 110, "cost": ["Darkness", "Darkness", "Colorless"]}],

	weaknesses: [{"type": "Lightning", "value": "x2"}],
	resistances: [{"type": "Fighting", "value": "-30"}],

	variants: [{"type": "holo"}],

	retreat: 0,
	regulationMark: "I",
	rarity: "Rare",
	dexId: [717],

	thirdParty: {
		cardmarket: 840335,
		tcgplayer: 647149,
	},
};

export default card;