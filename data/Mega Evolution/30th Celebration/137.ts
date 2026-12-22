import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "Being consumed in Chandelure's flame burns up the spirit, leaving the body behind.",
		fr: "Lugulabre enveloppe sa victime de ses flammes, puis aspire son âme et la consume, ne laissant que son corps, telle une coquille vide."
	},

	name: {
		en: "Chandelure",
		fr: "Lugulabre",
		de: "Skelabra",
		es: "Chandelure",
		it: "Chandelure",
		'es-mx': "Chandelure",
		pt: "Chandelure"
	},

	illustrator: "YASHIRO Nanaco",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [609],
	hp: 140,
	types: ["Psychic"],
	stage: "Stage2",

	attacks: [{
		name: {
			en: "Eerie Glow",
			fr: "Lueur Sinistre",
			de: "Gruselglühen",
			es: "Resplandor Sobrecogedor",
			it: "Lucemistero",
			'es-mx': "Resplandor Inquietante",
			pt: "Brilho Misterioso"
		},

		effect: {
			en: "Your opponent's Active Pokémon is now Burned and Confused.",
			fr: "Le Pokémon Actif de votre adversaire est maintenant Brûlé et Confus.",
			de: "Das Aktive Pokémon deines Gegners ist jetzt verbrannt und verwirrt.",
			es: "El Pokémon Activo de tu rival pasa a estar Confundido y Quemado.",
			it: "Il Pokémon attivo del tuo avversario viene bruciato e confuso.",
			'es-mx': "El Pokémon Activo de tu rival ahora está Confundido y Quemado.",
			pt: "O Pokémon Ativo do seu oponente agora está Confuso e Queimado."
		},

		damage: 130,
		cost: ["Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Lampent",
		de: "Laternecto",
		fr: "Mélancolux",
		it: "Lampent",
		es: "Lampent",
		pt: "Lampent"
	},
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907745,
				tcgplayer: 716224,
				cardtrader: 406798
			}
		}
	],
}

export default card
