import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Fuecoco ex",
		fr: "Chochodile-ex",
		de: "Krokel-ex",
		es: "Fuecoco ex",
		it: "Fuecoco-ex",
		'es-mx': "Fuecoco ex",
		pt: "Fuecoco ex"
	},

	illustrator: "Atsushi Furusawa",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [909],

	cameoDexIds: [25, 143, 174, 666, 999],

	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "ex",

	attacks: [{
		name: {
			en: "Singe",
			fr: "Roussi",
			de: "Versengung",
			es: "Quemadura",
			it: "Scottata",
			'es-mx': "Quemadura",
			pt: "Chamuscada"
		},

		effect: {
			en: "Your opponent's Active Pokémon is now Burned.",
			fr: "Le Pokémon Actif de votre adversaire est maintenant Brûlé.",
			de: "Das Aktive Pokémon deines Gegners ist jetzt verbrannt.",
			es: "El Pokémon Activo de tu rival pasa a estar Quemado.",
			it: "Il Pokémon attivo del tuo avversario viene bruciato.",
			'es-mx': "El Pokémon Activo de tu rival ahora está Quemado.",
			pt: "O Pokémon Ativo do seu oponente agora está Queimado."
		},

		cost: ["Fire"]
	}, {
		name: {
			en: "Cheerful Flame",
			fr: "Flamme Joyeuse",
			de: "Fröhliche Flamme",
			es: "Llamarada Animada",
			it: "Fiamma Gioiosa",
			'es-mx': "Llamarada Animada",
			pt: "Fogo Feliz"
		},

		effect: {
			en: "This attack does 70 damage for each Prize card you have taken.",
			fr: "Cette attaque inflige 70 dégâts pour chaque carte Récompense que vous avez récupérée.",
			de: "Diese Attacke fügt für jede von dir genommene Preiskarte 70 Schadenspunkte zu.",
			es: "Este ataque hace 70 puntos de daño por cada carta de Premio que hayas cogido.",
			it: "Questo attacco infligge 70 danni per ogni carta Premio che hai preso.",
			'es-mx': "Este ataque hace 70 puntos de daño por cada carta de Premio que hayas tomado.",
			pt: "Este ataque causa 70 pontos de dano para cada carta de Prêmio que você pegou."
		},

		damage: "70×",
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907754,
				tcgplayer: 716229,
				cardtrader: 406808
			}
		}
	],
}

export default card
