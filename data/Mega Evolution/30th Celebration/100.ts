import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It's said that when its life comes to an end, it absorbs the life energy of every living thing and turns into a cocoon once more.",
		fr: "Quand il sent que la fin de sa vie est proche, il aspire la force vitale de tous les êtres vivants et retourne à l'état de cocon."
	},

	name: {
		en: "Yveltal",
		fr: "Yveltal",
		de: "Yveltal",
		es: "Yveltal",
		it: "Yveltal",
		'es-mx': "Yveltal",
		pt: "Yveltal"
	},

	illustrator: "hncl",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [717],
	hp: 120,
	types: ["Darkness"],
	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			en: "Life-Locked",
			fr: "Vitalité Entravée",
			de: "Lebenssperre",
			es: "Bloqueo Vital",
			it: "Vitalblocco",
			'es-mx': "Bloqueo Vital",
			pt: "Travar Vida"
		},

		effect: {
			en: "Your opponent's Active Pokémon can't be healed.",
			fr: "Le Pokémon Actif de votre adversaire ne peut pas être soigné.",
			de: "Das Aktive Pokémon deines Gegners kann nicht geheilt werden.",
			es: "El Pokémon Activo de tu rival no puede ser curado.",
			it: "Il Pokémon attivo del tuo avversario non può essere curato.",
			'es-mx': "El Pokémon Activo de tu rival no puede ser curado.",
			pt: "O Pokémon Ativo do seu oponente não pode ser curado."
		}
	}],

	attacks: [{
		name: {
			en: "Dark Cutter",
			fr: "Tranch'Obscur",
			de: "Dunkler Zerschneider",
			es: "Cuchilla Oscura",
			it: "Oscurotaglio",
			'es-mx': "Corte Oscuro",
			pt: "Cortador de Escuridão"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907707,
				tcgplayer: 716493,
				cardtrader: 406761
			}
		}
	],
}

export default card
