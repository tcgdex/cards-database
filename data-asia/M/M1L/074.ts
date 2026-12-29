import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "オニスズメ",
		"zh-tw": "烈雀",
	},

	illustrator: "MINAMINAMI Take",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "羽が 短く 長い 距離を  飛べない。 せわしなく 動き  まわって むしポケモンを ついばむ。",
		"zh-tw": "翅膀很短，無法長距離飛行。 總是不停地四處跳來跳去， 忙著啄食蟲寶可夢。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ついばむ", "zh-tw": "啄食"}, "damage": 10, "cost": ["Colorless"], "effect": {"ja": "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。", "zh-tw": "在造成傷害前，將對手的戰鬥寶可夢身上附加的「寶可夢道具」卡丟棄。"}}],

	weaknesses: [{"type": "Lightning", "value": "x2"}],
	resistances: [{"type": "Fighting", "value": "-30"}],

	variants: [{"type": "holo"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [21],

	thirdParty: {
		cardmarket: 840369,
		tcgplayer: 647183,
	},
};

export default card;