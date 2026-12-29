import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "サーフゴー",
		"zh-tw": "賽富豪",
	},

	illustrator: "Yukihiro Tada",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: {
		ja: "１０００枚の コインで 体が できているらしい。 人懐こく だれとでも すぐに 仲良くなれる。",
		"zh-tw": "據說身體是由１０００枚硬幣 所組成的。喜歡與人親近， 不管與誰都能馬上變得融洽。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "つかみほうだい", "zh-tw": "抓到飽"}, "cost": ["Colorless"], "effect": {"ja": "ウラが出るまでコインを投げ、オモテの数ぶんまで、自分の山札から好きなカードを選び、手札に加える。そして山札を切る。", "zh-tw": "擲硬幣直到出現反面，從自己的牌庫任意選擇最多與正面出現的次數相同數量的卡，加入手牌。並且重洗牌庫。"}}, {"name": {"ja": "スピードアタック", "zh-tw": "高速攻擊"}, "damage": 100, "cost": ["Metal", "Colorless", "Colorless"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "コレクレー",
		"zh-tw": "索財靈",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [1000],

	thirdParty: {
		cardmarket: 840346,
		tcgplayer: 647160,
	},
};

export default card;