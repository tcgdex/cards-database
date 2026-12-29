import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "タネボー",
		"zh-tw": "橡實果",
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "生息地を 広げるため 木の実の 振りをして 鳥ポケモンに つかまり 遠くまで 運んでもらうのだ。",
		"zh-tw": "會假裝成樹果，讓鳥寶可夢 將牠抓住並運到遙遠的地方， 藉此拓展棲息地。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ひとやすみ", "zh-tw": "小憩"}, "cost": ["Colorless"], "effect": {"ja": "このポケモンのHPを「20」回復する。", "zh-tw": "將這隻寶可夢恢復「20」HP。"}}, {"name": {"ja": "タネばくだん", "zh-tw": "種子炸彈"}, "damage": 20, "cost": ["Grass", "Colorless"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [273],

	thirdParty: {
		cardmarket: 840156,
		tcgplayer: 647116,
	},
};

export default card;