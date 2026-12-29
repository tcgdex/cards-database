import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "タギングル",
		"zh-tw": "塗標客",
	},

	illustrator: "Dsuke",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		ja: "エサによって 色が 変化する 毒の 唾液を 指に 塗して 森の 木々に 模様を 描く。",
		"zh-tw": "會將能隨著吃下的食物 而變色的毒唾液塗在指頭上， 在森林的樹木描繪上圖案。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "ミラクルペイント", "zh-tw": "奇跡作畫"}, "damage": 90, "cost": ["Darkness", "Colorless"], "effect": {"ja": "コインを1回投げオモテなら、特殊状態の中から1つ選び、相手のバトルポケモンをその状態にする。", "zh-tw": "擲1次硬幣若為正面，則從特殊狀態中選擇1種，將對手的戰鬥寶可夢處於那個狀態。"}}],

	weaknesses: [{"type": "Fighting", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "シルシュルー",
		"zh-tw": "滋汁鼴",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [945],

	thirdParty: {
		cardmarket: 840339,
		tcgplayer: 647153,
	},
};

export default card;