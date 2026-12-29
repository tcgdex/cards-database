import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ナカヌチャン",
		"zh-tw": "巧鍛匠",
	},

	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: {
		ja: "大きくて 頑丈な ハンマーを 作るために キリキザンの 群れを 襲って 金属を 集める。",
		"zh-tw": "為了製作又大又堅固的 錘子，會去襲擊劈斬司令 的群體，藉以收集金屬。",
	},

	stage: "Stage1",

	abilities: [{"type": "Ability", "name": {"ja": "でたとこハンマー", "zh-tw": "臨場之錘"}, "effect": {"ja": "自分の番に、このカードを手札から出して進化させたとき、1回使える。コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。", "zh-tw": "在自己的回合，從手牌使出這張卡並完成進化時，可使用1次。擲1次硬幣若為正面，則選擇1個對手的戰鬥寶可夢身上附加的能量，將其丟棄。"}}],

	attacks: [{"name": {"ja": "なぐる", "zh-tw": "打擊"}, "damage": 30, "cost": ["Metal"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "カヌチャン",
		"zh-tw": "小鍛匠",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [958],

	thirdParty: {
		cardmarket: 840344,
		tcgplayer: 647158,
	},
};

export default card;