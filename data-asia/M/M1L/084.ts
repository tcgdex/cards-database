import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ふうせん",
		"zh-tw": "氣球",
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているポケモンは、にげるためのエネルギーが2個ぶん少なくなる。",
		"zh-tw": "附有這張卡的寶可夢，【撤退】所需的能量減少2個。",
	},

	variants: [{"type": "holo"}],

	trainerType: "Tool",
	regulationMark: "I",
	rarity: "Ultra Rare",

	thirdParty: {
		cardmarket: 840379,
		tcgplayer: 647193,
	},
};

export default card;