import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Hop's Cramorant",
		fr: "Nigosier de Nabil",
		es: "Cramorant de Paul",
		'es-mx': "Cramorant de Paul",
		de: "Hops Urgl",
		it: "Cramorant di Hop",
		pt: "Cramorant do Lupo"
	},

	illustrator: "Saboteri",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [845],
	hp: 110,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Fickle Spitting",
			fr: "Crachement Inconstant",
			es: "Escupitajo Impredecible",
			'es-mx': "Escupitajo Impreciso",
			de: "Wankelmütiges Spucken",
			it: "Sputo Capriccioso",
			pt: "Cusparada Errática"
		},

		effect: {
			en: "If your opponent doesn't have exactly 3 or 4 Prize cards remaining, this attack does nothing.",
			fr: "S'il ne reste pas exactement 3 ou 4 cartes Récompense à votre adversaire, cette attaque ne fait rien.",
			es: "Si a tu rival no le quedan exactamente 3 o 4 cartas de Premio, este ataque no hace nada.",
			'es-mx': "Si a tu rival no le quedan exactamente 3 o 4 cartas de Premio, este ataque no hace nada.",
			de: "Wenn dein Gegner nicht genau 3 oder 4 verbleibende Preiskarten hat, hat diese Attacke keine Auswirkungen.",
			it: "Se il tuo avversario non ha esattamente tre o quattro carte Premio rimanenti, questo attacco non ha effetto.",
			pt: "Se o seu oponente não tiver exatamente 3 ou 4 cartas de Prêmio restantes, este ataque não fará nada."
		},

		damage: 120
	}],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Fighting",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "Cramorant instinctively swallow everything whole. They’re at their most formidable when they’re struggling to swallow overly large prey.",
		fr: "Les Nigosier avalent tout en une bouchée. Ils sont particulièrement redoutables lorsqu'ils se démènent pour gober une proie trop grosse.",
		de: "Es hat die Angewohnheit, alles in einem Stück zu verschlingen. Je mehr es damit ringt, übergroße Beute runterzuschlucken, desto zäher wird es."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869788,
			tcgplayer: 675989,
			cardtrader: 370815
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870412,
			tcgplayer: 676990,
			cardtrader: 371081
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870411,
			tcgplayer: 677130,
			cardtrader: 371222
		}
	},
],
}

export default card
