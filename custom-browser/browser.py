#!/usr/bin/env python3
"""A simple custom web browser built with PyQt6 + QtWebEngine."""

import sys
from PyQt6.QtCore import QUrl, Qt
from PyQt6.QtGui import QAction, QKeySequence
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QToolBar, QLineEdit,
    QTabWidget, QWidget, QVBoxLayout, QStatusBar, QMenu, QMenuBar,
)
from PyQt6.QtWebEngineWidgets import QWebEngineView


class BrowserTab(QWebEngineView):
    def __init__(self, parent=None):
        super().__init__(parent)


class BrowserWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Custom Browser")
        self.resize(1280, 800)

        # Tabs
        self.tabs = QTabWidget()
        self.tabs.setTabsClosable(True)
        self.tabs.tabCloseRequested.connect(self.close_tab)
        self.tabs.currentChanged.connect(self.tab_changed)
        self.setCentralWidget(self.tabs)

        # Navigation toolbar
        nav = QToolBar("Navigation")
        nav.setMovable(False)
        self.addToolBar(nav)

        back_btn = QAction("\u25C0", self)
        back_btn.setToolTip("Back")
        back_btn.triggered.connect(lambda: self.current_browser().back())
        nav.addAction(back_btn)

        forward_btn = QAction("\u25B6", self)
        forward_btn.setToolTip("Forward")
        forward_btn.triggered.connect(lambda: self.current_browser().forward())
        nav.addAction(forward_btn)

        reload_btn = QAction("\u27F3", self)
        reload_btn.setToolTip("Reload")
        reload_btn.triggered.connect(lambda: self.current_browser().reload())
        nav.addAction(reload_btn)

        home_btn = QAction("\u2302", self)
        home_btn.setToolTip("Home")
        home_btn.triggered.connect(self.go_home)
        nav.addAction(home_btn)

        self.url_bar = QLineEdit()
        self.url_bar.setPlaceholderText("Enter URL or search term...")
        self.url_bar.returnPressed.connect(self.navigate)
        nav.addWidget(self.url_bar)

        new_tab_btn = QAction("+", self)
        new_tab_btn.setToolTip("New Tab")
        new_tab_btn.triggered.connect(lambda: self.add_tab())
        nav.addAction(new_tab_btn)

        # Menu bar
        menu_bar = self.menuBar()
        file_menu = menu_bar.addMenu("&File")

        new_tab_action = QAction("New Tab", self)
        new_tab_action.setShortcut(QKeySequence("Ctrl+T"))
        new_tab_action.triggered.connect(lambda: self.add_tab())
        file_menu.addAction(new_tab_action)

        close_tab_action = QAction("Close Tab", self)
        close_tab_action.setShortcut(QKeySequence("Ctrl+W"))
        close_tab_action.triggered.connect(lambda: self.close_tab(self.tabs.currentIndex()))
        file_menu.addAction(close_tab_action)

        file_menu.addSeparator()

        quit_action = QAction("Quit", self)
        quit_action.setShortcut(QKeySequence("Ctrl+Q"))
        quit_action.triggered.connect(self.close)
        file_menu.addAction(quit_action)

        # Focus URL bar shortcut
        focus_url = QAction("Focus URL Bar", self)
        focus_url.setShortcut(QKeySequence("Ctrl+L"))
        focus_url.triggered.connect(self.url_bar.selectAll)
        focus_url.triggered.connect(self.url_bar.setFocus)
        self.addAction(focus_url)

        # Status bar
        self.setStatusBar(QStatusBar())

        # Home page
        self.home_url = "https://duckduckgo.com"

        # Open first tab
        self.add_tab(QUrl(self.home_url))

    def add_tab(self, url=None):
        browser = BrowserTab()
        browser.urlChanged.connect(lambda q, b=browser: self.update_url(q, b))
        browser.titleChanged.connect(lambda title, b=browser: self.update_title(title, b))
        browser.loadStarted.connect(lambda: self.statusBar().showMessage("Loading..."))
        browser.loadFinished.connect(lambda: self.statusBar().clearMessage())

        idx = self.tabs.addTab(browser, "New Tab")
        self.tabs.setCurrentIndex(idx)

        if url:
            browser.setUrl(url if isinstance(url, QUrl) else QUrl(url))
        else:
            browser.setUrl(QUrl(self.home_url))

    def close_tab(self, index):
        if self.tabs.count() > 1:
            self.tabs.removeTab(index)
        else:
            self.close()

    def current_browser(self):
        return self.tabs.currentWidget()

    def navigate(self):
        text = self.url_bar.text().strip()
        if not text:
            return
        # If it looks like a URL, navigate directly
        if "." in text and " " not in text:
            if not text.startswith(("http://", "https://")):
                text = "https://" + text
            url = QUrl(text)
        else:
            # Search with DuckDuckGo
            url = QUrl(f"https://duckduckgo.com/?q={text}")
        self.current_browser().setUrl(url)

    def update_url(self, url, browser):
        if browser == self.current_browser():
            self.url_bar.setText(url.toString())

    def update_title(self, title, browser):
        idx = self.tabs.indexOf(browser)
        if idx >= 0:
            short = title[:25] + "..." if len(title) > 25 else title
            self.tabs.setTabText(idx, short or "New Tab")
        if browser == self.current_browser():
            self.setWindowTitle(f"{title} - Custom Browser")

    def tab_changed(self, index):
        browser = self.tabs.widget(index)
        if browser:
            self.url_bar.setText(browser.url().toString())
            title = browser.page().title()
            self.setWindowTitle(f"{title} - Custom Browser" if title else "Custom Browser")

    def go_home(self):
        self.current_browser().setUrl(QUrl(self.home_url))


def main():
    app = QApplication(sys.argv)
    app.setApplicationName("Custom Browser")
    window = BrowserWindow()
    window.show()
    sys.exit(app.exec())


if __name__ == "__main__":
    main()
