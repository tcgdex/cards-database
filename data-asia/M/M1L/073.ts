import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ハガネール",
		"zh-tw": "大鋼蛇",
	},

	illustrator: "Tonji Matsuno",
	category: "Pokemon",
	hp: 200,
	types: ["Metal"],

	description: {
		ja: "土と 一緒に 飲みこんだ  鉄分が 溜まっていって 体が  変化したとも 考えられる。",
		"zh-tw": "人們認為牠的身體是因為 堆積了和泥土一起吞下的 鐵質，才會發生變化的。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "ウェルカムテール", "zh-tw": "歡迎之尾"}, "damage": "40+", "cost": ["Colorless", "Colorless"], "effect": {"ja": "自分のサイドの残り枚数が6枚なら、200ダメージ追加。", "zh-tw": "若自己剩餘獎賞卡的張數為6張，則增加200點傷害。"}}, {"name": {"ja": "ロケットずつき", "zh-tw": "火箭頭錘"}, "damage": 140, "cost": ["Metal", "Metal", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "イワーク",
		"zh-tw": "大岩蛇",
	},

	retreat: 4,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [208],

	thirdParty: {
		cardmarket: 840368,
		tcgplayer: 647182,
	},
};

export default card;