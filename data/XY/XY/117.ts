import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Fairy Garden",
		fr: "Jardin des Fées",
		es: "Jardín Hada",
		it: "Giardino Fatato",
		pt: "Jardim das Fadas",
		de: "Feenbeet"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Chacun des Pokémon auquel de l'Énergie Fairy est attachée (les vôtres et ceux de votre adversaire) n'a pas de Coût de Retraite.",
		en: "Each Pokémon that has any Fairy Energy attached to it (both yours and your opponent's) has no Retreat Cost.",
		es: "Los Pokémon que tengan alguna Energía Fairy unida a ellos (tanto tuyos como de tu rival) no tienen ningún Coste de Retirada.",
		it: "I Pokémon che hanno delle Energie Fairy assegnate, sia tuoi che del tuo avversario, non hanno costo di ritirata.",
		pt: "Qualquer Pokémon que possuir alguma Energia Fairy ligada a ele (seu e do seu oponente) não terá Custo para Recuar.",
		de: "Jedes Pokémon (deine und die deines Gegners), an das {FAIRY}-Energie angelegt ist, hat keine Rückzugskosten. Diese Karte bleibt im Spiel, wenn du sie spielst. Lege diese Karte ab, sobald eine weitere Stadionkarte ins Spiel kommt. Wenn eine andere Karte mit dem gleichen Namen im Spiel ist, kannst du diese Karte nicht spielen."
	},

	trainerType: "Stadium",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281454,
				tcgplayer: 85379
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 281454,
				tcgplayer: 85379
			}
		}
	]
}

export default card
