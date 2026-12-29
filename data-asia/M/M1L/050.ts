import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "デカヌチャン",
		"zh-tw": "巨鍛匠",
	},

	illustrator: "toriyufu",
	category: "Pokemon",
	hp: 160,
	types: ["Metal"],

	description: {
		ja: "知能が 高く とても 豪快。 ハンマーで 岩を 殴り飛ばして 空飛ぶ アーマーガアを 狙う。",
		"zh-tw": "智商高超，性格豪邁。 會用錘子打飛岩石來攻擊 飛在空中的鋼鎧鴉。",
	},

	stage: "Stage2",

	attacks: [{"name": {"ja": "おおぶりスイング", "zh-tw": "大橫掃"}, "damage": "240-", "cost": ["Metal"], "effect": {"ja": "相手のバトルポケモンについているエネルギーの数×60ダメージぶん、このワザのダメージは小さくなる。", "zh-tw": "減少對手的戰鬥寶可夢身上附加的能量的數量×60點傷害。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "ナカヌチャン",
		"zh-tw": "巧鍛匠",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [959],

	thirdParty: {
		cardmarket: 840345,
		tcgplayer: 647159,
	},
};

export default card;