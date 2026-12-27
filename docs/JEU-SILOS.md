# Silos et lancements fictifs

## Objets
- Silo à missiles : bloc `ziboum:missile_silo`.
- Silo énergétique : bloc `ziboum:nuclear_silo`.
- Clé de lancement : `ziboum:launch_key`, utilisée sur le silo classique.
- Clé énergétique : `ziboum:energy_key`, utilisée sur le silo énergétique.

## Commandes de test
Dans un monde avec les commandes activées :
```mcfunction
/give @s ziboum:missile_silo
/give @s ziboum:nuclear_silo
/give @s ziboum:launch_key
/give @s ziboum:energy_key
```

Place un silo, puis utilise la clé correspondante dessus.

## Gameplay
L'utilisation de la clé déclenche une animation de lancement en particules.
Le missile classique produit un effet visuel compact. Le silo énergétique produit un champignon de fumée stylisé.

Les effets sont décoratifs : ils ne détruisent aucun bloc et ne blessent aucune entité. La trajectoire est une animation de particules, pas une simulation physique.

## Modèles 3D
Deux concepts de silos ont été générés avec Meshy. Les modèles GLB ne sont pas encore intégrés au pack : ils devront être importés et adaptés dans Blockbench avant leur utilisation dans Minecraft Bedrock.
