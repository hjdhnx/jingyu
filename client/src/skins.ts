// 鲸鱼娘 12 套皮肤 × 4 职业立绘（前 8 套本地版 v1.6.1 素材；v2.1.0 新增星潮歌姬/
// 鲸落守望/归墟祭司/混沌轮回 4 套，Q版卡通生成图绿幕抠图，透明 WebP）
import type { ClassKey } from "./game";
import skinCoralWarrior from "./assets/skin-coral-warrior.webp";
import skinCoralMage from "./assets/skin-coral-mage.webp";
import skinCoralArcher from "./assets/skin-coral-archer.webp";
import skinCoralPriest from "./assets/skin-coral-priest.webp";
import skinAbyssWarrior from "./assets/skin-abyss-warrior.webp";
import skinAbyssMage from "./assets/skin-abyss-mage.webp";
import skinAbyssArcher from "./assets/skin-abyss-archer.webp";
import skinAbyssPriest from "./assets/skin-abyss-priest.webp";
import skinDragonWarrior from "./assets/skin-dragon-warrior.webp";
import skinDragonMage from "./assets/skin-dragon-mage.webp";
import skinDragonArcher from "./assets/skin-dragon-archer.webp";
import skinDragonPriest from "./assets/skin-dragon-priest.webp";
import skinFlameWarrior from "./assets/skin-flame-warrior.webp";
import skinFlameMage from "./assets/skin-flame-mage.webp";
import skinFlameArcher from "./assets/skin-flame-archer.webp";
import skinFlamePriest from "./assets/skin-flame-priest.webp";
import skinIceWarrior from "./assets/skin-ice-warrior.webp";
import skinIceMage from "./assets/skin-ice-mage.webp";
import skinIceArcher from "./assets/skin-ice-archer.webp";
import skinIcePriest from "./assets/skin-ice-priest.webp";
import skinNeonWarrior from "./assets/skin-neon-warrior.webp";
import skinNeonMage from "./assets/skin-neon-mage.webp";
import skinNeonArcher from "./assets/skin-neon-archer.webp";
import skinNeonPriest from "./assets/skin-neon-priest.webp";
import skinGoldenWarrior from "./assets/skin-golden-warrior.webp";
import skinGoldenMage from "./assets/skin-golden-mage.webp";
import skinGoldenArcher from "./assets/skin-golden-archer.webp";
import skinGoldenPriest from "./assets/skin-golden-priest.webp";
import skinYaochiWarrior from "./assets/skin-yaochi-warrior.webp";
import skinYaochiMage from "./assets/skin-yaochi-mage.webp";
import skinYaochiArcher from "./assets/skin-yaochi-archer.webp";
import skinYaochiPriest from "./assets/skin-yaochi-priest.webp";
import skinTideWarrior from "./assets/skin-tide-warrior.webp";
import skinTideMage from "./assets/skin-tide-mage.webp";
import skinTideArcher from "./assets/skin-tide-archer.webp";
import skinTidePriest from "./assets/skin-tide-priest.webp";
import skinStarlightWarrior from "./assets/skin-starlight-warrior.webp";
import skinStarlightMage from "./assets/skin-starlight-mage.webp";
import skinStarlightArcher from "./assets/skin-starlight-archer.webp";
import skinStarlightPriest from "./assets/skin-starlight-priest.webp";
import skinWhalefallWarrior from "./assets/skin-whalefall-warrior.webp";
import skinWhalefallMage from "./assets/skin-whalefall-mage.webp";
import skinWhalefallArcher from "./assets/skin-whalefall-archer.webp";
import skinWhalefallPriest from "./assets/skin-whalefall-priest.webp";
import skinChaosWarrior from "./assets/skin-chaos-warrior.webp";
import skinChaosMage from "./assets/skin-chaos-mage.webp";
import skinChaosArcher from "./assets/skin-chaos-archer.webp";
import skinChaosPriest from "./assets/skin-chaos-priest.webp";

export const SKIN_IMG: Record<string, Record<ClassKey, string>> = {
  coral: { warrior: skinCoralWarrior, mage: skinCoralMage, archer: skinCoralArcher, priest: skinCoralPriest },
  abyss: { warrior: skinAbyssWarrior, mage: skinAbyssMage, archer: skinAbyssArcher, priest: skinAbyssPriest },
  dragon: { warrior: skinDragonWarrior, mage: skinDragonMage, archer: skinDragonArcher, priest: skinDragonPriest },
  flame: { warrior: skinFlameWarrior, mage: skinFlameMage, archer: skinFlameArcher, priest: skinFlamePriest },
  ice: { warrior: skinIceWarrior, mage: skinIceMage, archer: skinIceArcher, priest: skinIcePriest },
  neon: { warrior: skinNeonWarrior, mage: skinNeonMage, archer: skinNeonArcher, priest: skinNeonPriest },
  golden: { warrior: skinGoldenWarrior, mage: skinGoldenMage, archer: skinGoldenArcher, priest: skinGoldenPriest },
  yaochi: { warrior: skinYaochiWarrior, mage: skinYaochiMage, archer: skinYaochiArcher, priest: skinYaochiPriest },
  tide: { warrior: skinTideWarrior, mage: skinTideMage, archer: skinTideArcher, priest: skinTidePriest },
  starlight: { warrior: skinStarlightWarrior, mage: skinStarlightMage, archer: skinStarlightArcher, priest: skinStarlightPriest },
  whalefall: { warrior: skinWhalefallWarrior, mage: skinWhalefallMage, archer: skinWhalefallArcher, priest: skinWhalefallPriest },
  chaos: { warrior: skinChaosWarrior, mage: skinChaosMage, archer: skinChaosArcher, priest: skinChaosPriest },
};
