package id.cat.simulator;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.view.Window;
import android.view.WindowManager;
public class MainActivity extends Activity {
 @Override public void onCreate(Bundle b) { super.onCreate(b); requestWindowFeature(Window.FEATURE_NO_TITLE); getWindow().setStatusBarColor(0xFF102B4E); getWindow().setNavigationBarColor(0xFF102B4E); WebView w=new WebView(this); w.setWebViewClient(new WebViewClient()); WebSettings s=w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(true); s.setDefaultTextEncodingName("UTF-8"); w.setOverScrollMode(WebView.OVER_SCROLL_NEVER); setContentView(w); w.loadUrl("file:///android_asset/index.html"); }
 @Override public void onBackPressed(){ super.onBackPressed(); }
}
