import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "危ない廃墟",
		"zh-tw": "險惡廢墟",
	},

	illustrator: "imoniii",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の番に、たねポケモン（ポケモンをのぞく）をベンチに出すたび、そのポケモンにダメカンを2個のせる。 スタジアムは、自分の番に1枚、バトル場の横に出せる。別のスタジアムが場に出たなら、このカードをトラッシュする。同じ名前のスタジアムは場に出せない。",
		"zh-tw": "雙方玩家每次在自己的回合將【基礎】寶可夢（【惡】寶可夢除外）放置於備戰區時，在那隻寶可夢身上放置2個傷害指示物。",
	},

	variants: [{"type": "normal"}],

	trainerType: "Stadium",
	regulationMark: "I",
	rarity: "Uncommon",

	thirdParty: {
		cardmarket: 840358,
		tcgplayer: 647172,
	},
};

export default card;