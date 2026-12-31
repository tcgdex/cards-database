import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Dangerous Energy",
		fr: "Énergie Danger",
		es: "Energía Peligrosa",
		it: "Energia Pericolo",
		pt: "Energia Perigoso",
		de: "Gefahr-Energie"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Energy",
	set: Set,

	effect: {
		fr: "Cette carte ne peut être attachée qu'à un Pokémon Darkness. Cette carte ne fournit de l'Énergie Darkness que pendant qu'elle est attachée à un Pokémon Darkness.\n\nChaque fois que le Pokémon Darkness auquel cette carte est attachée est votre Pokémon Actif et qu'il subit les dégâts d'une attaque du Pokémon-EX de votre adversaire (même si le Pokémon est mis K.O.), placez 2 marqueurs de dégâts sur le Pokémon-EX Attaquant.\n\n(Si cette carte est attachée à autre chose qu'un Pokémon Darkness, défaussez cette carte.)",
		en: "This card can only be attached to Darkness Pokémon. This card provides Darkness Energy only while this card is attached to a Darkness Pokémon.\n\nWhenever the Darkness Pokémon this card is attached to is your Active Pokémon and is damaged by an attack from your opponent's Pokémon-EX (even if that Pokémon is Knocked Out), put 2 damage counters on the Attacking Pokémon-EX.\n\n(If this card is attached to anything other than a Darkness Pokémon, discard this card.)",
		es: "Esta carta solo puede unirse a Pokémon Darkness. Esta carta proporciona Energía Darkness solo mientras esta carta esté unida a un Pokémon Darkness.\n\nCuando el Pokémon Darkness al que está unida esta carta es tu Pokémon Activo y resulta dañado por el ataque de un Pokémon-EX de tu rival (incluso si ese Pokémon queda Fuera de Combate), pon 2 contadores de daño en el Pokémon-EX Atacante.\n\n(Si esta carta está unida a cualquier otra carta que no sea un Pokémon Darkness, descarta esta carta).",
		it: "Questa carta può essere assegnata solo a Pokémon Darkness e fornisce Energia Darkness solo quando è assegnata a uno di essi.\n\nOgni volta che il Pokémon Darkness a cui è assegnata questa carta è il tuo Pokémon attivo e viene danneggiato da un attacco di un Pokémon-EX del tuo avversario, anche se viene messo KO, metti due segnalini danno sul Pokémon-EX attaccante.\n\nScarta questa carta se è assegnata a un Pokémon che non è un Pokémon Darkness.",
		pt: "Este card só pode ser ligado ao Pokémon Darkness. Este card fornece Energia Darkness somente enquanto estiver ligado a um Pokémon Darkness.\n\nSempre que o Pokémon Darkness ao qual este card estiver ligado for o seu Pokémon Ativo e for danificado por um ataque do Pokémon-EX do seu oponente (mesmo se este Pokémon for Nocauteado), coloque 2 contadores de danos no Pokémon-EX Atacante.\n\n(Se este card estiver ligado a outra coisa que não seja um Pokémon Darkness, descarte-o).",
		de: "Diese Karte kann nur an Darkness-Pokémon angelegt werden. Diese Karte liefert nur dann Darkness-Energie, wenn sie an ein Darkness-Pokémon angelegt ist.\n\nLege jedes Mal 2 Schadensmarken auf das Angreifende Pokémon-EX, wenn das Darkness-Pokémon, an das diese Karte angelegt ist, dein Aktives Pokémon ist und durch einen Angriff des Pokémon-EX deines Gegners Schaden erhält (auch wenn dieses Pokémon dadurch kampfunfähig wird).\n\n(Lege diese Karte auf deinen Ablagestapel, wenn sie an eine andere Karte als ein Darkness-Pokémon angelegt ist.)"
	},

	energyType: "Special",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284263,
				tcgplayer: 101504,
				cardtrader: 109999
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284263,
				tcgplayer: 101504,
				cardtrader: 109999
			}
		}
	],
}

export default card
