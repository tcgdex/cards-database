import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "メガアブソルex",
		"zh-tw": "超級阿勃梭魯ex",
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 280,
	types: ["Darkness"],

	description: {
		ja: "",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "デスピリオド", "zh-tw": "死亡終局"}, "cost": ["Darkness", "Colorless"], "effect": {"ja": "相手のバトルポケモンにのっているダメカンが6個なら、そのポケモンをきぜつさせる。", "zh-tw": "若對手的戰鬥寶可夢身上放置的傷害指示物為6個，則將那隻寶可夢【昏厥】。"}}, {"name": {"ja": "あくのかぎづめ", "zh-tw": "惡之鉤爪"}, "damage": 200, "cost": ["Darkness", "Darkness", "Colorless"], "effect": {"ja": "相手の手札を見て、その中からカードを1枚選び、トラッシュする。", "zh-tw": "查看對手的手牌，從其中選擇1張卡，將其丟棄。"}}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Special illustration rare",
	dexId: [359],

	suffix: "EX",

	thirdParty: {
		cardmarket: 840384,
		tcgplayer: 647198,
	},
};

export default card;