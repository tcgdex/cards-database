import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It sleeps in a deep-sea trench. If it flaps its wings, it is said to cause a 40-day storm.",
		fr: "Il dort dans une faille des grands fonds. Ses battements d'ailes génèrent une tempête de 40 jours."
	},

	name: {
		en: "Lugia",
		fr: "Lugia",
		de: "Lugia",
		es: "Lugia",
		it: "Lugia",
		'es-mx': "Lugia",
		pt: "Lugia"
	},

	illustrator: "Kazuki Minami",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [249],
	hp: 120,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Elemental Blast",
			fr: "Explosion Élémentaire",
			de: "Urgewaltexplosion",
			es: "Ráfaga Elemental",
			it: "Furia degli Elementi",
			'es-mx': "Explosión Elemental",
			pt: "Explosão Elemental"
		},

		effect: {
			en: "Discard a {R} Energy, a {W} Energy, and a {L} Energy from this Pokémon.",
			fr: "Défaussez une Énergie {R}, une Énergie {W} et une Énergie {L} de ce Pokémon.",
			de: "Lege 1 {R}-Energie, 1 {W}-Energie und 1 {L}-Energie von diesem Pokémon auf deinen Ablagestapel.",
			es: "Descarta 1 Energía {R}, 1 Energía {W} y 1 Energía {L} de este Pokémon.",
			it: "Scarta un’Energia {R}, un’Energia {W} e un’Energia {L} da questo Pokémon.",
			'es-mx': "Descarta 1 Energía <span class=\"energy-symbol Fire\" title=\"Fuego\">Fire</span>, 1 Energía <span class=\"energy-symbol Water\" title=\"Agua\">Water</span> y 1 Energía <span class=\"energy-symbol Lightning\" title=\"Rayo\">Lightning</span> de este Pokémon.",
			pt: "Descarte uma Energia Fire, uma Energia Water e uma Energia Lightning deste Pokémon."
		},

		damage: 250,
		cost: ["Fire", "Water", "Lightning"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907728,
				tcgplayer: 716510,
				cardtrader: 406782
			}
		}
	],
}

export default card
