import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウV-UNION",
		'zh-tw': "皮卡丘V-UNION"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ポケモンV-UNIONの出し方",
			'zh-tw': "寶可夢V-UNION放置方法"
		},

		effect: {
			ja: "対戦中に1回、自分の番に、自分のトラッシュにある4種類のピカチュウV-UNIONを組み合わせて、ベンチに出す。",
			'zh-tw': "對戰中可放置1次，在自己的回合將自己的棄牌區中4種皮卡丘【V-UNION】加以組合，放置於備戰區。"
		}
	}, {
		name: {
			ja: "ユニオンゲイン",
			'zh-tw': "聯盟增輝"
		},

		effect: {
			ja: "自分のトラッシュから[L]エネルギーを2枚まで選び、このポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇最多2張【雷】能量卡，附於這隻寶可夢身上。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ビリビリショック",
			'zh-tw': "麻麻擊"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: 120,
		cost: ["Lightning", "Colorless"]
	}, {
		name: {
			ja: "でんじしょうがい",
			'zh-tw': "電磁干擾"
		},

		effect: {
			ja: "次の相手の番、相手は手札からグッズを出して使えない。",
			'zh-tw': "在下個對手的回合，對手無法從手牌使出物品卡。"
		},

		damage: 150,
		cost: ["Lightning", "Lightning", "Colorless"]
	}, {
		name: {
			ja: "みんなでエレキボール",
			'zh-tw': "一同電球"
		},

		damage: 250,
		cost: ["Lightning", "Lightning", "Colorless"]
	}, {
		name: {
			ja: "V-UNIONルール",
			'zh-tw': "V-UNION規則"
		},

		effect: {
			ja: "ポケモンV-UNIONがきぜつしたとき、相手はサイドを3枚とる。",
			'zh-tw': "寶可夢【V-UNION】【氣絕】時，對手獲得3張獎賞卡。"
		}
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	rarity: "None",
	dexId: [25]
}

export default card
