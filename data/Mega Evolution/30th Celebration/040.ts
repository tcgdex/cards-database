import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It has small electric sacs on both its cheeks. When in a tough spot, this Pokémon discharges electricity.",
		fr: "Ce Pokémon a de petites poches pleines d'électricité sur les joues. S'il se sent menacé, il laisse s'échapper des décharges électriques."
	},

	name: {
		en: "Pikachu",
		fr: "Pikachu",
		de: "Pikachu",
		es: "Pikachu",
		it: "Pikachu",
		'es-mx': "Pikachu",
		pt: "Pikachu"
	},

	illustrator: "Shinji Kanda",
	rarity: "Pikachu Rare",
	category: "Pokemon",
	dexId: [25],
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Overwriting Bolt",
			fr: "Éclair Altéragène",
			de: "Wechselblitz",
			es: "Rayo Reemplazo",
			it: "Fulmine Alterante",
			'es-mx': "Rayo Reescritor",
			pt: "Raio Sobrescritor"
		},

		effect: {
			en: "The Defending Pokémon’s Weakness is now {L} until the end of your next turn. (Apply Weakness as ×2.)",
			fr: "La Faiblesse du Pokémon Défenseur est maintenant de type {L} jusqu’à la fin de votre prochain tour. (Appliquez une Faiblesse de ×2.)",
			de: "Die Schwäche des Verteidigenden Pokémon ist bis zum Ende deines nächsten Zuges jetzt {L}. (Verrechne Schwäche als ×2.)",
			es: "La Debilidad del Pokémon Defensor pasa a ser {L} hasta el final de tu próximo turno. (Aplica una Debilidad de × 2).",
			it: "La debolezza del Pokémon difensore diventa {L} fino alla fine del tuo prossimo turno. La debolezza è ×2.",
			'es-mx': "La Debilidad del Pokémon Defensor ahora es <span class=\"energy-symbol Lightning\" title=\"Rayo\">Lightning</span> hasta el final de tu próximo turno. <em>(Aplica</em> <em>Debilidad de × 2).</em>",
			pt: "A Fraqueza do Pokémon Defensor agora é Lightning até o final do seu próximo turno. (Aplique Fraqueza de ×2.)"
		},

		damage: 10,
		cost: ["Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907647,
				tcgplayer: 712944,
				cardtrader: 406701
			}
		}
	],
}

export default card
