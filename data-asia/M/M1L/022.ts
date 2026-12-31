import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "イワーク",
		"zh-tw": "大岩蛇",
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: {
		ja: "大きく 丈夫な 体を  くねらせ よじらせ 時速８０キロで  地面を 勢いよく 掘り進む。",
		"zh-tw": "彎曲扭動巨大結實的身體， 以時速８０公里的 猛烈勢頭挖掘前進。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "しめつける", "zh-tw": "綁緊"}, "damage": 30, "cost": ["Colorless", "Colorless"], "effect": {"ja": "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。", "zh-tw": "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"}}, {"name": {"ja": "かいりき", "zh-tw": "怪力"}, "damage": 100, "cost": ["Colorless", "Colorless", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 4,
	regulationMark: "I",
	rarity: "Common",
	dexId: [95],

	thirdParty: {
		cardmarket: 840313,
		tcgplayer: 647131,
	},
};

export default card;