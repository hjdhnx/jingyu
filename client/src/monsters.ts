// 48 种海洋生物 + 8 种山海经神兽 + 8 种异次元数码怪兽 + 8 种神话龙 + 定海神针器灵 + 8 张天界贴图（本地版素材，Q版卡通）
// + v2.1.0《归墟潮汐》8 种归墟异兽（Q版卡通生成图绿幕抠图，透明 WebP）
import monAmmonite from "./assets/mon-ammonite.webp";
import monAnemone from "./assets/mon-anemone.webp";
import monAngler from "./assets/mon-angler.webp";
import monBluewhale from "./assets/mon-bluewhale.webp";
import monClam from "./assets/mon-clam.webp";
import monClownfish from "./assets/mon-clownfish.webp";
import monCrab from "./assets/mon-crab.webp";
import monDolphin from "./assets/mon-dolphin.webp";
import monEel from "./assets/mon-eel.webp";
import monFlyingfish from "./assets/mon-flyingfish.webp";
import monGiantsquid from "./assets/mon-giantsquid.webp";
import monGreatwhite from "./assets/mon-greatwhite.webp";
import monHammerhead from "./assets/mon-hammerhead.webp";
import monHatchet from "./assets/mon-hatchet.webp";
import monHermit from "./assets/mon-hermit.webp";
import monHorseshoe from "./assets/mon-horseshoe.webp";
import monIsopod from "./assets/mon-isopod.webp";
import monJelly from "./assets/mon-jelly.webp";
import monKingcrab from "./assets/mon-kingcrab.webp";
import monLobster from "./assets/mon-lobster.webp";
import monManowar from "./assets/mon-manowar.webp";
import monManta from "./assets/mon-manta.webp";
import monMantis from "./assets/mon-mantis.webp";
import monMoonjelly from "./assets/mon-moonjelly.webp";
import monMoray from "./assets/mon-moray.webp";
import monNarwhal from "./assets/mon-narwhal.webp";
import monNautilus from "./assets/mon-nautilus.webp";
import monOarfish from "./assets/mon-oarfish.webp";
import monOctopus from "./assets/mon-octopus.webp";
import monOrca from "./assets/mon-orca.webp";
import monPuffer from "./assets/mon-puffer.webp";
import monSeaangel from "./assets/mon-seaangel.webp";
import monSeacucumber from "./assets/mon-seacucumber.webp";
import monSeahorse from "./assets/mon-seahorse.webp";
import monSeasnake from "./assets/mon-seasnake.webp";
import monShark from "./assets/mon-shark.webp";
import monSpermwhale from "./assets/mon-spermwhale.webp";
import monSquid from "./assets/mon-squid.webp";
import monStarfish from "./assets/mon-starfish.webp";
import monStonefish from "./assets/mon-stonefish.webp";
import monSunfish from "./assets/mon-sunfish.webp";
import monSwordfish from "./assets/mon-swordfish.webp";
import monTang from "./assets/mon-tang.webp";
import monTuna from "./assets/mon-tuna.webp";
import monTurtle from "./assets/mon-turtle.webp";
import monUrchin from "./assets/mon-urchin.webp";
import monVampire from "./assets/mon-vampire.webp";
import monWhaleshark from "./assets/mon-whaleshark.webp";
import monDragonking from "./assets/mon-dragonking.webp";
import monNinefox from "./assets/mon-ninefox.webp";
import monQilin from "./assets/mon-qilin.webp";
import monPhoenix from "./assets/mon-phoenix.webp";
import monXuanwu from "./assets/mon-xuanwu.webp";
import monKunpeng from "./assets/mon-kunpeng.webp";
import monTaotie from "./assets/mon-taotie.webp";
import monZhulong from "./assets/mon-zhulong.webp";
import digiGear from "./assets/digi-gear.webp";
import digiPixel from "./assets/digi-pixel.webp";
import digiCircuit from "./assets/digi-circuit.webp";
import digiGhost from "./assets/digi-ghost.webp";
import digiVirus from "./assets/digi-virus.webp";
import digiMechawhale from "./assets/digi-mechawhale.webp";
import digiNeon from "./assets/digi-neon.webp";
import digiCube from "./assets/digi-cube.webp";
import weaponNeedle from "./assets/weapon-needle.webp";
import dragonAoqin from "./assets/dragon-aoqin.webp";
import dragonAorun from "./assets/dragon-aorun.webp";
import dragonAoshun from "./assets/dragon-aoshun.webp";
import dragonYinglong from "./assets/dragon-yinglong.webp";
import dragonQinglong from "./assets/dragon-qinglong.webp";
import dragonChilong from "./assets/dragon-chilong.webp";
import dragonQiulong from "./assets/dragon-qiulong.webp";
import dragonYazi from "./assets/dragon-yazi.webp";
import heavenCrane from "./assets/heaven-crane.webp";
import heavenKoi from "./assets/heaven-koi.webp";
import heavenPeach from "./assets/heaven-peach.webp";
import heavenRabbit from "./assets/heaven-rabbit.webp";
import heavenStar from "./assets/heaven-star.webp";
import heavenThunder from "./assets/heaven-thunder.webp";
import heavenTurtle from "./assets/heaven-turtle.webp";
import heavenWind from "./assets/heaven-wind.webp";
import guixuAxolotl from "./assets/guixu-axolotl.webp";
import guixuSeadragon from "./assets/guixu-seadragon.webp";
import guixuBlanket from "./assets/guixu-blanket.webp";
import guixuFangtooth from "./assets/guixu-fangtooth.webp";
import guixuJelly from "./assets/guixu-jelly.webp";
import guixuGhostshark from "./assets/guixu-ghostshark.webp";
import guixuSalp from "./assets/guixu-salp.webp";
import guixuTidebeast from "./assets/guixu-tidebeast.webp";
// v2.2.0 宠物超进化新立绘（Q版卡通生成图品红幕抠图，透明 WebP）
import petEvoClown from "./assets/pet-evo-clown.webp";
import petEvoSeahorse from "./assets/pet-evo-seahorse.webp";
import petEvoStar from "./assets/pet-evo-star.webp";
import petEvoOcto from "./assets/pet-evo-octo.webp";
import petEvoTurtle from "./assets/pet-evo-turtle.webp";
import petEvoDolphin from "./assets/pet-evo-dolphin.webp";
// v2.5.1 终焉之战 Boss 独立立绘（魔化鲸鱼娘·女魔头，Q版卡通生成图抠图透明 WebP，阶段变色走 CSS filter）
import bossDemonwhale from "./assets/boss-demonwhale.webp";

export const MON_IMG: Record<string, string> = {
  "mon-ammonite": monAmmonite, "mon-anemone": monAnemone, "mon-angler": monAngler, "mon-bluewhale": monBluewhale,
  "mon-clam": monClam, "mon-clownfish": monClownfish, "mon-crab": monCrab, "mon-dolphin": monDolphin,
  "mon-eel": monEel, "mon-flyingfish": monFlyingfish, "mon-giantsquid": monGiantsquid, "mon-greatwhite": monGreatwhite,
  "mon-hammerhead": monHammerhead, "mon-hatchet": monHatchet, "mon-hermit": monHermit, "mon-horseshoe": monHorseshoe,
  "mon-isopod": monIsopod, "mon-jelly": monJelly, "mon-kingcrab": monKingcrab, "mon-lobster": monLobster,
  "mon-manowar": monManowar, "mon-manta": monManta, "mon-mantis": monMantis, "mon-moonjelly": monMoonjelly,
  "mon-moray": monMoray, "mon-narwhal": monNarwhal, "mon-nautilus": monNautilus, "mon-oarfish": monOarfish,
  "mon-octopus": monOctopus, "mon-orca": monOrca, "mon-puffer": monPuffer, "mon-seaangel": monSeaangel,
  "mon-seacucumber": monSeacucumber, "mon-seahorse": monSeahorse, "mon-seasnake": monSeasnake, "mon-shark": monShark,
  "mon-spermwhale": monSpermwhale, "mon-squid": monSquid, "mon-starfish": monStarfish, "mon-stonefish": monStonefish,
  "mon-sunfish": monSunfish, "mon-swordfish": monSwordfish, "mon-tang": monTang, "mon-tuna": monTuna,
  "mon-turtle": monTurtle, "mon-urchin": monUrchin, "mon-vampire": monVampire, "mon-whaleshark": monWhaleshark,
  "mon-dragonking": monDragonking, "mon-ninefox": monNinefox, "mon-qilin": monQilin, "mon-phoenix": monPhoenix,
  "mon-xuanwu": monXuanwu, "mon-kunpeng": monKunpeng, "mon-taotie": monTaotie, "mon-zhulong": monZhulong,
  "digi-gear": digiGear, "digi-pixel": digiPixel, "digi-circuit": digiCircuit, "digi-ghost": digiGhost,
  "digi-virus": digiVirus, "digi-mechawhale": digiMechawhale, "digi-neon": digiNeon, "digi-cube": digiCube,
  "weapon-needle": weaponNeedle, // 定海神针试炼·器灵
  "dragon-aoqin": dragonAoqin, "dragon-aorun": dragonAorun, "dragon-aoshun": dragonAoshun,
  "dragon-yinglong": dragonYinglong, "dragon-qinglong": dragonQinglong, "dragon-chilong": dragonChilong,
  "dragon-qiulong": dragonQiulong, "dragon-yazi": dragonYazi,
  "heaven-crane": heavenCrane, "heaven-koi": heavenKoi, "heaven-peach": heavenPeach,
  "heaven-rabbit": heavenRabbit, "heaven-star": heavenStar, "heaven-thunder": heavenThunder,
  "heaven-turtle": heavenTurtle, "heaven-wind": heavenWind,
  "guixu-axolotl": guixuAxolotl, "guixu-seadragon": guixuSeadragon,
  "guixu-blanket": guixuBlanket, "guixu-fangtooth": guixuFangtooth,
  "guixu-jelly": guixuJelly, "guixu-ghostshark": guixuGhostshark,
  "guixu-salp": guixuSalp, "guixu-tidebeast": guixuTidebeast,
  "pet-evo-clown": petEvoClown, "pet-evo-seahorse": petEvoSeahorse,
  "pet-evo-star": petEvoStar, "pet-evo-octo": petEvoOcto,
  "pet-evo-turtle": petEvoTurtle, "pet-evo-dolphin": petEvoDolphin,
  "boss-demonwhale": bossDemonwhale, // v2.5.1 终焉之战·魔化鲸鱼娘
};
