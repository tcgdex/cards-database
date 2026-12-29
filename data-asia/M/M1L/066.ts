import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ナッシー",
		"zh-tw": "椰蛋樹",
	},

	illustrator: "Yukihiro Tada",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: {
		ja: "歩く 熱帯雨林 と呼ばれる。 実の ひとつひとつに 顔があって それぞれ 意思を 持っている。",
		"zh-tw": "被稱為會走路的熱帶雨林。 每個果實都有自己的臉， 而且各有各的思想。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "ガードプレス", "zh-tw": "防守壓制"}, "damage": 30, "cost": ["Grass"], "effect": {"ja": "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。", "zh-tw": "在下個對手的回合，這隻寶可夢受到招式的傷害「-30」點。"}}, {"name": {"ja": "ウッドスタンプ", "zh-tw": "木之重壓"}, "damage": "60+", "cost": ["Colorless", "Colorless", "Colorless"], "effect": {"ja": "このポケモンについているエネルギーの数×30ダメージ追加。", "zh-tw": "增加這隻寶可夢身上附加的【草】能量的數量×30點傷害。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "タマタマ",
		"zh-tw": "蛋蛋",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [103],

	thirdParty: {
		cardmarket: 840361,
		tcgplayer: 647175,
	},
};

export default card;
