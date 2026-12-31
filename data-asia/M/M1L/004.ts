import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "タマタマ",
		"zh-tw": "蛋蛋",
	},

	illustrator: "aspara",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "タマゴだと 思って 触ると 仲間が どんどん 集まってきて 集団攻撃に あう。",
		"zh-tw": "若以為是蛋而去觸摸牠， 就會被不斷聚集而來的 蛋蛋的夥伴集體攻擊。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "みがつまる", "zh-tw": "果實盈滿"}, "cost": ["Colorless"], "effect": {"ja": "自分の山札から「基本エネルギー」を1枚選び、このポケモンにつける。そして山札を切る。", "zh-tw": "從自己的牌庫選擇1張「基本【草】能量」卡，附於這隻寶可夢身上。並且重洗牌庫。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [102],

	thirdParty: {
		cardmarket: 840153,
		tcgplayer: 647113,
	},
};

export default card;