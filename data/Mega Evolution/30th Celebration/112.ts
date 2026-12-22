import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It bashes its scales to test its opponents' mettle. The sound of struck Kommo-o scales frightens weaker foes and sends them running.",
		fr: "Il met à l'épreuve la bravoure de ses adversaires en entrechoquant ses écailles. Ce son suffit à faire déguerpir les plus faibles."
	},

	name: {
		en: "Kommo-o",
		fr: "Ékaïser",
		de: "Grandiras",
		es: "Kommo-o",
		it: "Kommo-o",
		'es-mx': "Kommo-o",
		pt: "Kommo-o"
	},

	illustrator: "MARINA Chikazawa",
	rarity: "Common",
	category: "Pokemon",
	dexId: [784],
	hp: 180,
	types: ["Dragon"],
	stage: "Stage2",

	attacks: [{
		name: {
			en: "Blazing Uppercut",
			fr: "Uppercut Flamboyant",
			de: "Lodernder Kinnhaken",
			es: "Gancho Abrasador",
			it: "Montante Divampante",
			'es-mx': "Uppercut Implacable",
			pt: "Gancho Flamejante"
		},

		damage: 250,
		cost: ["Lightning", "Fighting", "Colorless"]
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Hakamo-o",
		de: "Mediras",
		fr: "Écaïd",
		it: "Hakamo-o",
		es: "Hakamo-o",
		pt: "Hakamo-o"
	},
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907719,
				tcgplayer: 716505,
				cardtrader: 406773
			}
		}
	],
}

export default card
