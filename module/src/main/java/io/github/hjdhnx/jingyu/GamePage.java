/* 游戏页：WebView 承载随包分离产物游戏（React 构建，game.html+assets/），存档走 DOM Storage 本机保存。
 * 模块 assets 不会合并进宿主 APK 的 android_asset，需从模块包目录读取。 */
package io.github.hjdhnx.jingyu;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.fongmi.vodplus.module.ModuleEnvironment;
import com.fongmi.vodplus.module.ModulePage;
import com.fongmi.vodplus.module.PageHost;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;

public final class GamePage implements ModulePage {
    private final ModuleEnvironment env;
    private WebView web;

    GamePage(ModuleEnvironment env) {
        this.env = env;
    }

    @Override public String title() { return "鲸语"; }

    /** 解出整个 assets 目录（分离构建：html/css/js/img），防路径穿越，覆盖旧文件。 */
    private File gameFile() {
        if (env == null) return null;
        File direct = new File(env.assetsDirectory(), "game.html");
        if (direct.isFile()) return direct;
        try (ZipFile zip = new ZipFile(env.archive())) {
            File base = new File(env.dataDirectory(), "game");
            java.util.Enumeration<? extends ZipEntry> en = zip.entries();
            while (en.hasMoreElements()) {
                ZipEntry entry = en.nextElement();
                String name = entry.getName();
                if (!name.startsWith("assets/") || entry.isDirectory()) continue;
                File out = new File(base, name.substring(7));
                if (!out.getCanonicalPath().startsWith(base.getCanonicalPath())) continue;
                out.getParentFile().mkdirs();
                try (InputStream in = zip.getInputStream(entry);
                     FileOutputStream os = new FileOutputStream(out)) {
                    byte[] buf = new byte[8192]; int n;
                    while ((n = in.read(buf)) > 0) os.write(buf, 0, n);
                }
            }
            File game = new File(base, "game.html");
            return game.isFile() ? game : null;
        } catch (Exception e) {
            env.host().log(env.moduleId(), "读取游戏文件失败: " + e.getClass().getSimpleName());
            return null;
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override public View createView(PageHost host, Bundle savedState) {
        web = new WebView(host.moduleViewContext());
        web.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        web.setWebViewClient(new WebViewClient());
        File game = gameFile();
        if (game != null) {
            web.loadUrl("file://" + game.getAbsolutePath());
            env.host().log(env.moduleId(), "鲸语游戏页已打开");
        } else {
            web.loadDataWithBaseURL(null,
                    "<meta charset=utf-8><body style='background:#dff3fa;color:#fff;" +
                    "font-family:sans-serif;padding:24px'>游戏文件缺失，请重新安装模块。</body>",
                    "text/html", "utf-8", null);
        }
        return web;
    }

    @Override public void onVisible() {
        if (web != null) web.onResume();
    }

    @Override public void onHidden() {
        if (web != null) web.onPause();
    }

    @Override public boolean onBack() {
        if (web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return false;
    }

    @Override public void destroy() {
        if (web != null) {
            web.stopLoading();
            web.destroy();
            web = null;
        }
    }
}
