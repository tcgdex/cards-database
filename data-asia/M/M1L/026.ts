import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ルナトーン",
		"zh-tw": "月石",
	},

	illustrator: "Whisker",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: {
		ja: "４０年前に 隕石の 落ちた  場所で 初めて 見つかった。  にらむ だけで 敵を 眠らせる。",
		"zh-tw": "在４０年前隕石墜落的 地點第一次被發現。 瞪一眼就能使敵人沉睡。",
	},

	stage: "Basic",

	abilities: [{"type": "Ability", "name": {"ja": "ルナサイクル", "zh-tw": "月光循環"}, "effect": {"ja": "自分の場に「ソルロック」がいて、自分の番に、自分の手札から「基本エネルギー」を1枚トラッシュするなら、1回使える。自分の山札を3枚引く。この特性は別の「ルナサイクル」を使った番は使えない。", "zh-tw": "若自己的場上有「太陽岩」，且在自己的回合，從自己的手牌將1張「基本【鬥】能量」卡丟棄，則可使用1次。從自己的牌庫抽出3張卡。在使用了其他的「月光循環」的回合，這個特性無法使用。"}}],

	attacks: [{"name": {"ja": "パワージェム", "zh-tw": "力量寶石"}, "damage": 50, "cost": ["Fighting", "Fighting"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Rare",
	dexId: [337],

	thirdParty: {
		cardmarket: 840317,
		tcgplayer: 647135,
	},
};

export default card;