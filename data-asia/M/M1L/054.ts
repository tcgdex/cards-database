import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ミルタンク",
		"zh-tw": "大奶罐",
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: {
		ja: "毎日 ミルクを 搾らないと 具合が 悪くなる。 ミルクの 味は 季節によって 変わるぞ。",
		"zh-tw": "如果沒有每天擠鮮奶， 身體的狀況就會變糟。 鮮奶的風味會隨季節改變。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "まんぷくミルク", "zh-tw": "飽腹鮮奶"}, "cost": ["Colorless", "Colorless"], "effect": {"ja": "コインを2回投げ、すべてオモテなら、自分のポケモン1匹のHPを、すべて回復する。", "zh-tw": "擲2次硬幣，若全部為正面，則將自己的1隻寶可夢的HP全部恢復。"}}, {"name": {"ja": "たいあたり", "zh-tw": "撞擊"}, "damage": 60, "cost": ["Colorless", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Fighting", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [241],

	thirdParty: {
		cardmarket: 840349,
		tcgplayer: 647163,
	},
};

export default card;