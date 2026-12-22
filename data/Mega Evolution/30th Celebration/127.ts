import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Switch",
		fr: "Échange",
		de: "Tausch",
		es: "Cambio",
		it: "Scambio",
		'es-mx': "Cambio",
		pt: "Substituição"
	},

	illustrator: "Yuka Morii",
	rarity: "Common",
	category: "Trainer",
	effect: {
		en: "Switch your Active Pokémon with 1 of your Benched Pokémon.",
		pt: "Troque o seu Pokémon Ativo por 1 dos seus Pokémon no Banco.",
		de: "Tausche dein Aktives Pokémon gegen 1 Pokémon auf deiner Bank aus.",
		fr: "Échangez votre Pokémon Actif contre l’un de vos Pokémon de Banc.",
		it: "Scambia il tuo Pokémon attivo con uno nella tua panchina.",
		es: "Cambia tu Pokémon Activo por uno de tus Pokémon en Banca."
	},

	trainerType: "Item",
	regulationMark: "I",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907734,
				tcgplayer: 716516,
				cardtrader: 406788
			}
		}
	],
}

export default card
