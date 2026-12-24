import { world, system } from "@minecraft/server";

const BRAND = "§5§lZIBOUM§r";
const SUBTITLE = "§fBienvenue sur notre serveur !";

world.afterEvents.playerSpawn.subscribe((event) => {
  if (!event.initialSpawn) return;

  const player = event.player;

  system.runTimeout(() => {
    try {
      player.onScreenDisplay.setTitle(BRAND, {
        subtitle: SUBTITLE,
        fadeInDuration: 10,
        stayDuration: 80,
        fadeOutDuration: 20
      });

      player.onScreenDisplay.setActionBar("§dPrépare-toi à vivre une aventure unique...");
      player.sendMessage("§5[Ziboum-Missiles] §fBienvenue ! Le pack est chargé.");
    } catch (error) {
      player.sendMessage("§5[Ziboum-Missiles] §fBienvenue sur le serveur !");
    }
  }, 40);
});
