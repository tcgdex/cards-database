import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "セレビィ",
		"zh-tw": "時拉比",
	},

	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "未来から 時を 渡って やって来た。 キズを 癒し 草木に 力を 分け与える。",
		"zh-tw": "從未來穿越時光而來。 能夠治癒傷痛， 也會把自己的力量分給草木。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ときをめぐる", "zh-tw": "時間輪轉"}, "cost": ["Grass"], "effect": {"ja": "自分の山札からポケモンとスタジアムを合計3枚まで選び、相手に見せて、手札に加える。そして山札を切る。", "zh-tw": "從自己的牌庫選擇【草】寶可夢卡與競技場卡合計最多3張，在給對手看過後加入手牌。並且重洗牌庫。"}}, {"name": {"ja": "ソーラーカッター", "zh-tw": "日光刀"}, "damage": 30, "cost": ["Grass"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [251],

	thirdParty: {
		cardmarket: 840155,
		tcgplayer: 647115,
	},
};

export default card;