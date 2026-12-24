# Interface d'inventaire violette

Le Resource Pack inclut une première surcharge JSON UI pour donner à l'inventaire une identité Ziboum :
- emplacements d'objets teintés en violet ;
- variantes plus sombres pour les cases secondaires ;
- sélection plus lumineuse ;
- panneau de fond avec une teinte violette.

## Fichiers
- `Ziboum-Missiles_RP/ui/_ui_defs.json` : enregistre la surcharge d'interface.
- `Ziboum-Missiles_RP/ui/inventory_screen.json` : applique les teintes aux éléments d'inventaire et de livre de recettes.

## Compatibilité
Les surcharges JSON UI dépendent de la version et de l'interface utilisée par Bedrock. Mojang fait évoluer l'interface et certaines versions utilisent Ore UI, qui n'est pas personnalisable de la même façon avec les fichiers JSON UI classiques. Le rendu doit donc être testé sur la version Bedrock ciblée, notamment sur Android.
