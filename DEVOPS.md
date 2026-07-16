# Partie 3 – Notions DevOps / bonnes pratiques

## 1. Déploiement chez un client

Je suis parti sur le principe de séparer le Front et le Back en deux repos différents.
Cela permet de ne pas tout build s'il y a par exemple qu'un changement sur le front.

Pour chaque projet j'utiliserais Docker (Dockerfile et docker-compose) pour pouvoir build les images séparément et les mettre en staging (sans avoir de problème de version entre mes projets et les serveurs).

Il serait également possible de mettre en place une pipeline CI/CD pour automatiser la mise en staging des projets, avec une vérification du linter avant même de build les images.

On pourrait aussi mettre un fichier .env qui aurait les variables de configuration comme l'url de l'API par exemple (ce qui éviterait les répétitions dans le code et de devoir la changer dans plusieurs fichiers si jamais l'url venait à changer).

Si le site n'est pas public il faudrait faire une authentification avec un jwt (access token et refresh token) pour protéger les appels API.

Pour les logs on pourrait avoir des envois de mails pour vérifier s'il y a un souci sur le serveur.

Pour mes projets perso je garde toujours la version antérieure (l'image docker) pour pouvoir faire un rollback si jamais il y a un souci avec la nouvelle version que je viens de mettre en prod.

## 2. Mise en place

### Mise en place pour vérifier que l'API fonctionne à chaque modification de code

Je mettrais en place des tests d'intégration pour vérifier que le code fonctionne bien sans erreur. L'endpoint `/responses` doit renvoyer la liste avec un statut 200 et il renvoie un statut 400 sur un `rating_min` invalide. 

Il faudrait aussi mettre en place une automatisation de tests dans la pipeline CI pour vérifier que tout fonctionne bien avant même de build l'image et de la déployer.

### Mise en place pour éviter de casser la prod en cas de bug

Ne jamais déployer directement en prod sans avoir fait de tests avant en staging.

Comme dit au-dessus, prévoir une automatisation des tests dans la pipeline pour éviter de mettre en production un bug. Tous les tests doivent être au vert pour qu'un merge vers `main` soit autorisé.

Un rollback est possible si jamais on s'aperçoit que la prod a un souci (si on l'a prévu en amont).

## 3. Git

J'utiliserais Git avec GitFlow. Une distinction des branches comme ceci :

* `main` => la production
* `develop` => le staging
* `feature/name-of-the-feature` => une nouvelle fonctionnalité
* `fix/name-of-the-fix` => un fix

Chaque feature a sa branche dédiée (ainsi que pour les fix).

Si je récupère le projet voici comment je ferais une nouvelle feature :

Je récupère le repo (`git clone`), je pars de la branche `develop` (qui doit être à jour) et je crée une nouvelle branche du style `feature/new-filter`.

Lorsque je travaille sur cette branche pour la nouvelle fonctionnalité il faut que les commits soient clairs (et en anglais), je fonctionne comme ça 'un changement' = 'un commit'. On peut parler de commit atomique.

Une fois que mon code est fonctionnel je fais une pull request sur le repo et mon collègue fait une code review. S'il y a des commentaires je fais les changements demandés et je push de nouveau sur ma branche. Lorsque tout est validé on peut merge la branche `feature/new-filter` dans `develop` et vérifier que tout fonctionne bien en staging.

Si tout est bon, et validé aussi par le client, à ce moment on peut merge `develop` dans `main`. Il faudra bien penser à changer le readme ainsi que le Changelog en précisant ce qui a été ajouté (et le numéro de version).

Note : Pour les projets Front et Back de cet exercice, j'ai utilisé un seul commit. Je n'ai donc pas appliqué le principe de commit atomique décrit ci-dessus. Cette pratique prend tout son sens sur un projet suivi dans la durée, où l'historique a son importance.