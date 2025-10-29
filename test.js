const prompt = require('prompt-sync')()
let life = true
let index = 1
let user

//Introduction du jeux
console.log("Bonjour aventurier Bienvenu sur:\n --ISLAND CHOICE--\n")
console.log("Regle du jeux:\n Il s'agit jeux type textuelle dans le quel tu devras faire des choix pour avancé dans ton aventure!!\nsi tu veux sortir du jeux avant la fin il te suffira de rentre (esc) au moment rentré un des 2 choix proposé\n");
//Phrase de départ du récap de fin de parti
let recap = "Pendant votre partie vous avez choisi de:\n "

//Debut de la boucle du jeux
while (life) {
    switch (index) {
        case 1://Debut du jeux premier choix a faire
            console.log("Tu viens d'arrivé en bateaux sur ile inconnu devant toi une grande foret a exploré, souhaite-tu partir a l'aventures dans la FORET ou repartir en MER \n N°1:foret\n N°2:mer\n");
            user = prompt(" ")
            if (user == "foret") {
                index = 2
                recap = recap + "-SUIVRE LA FORET\n"
            } else if (user == "mer") {
                index = 10
                recap = recap + "-REPRENDRE LA MER EST FUIR!!\n"
            } else if (user == "esc") {
                life = false
            }
            else {
                index = index
                console.log("\nErreur veuillez rentré les mot affiché\n");
            }
            break;
        case 2://resulta du choix foret
            console.log("\nla foret te mene devant une GROTTE et a coté il y a un CHEMIN pavé que choisi-tu?\n N°1:chemin:\n N°2:grotte\n")
            user = prompt("")
            if (user == "chemin") {
                index = 3
                recap = recap + "-D'EMPREINTEZ LE CHEMIN\n "
            } else if (user == "grotte") {
                index = 11
                recap = recap + "-PASSEZ PAR LA GROTTE\n "
            } else if (user == "esc") {
                life = false
            } else {
                index = 2
                console.log("\nErreur veuillez rentré les mot affiché\n");
            }
            break;
        case 3://resultat du choix chemin
            console.log("\nLe chemin te mene a un chateau abandonné,rentre-tu DEDANS ou reste-tu DEHORS a exploré les alentours?\n N°1:dedans\n N°2:dehors\n");
            user = prompt(" ")
            if (user == "dedans") {
                index = 4
                recap = recap + "-DE RENTREZ DANS LE CHATEAU\n"
            } else if (user == "dehors") {
                index = 14
                recap = recap + "-DE RESTER DEHORS POUR EXPLORER LES ALENTOURS\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 3
                console.log("\nErreur veuillez rentré les mot affiché\n");
            }
            break;
        case 4://resultat du choix rentré dans le chateaux
            console.log("\nla chateau est tres délabré tu ne peux explorer que la cave et tu vois un passage secret,est-ce que tu vas PRENDRE le passage \n ou CONTINUER ton exploration dehors\n N°1:prendre\n N°2:continuer\n");
            user = prompt(" ")
            if (user == "prendre") {
                index = 5
                recap = recap + "-PRENDRE LE PASSAGE SECRET\n"
            } else if (user == "continuer") {
                index = 14
                recap = recap + "-CONTINUER VOTRE EXPLORATION\n "
            } else if (user == "esc") {
                life = false
            } else {
                index = 4
                console.log("\nErreur veuillez rentré les mot affiché\n");
            }
        case 5://resultat du choix prendre passage secret
            console.log("\nle passage te mene dans une salle rempli de trésor mais au bout de la salle tu vois une autre porte vas tu EXPLORER ou est-tu cupide et PRENDRE le trésor?\n N°1:explorer\n N°2:prendre\n");
            user = prompt(" ")
            if (user == "explorer") {
                index = 6
                recap = recap + "-EXPLORER PLUS EN PROFONDEUR\n"
            } else if (user == "prendre") {
                index = 20
                recap = recap + "-PRENDRE LE TRESOR\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 5
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 6://resultat du choix exploré
            console.log("\nTu as décidé de continué ton exploration bien! te voila dans un couloir au bouts un vieux sage qui te fixe fortement décide tu de lui PARLER ou PAS lui parlé pour prendre le trésor \n N°1:parler\n N°2:pas\n")
            user = prompt(" ")
            if (user == "parler") {
                index = 7
                recap = recap + "-PARLER AU VIEUX SAGE\n"
            } else if (user == "pas") {
                index = 20
                recap = recap + "-PAS PARLER AU VIEUX SAGE\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 6
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 7://resultat de parler au vieux 
            console.log("\nLe vieux t'annonce qu'il es le gardien de ce lieux qui contiens toute la connaisance du monde et que tu as réussi l'épreuve de salle précédente mais quil te reste une derniere épreuve! Tu ne peux pas refusé sinon c'est la mort qui t'attend que fais tu? ACCEPTER OU REFUSER?\n N°1:accepter\n N°2:refuser\n");
            user = prompt("")
            if (user == "accepter") {
                index = 8
                recap = recap + "-VOUS AVEZ ACCEPTER LE DEFI\n"
            } else if (user == "refuser") {
                index = 21
                recap = recap + "-VOUS AVEZ DECIDE DE REFUSER LE DEFI\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 7
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 8://resultat d'accepter le defi
            console.log("\nLe sage t'annonce la dernier épreuve,le Vieux va te posé la question suivante,Quel le plat préféré du Roi thomas? La TARTIFLETTE ou La SALADE\n N°1:tartiflette\n N°2:salade\n");
            user = prompt(" ")
            if (user == "tartiflette") {
                index = 9
                recap = recap + "-VOUS AVEZ DONNEZ LA REPONSE TARTIFLETTE\n"
            } else if (user == "salade") {
                index = 22
                recap = recap + "-VOUS AVEZ DONNEZ LA REPONSE SALADE\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 8
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 9://resulat d'avoir dis tartiflette
            console.log("\nBravo c'est la bonne réponse tu es digne d'acceder a toutes c'est connaisance ci tu le souhaite...\n");
            console.log("???VOULEZ VOUS RECOMMENCER UNE NOUVELLE AVENTURE???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 1
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 10: //resultat d'avoir choisi mer
            console.log("tu as fuis cette ile tu peux avoir honte etre si peureux!!\n")
            console.log("???VOULEZ VOUS RECOMMENCER L'AVENTURE???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 1
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 11://resultat d'avoir choisi la grotte
            console.log("\nLa grotte est remplis de gobelin derrière eux un long couloirs, vas tu utlisé la VIOLENCE ou vas tu t'INFILTRER en douce\n N°1:violence\n N°2:infiltrer\n");
            user = prompt("")
            if (user == "violence") {
                index = 12
                recap = recap + "-VOUS AVEZ CHOISI LA VIOLENCE C'ETAIS PAS LA SOLUTION...\n"
            } else if (user == "infiltrer") {
                index = 13
                recap = recap + "-VOUS AVEZ DECIDE DE VOUS INFILTREZ DISCRETEMENT\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 11
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 12://resultat d'avoir choisi la violence
            console.log("\ntu te fais capturé et tu sera réduit en esclavage pour toujours\n");
            console.log("???VOULEZ VOUS RECOMMENCER AU CHECKPOINYT PRECEDENT???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 11
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 13:// choix de l'infiltration
            console.log("\ntu te retrouve devant un long couloir ou tu vois une lueur au bout, est-ce que tu vas AVANCER ou RECULER pour sortir de la grotte sachant que les gobelin son partout\n N°1:avancer\n N°2:reculer\n");
            user = prompt("")
            if (user == "avancer") {
                index = 6
                recap = recap + "-VOUS AVEZ DECIDEZ D'AVANCER\n"

            } else if (user == "reculer") {
                index = 24
                recap = recap + "-VOUS AVEZ DECIDEZ DE RECULER! ET VOUS AVEZ COMBATTU LES GOBELINS !!!\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 13
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;

        case 14:// choix d'etre rester dehors au chateau
            console.log("\nTu rencontre des villageois qui te demande de l'aide ACCEPTE tu ou tu REFUSER \nN°1:accepter\n N°2:refuser\n");
            user = prompt("")
            if (user == "accepter") {
                index = 15
                recap = recap + "-VOUS ACCEPTEZ D'AIDER LES VILLAGEOIS\n"

            } else if (user == "refuser") {
                index = 23
                recap = recap + "-VOUS REFUSEZ D'AIDER LES VILLAGEOIS\n"

            } else if (user == "esc") {
                life = false
            } else {
                index = 14
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;

        case 15:// resultat d'accepter d'aider les villageois
            console.log("\nIls te disent qu'un enfant a été enlever par un dragon qui parti dans une montagne au nord de l'iles,en arrivant le dragon te fais face mais tu vois sur la gauche un petit chemin caché,COMBATRE le dragon ou prendre le CHEMIN \nN°1:combatre\n N°2:chemin\n");
            user = prompt(" ")
            if (user == "combatre") {
                index = 16
                recap = recap + "-VOUS AVEZ COMBATTU LE DRAGON\n"

            } else if (user == "chemin") {
                index = 18
                recap = recap + "-VOUS AVEZ ESQUIVER LE DRAGON\n"

            } else if (user == "esc") {
                life = false
            } else {
                index = 15
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;

        case 16: //résultat d'avoir affrontez le dragon
            console.log("\nApres un combat archané, tu térrase le dragon et sauve l'enfants,Tu entend des bruit étrange venant de la montagne, comme une voix de veille hommes,est ce que tu vas aller dans la MONTAGNE ou REVENIR au chateaux\nN°1:montagne\n N°2:revenir\n");
            user = prompt("")
            if (user == "montagne") {
                index = 17
                recap = recap + "-VOUS ETES ALLER VERS LA MONTAGNE\n"
            } else if (user == "revenir") {
                index = 4
                recap = recap + "-VOUS AVEZ FAIS DEMI-TOUR\n"

            } else if (user == "esc") {
                life = false
            } else {
                index = 16
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;

        case 17://resultat choix montagne
            console.log("\nTu arrive la ou la voix est la plus forte devant une porte s'ouvre,comme t'invitant a rentré, tu rentre et tu te retrouve devant une salle rempli de trésor et derrier le trésor une porte est-ce que tu vas PRENDRE le trésor ou VOIR ce qu'il y a derrière la porte\nN°1:prendre\n N°2:voir\n");
            user = prompt("")
            if (user == "voir") {
                index = 6
                recap = recap + "-VOUS VOULU VOIR CE QU'IL Y A DERRIER LA PORTE\n"
            } else if (user == "prendre") {
                index = 20
                recap = recap + "-VOUS AVEZ PRIX LE TRESOR\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 5
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;

        case 18://resultat d'avoir pris le chemin face au dragon
            console.log("\nTu arrive devant l'enfant mais le dragon vous attaque tu n'as pas d'autre choix que d'AFFRONTEZ ce dragon!!!\nN°1:affrontez\nN°2:affrontez\n");
            user = prompt("")
            if (user == "affrontez") {
                index = 16
                recap = recap + "-VOUS AVEZ AFFRONTEZ LE DRAGON\n"

            } else if (user == "esc") {
                life = false
            } break;

        case 19://resultat d'avoir continuer d'exploré le chateau au lieu de prendre le passage secret
            console.log("\nEn contiuant ton exploration tu tombe dans un troue et tu atterire dans une salle rempli de trésor mais au bout de la salle tu vois une autre porte vas tu EXPLORER ou est-tu cupide et PRENDRE le trésor?\nN°1:explorer\nN°2:prendre\n");
            user = prompt("")
            if (user == "explorer") {
                index = 6
                recap = recap + "-VOUS AVEZ CONTINUEZ L'EXPLORATION"
            } else if (user == "prendre") {
                index = 20
                recap = recap + "-VOUS AVEZ PRIS LE TRESOR\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 5
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 20:// resultat d'avoir pris le trésor
            console.log("\nTu commence a t'en mettre plein les chose quand tu entend un bruit sourd!! La salle est entrain de s'éffondré tu n'as plus d'issue tu meurt écrassé par le plafond, il fallait pas etre si cupide!!\n");
            console.log("???VOULEZ VOUS RECOMMENCER AU CHECKPOINT PRECEDENT???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 6
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 21:// resultat d'avoir refusez de parlé au vieux
            console.log("\nTu refuse de lui parlé et decide de rebroussé chemin sauf que tu te rend compte que la porte que tu as pris pour venir a disparue tu na pas le choix tu dois PARLER au vieux!!\nN°1:parler\nN°2!parler\n");
            user = prompt("")
            if (user == "parler") {
                index = 37
                recap = recap + "-VOUS AVEZ PARLEZ AVEC LE VIEUX SAGE\n"
            } else if (user == "esc") {
                life = false
            } break;
        case 22://resultat du choix salade
            console.log("\nTu as choisi la salade, le sage te dis que tu n'a pas compris le sens de la vie qui est que LE GRAS C'EST LA VIE et téléporte sur ton bateau déja en mer qui fais route vers chez toi!!\n");
            console.log("???VOULEZ VOUS RECOMMENCER AU CHECKPOINT PRECEDENT???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 8
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 23://resultat choix refusez d'aider les villageis
            console.log("\nTu decide de pas aider les villageois et d'exploré finalement la grottes qui été pas loin du chateau,tu te rend compte que La grotte est remplis de gobelin \nderrière eux un long couloirs, vas tu utlisé la VIOLENCE ou vas tu t'INFILTRER en douce\n N°1:violence\n N°2:infiltrer\n");
            user = prompt("")
            if (user == "violence") {
                index = 12
                recap = recap + "-VOUS UTILISEZ LA VIOLENCE\n"
            } else if (user == "infiltrer") {
                index = 13
                recap = recap + "-VOUS AVEZ UTILISEZ LA DISCRETION POUR VOUS INFILTRER\n "
            } else if (user == "esc") {
                life = false
            } else {
                index = 11
                console.log("\nErreur veuillez rentré les mot affiché\n")
            } break;
        case 24://resulat choix reculer 
            console.log("\nVous avez combattu les gobelin et reussi a sortir de la grotte blesser des villageois vous vois et vous propose leur aide est ce que vous allez ACCEPTEZ ou REFUSEZ\n N°1: acceptez\n N°2: refusez\n");
            user = prompt("")
            if (user == "acceptez") {
                index = 25
                recap = recap + "-VOUS AVEZ ACCEPTEZ L'AIDE DES VILLAGEOIS\n"
            } else if (user == "refusez") {
                index = 36
                recap = recap + "-VOUS AVEZ REFUSEZ! ET VOUS ETES MORT! IL FAUT S'AVOIR ACCEPTER L'AIDE QU'ON VOUS PROPOSE!\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 24
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 25://resultat choix accepter l'aide des villageois a la case 24
            console.log("\nLes villageois vous on soigné, en sortant de la maison ou vous etiez soigné, une villeagoise rousse vous fais du charme, est-ce que vous ACCEPTEZ c'est avance ou REPARTER explorer le chateau?\nN°1:acceptez\nN°2:repartir\n");
            user = prompt("")
            if (user == "acceptez") {
                index = 26
                recap = recap + "-VOUS ACCEPTEZ LES AVANCES DE LA RAVISANTE ROUSSE\n"
            } else if (user == "repartir") {
                index = 4
            } else if (user == "esc") {
                life = false
            } else {
                index = 25
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 26://resultat du choix accepter les avances de la villageois a la case 25
            console.log("\nLa villageoise vous propose un rendez vous au bord d'un lac pas loin du village, tout ce passse bien quand tout a coup des hommes vous provoque,est-ce que vous CEDEZ au provocation ou vous restez CALME?\nN°1:cedez\nN°2:calme\n");
            user = prompt("")
            if (user == "calme") {
                index = 27
                recap = recap + "-VOUS DECIDEZ DE GARDEZ VOTRE CALME\n"
            } else if (user = "cedez") {
                index = 35
                recap = recap + "-VOUS DECIDEZ DE CEDEZ A VOTRE COLERE\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 26
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 27:// resultat du choix de garder son calme face au homme
            console.log("\nVous gardez votre calme, les hommes partes et la villageoise apprecie elle vous dis qu'elle s'appelle Elydia, elle vous demande pourquoi vous etes ici? direz-vous la VERITE ou vous allez gardes le SILENCE?\nN°1:verite\nN°2:silence\n");
            user = prompt("")
            if (user == "verite") {
                index = 28
                recap = recap + "-VOUS DITES LA VERITE"
            } else if (user == "silence") {
                index = 34
                recap = recap + "-VOUS RESTEZ MUET"
            } else if (user == "esc") {
                life = false
            } else {
                index = 27
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 28:// resultat du choix de dire la vérité a la case 27
            console.log("\nVous lui dites la verité qui est que vous etes pour un fameux trésor qui serais caché quelque part, mais que finalement vous n'avez plus envie de ce tresor car vous avez changez de vision de depuis que les villageois vous ont aidez,elle comprend et vous parle d'un enfant enlever par un dragon et vous ACCEPTEZ de l'aider\nN°1:acceptez\nN°2:acceptez\n");
            user = prompt("")
            if (user == "acceptez") {
                index = 29
                recap = recap + "-VOUS ACCEPTEZ DE SAUVER L'ENFANT\n"
            }
            else if (user == "esc") {
                life = false
            } else {
                index = 28
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 29:// resultat du choix d'accepter de sauvé l'enfant a la case 28
            console.log("\nElles t'explique que le dragon qui parti dans une montagne au nord de l'iles,en arrivant le dragon te fais face mais tu vois sur la gauche un petit chemin caché,COMBATRE le dragon ou prendre le CHEMIN \nN°1:combatre\n N°2:chemin\n");
            user = prompt(" ")
            if (user == "combatre") {
                index = 30
                recap = recap + "-VOUS AVEZ COMBATTU LE DRAGON\n"
            } else if (user == "chemin") {
                index = 31
                recap = recap + "-VOUS AVEZ ESQUIVER LE DRAGON\n"
            } else if (user == "esc") {
                life = false
            } else {
                index = 29
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 30:// resultat du choix de combatre le dragon a la case 29
            console.log("\nApres un combat archané, tu térrase le dragon et sauve l'enfants,Tu entend des bruit étrange venant de la montagne, comme une voix de veille hommes,est ce que tu vas aller dans la MONTAGNE ou REVENIR au chateaux\nN°1:montagne\n N°2:revenir\n");
            user = prompt("")
            if (user == "montagne") {
                index = 17
                recap = recap + "-VOUS ETES ALLER VERS LA MONTAGNE\n"
            } else if (user == "revenir") {
                index = 32
                recap = recap + "-VOUS AVEZ FAIS DEMI-TOUR\n"
            }
            else if (user == "esc") {
                life = false
            } else {
                index = 30
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 31:// resultat de prendre le chemin case 29
            console.log("\nTu arrive devant l'enfant mais le dragon vous attaque tu n'as pas d'autre choix que d'AFFRONTEZ ce dragon!!!\nN°1:affrontez\nN°2:affrontez\n");
            user = prompt("")
            if (user == "affrontez") {
                index = 30
                recap = recap + "-VOUS AVEZ AFFRONTEZ LE DRAGON\n"
            } break;
        case 32:// resultat de faire demi tour a la case 30
            console.log("\nVous revenez au village avec l'enfant,Elydia vous remercie parce-que c'est son fils,elle vous demande si vous voulez aller RESTER encore un peu au village ou REPARTIR a la recherche de votre trésor?\nN°1:rester\nN°2:repartir\n");
            user = prompt("")
            if (user == "rester") {
                index = 33
                recap = recap + "-VOUS RESTEZ AU VILLAGE\n"
            } else if (user == "repartir") {
                index = 4
                recap = recap + "-VOUS AVEZ DECIDE DE REPARTIR"
            } else {
                index = 32
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 33:// resultat de rester a la case 32
            console.log("Vous avez decidez de rester au village avec Elydia, finalement vous renoncé a votre quete de trésor pour vivre une vie plaisible a ces coté\n*****BRAVO VOUS AVEZ DECOUVERT LA MEILLEUR DES FINS*****\n");
            console.log("???VOULEZ VOUS RECOMMENCER UNE NOUVELLE AVENTURE???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 1
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 34:// resultat de garder le silence a la case 27
            console.log("\nVous restez muet,Elydia comprend votre silence,elle vous parle ensuite d'un enfant capturé par un dragon, vous ACCEPTEZ d'aller sauver l'enfant\nN°1:acceptez\nN°:acceptez\n");
            user = prompt("")
            if (user == "acceptez") {
                index = 29
                recap = recap + "-VOUS ACCEPTEZ DE SAUVER L'ENFANT\n"
            }
            else {
                index = 34
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 35:// resultat de cedez a la colere a la case 26
            console.log("Vous confrontez les hommes et finisse par partir,la villageoise est impressionée!!!Elle ce présente a vous,elle dis qu'elle s'appelle Elydia, elle vous demande pourquoi vous etes ici? direz-vous la VERITE ou vous allez gardes le SILENCE?\nN°1:verite\nN°2:silence\n");
            user = prompt("")
            if (user == "verite") {
                index = 28
                recap = recap + "-VOUS DITES LA VERITE"
            } else if (user == "silence") {
                index = 34
                recap = recap + "-VOUS RESTEZ MUET"
            } else {
                index = 35
                console.log("\nErreur veuillez rentré les mot affiché\n");
            } break;
        case 36:// resultat de pas accepter l'aide des villageois a la case 24
            console.log("\nVous refusez l'aide des villageois est vous mourrez de vos blessure en voulant revenir a votre bateaux\n");
            console.log("???VOULEZ VOUS RECOMMENCER UNE NOUVELLE AVENTURE???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 1
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
        case 37:// resultat du choix de la case 21
            console.log("\nle Vieux te regarde et t'annonce que tu as perdu c'est épreuve,que tu tes pas montré digne de la connaisance proposé tu décide de l'attaque mais tu te fais téléporté sur ton bateau qui en direction de chez toi sans moyen de faire demi tour \n");
            console.log("\n-TU AS PERDU CETTE FOIS!!!\n???VOULEZ VOUS RECOMMENCER UNE NOUVELLE AVENTURE???\noui\nnon");
            user = prompt("")
            if (user == "oui") {
                index = 1
                life = true
            } else if (user == "non") {
                life = false
            }
            break;
    }
}
console.log("*****LA PARTIE EST FINI*****");
console.log(recap);



