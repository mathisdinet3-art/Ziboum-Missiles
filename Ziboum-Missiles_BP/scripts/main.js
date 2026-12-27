import { world, system } from "@minecraft/server";

const BRAND = "§5§lZIBOUM§r";
const SUBTITLE = "§fBienvenue sur notre serveur !";
const cooldowns = new Map();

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
    } catch {
      player.sendMessage("§5[Ziboum-Missiles] §fBienvenue sur le serveur !");
    }
  }, 40);
});

// Les missiles sont des effets de jeu fictifs : aucune destruction de blocs,
// aucun dégât et aucune simulation de dispositif réel.
world.afterEvents.itemUseOn.subscribe((event) => {
  const player = event.source;
  const itemId = event.itemStack?.typeId;
  const blockId = event.block?.typeId;

  if (!player || player.typeId !== "minecraft:player") return;

  const classic = itemId === "ziboum:launch_key" && blockId === "ziboum:missile_silo";
  const nuclear = itemId === "ziboum:energy_key" && blockId === "ziboum:nuclear_silo";
  if (!classic && !nuclear) return;

  const now = system.currentTick;
  const last = cooldowns.get(player.id) ?? -1000;
  if (now - last < 100) {
    player.sendMessage("§cLe système de lancement refroidit encore.");
    return;
  }
  cooldowns.set(player.id, now);

  launchDisplaySequence(player, event.block, nuclear);
});

function launchDisplaySequence(player, silo, nuclear) {
  const dimension = silo.dimension;
  const origin = {
    x: silo.location.x + 0.5,
    y: silo.location.y + 1.2,
    z: silo.location.z + 0.5
  };

  const view = player.getViewDirection();
  const length = Math.sqrt(view.x * view.x + view.z * view.z) || 1;
  const dx = view.x / length;
  const dz = view.z / length;
  const distance = nuclear ? 28 : 20;

  player.sendMessage(nuclear
    ? "§5[ZIBOUM] §dSéquence énergétique activée !"
    : "§5[ZIBOUM] §fMissile fictif en cours de lancement !");
  player.onScreenDisplay.setActionBar(nuclear
    ? "§dSILO ÉNERGÉTIQUE : ACTIVATION"
    : "§fSILO : LANCEMENT");

  try { dimension.playSound("random.click", origin); } catch {}

  let step = 0;
  const runId = system.runInterval(() => {
    step++;
    const progress = step / 36;
    const pos = {
      x: origin.x + dx * distance * progress,
      y: origin.y + 12 * progress + Math.sin(progress * Math.PI) * 3,
      z: origin.z + dz * distance * progress
    };

    try {
      dimension.spawnParticle("minecraft:basic_smoke_particle", pos);
      if (step % 3 === 0) dimension.spawnParticle("minecraft:basic_flame_particle", pos);
    } catch {}

    if (step >= 36) {
      system.clearRun(runId);
      if (nuclear) showEnergyCloud(dimension, pos);
      else showClassicImpact(dimension, pos);

      player.sendMessage("§aSéquence terminée. §7Les effets sont uniquement visuels.");
    }
  }, 1);
}

function showClassicImpact(dimension, center) {
  try {
    dimension.spawnParticle("minecraft:huge_explosion_emitter", center);
    for (let i = 0; i < 18; i++) {
      const angle = (Math.PI * 2 * i) / 18;
      dimension.spawnParticle("minecraft:basic_smoke_particle", {
        x: center.x + Math.cos(angle) * 2,
        y: center.y + 1,
        z: center.z + Math.sin(angle) * 2
      });
    }
  } catch {}
}

function showEnergyCloud(dimension, center) {
  // Champignon violet stylisé, composé uniquement de particules décoratives.
  try {
    dimension.spawnParticle("minecraft:huge_explosion_emitter", center);
    for (let y = 0; y <= 12; y += 2) {
      const radius = y < 6 ? 1.5 : 3.5;
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20;
        dimension.spawnParticle("minecraft:basic_smoke_particle", {
          x: center.x + Math.cos(angle) * radius,
          y: center.y + y,
          z: center.z + Math.sin(angle) * radius
        });
      }
    }
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24;
      dimension.spawnParticle("minecraft:basic_smoke_particle", {
        x: center.x + Math.cos(angle) * 5,
        y: center.y + 10,
        z: center.z + Math.sin(angle) * 5
      });
    }
  } catch {}
}
