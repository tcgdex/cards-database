import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "デカグース",
		"zh-tw": "貓鼬探長",
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: {
		ja: "獲物の 痕跡を 見つけると 日が 落ちるまで その場に 留まり 忍耐強く 張り込み続ける。",
		"zh-tw": "一旦發現獵物的蹤跡， 就會發揮十足的耐心 蹲守在該處直到日落。",
	},

	stage: "Stage1",

	abilities: [{"type": "Ability", "name": {"ja": "しょうこあつめ", "zh-tw": "蒐證"}, "effect": {"ja": "自分の番に1回使える。自分の手札を1枚選び、山札の上のカードと入れ替える。", "zh-tw": "在自己的回合時可使用1次。選擇1張自己的手牌，與牌庫上方的卡互換。"}}],

	attacks: [{"name": {"ja": "かみつく", "zh-tw": "咬住"}, "damage": 50, "cost": ["Colorless", "Colorless"]}],

	weaknesses: [{"type": "Fighting", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "ヤングース",
		"zh-tw": "貓鼬少",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [735],

	thirdParty: {
		cardmarket: 840351,
		tcgplayer: 647165,
	},
};

export default card;