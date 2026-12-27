/* 游戏页：WebView 承载随包单文件游戏，存档走 DOM Storage 本机保存。 */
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

public final class GamePage implements ModulePage {
    private final ModuleEnvironment env;
    private WebView web;

    GamePage(ModuleEnvironment env) {
        this.env = env;
    }

    @Override public String title() { return "鲸语"; }

    @SuppressLint("SetJavaScriptEnabled")
    @Override public View createView(PageHost host, Bundle savedState) {
        web = new WebView(host.moduleViewContext());
        web.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        web.setWebViewClient(new WebViewClient());
        web.loadUrl("file:///android_asset/game.html");
        if (env != null) env.host().log(env.moduleId(), "鲸语游戏页已打开");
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
