import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "メガルカリオex",
		"zh-tw": "超級路卡利歐ex",
	},

	illustrator: "Atsushi Furusawa",
	category: "Pokemon",
	hp: 340,
	types: ["Fighting"],

	description: {
		ja: "",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "はどうづき", "zh-tw": "波動突刺"}, "damage": 130, "cost": ["Fighting"], "effect": {"ja": "自分のトラッシュから「基本エネルギー」を3枚まで選び、ベンチポケモンに好きなようにつける。", "zh-tw": "從自己的棄牌區選擇最多3張「基本【鬥】能量」卡，以任意方式附於備戰寶可夢身上。"}}, {"name": {"ja": "メガブレイブ", "zh-tw": "超級勇氣"}, "damage": 270, "cost": ["Fighting", "Fighting"], "effect": {"ja": "次の自分の番、このポケモンは「メガブレイブ」が使えない。", "zh-tw": "在下個自己的回合，這隻寶可夢無法使用「超級勇氣」。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "リオル",
		"zh-tw": "利歐路",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Special illustration rare",
	dexId: [448],

	suffix: "EX",

	thirdParty: {
		cardmarket: 840383,
		tcgplayer: 647197,
	},
};

export default card;