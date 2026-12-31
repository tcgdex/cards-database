import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "メガクチートex",
		"zh-tw": "超級大嘴娃ex",
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 270,
	types: ["Metal"],

	description: {
		ja: "",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "がっつく", "zh-tw": "貪心"}, "damage": "80x", "cost": ["Metal", "Metal"], "effect": {"ja": "自分がすでにとったサイドの枚数×80ダメージ。", "zh-tw": "造成自己已經獲得的獎賞卡的張數×80點傷害。"}}, {"name": {"ja": "ビッグバイト", "zh-tw": "大啃咬"}, "damage": 260, "cost": ["Metal", "Metal", "Colorless"], "effect": {"ja": "相手のバトルポケモンにダメカンがのっているなら、このワザのダメージは「30」になる。", "zh-tw": "若對手的戰鬥寶可夢身上放置有傷害指示物，則這個招式的傷害改為「30」點。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "holo"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Double rare",
	dexId: [303],

	suffix: "EX",

	thirdParty: {
		cardmarket: 840341,
		tcgplayer: 647155,
	},
};

export default card;