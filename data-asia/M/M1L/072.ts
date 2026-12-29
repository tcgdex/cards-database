import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "シルシュルー",
		"zh-tw": "滋汁鼴",
	},

	illustrator: "Shimaris Yukichi",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: {
		ja: "温厚だが 怒らせると 毒が 染みこんだ 鋭い 前歯で 咬みつき 痺れさせてくるぞ。",
		"zh-tw": "雖然性情溫馴，但一旦被激怒， 就會用滲入了毒素的尖銳門牙 過來咬住你，讓你全身麻痺不已。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "どくづき", "zh-tw": "毒擊"}, "damage": 20, "cost": ["Darkness", "Colorless"], "effect": {"ja": "相手のバトルポケモンをどくにする。", "zh-tw": "將對手的戰鬥寶可夢【中毒】。"}}],

	weaknesses: [{"type": "Fighting", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [944],

	thirdParty: {
		cardmarket: 840367,
		tcgplayer: 647181,
	},
};

export default card;