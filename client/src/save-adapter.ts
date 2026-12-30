// 《鲸语》单源码双产物（v2.4.1）：React 源码只有一份，构建出的静态产物
// （html/css/js/img 分离文件）同时供 Muse 空间托管与 VPM 模块打包，界面与
// 功能天然一致。两边唯一差异是存档落点，收敛到本文件的 SaveAdapter 接口：
// - 空间版：main.tsx 注入服务器适配器（getSave/putSave/resetSave actions，
//   存档进空间后端 DB，换设备不丢）；
// - VPM 版：main.vpm.tsx 注入本地适配器（localStorage，key 沿用原生 JS 版
//   的 'jingyu-save'，老玩家存档直接延续，不重置）。
// App.tsx 只依赖本接口，不 import 空间 SDK / api，VPM 构建产物不含 SDK 代码。
//
// 契约（两边语义必须一致，改一处同步另一处）：
// - load：返回存档 JSON 字符串，无存档返回 null；解析/迁移由 game.ts
//   parseSave 统一处理，适配器不理解存档结构。
// - put：带 baseRev（本页载入/上次成功保存的版本号）；存储侧现有 rev 与
//   baseRev 不一致说明存档已被另一页推进，拒绝覆盖并回 conflict，旧页
//   暂停提示刷新（v2.0.31 双开防回档），绝不静默回档。
// - reset：写版本号墓碑行（rev+1）而非删行，旧页再保存同样被拒，
//   旧档不会复活；返回墓碑 rev 供新存档续排。

export interface SaveLoadResult {
  data: string | null;
}

export interface SavePutResult {
  ok: boolean;
  conflict?: boolean;
  rev?: number;
}

export interface SaveResetResult {
  ok: boolean;
  rev: number;
}

export interface SaveAdapter {
  load(): Promise<SaveLoadResult>;
  put(args: { data: string; baseRev: number }): Promise<SavePutResult>;
  reset(): Promise<SaveResetResult>;
}

/** 存档 JSON 里的 rev 版本号（与 server/src/actions.ts 的 revOf 同口径）。 */
export function revOf(data: string | null | undefined): number {
  if (!data) return 0;
  try {
    const parsed = JSON.parse(data) as { rev?: unknown };
    return typeof parsed.rev === "number" && Number.isFinite(parsed.rev)
      ? Math.max(0, Math.floor(parsed.rev))
      : 0;
  } catch {
    return 0;
  }
}

/** VPM/独立页本地存档 key：沿用原生 JS 版，老玩家存档无缝延续。 */
export const LOCAL_SAVE_KEY = "jingyu-save";

/**
 * 本地适配器（VPM 模块 / 独立静态页）：localStorage 落盘，语义与空间
 * 服务器适配器完全一致（rev 冲突拒绝、重置写墓碑）。
 */
export function createLocalSaveAdapter(key: string = LOCAL_SAVE_KEY): SaveAdapter {
  const read = (): string | null => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const write = (data: string) => {
    // 写失败（隐私模式/配额）抛错，由 App 的保存失败提示接住，不静默吞档
    localStorage.setItem(key, data);
  };
  return {
    async load() {
      return { data: read() };
    },
    async put({ data, baseRev }) {
      JSON.parse(data); // 坏存档不落盘，与服务器 putSave 同口径
      const stored = read();
      if (stored !== null && revOf(stored) !== baseRev) {
        return { ok: false, conflict: true, rev: revOf(stored) };
      }
      write(data);
      return { ok: true, rev: revOf(data) };
    },
    async reset() {
      const rev = revOf(read()) + 1;
      // 墓碑：parseSave 解析成新存档（cls 为空选职业），rev 保留续排；
      // v 与 server resetSave 墓碑保持一致（存档结构版本，见 game.ts）
      write(JSON.stringify({ v: 15, rev, reset: true, petShardGift: true, finalWinTier: -1 })); // v2.5.3 与 server resetSave 墓碑完全一致
      return { ok: true, rev };
    },
  };
}
