// ==UserScript==
// @name         XMusicStation - Tự Động Đăng Nhập & Tạo Playlist Phát Nhạc (Left Sidebar)
// @namespace    https://github.com/hotrocvst-cell/xmusic-station
// @version      2.6.2
// @description  Kho 300 bài hát tuyển chọn (100 bài/playlist), chia sẻ playlist qua mã, đồng bộ Cloud chính thức từ hotrocvst-cell/xmusic-station
// @author       hotrocvst-cell
// @match        *://player.xmusicstation.com/*
// @match        *://web.xmusicstation.com/*
// @match        https://player.xmusicstation.com/*
// @match        http://player.xmusicstation.com/*
// @include      *://player.xmusicstation.com/*
// @include      *://web.xmusicstation.com/*
// @include      https://player.xmusicstation.com/*
// @include      http://player.xmusicstation.com/*
// @include      *player.xmusicstation.com*
// @homepageURL  https://github.com/hotrocvst-cell/xmusic-station
// @updateURL    https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/userscript/xmusic-auto-playlist.user.js
// @downloadURL  https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/userscript/xmusic-auto-playlist.user.js
// @grant        none
// @run-at       document-idle
// ==/UserScript==

// Inject Left Sidebar CSS Styles
(function() {
  const styleEl = document.createElement('style');
  styleEl.type = 'text/css';
  styleEl.id = 'xmusic-assistant-style';
  styleEl.textContent = "/* content.css - XMusicStation Left Sidebar & Assistant Styles */\n\n#xmusic-assistant-root {\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  font-size: 13.5px;\n  color: #e2e8f0;\n  line-height: 1.5;\n  box-sizing: border-box;\n}\n\n#xmusic-assistant-root * {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\n/* Floating Launch Button on the LEFT */\n.xmusic-floating-btn {\n  position: fixed;\n  left: 20px;\n  top: 20px;\n  z-index: 99999998;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 20px;\n  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);\n  color: #ffffff;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 9999px;\n  cursor: pointer;\n  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.55), 0 8px 10px -6px rgba(99, 102, 241, 0.4);\n  font-weight: 700;\n  font-size: 13.5px;\n  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n  user-select: none;\n}\n\n.xmusic-floating-btn:hover {\n  transform: translateY(-2px) scale(1.03);\n  box-shadow: 0 16px 32px -4px rgba(99, 102, 241, 0.7), 0 10px 14px -5px rgba(99, 102, 241, 0.5);\n}\n\n.xmusic-floating-btn .xmusic-badge {\n  background: rgba(255, 255, 255, 0.25);\n  padding: 3px 8px;\n  border-radius: 12px;\n  font-size: 11.5px;\n  font-weight: 600;\n}\n\n/* Backdrop Overlay */\n.xmusic-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 99999998;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.3s ease;\n}\n\n.xmusic-backdrop.active {\n  opacity: 1;\n  pointer-events: auto;\n}\n\n/* LEFT SIDEBAR (Large, comfortable layout) */\n.xmusic-sidebar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: 480px;\n  max-width: 90vw;\n  height: 100vh;\n  z-index: 99999999;\n  background: rgba(14, 17, 26, 0.97);\n  backdrop-filter: blur(30px);\n  -webkit-backdrop-filter: blur(30px);\n  border-right: 1px solid rgba(255, 255, 255, 0.12);\n  box-shadow: 15px 0 45px rgba(0, 0, 0, 0.75);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transform: translateX(-100%);\n  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.xmusic-sidebar.open {\n  transform: translateX(0);\n}\n\n/* Header */\n.xmusic-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 24px;\n  background: rgba(255, 255, 255, 0.03);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.xmusic-title-wrap {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.xmusic-logo-icon {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: linear-gradient(135deg, #6366f1, #d946ef);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  color: #fff;\n  font-size: 16px;\n  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);\n}\n\n.xmusic-title {\n  font-size: 16px;\n  font-weight: 700;\n  color: #f8fafc;\n  letter-spacing: -0.3px;\n}\n\n.xmusic-header-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.xmusic-status-pill {\n  font-size: 11.5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.xmusic-status-pill.logged-in {\n  background: rgba(34, 197, 94, 0.15);\n  color: #4ade80;\n  border: 1px solid rgba(34, 197, 94, 0.3);\n}\n\n.xmusic-status-pill.logged-out {\n  background: rgba(239, 68, 68, 0.15);\n  color: #f87171;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n\n.xmusic-btn-close {\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  color: #94a3b8;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: bold;\n  transition: all 0.15s;\n}\n\n.xmusic-btn-close:hover {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n/* Quick Bar / Primary Actions */\n.xmusic-quick-bar {\n  padding: 16px 24px;\n  background: rgba(30, 41, 59, 0.45);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.xmusic-quick-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.xmusic-select {\n  flex: 1;\n  background: rgba(15, 23, 42, 0.85);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 10px;\n  color: #f8fafc;\n  padding: 10px 14px;\n  font-size: 13.5px;\n  font-weight: 600;\n  outline: none;\n  cursor: pointer;\n  transition: border-color 0.2s;\n}\n\n.xmusic-select:focus {\n  border-color: #6366f1;\n}\n\n.xmusic-btn-queue {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  width: 100%;\n  padding: 13px;\n  background: linear-gradient(135deg, #10b981 0%, #059669 100%);\n  color: #ffffff;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 6px 18px rgba(16, 185, 129, 0.35);\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n\n.xmusic-btn-queue:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.5);\n}\n\n.xmusic-btn-queue:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.xmusic-quick-sub {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 12px;\n  color: #94a3b8;\n}\n\n.xmusic-checkbox-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  font-size: 12px;\n  user-select: none;\n}\n\n.xmusic-btn-clear-queue {\n  background: transparent;\n  border: none;\n  color: #f87171;\n  font-size: 11.5px;\n  cursor: pointer;\n  text-decoration: underline;\n  padding: 2px 4px;\n}\n\n.xmusic-btn-clear-queue:hover {\n  color: #ef4444;\n}\n\n/* Progress Bar */\n.xmusic-progress-wrap {\n  display: none;\n  padding: 12px 24px;\n  background: rgba(99, 102, 241, 0.12);\n  border-bottom: 1px solid rgba(99, 102, 241, 0.25);\n}\n\n.xmusic-progress-text {\n  font-size: 12px;\n  font-weight: 600;\n  color: #a5b4fc;\n  margin-bottom: 8px;\n  display: flex;\n  justify-content: space-between;\n}\n\n.xmusic-progress-track {\n  width: 100%;\n  height: 8px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 4px;\n  overflow: hidden;\n}\n\n.xmusic-progress-fill {\n  height: 100%;\n  width: 0%;\n  background: linear-gradient(90deg, #6366f1, #10b981);\n  border-radius: 4px;\n  transition: width 0.3s ease;\n}\n\n/* Tabs */\n.xmusic-tabs {\n  display: flex;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  background: rgba(0, 0, 0, 0.25);\n}\n\n.xmusic-tab-btn {\n  flex: 1;\n  padding: 12px 10px;\n  background: transparent;\n  border: none;\n  color: #94a3b8;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n  border-bottom: 2px solid transparent;\n}\n\n.xmusic-tab-btn:hover {\n  color: #e2e8f0;\n}\n\n.xmusic-tab-btn.active {\n  color: #c7d2fe;\n  border-bottom-color: #6366f1;\n  background: rgba(99, 102, 241, 0.08);\n}\n\n/* Content Area */\n.xmusic-content {\n  flex: 1;\n  overflow-y: auto;\n  padding: 18px 24px;\n}\n\n.xmusic-content::-webkit-scrollbar {\n  width: 6px;\n}\n.xmusic-content::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.18);\n  border-radius: 4px;\n}\n\n/* Song Item in Playlist */\n.xmusic-song-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 11px 14px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.035);\n  margin-bottom: 8px;\n  transition: all 0.15s;\n  border: 1px solid rgba(255, 255, 255, 0.05);\n}\n\n.xmusic-song-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(99, 102, 241, 0.25);\n}\n\n.xmusic-song-info {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  flex: 1;\n  margin-right: 12px;\n}\n\n.xmusic-song-title {\n  font-weight: 600;\n  font-size: 13px;\n  color: #f8fafc;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.xmusic-song-meta {\n  font-size: 11.5px;\n  color: #94a3b8;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-top: 2px;\n}\n\n.xmusic-song-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.xmusic-btn-sm {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  color: #94a3b8;\n  padding: 5px 9px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 11px;\n  font-weight: 600;\n  transition: all 0.15s;\n}\n\n.xmusic-btn-sm:hover {\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n\n.xmusic-btn-del:hover {\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-color: rgba(239, 68, 68, 0.4);\n}\n\n/* Search Box */\n.xmusic-search-box {\n  position: relative;\n  margin-bottom: 14px;\n}\n\n.xmusic-search-input {\n  width: 100%;\n  background: rgba(15, 23, 42, 0.85);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 10px;\n  color: #f8fafc;\n  padding: 11px 16px 11px 38px;\n  font-size: 13.5px;\n  outline: none;\n  transition: border-color 0.2s;\n}\n\n.xmusic-search-input:focus {\n  border-color: #6366f1;\n}\n\n.xmusic-search-icon {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #64748b;\n  font-size: 14px;\n  pointer-events: none;\n}\n\n/* Search Results Dropdown */\n.xmusic-search-results {\n  max-height: 280px;\n  overflow-y: auto;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 10px;\n  background: rgba(15, 23, 42, 0.98);\n  margin-bottom: 14px;\n  display: none;\n}\n\n.xmusic-search-result-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 14px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  transition: background 0.15s;\n}\n\n.xmusic-search-result-item:hover {\n  background: rgba(99, 102, 241, 0.15);\n}\n\n/* Forms & Inputs */\n.xmusic-form-group {\n  margin-bottom: 16px;\n}\n\n.xmusic-form-label {\n  display: block;\n  font-size: 12.5px;\n  color: #94a3b8;\n  margin-bottom: 6px;\n  font-weight: 600;\n}\n\n.xmusic-input {\n  width: 100%;\n  background: rgba(15, 23, 42, 0.85);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 10px;\n  color: #f8fafc;\n  padding: 10px 14px;\n  font-size: 13.5px;\n  outline: none;\n}\n\n.xmusic-input:focus {\n  border-color: #6366f1;\n}\n\n/* Action Buttons */\n.xmusic-btn-primary {\n  width: 100%;\n  padding: 11px;\n  background: linear-gradient(135deg, #6366f1, #8b5cf6);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);\n}\n\n.xmusic-btn-primary:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n}\n\n.xmusic-btn-secondary {\n  width: 100%;\n  padding: 9px;\n  background: rgba(255, 255, 255, 0.08);\n  color: #e2e8f0;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  border-radius: 8px;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n\n.xmusic-btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.14);\n  color: #fff;\n}\n\n/* Bottom Bar */\n.xmusic-bottom-bar {\n  padding: 14px 24px;\n  background: rgba(0, 0, 0, 0.3);\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  display: flex;\n  gap: 10px;\n}\n\n/* Toast Notifications */\n.xmusic-toast {\n  position: fixed;\n  top: 24px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 100000000;\n  padding: 14px 24px;\n  background: rgba(15, 23, 42, 0.98);\n  color: #fff;\n  border-radius: 12px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);\n  font-size: 13.5px;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  animation: xmusicToastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n@keyframes xmusicToastIn {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -15px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n\n/* --- New Styles: Shuffle & Publisher Catalog --- */\n.xmusic-quick-btn-group {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  width: 100%;\n}\n\n.xmusic-btn-shuffle {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  padding: 12px 10px;\n  background: linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%);\n  color: #ffffff;\n  border: none;\n  border-radius: 10px;\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 6px 18px rgba(217, 70, 239, 0.35);\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n\n.xmusic-btn-shuffle:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n  box-shadow: 0 8px 24px rgba(217, 70, 239, 0.5);\n}\n\n.xmusic-btn-shuffle:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n\n/* Playlist Toolbar (Song Count & Shuffle Actions) */\n.xmusic-list-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 12px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  font-size: 12px;\n  color: #94a3b8;\n}\n\n.xmusic-toolbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.xmusic-btn-shuffle-list {\n  background: rgba(139, 92, 246, 0.18);\n  border: 1px solid rgba(139, 92, 246, 0.4);\n  color: #c4b5fd;\n  padding: 4px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 11.5px;\n  font-weight: 600;\n  transition: all 0.15s;\n}\n\n.xmusic-btn-shuffle-list:hover {\n  background: rgba(139, 92, 246, 0.35);\n  color: #fff;\n}\n\n.xmusic-btn-undo {\n  background: rgba(245, 158, 11, 0.18);\n  border: 1px solid rgba(245, 158, 11, 0.4);\n  color: #fde68a;\n  padding: 4px 8px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 11px;\n  font-weight: 600;\n  transition: all 0.15s;\n}\n\n.xmusic-btn-undo:hover {\n  background: rgba(245, 158, 11, 0.35);\n  color: #fff;\n}\n\n/* Publisher Tab Styling */\n.xmusic-publisher-header {\n  background: rgba(30, 41, 59, 0.5);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 12px;\n  padding: 14px;\n  margin-bottom: 14px;\n}\n\n.xmusic-publisher-header-title {\n  font-size: 14px;\n  font-weight: 700;\n  color: #f8fafc;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n\n.xmusic-publisher-meta {\n  font-size: 12px;\n  color: #94a3b8;\n  margin-bottom: 10px;\n}\n\n.xmusic-publisher-btn-clone {\n  width: 100%;\n  padding: 9px;\n  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);\n}\n\n.xmusic-publisher-btn-clone:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n}\n\n.xmusic-badge-pub {\n  display: inline-block;\n  font-size: 10.5px;\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: rgba(236, 72, 153, 0.2);\n  color: #f472b6;\n  border: 1px solid rgba(236, 72, 153, 0.35);\n  margin-left: 6px;\n}\n\n.xmusic-tag-source {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 6px;\n  border-radius: 4px;\n  margin-top: 3px;\n}\n\n.xmusic-tag-source.publisher {\n  background: rgba(236, 72, 153, 0.15);\n  color: #f472b6;\n  border: 1px solid rgba(236, 72, 153, 0.3);\n}\n\n.xmusic-tag-source.online {\n  background: rgba(99, 102, 241, 0.15);\n  color: #a5b4fc;\n  border: 1px solid rgba(99, 102, 241, 0.3);\n}\n\n/* ==========================================================================\n   MODAL DIALOGS (Share, Import Share Code, Cloud Sync)\n   ========================================================================== */\n.xmusic-modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.75);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  z-index: 100000000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: xmusicFadeIn 0.2s ease-out;\n}\n\n@keyframes xmusicFadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n.xmusic-modal-card {\n  background: #131722;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 16px;\n  width: 520px;\n  max-width: 95vw;\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(99, 102, 241, 0.2);\n  color: #f1f5f9;\n  overflow: hidden;\n  font-family: inherit;\n}\n\n.xmusic-modal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.03);\n}\n\n.xmusic-modal-title {\n  font-size: 16px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #fff;\n}\n\n.xmusic-modal-close {\n  background: transparent;\n  border: none;\n  color: #94a3b8;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: all 0.2s;\n}\n\n.xmusic-modal-close:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n}\n\n.xmusic-modal-body {\n  padding: 20px;\n  overflow-y: auto;\n  font-size: 13.5px;\n  line-height: 1.5;\n}\n\n.xmusic-modal-footer {\n  padding: 14px 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  background: rgba(255, 255, 255, 0.02);\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n}\n\n.xmusic-share-box {\n  background: rgba(0, 0, 0, 0.35);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  padding: 12px;\n  margin-top: 12px;\n}\n\n.xmusic-share-textarea {\n  width: 100%;\n  height: 85px;\n  background: rgba(15, 23, 42, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 8px;\n  color: #38bdf8;\n  font-family: monospace;\n  font-size: 11.5px;\n  padding: 10px;\n  box-sizing: border-box;\n  resize: vertical;\n  word-break: break-all;\n}\n\n.xmusic-share-textarea:focus {\n  outline: none;\n  border-color: #6366f1;\n}\n\n.xmusic-sync-card {\n  background: rgba(99, 102, 241, 0.08);\n  border: 1px solid rgba(99, 102, 241, 0.25);\n  border-radius: 12px;\n  padding: 14px;\n  margin-bottom: 16px;\n}\n\n.xmusic-sync-badge {\n  display: inline-block;\n  background: #6366f1;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 12px;\n  margin-bottom: 6px;\n}\n\n.xmusic-opt-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  margin-bottom: 10px;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 10px;\n  color: #fff;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.2s;\n}\n\n.xmusic-opt-btn:hover {\n  background: rgba(99, 102, 241, 0.2);\n  border-color: #6366f1;\n  transform: translateY(-1px);\n}\n\n.xmusic-opt-btn.primary {\n  background: linear-gradient(135deg, rgba(99, 102, 241, 0.35), rgba(168, 85, 247, 0.35));\n  border-color: rgba(99, 102, 241, 0.5);\n}\n\n.xmusic-opt-btn.primary:hover {\n  background: linear-gradient(135deg, rgba(99, 102, 241, 0.5), rgba(168, 85, 247, 0.5));\n}\n\n/* ==========================================================================\n   GITHUB UPDATE CENTER STYLES\n   ========================================================================== */\n.xmusic-update-card {\n  background: rgba(30, 41, 59, 0.45);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 12px;\n  padding: 16px;\n  margin-bottom: 14px;\n}\n\n.xmusic-update-status {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n\n.xmusic-ver-pill {\n  display: inline-block;\n  padding: 3px 8px;\n  border-radius: 12px;\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.xmusic-ver-pill.current {\n  background: rgba(56, 189, 248, 0.2);\n  color: #38bdf8;\n  border: 1px solid rgba(56, 189, 248, 0.35);\n}\n\n.xmusic-ver-pill.new {\n  background: rgba(52, 211, 153, 0.2);\n  color: #34d399;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  animation: xmusicPulse 1.5s infinite;\n}\n\n@keyframes xmusicPulse {\n  0% { transform: scale(1); }\n  50% { transform: scale(1.04); }\n  100% { transform: scale(1); }\n}\n\n.xmusic-changelog-box {\n  background: rgba(15, 23, 42, 0.7);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 10px 14px;\n  margin: 10px 0;\n  font-size: 12px;\n  color: #cbd5e1;\n  line-height: 1.6;\n}\n\n.xmusic-changelog-box ul {\n  margin: 4px 0 0 16px;\n  padding: 0;\n}\n\n.xmusic-update-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 12px;\n}\n\n\n\n";
  (document.head || document.documentElement).appendChild(styleEl);
})();

// content.js - XMusicStation Left Sidebar & Queue Automation v2.2.0
(function () {
  'use strict';

  const APP_VERSION = '2.6.2';
  console.log('[XMusic Assistant] Initializing script v' + APP_VERSION + ' (Cloud Sync & 3 Curated Playlists - 300 Songs)...');

  // Default configuration
  const DEFAULT_AUTH = {
    username: '',
    password: '',
    autoLogin: false
  };

  const DEFAULT_PLAYLISTS = [
  {
    "id": "playlist-soi-dong-remix",
    "name": "⚡ BXH V-Pop Sôi Động & Vui Nhộn",
    "description": "Bảng xếp hạng 100 ca khúc V-Pop tiết tấu rộn ràng, tươi vui, tràn đầy năng lượng tích cực (Sơn Tùng M-TP, Hoàng Thùy Linh, Tăng Duy Tân, MONO, ANH TRAI \"SAY HI\", EM XINH \"SAY HI\", AMEE, Da LAB...). Không nhạc buồn/lofi.",
    "createdAt": "2026-12-14T12:40:17.523Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "9hVrZ2qY9XqD",
        "title": "Sao Hạng A",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HIEUTHUHAI",
          "Dương Domic",
          "Song Luân",
          "JSOL",
          "Trần Đăng Dương"
        ],
        "duration": 252,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio270/SaoHangAFeatHieuthuhaiDuongDomicSongLuanJsolTranDangDuong-ANHTRAISAYHI-16206185.mp3?st=4970CUZdb_MO109HFMD71w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/09/13/f/1/0/2/1726246384758_300.jpg"
      },
      {
        "key": "2DHGAbJCbp1b",
        "title": "BẢNH",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Anh Tú Atus",
          "Song Luân",
          "RHYDER",
          "HURRYKNG",
          "CAPTAIN BOY",
          "Quang Trung",
          "Dương Domic",
          "Anh Tú",
          "JSOL",
          "Đỗ Phú Quí",
          "Tage",
          "Phạm Đình Thái Ngân",
          "Phạm Anh Duy",
          "Gemini Hùng Huỳnh",
          "ERIK"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio243/BangFeatAnhTuAtusSongLuanRhyderHurrykngCaptainQuangTrungDuongDomicAnhTuJsolDoPhuQuiTagePhamDinhThaiNganPhamAnhDuyHungHuynh-ANHTRAISAYHI-15065466.mp3?st=Kxof2sAB-5RkGVjffYIF-g&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/06/15/9/3/9/1/1718396273723_300.jpg"
      },
      {
        "key": "jFehIyXrCHMm",
        "title": "CATCH ME IF YOU CAN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Quang Hùng MasterD",
          "Negav",
          "Công Dương",
          "NICKY"
        ],
        "duration": 256,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio248/CatchMeIfYouCanFeatQuangHungMasterdNegavCongDuongNicky-ANHTRAISAYHI-15285296.mp3?st=AVFqByZvjfYfQMBopJpaiA&e=1794662764&a=0&p=0&r=7ef1ee21196ca56483dcb6374348dce8",
        "image": "https://image-cdn.nct.vn/song/2024/07/05/8/d/1/2/1720195916328_300.jpg"
      },
      {
        "key": "gwkZrcqfbbOI",
        "title": "NGÁO NGƠ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HIEUTHUHAI",
          "ERIK",
          "Anh Tú Atus",
          "JSOL",
          "Orange"
        ],
        "duration": 252,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio256/NgaoNgoFeatHieuthuhaiErikAnhTuAtusJsolOrange-ANHTRAISAYHI-15564774.mp3?st=02_Z7bFB_42TQefUfz6m3A&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/02/6/5/b/a/1722607585053_300.jpg"
      },
      {
        "key": "ITZdSZPfW2PF",
        "title": "I'M THINKING ABOUT YOU",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "RHYDER",
          "WEAN",
          "Đức Phúc",
          "Gemini Hùng Huỳnh",
          "tlinh"
        ],
        "duration": 278,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio257/IMThinkingAboutYouFeatRhyderWeanDucPhucHungHuynhTlinh-ANHTRAISAYHI-15631775.mp3?st=Ou23s_kpqQBjwcmaT5wmUA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/08/09/b/d/0/0/1723211825063_300.jpg"
      },
      {
        "key": "I27zoLp2Ovzz",
        "title": "KIM PHÚT, KIM GIỜ",
        "artists": [
          "Isaac",
          "Negav",
          "HIEUTHUHAI",
          "HURRYKNG",
          "Pháp Kiều",
          "ANH TRAI \"SAY HI\""
        ],
        "duration": 295,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio260/KimPhutKimGioFeatHurrykngHieuthuhaiNegavPhapKieuIsaac-ANHTRAISAYHI-15840467.mp3?st=oHniIWHJeeYrXRs5yyxBWQ&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/23/e/c/3/c/1724421820127_300.jpg"
      },
      {
        "key": "GhjCJqbl700Z",
        "title": "VỖ TAY",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Phương Ly"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/61/bf/b6kzt769ea.mp3?st=oPQJF8VH_aaag1XPdiCL1w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/p/8/e/b/1755557818393_300.jpg"
      },
      {
        "key": "9tnlqUId7YsA",
        "title": "ĐÃ XINH LẠI CÒN THÔNG MINH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Miu Lê",
          "Phương Ly",
          "Bảo Anh",
          "Orange",
          "Lyly",
          "Hoàng Duyên",
          "Chi Xê",
          "Vũ Thảo My",
          "Ngô Lan Hương",
          "LAMOON",
          "Quỳnh Anh Shyn",
          "Saabirose",
          "Liu Grace",
          "Mỹ Mỹ"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/1b/63/h48wv060p1.mp3?st=gge9MSKOZIh3d9ujfCgAuw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "RkLxj9aLU0FD",
        "title": "DANCIN' MY WAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "buitruonglinh",
          "Sơn.K",
          "HYO",
          "Song Luân"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/35/44/0g63j27s9w.mp3?st=VVZk03H1Sn4Sd5kOslyZWQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "IfYMlwyQfM6n",
        "title": "tết tình",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Jaysonlei",
          "Sơn.K",
          "DILLAN",
          "Đặng Hồng Hải"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/ff/da/dh081ws7js.mp3?st=iGArZwgKOzFSfoe5sk5EdA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "9Fd4zVvPMIbf",
        "title": "Em Của Ngày Hôm Qua",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2053/EmCuaNgayHomQua-SonTungMTP-2882720.mp3?st=Tk-kh8cqv0MIogKbIRZFJg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710499255450_300.jpg"
      },
      {
        "key": "r2uSBXI8j8ms",
        "title": "Nắng Ấm Ngang Qua",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NCTSong/2304/56/2d/tarfef3leg.mp3?st=SpYTpXMiXb0_Xc1EKlIH5w&e=1794577135&a=0&p=0&r=576f595de6ebaed3e188c8beed1149c0",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710496894576_300.jpg"
      },
      {
        "key": "Qtd3XdEr5XtP",
        "title": "Chúng Ta Không Thuộc Về Nhau",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui925/ChungTaKhongThuocVeNhau-SonTungMTP-4528181.mp3?st=WV2xEyjdlt7uhWP01vMFIg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710499889373_300.jpg"
      },
      {
        "key": "1uWWUf6ZAHC4",
        "title": "Gác Lại Âu Lo",
        "artists": [
          "Da LAB",
          "Miu Lê"
        ],
        "duration": 282,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1001/GacLaiAuLo-DaLABMiuLe-6360815.mp3?st=bMTT8os80v2_TGWf2JXGBw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2020/07/24/f/6/5/1/1595564868985_300.jpg"
      },
      {
        "key": "X17IY2MnscG3",
        "title": "Thức Giấc (Pema. Remix)",
        "artists": [
          "Da LAB",
          "PEMA"
        ],
        "duration": 285,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1024/ThucGiacPemaRemix-DaLABPEMA-7120868.mp3?st=uEv58GvnWEwoZh_Hb4fK2A&e=1794662763&a=0&p=0&r=65e39d1b5994d674c625f06f3c1fed08",
        "image": "https://image-cdn.nct.vn/song/2021/11/22/3/0/c/0/1637550252373_300.jpg"
      },
      {
        "key": "Ii4K3VuEDX13",
        "title": "Tự Nhiên Cái Tết",
        "artists": [
          "Bùi Công Nam"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2034/TuNhienCaiTet-BuiCongNam-8504644.mp3?st=cUf9HKUtZ_eir-VEjsiEZw&e=1794662800&a=0&p=0&r=e6ee2f3fd560ba7185e7ea683da4b919",
        "image": "https://image-cdn.nct.vn/song/2023/01/04/f/d/2/6/1672835892627_300.jpg"
      },
      {
        "key": "tZRixwuv75MV",
        "title": "Cầu Hôn (Happy Version)",
        "artists": [
          "Văn Mai Hương"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1010/CauHonHappyVersion-VanMaiHuong-6927334.mp3?st=VlZdN2UVpGtbRTXJGZlDAw&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2021/01/22/9/f/2/1/1611280551489_300.jpg"
      },
      {
        "key": "E2izzWhGMenY",
        "title": "Tôi Thương Ba (Original Soundtrack From \"Con Nhót Mót Chồng\")",
        "artists": [
          "Văn Mai Hương",
          "Hồ Trung Dũng"
        ],
        "duration": 356,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2038/ToiThuongBaOriginalSoundtrackFromConNhotMotChong-VanMaiHuongHoTrungDung-9356964.mp3?st=KbqxpTeupfJ4fdtdDenL8g&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2023/04/24/7/a/f/6/1682319459521_300.jpg"
      },
      {
        "key": "jxeJLi2bohv6",
        "title": "Thời Thanh Xuân (Theme Song From \"Nghỉ Hè Sợ Nghỉ Hưu\")",
        "artists": [
          "NSƯT Cao Minh",
          "Gin Tuấn Kiệt",
          "Chí Tâm",
          "17 PRODUCTION"
        ],
        "duration": 295,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2609/c8/01/ixokhrrcfd.mp3?st=6R44IvtU5CZL_y0DgXhJrA&e=1794662790&a=0&p=0&r=3c064ea3ecd84940df67cff8b757e746",
        "image": "https://image-cdn.nct.vn/song/2026/09/03/d/6/c/3/1788407089327_300.jpg"
      },
      {
        "key": "cnOYrRTVw5xV",
        "title": "một người như thế",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "WEAN",
          "Pháp Kiều",
          "CoolKid",
          "HURRYKNG"
        ],
        "duration": 274,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/be/66/hjs588w69u.mp3?st=Veo84k9qbirBythJ4Wxyzg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "1a45uWg71oJ3",
        "title": "người trên dây",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Thể Thiên",
          "VƯƠNG BÌNH",
          "JSOL"
        ],
        "duration": 215,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/0f/fc/htnirw8tsr.mp3?st=tkiIQfoez_PILRXhzUdGFA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "9A9stEtxttHb",
        "title": "happy! (outro)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic"
        ],
        "duration": 110,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/50/f7/z2m4l1cxse.mp3?st=55sxyD4klKlYuCKMOF463w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "8elgx6gQAz7U",
        "title": "RUN TO YOU (feat. Ali Hoàng Dương, Song Luân, IVAN & KIMLONG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Ali Hoàng Dương",
          "Song Luân",
          "IVAN",
          "KIMLONG"
        ],
        "duration": 275,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/61/3e/qpecy9d930.mp3?st=p1YWVRC7yG2OksDPownWcA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "angpyBCuxkfu",
        "title": "MRT (feat. Xuân Định K.Y, buitruonglinh, CAPTAIN BOY & HYO)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Xuân Định K.Y",
          "buitruonglinh",
          "CAPTAIN BOY",
          "HYO"
        ],
        "duration": 331,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/27/2b/lrt1fwvb5z.mp3?st=2zSeobVsVrgp3tOiCmg1Ng&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "g7NJxyCLLTR6",
        "title": "SECRET (feat. Quang Hùng MasterD, CODYNAMVO, CONGB & Wren Evans)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Quang Hùng MasterD",
          "CODYNAMVO",
          "CONGB",
          "Wren Evans"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/e7/bf/z92i5eyt1b.mp3?st=spKKjBmZw2wp_vTzBF6kfA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "WBksxom1P0Lm",
        "title": "MỘNG DUYÊN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Quang Hùng MasterD",
          "Song Luân",
          "JSOL",
          "Sơn.K",
          "Emil Vergo"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3b/5c/8v33u0o6x3.mp3?st=aGWvpL7FHamXF0aZ4pjymQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "cOztSq7WhQmT",
        "title": "MẤT LA BÀN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Pháp Kiều",
          "Thể Thiên",
          "Đặng Hồng Hải",
          "VƯƠNG BÌNH",
          "TorySax"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/34/77/kcw3xondxp.mp3?st=z5dL4mGc4LOVXXVbp1LK_g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "tvDTOCZAUcvb",
        "title": "CÓ GÌ ĐÂU MÀ CAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CAPTAIN BOY",
          "CoolKid",
          "IVAN",
          "Xuân Định K.Y",
          "leonsash"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/6f/12/smvquq0n4q.mp3?st=XSt7V9eDKhXV_gwvdJMHug&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "OMuofaJl8iL4",
        "title": "THẾ GIỚI CỦA ANH",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "WEAN",
          "CONGB",
          "buitruonglinh",
          "Van Toan"
        ],
        "duration": 257,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/b2/82/voy1ne1jjl.mp3?st=AiYq5zKi_k53xWozON0FqQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "hcIGyvMliDh9",
        "title": "GENTLEMAN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "KIMLONG",
          "HURRYKNG",
          "Jaysonlei",
          "DILLAN",
          "Kobe Thuy Trio",
          "Pierre Renaud",
          "Misha Krasnopolsky"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/5d/c8/jqmgnktdb9.mp3?st=BNeXZgyWLH0Sj7aS2cJxMw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "BJTvntvVXtBw",
        "title": "Trôi Theo Con Nước",
        "artists": [
          "Hồ Văn Cường",
          "Nguyễn Minh Cường"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/fa/ujvrv04wgv.mp3?st=kmWPwQ3KQPPLrrZ25uWttg&e=1794662789&a=0&p=0&r=5f3d198043329a10ac014084b953bb9d",
        "image": "https://image-cdn.nct.vn/song/2026/07/16/e/e/c/a/1784188046739_300.jpg"
      },
      {
        "key": "UIBqzd5tkX3M",
        "title": "TINHTA",
        "artists": [
          "Minh Huy",
          "Hành Or",
          "Hổ"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/bc/ad/p1r3fhdbnn.mp3?st=zRxHcRcBQkV_UfU160acxg&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/07/17/7/5/1/7/1784260408371_300.jpg"
      },
      {
        "key": "XVytLuB4Xs2D",
        "title": "Đến Đây Thôi",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3a/11/z2qrw45fjt.mp3?st=HxmBt6pi5VtaJdt5njcyMg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926935987_300.jpg"
      },
      {
        "key": "qiOTLNBzzLmd",
        "title": "Đợi Bàn",
        "artists": [
          "Xuân Nghi",
          "Phạm Quỳnh Anh",
          "Ngọc Thanh Tâm",
          "Kiều Anh",
          "Hoàng Yến Chibi"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/e8/wc9d5d9z3d.mp3?st=rQUJfu9U3mTnsjtYVE_How&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926951399_300.jpg"
      },
      {
        "key": "q4bHsqfsR8bp",
        "title": "50 CUỘC GỌI NHỠ",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CoolKid",
          "Quang Hùng MasterD",
          "Jaysonlei",
          "CODYNAMVO"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/8b/6e/ts3nsuthi9.mp3?st=GlDBabJySo60TIFZAQamLw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "K5sM5HjDRSGk",
        "title": "IDNAT (IM ĐỢI NGƯỜI ANH THƯƠNG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Wren Evans",
          "IVAN",
          "CAPTAIN BOY",
          "Thể Thiên"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/3a/9pr3er43fk.mp3?st=Bx8YihX9FFeLLZNITVlcNQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "N4mj3v5s9vg0",
        "title": "XOAY VÒNG",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "HURRYKNG",
          "CONGB",
          "JSOL",
          "VƯƠNG BÌNH",
          "KADO (Việt Nam)",
          "Reeze",
          "Hoa Xuân Đức"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e8/1a/5nymfjts9z.mp3?st=ejwpt4wGErIUHkyG-JjIOg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "8midsCPVi5RD",
        "title": "BAD NIGHT",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "Đặng Hồng Hải",
          "Ali Hoàng Dương"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e4/b7/h8l93x8mtn.mp3?st=r7_KCT7MQrIktMzmiQjViA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "9JZCXfCOfx5c",
        "title": "I'm Not OK",
        "artists": [
          "Xuân Nghi",
          "CHARLES."
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/2a/37/u3sphyexaj.mp3?st=WLmko1rVf6x0oxl9NbYXDg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/09/2/b/3/d/1783570767132_300.jpg"
      },
      {
        "key": "VtFikTfhGn51",
        "title": "TOGETHER WE SHINE",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "JSOL",
          "buitruonglinh",
          "Sơn.K",
          "CONGB",
          "VƯƠNG BÌNH",
          "Đặng Hồng Hải",
          "IVAN",
          "HURRYKNG",
          "Song Luân",
          "CODYNAMVO",
          "CoolKid",
          "Jaysonlei",
          "HYO",
          "Thể Thiên",
          "Wren Evans",
          "KIMLONG",
          "CAPTAIN BOY",
          "WEAN",
          "Xuân Định K.Y",
          "Quang Hùng MasterD",
          "DILLAN",
          "Ali Hoàng Dương"
        ],
        "duration": 316,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ed/14/o66j2p71a9.mp3?st=J9yhVRCcr4HCSLyHXwhchQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/h/8/e/9/1783310563751_300.jpg"
      },
      {
        "key": "Z0nggETbKCn5",
        "title": "Rơi Vào Tình Yêu",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 152,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/17/5c/mmfzov2h5k.mp3?st=sa9DvbNfkkvvCPQ2fSGnnQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/03/I/P/r/Z/1783055620241_300.jpg"
      },
      {
        "key": "lgynBDS55GM1",
        "title": "Ngay Và Luôn",
        "artists": [
          "UPRIZE"
        ],
        "duration": 167,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/09/bd/pj8zi54i8n.mp3?st=U4SbweWqYlonBoHpBdG9sQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/02/6/5/Q/e/1782963455858_300.jpg"
      },
      {
        "key": "fobqBN5fB9kU",
        "title": "Decision",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/12/36/ot7ygz5feo.mp3?st=2QEhklvwxetu0GbQ1n3u-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782457634138_300.jpg"
      },
      {
        "key": "oUgomAo3Hons",
        "title": "Rắc Rối",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Hồ Đông Quan"
        ],
        "duration": 144,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/dc/78/iho2uv28ks.mp3?st=fVLuq4HRsl_e3dpabRvmQA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/r/k/0/J/1783310063643_300.jpg"
      },
      {
        "key": "FIKoWdW3weZ8",
        "title": "UMBALA",
        "artists": [
          "UPRIZE"
        ],
        "duration": 210,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/6d/tkib15rfrl.mp3?st=andKKe4XbiGJW2TCY9GHtw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "RYmXZWIClYO9",
        "title": "crazy, stupid, love",
        "artists": [
          "UPRIZE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/21/fd/ifmra0gv7w.mp3?st=ICCuaf0lCL8PHghNf-R7-w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "Wrm63MgYSMY6",
        "title": "EXposure",
        "artists": [
          "UPRIZE"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/60/2c/fx28i9cah9.mp3?st=vA30tLUJBUE8OSkzSAXsdg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "hi6DYIJslIVH",
        "title": "Hỏa Tâm",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "34 Anh Tài"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/02/85/twryp4ekz8.mp3?st=9fFjhK8ifQnc0kzJXWj2WA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/24/1/e/I/E/1782278610880_300.jpg"
      },
      {
        "key": "7gAn7xZQfMmT",
        "title": "Hồi Kết",
        "artists": [
          "Dương Edward",
          "Nguyễn Minh Cường"
        ],
        "duration": 294,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HoiKet-DuongEdwardNguyenMinhCuong-41917360.mp3?st=vxFUSFg4Bd3IQmDKO6omQA&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/27/c/2/2/4/1779879588846_300.jpg"
      },
      {
        "key": "xzXoofihHnAm",
        "title": "Mười Hai Mùa Nhớ",
        "artists": [
          "Lê Hiếu",
          "Nguyễn Minh Cường"
        ],
        "duration": 273,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MuoiHaiMuaNho-LeHieuNguyenMinhCuong-41880130.mp3?st=2Zac18qsHnzshFLF9g_NAQ&e=1794662784&a=0&p=0&r=83f8b403f84d603f28bb0ae65c8615ff",
        "image": "https://image-cdn.nct.vn/song/2026/05/25/2/5/c/f/1779703776828_300.jpg"
      },
      {
        "key": "lC3cNjfofwFh",
        "title": "Cho Đến Bao Giờ",
        "artists": [
          "Quang Trung",
          "Nguyễn Minh Cường"
        ],
        "duration": 243,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChoDenBaoGio-QuangTrungNguyenMinhCuong-41802833.mp3?st=LQzlXaIFZEY7yZJvkehStA&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2026/05/19/1/4/9/6/1779182854364_300.jpg"
      },
      {
        "key": "ivE0J2fleWFM",
        "title": "chính là cảm giác này",
        "artists": [
          "UPRIZE"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/fb/3f/0uai2uay17.mp3?st=ZpZ5VwT73h_-BGnUPArjjw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/G/w/5/z/1778841786575_300.jpg"
      },
      {
        "key": "flvOMO831yxP",
        "title": "Màn Sương",
        "artists": [
          "Hoài Lâm",
          "Nguyễn Minh Cường"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ManSuong-HoaiLamNguyenMinhCuong-41699972.mp3?st=reyPaB4zKpOZiwl1jXQw3A&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/12/7/3/d/6/1778521131779_300.jpg"
      },
      {
        "key": "bepau1FK73Oq",
        "title": "Ta Về Đun Nước Pha Trà",
        "artists": [
          "Đỗ Minh Quân"
        ],
        "duration": 206,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaVeDunNuocPhaTra-DoMinhQuan-41750976.mp3?st=hQCMw4b8HrwOXrsDQcOt6w&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/1/6/8/b/1778825360661_300.jpg"
      },
      {
        "key": "bRua0fa16DZ6",
        "title": "Biển Không Giữ Được Mặt Trời",
        "artists": [
          "Nguyên Hà",
          "Nguyễn Minh Cường"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BienKhongGiuDuocMatTroi-NguyenHaNguyenMinhCuong-41638759.mp3?st=OaGmV0VXHEX4Jt7PrsfgYQ&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/06/4/3/3/8/1778060831692_300.jpg"
      },
      {
        "key": "Y0McPjTTJYdQ",
        "title": "có lẽ",
        "artists": [
          "SWAN",
          "Minh Tốc & Lam"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/da/cb/jkidd4cu4o.mp3?st=PYWj3tYrYFdFmlolcYJ1Ww&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/22/H/k/R/9/1776849875552_300.jpg"
      },
      {
        "key": "mnvXbycsu5O9",
        "title": "CÁCH YÊU ĐÚNG ĐIỆU (PHIÊN BẢN ATSH) [Day 9 Version]",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Song Luân",
          "Gin Tuấn Kiệt",
          "Hải Đăng Doo",
          "NICKY",
          "Vũ Thịnh"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/0c/7b/i4esmwd5bs.mp3?st=jgaR8mfqHJGMPv0fjTol8Q&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2026/04/19/B/X/0/u/1776532587893_300.jpg"
      },
      {
        "key": "Ps54CzS1NJt9",
        "title": "Tay Trắng",
        "artists": [
          "Minh Huy",
          "Hổ"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TayTrang-MinhHuy-41380426.mp3?st=JkDwOif44FMkK-vl-kEOWw&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/04/13/0/8/f/2/1776071397926_300.jpg"
      },
      {
        "key": "nDmQ9wPk4jYK",
        "title": "Ngày Đẹp Trời Mà Em Không Tới",
        "artists": [
          "Hồ Đông Quan"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2603/48/1d/h6el36x39a.mp3?st=HcH1XYUhyeYPJYBG8akcGg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/07/U/X/a/y/1775570140795_300.jpg"
      },
      {
        "key": "mErSry4zLTp5",
        "title": "Girl Phố",
        "artists": [
          "Quỳnh Anh Shyn"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GirlPho-QuynhAnhShyn-41187002.mp3?st=XMDqcxlcrAtoF4scdGVHNg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/26/3/5/0/1/1774540795067_300.jpg"
      },
      {
        "key": "KdSEcV3YJ9lp",
        "title": "Bfriend (bé iu của anh)",
        "artists": [
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BfriendbeIuCuaAnh-HangssiAriestis-41056028.mp3?st=CaM_B7bav5Cr8YFGjrxXxA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/16/7/c/1/b/1773647940796_300.jpg"
      },
      {
        "key": "1eIkIbj0oyze",
        "title": "có lẽ",
        "artists": [
          "SWAN"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2605/e5/00/tn23xlw3c0.mp3?st=6sqAtT67qKeNqU0TUpJghQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/13/J/q/A/s/1773372891401_300.jpg"
      },
      {
        "key": "WPYW2FolcVng",
        "title": "Đến Giờ Cơm",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DenGioCom-MinhCaRiPiaLinh-40977858.mp3?st=3SDx0S79LD0wPtlkkK4_dA&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054710057_300.jpg"
      },
      {
        "key": "KCnyEPRfYOwh",
        "title": "Trăng Sáng Soi",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh"
        ],
        "duration": 255,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TrangSangSoi-MinhCaRiPiaLinh-40977915.mp3?st=IJl2GtYDY7SILiA-ap3GQg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054839327_300.jpg"
      },
      {
        "key": "LEy3vYptGKmC",
        "title": "Có Một Chữ 'Thương'",
        "artists": [
          "Minh Cà Ri",
          "Lâm Phúc",
          "Tú Phương"
        ],
        "duration": 279,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CoMotChuThuong-MinhCaRiLamPhucTuPhuong-40977890.mp3?st=m5rWdzPA_lxPY9tRpoxveg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054775932_300.jpg"
      },
      {
        "key": "y0XtKvMKrz55",
        "title": "Hà Nội Và Em",
        "artists": [
          "Minh Cà Ri",
          "Lâm Phúc"
        ],
        "duration": 319,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HaNoiVaEm-MinhCaRiLamPhuc-40977832.mp3?st=DtSSZGjXV6GFJ9qrEwMYIg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054645722_300.jpg"
      },
      {
        "key": "fGVM1Iwnp0jm",
        "title": "Khúc Valse Hoàng Hôn",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh",
          "Lâm Phúc"
        ],
        "duration": 374,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/KhucValseHoangHon-MinhCaRiPiaLinhLamPhuc-40977778.mp3?st=vHNp60m-AiQcy4xzr1zUXQ&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054558005_300.jpg"
      },
      {
        "key": "thxlA2zgplm2",
        "title": "Rằng Ta Có Bao Lâu Để Yêu",
        "artists": [
          "Minh Cà Ri",
          "Tú Phương",
          "PiaLinh"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/RangTaCoBaoLauDeYeu-MinhCaRiTuPhuongPiaLinh-40977723.mp3?st=3AvLceV72Aj9zjYDE795HA&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054463040_300.jpg"
      },
      {
        "key": "smAazNkhVMZ1",
        "title": "Tuổi Hồng Ơi (SGK Âm nhạc 5)",
        "artists": [
          "Minh Cà Ri",
          "Ngọc Khánh Chi"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TuoiHongOiSGKAmNhac5-MinhCaRiNgocKhanhChi-40977682.mp3?st=OuaiUhFNoUmyRcbZkkO56g&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054384146_300.jpg"
      },
      {
        "key": "vj7exVDqzwnF",
        "title": "Bước Chân Của Em",
        "artists": [
          "Minh Cà Ri",
          "Ngọc Khánh Chi"
        ],
        "duration": 126,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BuocChanCuaEm-MinhCaRiNgocKhanhChi-40977672.mp3?st=-NhdWF47C6qECxZwLkmFtA&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054319659_300.jpg"
      },
      {
        "key": "tZ5s8cyaOLxg",
        "title": "Câu Trả Lời Thỏa Đáng",
        "artists": [
          "Sáo",
          "Minh Tốc & Lam"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CauTraLoiThoaDang-SaoMinhTocLam-40993701.mp3?st=tcx3f2j_sRythLA0iAJsHA&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/03/10/b/0/c/d/1773139950490_300.jpg"
      },
      {
        "key": "Z64ZfrCjszUF",
        "title": "Ta có nhau rồi",
        "artists": [
          "VDT",
          "Bảo Hân"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaCoNhauRoi-VDTBaoHan-40974762.mp3?st=RcPEP1dqbjdyMEwVnK9n4Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773044653248_300.jpg"
      },
      {
        "key": "KxHyeSpQsBrJ",
        "title": "Mùa Hè Ấm Áp",
        "artists": [
          "Sáo"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MuaHeAmAp-Sao-40904101.mp3?st=CppD1w6hZgDI2moXkYLB1w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/03/9/4/b/9/1772529730971_300.jpg"
      },
      {
        "key": "jTS7xUvrqAX6",
        "title": "THUNDER",
        "artists": [
          "UPRIZE"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2602/31/c9/weiz7dlive.mp3?st=rJnkXwzZtpejGR6qw_AG7Q&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/27/P/F/S/F/1772187508325_300.jpg"
      },
      {
        "key": "VLAGE4PTnXZa",
        "title": "SI EM",
        "artists": [
          "Thanh Tú"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SIEM-ThanhTu-40641923.mp3?st=euQf-7vzC0iqTojyJPhO5A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/10/6/a/c/6/1770715705598_300.jpg"
      },
      {
        "key": "VaqFshQtak7G",
        "title": "The Memory Of Summer Night",
        "artists": [
          "JCee",
          "Helen"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TheMemoryOfSummerNight-JCeeVietNamHelentre-40624063.mp3?st=DVJK4JXyO8rMOYaGL_bxSw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/09/f/f/5/7/1770628310809_300.jpg"
      },
      {
        "key": "08DKRPTs9jKX",
        "title": "Giá Lúc Đó",
        "artists": [
          "Kiên Doãn"
        ],
        "duration": 133,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GiaLucDo-KienDoan-40460779.mp3?st=yM-Y9l8_0U8zXoFNbLyx4A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769683923973_300.jpg"
      },
      {
        "key": "Oe6uuDkWiBy6",
        "title": "Chỉ Là Cho Vui Mồm",
        "artists": [
          "Trungg I.U",
          "boum"
        ],
        "duration": 169,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChiLaChoVuiMom-TrunggIUboum-40451996.mp3?st=FUEOpdS4BNFiP82N0sSJyQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769659991189_300.jpg"
      },
      {
        "key": "gIJyaTpn1Nnm",
        "title": "TEMPLE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2601/55/10/uxc9n8qrna.mp3?st=aasWoZHnMSYolHJVhQimhw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/F/c/l/u/1767962670495_300.jpg"
      },
      {
        "key": "oKzPuAEgTz1h",
        "title": "Yêu Đi",
        "artists": [
          "Mabel",
          "ICY RIX"
        ],
        "duration": 147,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/YeuDi-MabelVietNamICYRIX-40062608.mp3?st=2icpt_0SeYuQ68N63PV9Rg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/7/1/7/6/1767948355542_300.jpg"
      },
      {
        "key": "zsouw4byMWGx",
        "title": "Đan Vào Nhau Một Lát",
        "artists": [
          "(S)TRONG"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DanVaoNhauMotLat-STRONG-39948616.mp3?st=DFMyo5Zif0QuG4tydc8w2Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/29/2/a/9/8/1766991970392_300.jpg"
      },
      {
        "key": "Co4NslS5s1If",
        "title": "MẤT TRÍ NHỚ TẠM THỜI",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/db/28/myurshr9ej.mp3?st=u9Vp4GYeyXsIw6T4ICno0w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/26/E/C/5/e/1766726595643_300.jpg"
      },
      {
        "key": "zb1Pzvii73im",
        "title": "BẬN TÂM",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "LAVM"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/59/59/3qvzwcvomj.mp3?st=1Ip29EiivO27tRbANJ2PWA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/16/Z/F/P/C/1765858524158_300.jpg"
      },
      {
        "key": "dNS7iGz7jBau",
        "title": "FOREVER SAY HI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 297,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/df/a9/tikrzo4ebe.mp3?st=JFV3LJaPwNE1I1jhzP0ESQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "umJDoD7NYfA6",
        "title": "LIÊN KHÚC VŨ TRỤ SAY HI (HERMOSA - TADIDA - ĐOẠN KỊCH CÂM - HÚT)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "EM XINH \"SAY HI\"",
          "Sơn.K",
          "CONGB",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ",
          "Vũ Thảo My",
          "MAIQUINN",
          "Ánh Sáng AZA",
          "Ali Hoàng Dương",
          "Hải Đăng Doo"
        ],
        "duration": 344,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/9e/04/k0gtr2e8un.mp3?st=DorJfyHR0891BIVwGvVLKQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "BqqqXjrndL8F",
        "title": "LEMONADE",
        "artists": [
          "Don Raemo"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LEMONADE-DonRaemo-39820077.mp3?st=ujzOs21V0fg2XsKVBtOwbg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/18/f/6/c/0/1766036778226_300.jpg"
      },
      {
        "key": "X0JT4FJG99Ye",
        "title": "VIỆT NAM HƠN TỪNG NGÀY (HaNoi Concert Version)",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Saabirose",
          "Orange",
          "Muộii",
          "Lâm Bảo Ngọc",
          "LAMOON",
          "LyHan",
          "Vũ Thảo My",
          "桃子A1J",
          "Ngô Lan Hương",
          "MAIQUINN"
        ],
        "duration": 334,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3b/59/fu2m2r7l86.mp3?st=xLBvJ5Mw0_nmGxvw7ywHcA&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/19/4/Z/U/K/1766141907250_300.jpg"
      },
      {
        "key": "3aSv46sFJ8IZ",
        "title": "BEST OF LUCK (HaNoi Concert Version)",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Orange",
          "Bích Phương",
          "Phương Mỹ Chi",
          "LAMOON",
          "LyHan"
        ],
        "duration": 218,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/c8/8d/mjjux3tx15.mp3?st=LtgloLB7aLB_5X_vYGWztQ&e=1794662761&a=0&p=0&r=29602f5d4d14b506050fadfd3a19fc71",
        "image": "https://image-cdn.nct.vn/song/2025/12/19/4/Z/U/K/1766141907250_300.jpg"
      },
      {
        "key": "B6RS3zwR8Q56",
        "title": "too late (extended version)",
        "artists": [
          "MiQ",
          "Dusky",
          "GUrbane"
        ],
        "duration": 157,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TooLatefeatGUrbane-MiQVietNamDuskyVietNamGUrbane-39717321.mp3?st=Np2q8vF2m-ex6CVTb31v0g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765422723563_300.jpg"
      },
      {
        "key": "Efw2lMBCOzjh",
        "title": "AI YÊU ANH NHẤT",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Negav",
          "VƯƠNG BÌNH",
          "GILL"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/7a/43/7tlgsqnj2e.mp3?st=fV6FPiFiS75xpmsgqvBPSw&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "bwf9pzlWniSY",
        "title": "ĐOÁN XEM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "buitruonglinh",
          "Ngô Kiến Huy",
          "Hải Nam",
          "OgeNus"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3d/2b/9rwyk5xkve.mp3?st=6NgJYL1H3INtlTN46xPAfA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "0lREz3XxS8Bn",
        "title": "NGẤT NGÂY CON GÀ TÂY",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Sơn.K",
          "BigDaddy",
          "CONGB",
          "Mason Nguyen"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/45/78/u8llpfnc5e.mp3?st=nywvfl_MxzOZw1IguWT3MA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "8Ve2WTALN1bh",
        "title": "ĐẮM CHÌM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Vũ Cát Tường",
          "Jey B",
          "Hustlang Robber",
          "Phạm Đình Thái Ngân",
          "Ryn Lee"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/0f/7b/9v1iyj1o0o.mp3?st=pm3CQHkD4Dp-DiEbnV9hcg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "Spiv84rJKKbb",
        "title": "Nơi Bắt Đầu",
        "artists": [
          "Pixel Neko",
          "Cầm"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NoiBatDauftCam-PixelNekoCam-39735079.mp3?st=Cws3XIGbEGnuLb0QBrWx6A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765530010086_300.jpg"
      },
      {
        "key": "oIzSLwq7zFe3",
        "title": "WDYS",
        "artists": [
          "Pixel Neko",
          "Rhosy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/WDYSftRhosy-PixelNekoRhosy-39735751.mp3?st=BGxdgju4OAixBkPHQ1yfpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765531468395_300.jpg"
      },
      {
        "key": "asVcOIL6hQbZ",
        "title": "điều vô tri nhất (xmas version)",
        "artists": [
          "Kai Đinh",
          "MIN",
          "Hoàng Dũng"
        ],
        "duration": 246,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DieuVoTriNhatxmasVersion-KaiDinhMINHoangDung-39668411.mp3?st=zyxgzilgQBHxAWHrzsSo2Q&e=1794662763&a=0&p=0&r=25455659e81a80b06f2ad96e5e4a6aae",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/7/7/8/0/1765169522676_300.jpg"
      },
      {
        "key": "jQjwLvlhKazj",
        "title": "CHỜ ANH VỀ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "AMEE"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8d/ce/il05jk7ntx.mp3?st=MnO8fLakqN8ABP_6NXLo4A&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "gUM2YTZGysqB",
        "title": "MỜI ĐOÀN MÌNH LÊN SÀN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "GILL"
        ],
        "duration": 221,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/ca/7e/vbkogwdmd8.mp3?st=GLJN-nRxeVxay66u_bLkJQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "yWsQklbPkm1n",
        "title": "ILLUSION",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Vũ Cát Tường"
        ],
        "duration": 287,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/30/e1/dnmq1n55s8.mp3?st=kNO9G_Gnp3PUbxTJ6Yq6aA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "hQPho7tubnzY",
        "title": "KHÔNG BIẾT PHẢI NÓI GÌ, KHÔNG BIẾT PHẢI LÀM SAO",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "VƯƠNG BÌNH"
        ],
        "duration": 321,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8b/92/lg2wfm7hvx.mp3?st=hP2IaaYnhv1Qp41prPll8A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      }
    ]
  },
  {
    "id": "playlist-rap-viet-thinh-hanh",
    "name": "🎤 BXH Rap Việt Tiết Tấu & Năng Lượng",
    "description": "Bảng xếp hạng 100 bản Rap & Hip-Hop Việt flow cuốn, beat căng, hài hước và bùng nổ năng lượng từ Rap Việt, HIEUTHUHAI, JustaTee, Karik, Double2T, BigDaddy, HURRYKNG, Pháp Kiều, Huỳnh James... Không nhạc buồn/lofi.",
    "createdAt": "2026-12-14T12:40:17.534Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "IHIi82CDXKDo",
        "title": "WALK",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HURRYKNG",
          "HIEUTHUHAI",
          "Negav",
          "Pháp Kiều",
          "Isaac"
        ],
        "duration": 232,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio259/WalkFeatHurrykngHieuthuhaiNegavPhapKieuIsaac-ANHTRAISAYHI-15770778.mp3?st=xTvhaVS6C7zZsh08pDOXzg&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/17/f/b/4/4/1723893395674_300.jpg"
      },
      {
        "key": "n3QoQ1P5WLHS",
        "title": "Tay-lai Pr0 (Tây-lai Pr0)",
        "artists": [
          "JustaTee",
          "Double2T",
          "RAP VIỆT"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio181/TaylaiPr0TaylaiPr0featJustateeDouble2t-RAPVIET-11540501.mp3?st=5dQxSKIWxfKPjVQV6a8mwg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/09/09/9/1/e/5/1694255781566_300.jpg"
      },
      {
        "key": "vJgL3DaveP8T",
        "title": "Từ A Đến Z",
        "artists": [
          "24k.Right",
          "RAP VIỆT"
        ],
        "duration": 197,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio175/TuADenZFeat24kright-RAPVIET-11123998.mp3?st=i4nK4Eid_WZHeFYCSElyCA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/08/25/b/5/0/5/1692965578320_300.jpg"
      },
      {
        "key": "ePuveeRWFQPT",
        "title": "Vải Thiều",
        "artists": [
          "Karik",
          "SMO",
          "RAP VIỆT"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio181/VaiThieuFeatKarikSmo-RAPVIET-11540498.mp3?st=QUtf1xpgMr4jtKToBvCjBg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/09/09/9/1/e/5/1694255781566_300.jpg"
      },
      {
        "key": "phCXQoa5sVXU",
        "title": "CÓ EM VUI",
        "artists": [
          "RAP VIỆT",
          "Ngắn"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio271/CoEmVuiFeatNgan-RAPVIET-16313128.mp3?st=ht40jxp4-y71GTlbsUqp_w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/10/04/1/9/d/7/1728054066115_300.jpg"
      },
      {
        "key": "QnXfeWz3oYtd",
        "title": "CỘNG",
        "artists": [
          "RAP VIỆT",
          "Nhật Hoàng",
          "Lil Van"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio276/CongFeatNhatHoangLilVan-RAPVIET-16560299.mp3?st=pftnHrUfvfuj3sep6pRTwA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/10/25/e/f/7/3/1729872055681_300.jpg"
      },
      {
        "key": "k6WpGO5sdgOk",
        "title": "Baby Gọi Cho Anh",
        "artists": [
          "CAPTAIN BOY",
          "UMIE",
          "RAP VIỆT"
        ],
        "duration": 178,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio165/BabyGoiChoAnhFeatCaptainUmie-RAPVIET-10126626.mp3?st=bdjVYHhZ00P0rAYZtUYHag&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/07/14/b/6/b/1/1689345321829_300.jpg"
      },
      {
        "key": "fXl25DgC421i",
        "title": "Một Công Đôi Việc",
        "artists": [
          "HURRYKNG",
          "HIEUTHUHAI",
          "RAP VIỆT"
        ],
        "duration": 255,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio170/MotCongDoiViecFeatHurrykngHieuthuhai-RAPVIET-10574051.mp3?st=SS0i-ultj8MNvUWMNfl0PA&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2023/08/05/3/1/c/1/1691173062137_300.jpg"
      },
      {
        "key": "9E0fuizURkYA",
        "title": "dỗi ít thôi ôm đê (ShenlongZ Remix)",
        "artists": [
          "Phúc Du",
          "AMEE"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2032/DoiItThoiOmDeShenlongZRemix-PhucDuAMEE-8380820.mp3?st=p9dtKgPWUT6lH7e0YR8q4Q&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2022/12/07/5/6/5/7/1670383191949_300.jpg"
      },
      {
        "key": "HY5DEKRfxGhb",
        "title": "TRAI HỌ VŨ",
        "artists": [
          "RAP VIỆT",
          "GILL",
          "ICY FAMOU$"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio281/TraiHoVuFeatGillIcyFamou-RAPVIET-16732468.mp3?st=p9UWZVqlUSjQ51uUtWRcHg&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2024/11/16/3/6/e/7/1731692702127_300.jpg"
      },
      {
        "key": "PYOHqKw9GimB",
        "title": "Tình Yêu Màu Nắng",
        "artists": [
          "Đoàn Thúy Trang",
          "BigDaddy"
        ],
        "duration": 285,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2037/TinhYeuMauNang-DoanThuyTrang-8899940.mp3?st=eNmxC7a0hBU4-FusHpHqfw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/03/24/3/2/2/6/1679658021838_300.jpg"
      },
      {
        "key": "Mrg5s5IfnvUx",
        "title": "Lời Đường Mật (Remix)",
        "artists": [
          "Lyly",
          "HIEUTHUHAI"
        ],
        "duration": 276,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1008/LoiDuongMatRemix-LylyHIEUTHUHAI-6859730.mp3?st=7GVEWp5vB0ZW8AuWDhmfgg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/03/6/a/a/3/1606987904645_300.jpg"
      },
      {
        "key": "2qZT9niJWble",
        "title": "Take It Easy",
        "artists": [
          "Liu Grace",
          "RAP VIỆT"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio170/TakeItEasyFeatLiuGrace-RAPVIET-10574052.mp3?st=o_wOomV9iO3FR4JXOwXqVQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/08/05/3/1/c/1/1691173062137_300.jpg"
      },
      {
        "key": "bZD1VVSYpOpS",
        "title": "Do For Love",
        "artists": [
          "B Ray",
          "AMEE"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui995/DoForLove-AMeeBRay-6221980.mp3?st=Y9EMMFxfpyHJuam2GW1meg&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2020/02/11/d/4/5/a/1581406608326_300.jpg"
      },
      {
        "key": "H1HnswFaeEkP",
        "title": "Mr Say Đắm",
        "artists": [
          "1DEE"
        ],
        "duration": 191,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1003/MrSayDam-1DEE-6651985.mp3?st=9Pfv4hC1FOJqmdVNxSBOiQ&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/09/21/9/4/2/4/1600675444626_300.jpg"
      },
      {
        "key": "0vDM6esY9Uem",
        "title": "I Luv U Chucamo",
        "artists": [
          "Hino",
          "Titie",
          "Daduc"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2022/ILuvYouChucamo-HinoTitieDaduc-7486544.mp3?st=OOdP_u1_9cv1ita26SeXFQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2022/06/15/f/f/d/8/1655287454354_300.jpg"
      },
      {
        "key": "cnOYrRTVw5xV",
        "title": "một người như thế",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "WEAN",
          "Pháp Kiều",
          "CoolKid",
          "HURRYKNG"
        ],
        "duration": 274,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/be/66/hjs588w69u.mp3?st=Veo84k9qbirBythJ4Wxyzg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "angpyBCuxkfu",
        "title": "MRT (feat. Xuân Định K.Y, buitruonglinh, CAPTAIN BOY & HYO)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Xuân Định K.Y",
          "buitruonglinh",
          "CAPTAIN BOY",
          "HYO"
        ],
        "duration": 331,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/27/2b/lrt1fwvb5z.mp3?st=2zSeobVsVrgp3tOiCmg1Ng&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "uMTU7xlx3BOG",
        "title": "TIỂU THUYẾT TÌNH YÊU 2026",
        "artists": [
          "Freaky",
          "Hành Or",
          "Pinny",
          "Hổ"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/71/69/bf7i70bbd1.mp3?st=BODsVaQkzHywkeGYkZvBTQ&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/07/15/c/c/9/8/1784098925534_300.jpg"
      },
      {
        "key": "cOztSq7WhQmT",
        "title": "MẤT LA BÀN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Pháp Kiều",
          "Thể Thiên",
          "Đặng Hồng Hải",
          "VƯƠNG BÌNH",
          "TorySax"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/34/77/kcw3xondxp.mp3?st=z5dL4mGc4LOVXXVbp1LK_g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "tvDTOCZAUcvb",
        "title": "CÓ GÌ ĐÂU MÀ CAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CAPTAIN BOY",
          "CoolKid",
          "IVAN",
          "Xuân Định K.Y",
          "leonsash"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/6f/12/smvquq0n4q.mp3?st=XSt7V9eDKhXV_gwvdJMHug&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "hcIGyvMliDh9",
        "title": "GENTLEMAN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "KIMLONG",
          "HURRYKNG",
          "Jaysonlei",
          "DILLAN",
          "Kobe Thuy Trio",
          "Pierre Renaud",
          "Misha Krasnopolsky"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/5d/c8/jqmgnktdb9.mp3?st=BNeXZgyWLH0Sj7aS2cJxMw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "K5sM5HjDRSGk",
        "title": "IDNAT (IM ĐỢI NGƯỜI ANH THƯƠNG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Wren Evans",
          "IVAN",
          "CAPTAIN BOY",
          "Thể Thiên"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/3a/9pr3er43fk.mp3?st=Bx8YihX9FFeLLZNITVlcNQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "N4mj3v5s9vg0",
        "title": "XOAY VÒNG",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "HURRYKNG",
          "CONGB",
          "JSOL",
          "VƯƠNG BÌNH",
          "KADO (Việt Nam)",
          "Reeze",
          "Hoa Xuân Đức"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e8/1a/5nymfjts9z.mp3?st=ejwpt4wGErIUHkyG-JjIOg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "8midsCPVi5RD",
        "title": "BAD NIGHT",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "Đặng Hồng Hải",
          "Ali Hoàng Dương"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e4/b7/h8l93x8mtn.mp3?st=r7_KCT7MQrIktMzmiQjViA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "VtFikTfhGn51",
        "title": "TOGETHER WE SHINE",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "JSOL",
          "buitruonglinh",
          "Sơn.K",
          "CONGB",
          "VƯƠNG BÌNH",
          "Đặng Hồng Hải",
          "IVAN",
          "HURRYKNG",
          "Song Luân",
          "CODYNAMVO",
          "CoolKid",
          "Jaysonlei",
          "HYO",
          "Thể Thiên",
          "Wren Evans",
          "KIMLONG",
          "CAPTAIN BOY",
          "WEAN",
          "Xuân Định K.Y",
          "Quang Hùng MasterD",
          "DILLAN",
          "Ali Hoàng Dương"
        ],
        "duration": 316,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ed/14/o66j2p71a9.mp3?st=J9yhVRCcr4HCSLyHXwhchQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/h/8/e/9/1783310563751_300.jpg"
      },
      {
        "key": "Av1DAF4io4FO",
        "title": "ilovesieuthi",
        "artists": [
          "GiGi Hương Giang",
          "OSAD"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/b6/95/bru26t4z3l.mp3?st=sBRcwAymZSfmH-EPrFdrvw&e=1794577140&a=0&p=0&r=837f31afded567a2aa3b777a80fff978",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782474293780_300.jpg"
      },
      {
        "key": "3E8MqjSiYqgC",
        "title": "Sóc Sơn, Cầu Giấy, Hai Bà",
        "artists": [
          "Xonic",
          "Danh Chính"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/47/44/hso3ju7i9l.mp3?st=K9qmeJv5SmeyApL_7UiFFw&e=1794662790&a=0&p=0&r=257a726360a7397b6e2872728c9ab189",
        "image": "https://image-cdn.nct.vn/song/2026/06/23/a/e/1/9/1782209986373_300.jpg"
      },
      {
        "key": "kMSklxsOL3yq",
        "title": "Ca Đêm",
        "artists": [
          "yb.rookie"
        ],
        "duration": 142,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CaDem-ybrookie-42091173.mp3?st=vy5SiAQIpbVKd62W3LkdMQ&e=1794662784&a=0&p=0&r=c5d3646fed90d795ddc46bbf0447fc01",
        "image": "https://image-cdn.nct.vn/song/2026/06/08/4/3/3/3/1780903761517_300.jpg"
      },
      {
        "key": "nWAVb8CzvLEH",
        "title": "Đêm Trăng Xa Nhớ",
        "artists": [
          "Đoàn Thúy Trang",
          "Double2T"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DemTrangXaNho-DoanThuyTrangDouble2T-41673271.mp3?st=dtjCXnFUHZJgS4Vl6BQOlw&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/05/08/b/4/d/d/1778239434208_300.jpg"
      },
      {
        "key": "xoKLwsfto7Ug",
        "title": "Lên Rừng Xuống Biển",
        "artists": [
          "Đoàn Thúy Trang",
          "Phúc Du"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LenRungXuongBien1-DoanThuyTrangPhucDu-41621654.mp3?st=UoNAMvIUeH18amqdvNKHRQ&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/05/05/9/1/6/8/1777960285801_300.jpg"
      },
      {
        "key": "IEyBi4PqUVZU",
        "title": "ĐÔI KHI",
        "artists": [
          "DANMY"
        ],
        "duration": 143,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DOIKHI-DANMY-40953885.mp3?st=cB-HZzFxxELzdIvWei9bHA&e=1794662789&a=0&p=0&r=8904b60250eec3f1944fc805f7635349",
        "image": "https://image-cdn.nct.vn/song/2026/03/17/1/7/6/1/1773721907874_300.jpg"
      },
      {
        "key": "dNS7iGz7jBau",
        "title": "FOREVER SAY HI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 297,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/df/a9/tikrzo4ebe.mp3?st=JFV3LJaPwNE1I1jhzP0ESQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "cR5LoawvLAr5",
        "title": "ALL EYES ON US (REMIX)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/29/a4/sclk5c7ll0.mp3?st=t8mRWnBieVezcWmBtdqTzw&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "Efw2lMBCOzjh",
        "title": "AI YÊU ANH NHẤT",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Negav",
          "VƯƠNG BÌNH",
          "GILL"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/7a/43/7tlgsqnj2e.mp3?st=fV6FPiFiS75xpmsgqvBPSw&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "bwf9pzlWniSY",
        "title": "ĐOÁN XEM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "buitruonglinh",
          "Ngô Kiến Huy",
          "Hải Nam",
          "OgeNus"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3d/2b/9rwyk5xkve.mp3?st=6NgJYL1H3INtlTN46xPAfA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "0lREz3XxS8Bn",
        "title": "NGẤT NGÂY CON GÀ TÂY",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Sơn.K",
          "BigDaddy",
          "CONGB",
          "Mason Nguyen"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/45/78/u8llpfnc5e.mp3?st=nywvfl_MxzOZw1IguWT3MA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "5rMDcdAoKzAZ",
        "title": "Nhạc Tình",
        "artists": [
          "Văn Mai Hương",
          "HURRYKNG"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NhacTinh-VanMaiHuongHURRYKNG-39474248.mp3?st=F_y3eoj7PgCx3AYplGFM7w&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2025/11/20/b/9/6/4/1763613726416_300.jpg"
      },
      {
        "key": "jQjwLvlhKazj",
        "title": "CHỜ ANH VỀ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "AMEE"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8d/ce/il05jk7ntx.mp3?st=MnO8fLakqN8ABP_6NXLo4A&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "gRELySVNr5Cq",
        "title": "TIỆC VUI CÓ BẠN HIỀN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy"
        ],
        "duration": 193,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/11/81/271msxh31z.mp3?st=CHkBgPZ6vbFmH2WuhzHXNw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "to8MKiPWZmr8",
        "title": "VẠN LÝ ĐỘC HÀNH",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/56/84/jk94z6tdpe.mp3?st=-mxwm73UIFQImAi8LChRlQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/01/4/9/s/9/1764562044103_300.jpg"
      },
      {
        "key": "41ZveS20621N",
        "title": "NỠ LÒNG ĐỒNG Ý",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 289,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/de/da/jg8tzysxzf.mp3?st=37cL1jgyPcH558piTdQSyg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/24/x/s/k/Q/1763957213536_300.jpg"
      },
      {
        "key": "ljxRTVWmdNfT",
        "title": "CŨNG MAY LÀ Ế",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/98/f0/z0qdlvettt.mp3?st=ZS_x9AjK-SxNTLqSdJxj7A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "J5xOEbsDPlCR",
        "title": "KẺ HAI LỜI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "buitruonglinh",
          "BigDaddy",
          "Phúc Du",
          "Đỗ Nam Sơn",
          "VƯƠNG BÌNH"
        ],
        "duration": 249,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/5d/50/gsebtxqf64.mp3?st=0eG6LefnggB1SF9oWOhI7A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "0oJUVaYng4pQ",
        "title": "ĐÊM GIÁNG SINH MÙA HẠ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "buitruonglinh",
          "BigDaddy",
          "Phúc Du",
          "Đỗ Nam Sơn",
          "VƯƠNG BÌNH"
        ],
        "duration": 327,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/a7/04/ngioplo8s4.mp3?st=DdjeAyq3Q2i1cUFbrNT0Kg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "S6p5KPsolGCm",
        "title": "TO YOUR EX",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "Hải Nam",
          "Tez",
          "GILL",
          "Jey B",
          "Orange"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/34/60/eolexdtmr2.mp3?st=U6BWzFX8DrTQBQWUC3UxPw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/11/Z/c/C/s/1762836848452_300.jpg"
      },
      {
        "key": "vdXhGFEWSIMh",
        "title": "ĐOẠN KỊCH CÂM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "CONGB",
          "Negav",
          "B Ray",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/f4/eb/5yhdkqr2nz.mp3?st=FadsrrYOt47Uwhxcm73Igg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "7UwInkWOWovV",
        "title": "HƠN LÀ BẠN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Ngô Kiến Huy",
          "Vũ Cát Tường",
          "Karik",
          "VƯƠNG BÌNH",
          "Sơn.K",
          "MIN"
        ],
        "duration": 227,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/8d/9e/gury2oy033.mp3?st=KQ4IxuqlIMir4biIbm_Nng&e=1794662763&a=0&p=0&r=25455659e81a80b06f2ad96e5e4a6aae",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "IldLsTe0uzYT",
        "title": "EM ĐÃ CHỜ ANH BAO LÂU",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Phúc Du",
          "RIO",
          "OgeNus",
          "Bùi Duy Ngọc",
          "Otis",
          "52Hz"
        ],
        "duration": 317,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/ff/16/edsn51cg56.mp3?st=gVK-z1zO30MaphnvcY6hiQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "bCYpIG17s0r0",
        "title": "ĐÃ TỪNG",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "Ngô Kiến Huy",
          "Bùi Duy Ngọc"
        ],
        "duration": 281,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/91/91/z0uer2cr9y.mp3?st=0huibFtp_r_tyjU51KlYmw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/20/Q/r/z/y/1760931740400_300.jpg"
      },
      {
        "key": "UaLfd0LhLCLc",
        "title": "THOÁT RA KHỎI EM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "RIO",
          "Phúc Du",
          "Phạm Đình Thái Ngân",
          "Jey B"
        ],
        "duration": 257,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/d6/9a/nlzuiw9raw.mp3?st=gWQVbjtK35d8dnQxYXrzgA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/20/Q/r/z/y/1760931740400_300.jpg"
      },
      {
        "key": "29TbU53HhESu",
        "title": "3 CHÌM 7 NỔI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "BigDaddy",
          "Jaysonlei",
          "OgeNus"
        ],
        "duration": 245,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/ec/64/arw7wbzvpt.mp3?st=4TClteQ1gGN1Bc0361Kp3A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/13/G/i/t/4/1760329180626_300.jpg"
      },
      {
        "key": "x5v1Tk2Ubvx0",
        "title": "Gọi Cháy Máy",
        "artists": [
          "Kay Trần"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GoiChayMay-KayTran-38692107.mp3?st=gxGzZUrmemZRnrpBwvwPKw&e=1794662797&a=0&p=0&r=3b2fa6f5a7b7838a9b591ef761b92eb2",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758623679353_300.jpg"
      },
      {
        "key": "Z8vq9PRQpd9A",
        "title": "THIÊU THÂN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Khoi Vu",
          "B Ray",
          "Ryn Lee",
          "Phạm Đình Thái Ngân",
          "Bùi Duy Ngọc"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/dc/68/vyubsz8bdy.mp3?st=n89w5Vb6Q8kI8dgWz6eU5A&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/09/29/o/W/i/k/1759119226418_300.jpg"
      },
      {
        "key": "OO3SZc0RTLlf",
        "title": "NGƯỜI YÊU CHƯA SINH RA",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "OgeNus",
          "BigDaddy",
          "Phúc Du",
          "Hustlang Robber",
          "DILLAN"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/29/cf/gowttcm4am.mp3?st=IRlOHt6jxoIFeXBhl4B1kw&e=1794662785&a=0&p=0&r=8b20f184bdf8bd7c11ad9e8b1320a06d",
        "image": "https://image-cdn.nct.vn/song/2025/09/29/o/W/i/k/1759119226418_300.jpg"
      },
      {
        "key": "kk5K7brQLHqd",
        "title": "ĐỘC NHẤT VÔ NHỊ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/05/da/8xr7arqlt4.mp3?st=jNrpDQK7m5CcqPF9bPxsTQ&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/09/22/8/2/H/n/1758513735386_300.jpg"
      },
      {
        "key": "0xfmXrPXLLqm",
        "title": "LAMMOM",
        "artists": [
          "LAMOON",
          "JustaTee"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LAMMOM-LAMOONJustaTee-38289124.mp3?st=Ry7dy3GvGlqoGXZ8oVMdpw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373711209_300.jpg"
      },
      {
        "key": "HWTBZYmwjnb0",
        "title": "CÔ ẤY KHÔNG YÊU ANH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bảo Anh",
          "Phúc Du"
        ],
        "duration": 247,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/b2/a6/5jal81f6mx.mp3?st=FUNSnnIPYQHtNXcHbDXSlg&e=1794662768&a=0&p=0&r=903a4ca27bf6fac7a778b9967fadf1f3",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/X/R/l/a/1755557789096_300.jpg"
      },
      {
        "key": "dfTPZswp95u6",
        "title": "Falling With You",
        "artists": [
          "Quân A.P",
          "Pháp Kiều"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/FallingWithYou-QuanAPPhapKieu-37862204.mp3?st=q87gDRv8_vcVEDVfmOlcvA&e=1794577142&a=0&p=0&r=be238e5d6ae8b1a709c3a5225c958d87",
        "image": "https://image-cdn.nct.vn/song/2025/07/24/f/c/3/e/1753343755988_300.jpg"
      },
      {
        "key": "GwfNko87wkVK",
        "title": "Đến rồi lại đi",
        "artists": [
          "Rocky CDE"
        ],
        "duration": 101,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DenRoiLaiDi-RockyCDE-37484530.mp3?st=eh_4dkQm_HfB7Benb5RESw&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617314154_300.jpg"
      },
      {
        "key": "TSLJanQTQU34",
        "title": "Cơn Gió Tầm Thường",
        "artists": [
          "Rocky CDE",
          "Young CD"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ConGioTamThuong-RockyCDEYoungCD-37484527.mp3?st=0vJ22GT60SEDe6mx2bYRYQ&e=1794662787&a=0&p=0&r=f8ac4d5d7d1ab0c261970878a1bfbbfc",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617254316_300.jpg"
      },
      {
        "key": "hL81ZyZtw3XC",
        "title": "Nói Cho Anh Nghe",
        "artists": [
          "Rocky CDE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NoiChoAnhNghe-RockyCDE-37484532.mp3?st=EUfdfeGxHz4SxydnxJJ64Q&e=1794662789&a=0&p=0&r=79b604337913699472cf3e4c10c9722d",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617349056_300.jpg"
      },
      {
        "key": "FCcDp3PVdtTU",
        "title": "về cẩn thận",
        "artists": [
          "Willistic",
          "Lu"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/VeCanThan-WillisticLu-37164925.mp3?st=M54OIXenFrti8sJQhRYIpw&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2025/06/14/a/8/d/7/1749895020280_300.jpg"
      },
      {
        "key": "mOwYWbIFhG99",
        "title": "con số chủ đạo",
        "artists": [
          "Willistic"
        ],
        "duration": 148,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ConSoChuDao-Willistic-37164859.mp3?st=kv0FtLwxI4uxrw0nT0GLCw&e=1794662789&a=0&p=0&r=5f3d198043329a10ac014084b953bb9d",
        "image": "https://image-cdn.nct.vn/song/2025/06/14/a/8/d/7/1749892330206_300.jpg"
      },
      {
        "key": "8KGCPjMg2pC5",
        "title": "Nghĩ Nhiều",
        "artists": [
          "Hành Or",
          "Freaky"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NghiNhieu-HanhOrFreaky-36974541.mp3?st=4nS3tYf33NU2rcunxESdTA&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2025/05/21/0/8/a/b/1747816065241_300.jpg"
      },
      {
        "key": "zdYpHulgCxmT",
        "title": "Speech",
        "artists": [
          "Hành Or",
          "Hai Cơ"
        ],
        "duration": 194,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/Speech-HanhOrHaiCo-36974468.mp3?st=iGyDhiQuDDEgkPJ_xWdh6w&e=1794662790&a=0&p=0&r=257a726360a7397b6e2872728c9ab189",
        "image": "https://image-cdn.nct.vn/song/2025/05/21/0/8/a/b/1747815365407_300.jpg"
      },
      {
        "key": "QuQ5Abpdfad6",
        "title": "Đừng Phiền Anh (feat. Pháp Kiều)",
        "artists": [
          "Ali Hoàng Dương",
          "Pháp Kiều"
        ],
        "duration": 230,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DungPhienAnhfeatPhapKieu-AliHoangDuongPhapKieu-36947727.mp3?st=EqK7lwof2ttoQKhhuySK-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/19/3/3/a/8/1747628343192_300.jpg"
      },
      {
        "key": "rqjHGxmTsles",
        "title": "12H",
        "artists": [
          "EREN",
          "prettyXIX"
        ],
        "duration": 156,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/12H-ERENVietNamprettyXIX-36807479.mp3?st=Dd3pDR5-7dV-MdPwsenb-Q&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746616074112_300.jpg"
      },
      {
        "key": "rxGSpLy5Z6Ln",
        "title": "GIỚI HẠN",
        "artists": [
          "EREN",
          "Bbynascar"
        ],
        "duration": 162,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/GIOIHAN-ERENVietNamBbynascar-36807408.mp3?st=o1hj4AWCY4uD9Wu0aGk8Cw&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615934225_300.jpg"
      },
      {
        "key": "P2EqP2qzJ9CT",
        "title": "BÊN ANH",
        "artists": [
          "EREN",
          "Lil Liem"
        ],
        "duration": 137,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BENANH-ERENVietNamLilLiem-36807375.mp3?st=XMNh4S4QSGT9nGg51QdAVA&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615861231_300.jpg"
      },
      {
        "key": "4ndFajzrB9Zi",
        "title": "QUAY VỀ",
        "artists": [
          "EREN",
          "Bbynascar",
          "Taki"
        ],
        "duration": 183,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/QUAYVE-ERENVietNamBbynascarTakiVietNam-36807357.mp3?st=cGJiGMokBi2aKSox2YUiIQ&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615797703_300.jpg"
      },
      {
        "key": "1ZppsSJUMFVb",
        "title": "Ba Giờ Đêm",
        "artists": [
          "ICY RIX",
          "ICY TENO"
        ],
        "duration": 158,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BaGioDem-ICYRIXICYTENO-36583171.mp3?st=2vxmcADM4ZydbNlKG_aUvg&e=1794662784&a=0&p=0&r=c5d3646fed90d795ddc46bbf0447fc01",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744796158651_300.jpg"
      },
      {
        "key": "wLxo8yLwV7zO",
        "title": "Tình Yêu An Toàn",
        "artists": [
          "ICY RIX",
          "ICY TENO"
        ],
        "duration": 186,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TinhYeuAnToan-ICYRIXICYTENO-36583052.mp3?st=2I4cPgUPrgAJFStG1rki_g&e=1794662785&a=0&p=0&r=6e4bec2ec9e223f79139c198bad378ab",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744795717023_300.jpg"
      },
      {
        "key": "wQOz11sdcCgv",
        "title": "Dòng Thời Gian",
        "artists": [
          "LVK",
          "Bio S.A.P"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DongThoiGian-LVKBioSAP-36582818.mp3?st=HoiZVfbxf0uefMk6xfmp-A&e=1794662790&a=0&p=0&r=3c064ea3ecd84940df67cff8b757e746",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744792482826_300.jpg"
      },
      {
        "key": "0Mw9cNKA1UGu",
        "title": "Lối Đi",
        "artists": [
          "Wheelie"
        ],
        "duration": 124,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/LoiDi-WheelieTre-35714118.mp3?st=9HFzkgB2Bf5jlv_JP6iQfw&e=1794662789&a=0&p=0&r=d6a7a07f4d7b025201927c2a599fdd59",
        "image": "https://image-cdn.nct.vn/song/2025/02/28/8/7/e/b/1740746497735_300.jpg"
      },
      {
        "key": "6QOTocKmm9Hk",
        "title": "SEE U",
        "artists": [
          "EREN",
          "SIXTYUPTOWN"
        ],
        "duration": 248,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/SEEU-ERENVietNamSIXTYUPTOWN-35710038.mp3?st=nTElR2UOhdBx8c5vMVWEfw&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/02/28/8/7/e/b/1740731675346_300.jpg"
      },
      {
        "key": "2BDP2Fwvnr5s",
        "title": "Em (Rap Version)",
        "artists": [
          "#SSdaRealest",
          "Thế Hùng Lương",
          "Tr.M"
        ],
        "duration": 269,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/EmRapVersion-SSdaRealestTheHungLuongTrM-35431945.mp3?st=eqE7VTAz3WL_jja3uIgoog&e=1794662782&a=0&p=0&r=f3e405c0bac8695a9856666d0c314ea6",
        "image": "https://image-cdn.nct.vn/song/2025/02/13/5/f/e/3/1739454520123_300.jpg"
      },
      {
        "key": "z4wyJlGPe0ey",
        "title": "Papurapapa (Tương Tư) (feat. Minsicko)",
        "artists": [
          "th?o",
          "Minsicko"
        ],
        "duration": 227,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/PapurapapaTuongTufeatMinsicko-thoMinsicko-35427528.mp3?st=GPPEc8o5tFW_35oyRGQf9w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/02/13/5/f/e/3/1739423113428_300.jpg"
      },
      {
        "key": "RMdOin9lmLcd",
        "title": "THIGIO",
        "artists": [
          "Sickflow",
          "INC 3Fe",
          "EREN",
          "BAN"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/THIGIO-INCSickVietNamINC3FeVietNamERENVietNamBANVietNam-35389462.mp3?st=H3HpLpeurc23QR40pQp1kA&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/02/11/1/4/d/a/1739253256559_300.jpg"
      },
      {
        "key": "Z6t240GdiLqc",
        "title": "Trước Khi Em Đến",
        "artists": [
          "Lửa",
          "Đào Duy Quý"
        ],
        "duration": 279,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TruocKhiEmDen-LuaDaoDuyQuy-35025487.mp3?st=rzYnS6hAJD5hKl3XQnyBAg&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2025/01/10/3/6/6/d/1736503619680_300.jpg"
      },
      {
        "key": "xakV6eQEFYK6",
        "title": "Một Bài Hát Không Vui Mấy (Rap Version) (The Recap)",
        "artists": [
          "T.R.I",
          "Dangrangto"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/MotBaiHatKhongVuiMayRapVersionTheRecap-TRIDangrangto-35051371.mp3?st=SsIjaLXuv1xNGm_yWPxhxw&e=1794662782&a=0&p=0&r=f3e405c0bac8695a9856666d0c314ea6",
        "image": "https://image-cdn.nct.vn/song/2025/01/13/f/f/d/6/1736746606807_300.jpg"
      },
      {
        "key": "PdrgADfo5USd",
        "title": "Người thật việc thật",
        "artists": [
          "Hổ",
          "Droppy"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NguoiThatViecThat-HoDroppy-17132057.mp3?st=T-k5l93Rxsy4cmvjOIQldQ&e=1794662788&a=0&p=0&r=01a62623bb284f75db1f158cd821387d",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573662027_300.jpg"
      },
      {
        "key": "Jk0vLQpKwi2h",
        "title": "Mang Về",
        "artists": [
          "Hổ",
          "Droppy",
          "Rich Choi",
          "Rocky CDE"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/MangVe-HoDroppyRichChoiRockyCDE-17132041.mp3?st=XV6SdbCXcgWheIyryfomSQ&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573585614_300.jpg"
      },
      {
        "key": "PuW8We0LUVkf",
        "title": "Đôi khi",
        "artists": [
          "Hổ",
          "Droppy"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DoiKhi-HoDroppy-17131939.mp3?st=Kx3REQGunZGccNXn0cASbA&e=1794662789&a=0&p=0&r=8904b60250eec3f1944fc805f7635349",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573135518_300.jpg"
      },
      {
        "key": "C2OnyO3foaLZ",
        "title": "KISS ME",
        "artists": [
          "EREN",
          "Bbynascar",
          "VCC Left Hand"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/KISSME-ERENVietNamBbynascarVCCLeftHand-17059205.mp3?st=zleMRa_UOZv0bE8K-B0cdQ&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2024/12/19/1/f/1/d/1734593834817_300.jpg"
      },
      {
        "key": "KooE2FMOwbn3",
        "title": "Khát Vọng Là Người Việt",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Đức Phúc",
          "ERIK",
          "Anh Tú Atus",
          "Anh Tú",
          "Phạm Đình Thái Ngân",
          "Ali Hoàng Dương",
          "Phạm Anh Duy",
          "CAPTAIN BOY",
          "Quân A.P",
          "Dương Domic"
        ],
        "duration": 268,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio289/KhatVongLaNguoiVietFeatDucPhucErikAnhTuAtusAnhTuPhamDinhThaiNganAliHoangDuongPhamAnhDuyCaptainQuanApDuongDomic-ANHTRAISAYHI-17046835.mp3?st=Sm1JuArVSIZ2_1jgAnIHsg&e=1794577141&a=0&p=0&r=86e17bfb254151ef61097b8ef3c5ceac",
        "image": "https://image-cdn.nct.vn/song/2024/12/18/8/2/9/3/1734532348780_300.jpg"
      },
      {
        "key": "KMbfokbx61ek",
        "title": "QUIT VẪN LIT",
        "artists": [
          "RAP VIỆT",
          "Nhật Hoàng",
          "Coldzy",
          "V#",
          "ICY FAMOU$",
          "Willistic",
          "LOWER"
        ],
        "duration": 382,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio289/QuitVanLitFeatNhatHoangColdzyVIcyFamouWillisticLower-RAPVIET-17046839.mp3?st=9XI6qRlAtrYVVGbYx9oLbg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/18/8/2/9/3/1734532353151_300.jpg"
      },
      {
        "key": "HhTZjl9x7wc2",
        "title": "NÓI LÀ LÀM",
        "artists": [
          "RAP VIỆT",
          "Karik",
          "DANMY",
          "Mason Nguyen"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/NoiLaLamFeatKarikDanmyMasonNguyen-RAPVIET-17017659.mp3?st=cxxnXIgfmN7DKNXa94Rv9Q&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "JA1ckllMIXdR",
        "title": "ANH TRAI HIP HOP",
        "artists": [
          "RAP VIỆT",
          "B Ray",
          "Hustlang Robber",
          "GILL"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/AnhTraiHipHopFeatBRayHustlangRobberGill-RAPVIET-17017658.mp3?st=nkgyQWTtrNkcuNZAnfOzeQ&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "WQUuToCAoX3j",
        "title": "SĂN",
        "artists": [
          "RAP VIỆT",
          "Suboi",
          "Saabirose"
        ],
        "duration": 247,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/SanFeatSuboiSaabirose-RAPVIET-17017657.mp3?st=4aC73Hfmgt8trAW2YfRoZg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "ptA9MfYrULQa",
        "title": "ALL MY LIFE",
        "artists": [
          "RAP VIỆT",
          "Thai VG",
          "MANBO",
          "Lâm Bảo Ngọc"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/AllMyLifeFeatThaiVgManboLamBaoNgoc-RAPVIET-17017656.mp3?st=uwLoN7BylMeonxsgDE4Xeg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "jKLVjG2Aynhy",
        "title": "CU CON",
        "artists": [
          "RAP VIỆT",
          "JustaTee",
          "CoolKid"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/CuConFeatJustateeCoolkid-RAPVIET-17017655.mp3?st=PyQsAdbtalWuaGFRWHtiIg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "pmQn3ow5zzIS",
        "title": "KIỂU NÓ PHẢI THẾ",
        "artists": [
          "RAP VIỆT",
          "BigDaddy",
          "7dnight"
        ],
        "duration": 218,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/KieuNoPhaiTheFeatBigdaddy7dnight-RAPVIET-17017654.mp3?st=x39CJCSJ4TXiaL6snfGSDw&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "nHigLNMdy8H1",
        "title": "CHỜ MỘT NGƯỜI",
        "artists": [
          "RAP VIỆT",
          "GILL",
          "CAPTAIN BOY"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NCTSong/2412/34/cc/avr6jwoq6l.mp3?st=vMnuhEQz_JzWdwf6gh4e9w&e=1794662764&a=0&p=0&r=bec13978d2f826b037fc5399e4ef619f",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "IQeZPkvw0YgV",
        "title": "HIGH TOWN",
        "artists": [
          "RAP VIỆT",
          "DANMY"
        ],
        "duration": 200,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HighTownFeatDanmy-RAPVIET-16938785.mp3?st=aVSAeZLMmLVt8bYVMHGcFw&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "CyLKD1v4vbsG",
        "title": "HUSTLANG ALL DAY",
        "artists": [
          "RAP VIỆT",
          "Hustlang Robber"
        ],
        "duration": 271,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HustlangOnDayFeatHustlangRobber-RAPVIET-16938782.mp3?st=pRGhfFxfQ3v2NSoSbq6_eA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "3fhDTWJUR5W5",
        "title": "SAO",
        "artists": [
          "RAP VIỆT",
          "Saabirose"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/SaoFeatSaabirose-RAPVIET-16938783.mp3?st=Yz8vqk6dHG4jQHFXjPp8rA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "GURULCJ0gwqE",
        "title": "TRÁCH NHIỆM",
        "artists": [
          "RAP VIỆT",
          "MANBO",
          "Phạm Anh Duy"
        ],
        "duration": 212,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/TrachNhiemFeatManboPhamAnhDuy-RAPVIET-16938781.mp3?st=SG0GdSZXH_9S9vWrcCJGHA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "nO36IF5UuseB",
        "title": "HƠI BỊ NGHỆ",
        "artists": [
          "RAP VIỆT",
          "7dnight"
        ],
        "duration": 181,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HoiBiNgheFeat7dnight-RAPVIET-16938779.mp3?st=gB2cMMv6A2H9gkDbG_Vu6g&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "jpT6LXn2vpc5",
        "title": "IDOL HÀN QUỐC",
        "artists": [
          "RAP VIỆT",
          "CoolKid"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/IdolHanQuocFeatCoolkid-RAPVIET-16938778.mp3?st=cZjHFgSiEis-0VsQMrCZlQ&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      }
    ]
  },
  {
    "id": "playlist-party-dance-remix",
    "name": "🔥 BXH Remix, EDM & Party Quẩy Hết Mình",
    "description": "Bảng xếp hạng 100 bản Remix Việt, EDM Festival, Dance & Vinahouse tiết tấu mạnh, khuấy động không khí vui vẻ suốt cả ngày. Tuyệt đối không chứa nhạc buồn hay lofi.",
    "createdAt": "2026-12-14T12:40:17.535Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "FY0A6ONtGfXn",
        "title": "Chạy Khỏi Thế Giới Này (Cukak Remix)",
        "artists": [
          "Da LAB",
          "Phương Ly"
        ],
        "duration": 294,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2023/ChayKhoiTheGioiNayCukakRemix-DaLABPhuongLy-7583822.mp3?st=f2gvYkLF2OQhXUyIjL1jzw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2022/07/06/5/e/b/8/1657077703565_300.jpg"
      },
      {
        "key": "iBZzLiPGcKPo",
        "title": "Ngây Thơ (Phong Max Remix)",
        "artists": [
          "Tăng Duy Tân"
        ],
        "duration": 268,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1004/NgayThoPhongMaxRemix-TangDuyTan-6689614.mp3?st=Iaf3kOvZXIoFe_Ktgv4f5A&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/09/29/a/a/f/c/1601351809763_300.jpg"
      },
      {
        "key": "Mrg5s5IfnvUx",
        "title": "Lời Đường Mật (Remix)",
        "artists": [
          "Lyly",
          "HIEUTHUHAI"
        ],
        "duration": 276,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1008/LoiDuongMatRemix-LylyHIEUTHUHAI-6859730.mp3?st=7GVEWp5vB0ZW8AuWDhmfgg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/03/6/a/a/3/1606987904645_300.jpg"
      },
      {
        "key": "Y8QG9DPHDL8Q",
        "title": "Gác Lại Âu Lo (Zang Remix)",
        "artists": [
          "Da LAB",
          "Miu Lê"
        ],
        "duration": 303,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1025/GacLaiAuLoZangRemix-DaLABMiuLemZang-7128522.mp3?st=8bClYwTlYqQoqj0t8bZ2hg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2022/01/24/9/2/a/5/1642993669063_300.jpg"
      },
      {
        "key": "BH6deqdygD7W",
        "title": "CILU (Cukak Remix)",
        "artists": [
          "JGKiD",
          "MPaKK"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1009/CiluCukakRemix-JGKiDDaLABMPaKKDaLAB-6892644.mp3?st=gYK27grx45pZ91rSF0VFng&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/21/3/6/0/f/1608520166336_300.jpg"
      },
      {
        "key": "KMJzsE6qOb08",
        "title": "Baby I'm Good (Jsdrmns Remix)",
        "artists": [
          "Kim Chi Sun",
          "Jsdrmns"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui999/BabyImGoodJsdrmnsRemix-KimChiSunJsdrmns-6287534.mp3?st=7z1W1QDaNo4swIQi0tBM5A&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/05/29/a/7/1/5/1590735656391_300.jpg"
      },
      {
        "key": "NS7ZYnoMCMYJ",
        "title": "Ngọt (Heineken Remix)",
        "artists": [
          "Quang Minh",
          "Hugo"
        ],
        "duration": 319,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1014/NgotHeinekenRemix-QuangMinhHugoVietNam-7006286.mp3?st=Qsq6O1P6pQJKn1PQJQIVYA&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2021/04/19/d/1/f/1/1618785328232_300.jpg"
      },
      {
        "key": "22uCRf2qIOLP",
        "title": "Đánh Thức Giấc Mơ (Remix Version)",
        "artists": [
          "Hàn Trương",
          "JungLy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1000/DanhThucGiacMoRemixVersion-HanTruongJungLy-6317034.mp3?st=9_vtcHX1rx8YNp7eWi_d2Q&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/06/30/1/1/b/4/1593510048621_300.jpg"
      },
      {
        "key": "UAXoY85t8dIP",
        "title": "Tiểu Thuyết Tình Yêu 2026 (Eopixi Remix)",
        "artists": [
          "Freaky",
          "Hành Or",
          "Pinny",
          "Eopixi"
        ],
        "duration": 284,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2609/ae/9e/yp7531jjah.mp3?st=2u4n7LuBChuxkyQ4SkMN9g&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/09/07/a/d/d/5/1788775402227_300.jpg"
      },
      {
        "key": "XVytLuB4Xs2D",
        "title": "Đến Đây Thôi",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3a/11/z2qrw45fjt.mp3?st=HxmBt6pi5VtaJdt5njcyMg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926935987_300.jpg"
      },
      {
        "key": "qiOTLNBzzLmd",
        "title": "Đợi Bàn",
        "artists": [
          "Xuân Nghi",
          "Phạm Quỳnh Anh",
          "Ngọc Thanh Tâm",
          "Kiều Anh",
          "Hoàng Yến Chibi"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/e8/wc9d5d9z3d.mp3?st=rQUJfu9U3mTnsjtYVE_How&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926951399_300.jpg"
      },
      {
        "key": "9JZCXfCOfx5c",
        "title": "I'm Not OK",
        "artists": [
          "Xuân Nghi",
          "CHARLES."
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/2a/37/u3sphyexaj.mp3?st=WLmko1rVf6x0oxl9NbYXDg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/09/2/b/3/d/1783570767132_300.jpg"
      },
      {
        "key": "Z0nggETbKCn5",
        "title": "Rơi Vào Tình Yêu",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 152,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/17/5c/mmfzov2h5k.mp3?st=sa9DvbNfkkvvCPQ2fSGnnQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/03/I/P/r/Z/1783055620241_300.jpg"
      },
      {
        "key": "lgynBDS55GM1",
        "title": "Ngay Và Luôn",
        "artists": [
          "UPRIZE"
        ],
        "duration": 167,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/09/bd/pj8zi54i8n.mp3?st=U4SbweWqYlonBoHpBdG9sQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/02/6/5/Q/e/1782963455858_300.jpg"
      },
      {
        "key": "fobqBN5fB9kU",
        "title": "Decision",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/12/36/ot7ygz5feo.mp3?st=2QEhklvwxetu0GbQ1n3u-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782457634138_300.jpg"
      },
      {
        "key": "oUgomAo3Hons",
        "title": "Rắc Rối",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Hồ Đông Quan"
        ],
        "duration": 144,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/dc/78/iho2uv28ks.mp3?st=fVLuq4HRsl_e3dpabRvmQA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/r/k/0/J/1783310063643_300.jpg"
      },
      {
        "key": "FIKoWdW3weZ8",
        "title": "UMBALA",
        "artists": [
          "UPRIZE"
        ],
        "duration": 210,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/6d/tkib15rfrl.mp3?st=andKKe4XbiGJW2TCY9GHtw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "RYmXZWIClYO9",
        "title": "crazy, stupid, love",
        "artists": [
          "UPRIZE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/21/fd/ifmra0gv7w.mp3?st=ICCuaf0lCL8PHghNf-R7-w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "Wrm63MgYSMY6",
        "title": "EXposure",
        "artists": [
          "UPRIZE"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/60/2c/fx28i9cah9.mp3?st=vA30tLUJBUE8OSkzSAXsdg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "hi6DYIJslIVH",
        "title": "Hỏa Tâm",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "34 Anh Tài"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/02/85/twryp4ekz8.mp3?st=9fFjhK8ifQnc0kzJXWj2WA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/24/1/e/I/E/1782278610880_300.jpg"
      },
      {
        "key": "ivE0J2fleWFM",
        "title": "chính là cảm giác này",
        "artists": [
          "UPRIZE"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/fb/3f/0uai2uay17.mp3?st=ZpZ5VwT73h_-BGnUPArjjw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/G/w/5/z/1778841786575_300.jpg"
      },
      {
        "key": "Y0McPjTTJYdQ",
        "title": "có lẽ",
        "artists": [
          "SWAN",
          "Minh Tốc & Lam"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/da/cb/jkidd4cu4o.mp3?st=PYWj3tYrYFdFmlolcYJ1Ww&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/22/H/k/R/9/1776849875552_300.jpg"
      },
      {
        "key": "nDmQ9wPk4jYK",
        "title": "Ngày Đẹp Trời Mà Em Không Tới",
        "artists": [
          "Hồ Đông Quan"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2603/48/1d/h6el36x39a.mp3?st=HcH1XYUhyeYPJYBG8akcGg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/07/U/X/a/y/1775570140795_300.jpg"
      },
      {
        "key": "mErSry4zLTp5",
        "title": "Girl Phố",
        "artists": [
          "Quỳnh Anh Shyn"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GirlPho-QuynhAnhShyn-41187002.mp3?st=XMDqcxlcrAtoF4scdGVHNg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/26/3/5/0/1/1774540795067_300.jpg"
      },
      {
        "key": "KdSEcV3YJ9lp",
        "title": "Bfriend (bé iu của anh)",
        "artists": [
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BfriendbeIuCuaAnh-HangssiAriestis-41056028.mp3?st=CaM_B7bav5Cr8YFGjrxXxA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/16/7/c/1/b/1773647940796_300.jpg"
      },
      {
        "key": "1eIkIbj0oyze",
        "title": "có lẽ",
        "artists": [
          "SWAN"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2605/e5/00/tn23xlw3c0.mp3?st=6sqAtT67qKeNqU0TUpJghQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/13/J/q/A/s/1773372891401_300.jpg"
      },
      {
        "key": "Z64ZfrCjszUF",
        "title": "Ta có nhau rồi",
        "artists": [
          "VDT",
          "Bảo Hân"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaCoNhauRoi-VDTBaoHan-40974762.mp3?st=RcPEP1dqbjdyMEwVnK9n4Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773044653248_300.jpg"
      },
      {
        "key": "jTS7xUvrqAX6",
        "title": "THUNDER",
        "artists": [
          "UPRIZE"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2602/31/c9/weiz7dlive.mp3?st=rJnkXwzZtpejGR6qw_AG7Q&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/27/P/F/S/F/1772187508325_300.jpg"
      },
      {
        "key": "VLAGE4PTnXZa",
        "title": "SI EM",
        "artists": [
          "Thanh Tú"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SIEM-ThanhTu-40641923.mp3?st=euQf-7vzC0iqTojyJPhO5A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/10/6/a/c/6/1770715705598_300.jpg"
      },
      {
        "key": "08DKRPTs9jKX",
        "title": "Giá Lúc Đó",
        "artists": [
          "Kiên Doãn"
        ],
        "duration": 133,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GiaLucDo-KienDoan-40460779.mp3?st=yM-Y9l8_0U8zXoFNbLyx4A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769683923973_300.jpg"
      },
      {
        "key": "Oe6uuDkWiBy6",
        "title": "Chỉ Là Cho Vui Mồm",
        "artists": [
          "Trungg I.U",
          "boum"
        ],
        "duration": 169,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChiLaChoVuiMom-TrunggIUboum-40451996.mp3?st=FUEOpdS4BNFiP82N0sSJyQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769659991189_300.jpg"
      },
      {
        "key": "gIJyaTpn1Nnm",
        "title": "TEMPLE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2601/55/10/uxc9n8qrna.mp3?st=aasWoZHnMSYolHJVhQimhw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/F/c/l/u/1767962670495_300.jpg"
      },
      {
        "key": "oKzPuAEgTz1h",
        "title": "Yêu Đi",
        "artists": [
          "Mabel",
          "ICY RIX"
        ],
        "duration": 147,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/YeuDi-MabelVietNamICYRIX-40062608.mp3?st=2icpt_0SeYuQ68N63PV9Rg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/7/1/7/6/1767948355542_300.jpg"
      },
      {
        "key": "bIuRf6GR9Nid",
        "title": "Tết Đong Đầy 5 (Remix)",
        "artists": [
          "KHOA",
          "Freaky"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TetDongDay5Remix-KHOATreFreaky-40087480.mp3?st=cg0G1nGubZ84-ffjtijH7w&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/01/12/4/d/5/5/1768213763086_300.jpg"
      },
      {
        "key": "w9GeolNHx1FR",
        "title": "VÀNG (Pom Pom remix)",
        "artists": [
          "Rich Choi",
          "Pom Pom"
        ],
        "duration": 351,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/VANGPomPomRemix-RichChoiPomPomVietNam-39996260.mp3?st=0UeSHJPr85iUxBWNTI0E9w&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2026/01/05/e/7/e/a/1767590077667_300.jpg"
      },
      {
        "key": "zsouw4byMWGx",
        "title": "Đan Vào Nhau Một Lát",
        "artists": [
          "(S)TRONG"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DanVaoNhauMotLat-STRONG-39948616.mp3?st=DFMyo5Zif0QuG4tydc8w2Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/29/2/a/9/8/1766991970392_300.jpg"
      },
      {
        "key": "Co4NslS5s1If",
        "title": "MẤT TRÍ NHỚ TẠM THỜI",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/db/28/myurshr9ej.mp3?st=u9Vp4GYeyXsIw6T4ICno0w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/26/E/C/5/e/1766726595643_300.jpg"
      },
      {
        "key": "zb1Pzvii73im",
        "title": "BẬN TÂM",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "LAVM"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/59/59/3qvzwcvomj.mp3?st=1Ip29EiivO27tRbANJ2PWA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/16/Z/F/P/C/1765858524158_300.jpg"
      },
      {
        "key": "cR5LoawvLAr5",
        "title": "ALL EYES ON US (REMIX)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/29/a4/sclk5c7ll0.mp3?st=t8mRWnBieVezcWmBtdqTzw&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "BqqqXjrndL8F",
        "title": "LEMONADE",
        "artists": [
          "Don Raemo"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LEMONADE-DonRaemo-39820077.mp3?st=ujzOs21V0fg2XsKVBtOwbg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/18/f/6/c/0/1766036778226_300.jpg"
      },
      {
        "key": "B6RS3zwR8Q56",
        "title": "too late (extended version)",
        "artists": [
          "MiQ",
          "Dusky",
          "GUrbane"
        ],
        "duration": 157,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TooLatefeatGUrbane-MiQVietNamDuskyVietNamGUrbane-39717321.mp3?st=Np2q8vF2m-ex6CVTb31v0g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765422723563_300.jpg"
      },
      {
        "key": "oJBJw8ApCzc3",
        "title": "Money Dance",
        "artists": [
          "Vampera",
          "Dravia",
          "Yvez Lucix"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MoneyDance-VamperaVietNamDraviaVietNam-39719561.mp3?st=HoXgkTVxmMgOofqXOKia_g&e=1794662781&a=0&p=0&r=46cf0f3efbb722452b75be57348d9317",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765440858042_300.jpg"
      },
      {
        "key": "Spiv84rJKKbb",
        "title": "Nơi Bắt Đầu",
        "artists": [
          "Pixel Neko",
          "Cầm"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NoiBatDauftCam-PixelNekoCam-39735079.mp3?st=Cws3XIGbEGnuLb0QBrWx6A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765530010086_300.jpg"
      },
      {
        "key": "oIzSLwq7zFe3",
        "title": "WDYS",
        "artists": [
          "Pixel Neko",
          "Rhosy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/WDYSftRhosy-PixelNekoRhosy-39735751.mp3?st=BGxdgju4OAixBkPHQ1yfpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765531468395_300.jpg"
      },
      {
        "key": "445mW7IuKxZw",
        "title": "ÚM BA LA",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "DYLAN",
          "O.D",
          "LAVM",
          "PN",
          "LEON",
          "WONBI",
          "Thái Lê Minh Hiếu",
          "BEX",
          "SWAN",
          "Hồ Đông Quan"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/05/d3/ky3p6zr1xa.mp3?st=KIASZ8t-osut7MHRVbHEYQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/27/0/E/t/G/1764234728112_300.jpg"
      },
      {
        "key": "lLMlw6FsQ0Sh",
        "title": "Xóa",
        "artists": [
          "Pixel Neko",
          "Pay"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/Xoa-PixelNekoPayQuynhThy-39558549.mp3?st=qHNVMpVHVeJOiVsMqX87xw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/27/f/f/e/2/1764221289092_300.jpg"
      },
      {
        "key": "6cwRB2BhzeZN",
        "title": "TAKE U HOME TONIGHT",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "DYLAN",
          "O.D",
          "LAVM",
          "PN",
          "LEON",
          "WONBI",
          "Thái Lê Minh Hiếu",
          "BEX"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/25/bc/i6s1imh838.mp3?st=ZlLKLPGvYmM3DDmye3kDUg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/21/x/S/U/N/1763704546120_300.jpg"
      },
      {
        "key": "oZMMMQBAL0Z3",
        "title": "Mar & Venus (Remix)",
        "artists": [
          "Hustlang Robber"
        ],
        "duration": 215,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MarVenusRemix-HustlangRobber-39448519.mp3?st=PBc2bP6Oz6gHOR32rnZBfQ&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/11/18/e/0/8/c/1763458747235_300.jpg"
      },
      {
        "key": "RFLY0OWbryGX",
        "title": "GƯƠNG VỠ LÀM LÀNH",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "Hồ Đông Quan",
          "SWAN",
          "DYLAN",
          "LAVM",
          "WONBI",
          "minhtin",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/29/54/xlcxpig4rm.mp3?st=WDJRoVh1pQl18yhKfpWFeQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/14/A/T/F/H/1763131944088_300.jpg"
      },
      {
        "key": "ljxRTVWmdNfT",
        "title": "CŨNG MAY LÀ Ế",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/98/f0/z0qdlvettt.mp3?st=ZS_x9AjK-SxNTLqSdJxj7A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "vdXhGFEWSIMh",
        "title": "ĐOẠN KỊCH CÂM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "CONGB",
          "Negav",
          "B Ray",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/f4/eb/5yhdkqr2nz.mp3?st=FadsrrYOt47Uwhxcm73Igg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "qWmc2x35NHEk",
        "title": "MAKE UP",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "DILLAN",
          "buitruonglinh",
          "Đỗ Nam Sơn",
          "Lohan",
          "Ryn Lee",
          "Bảo Thy"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/d3/53/eahs42sipx.mp3?st=SW5J3_YcUdD6H-ia5-cJ3A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "nu6RaDK9Eak7",
        "title": "TAKE A SHOT",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "minhtin",
          "PN",
          "LEON",
          "DYLAN",
          "Hồ Đông Quan",
          "O.D",
          "LAVM",
          "SWAN",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/52/43/iw5jfsrq7s.mp3?st=2e6wlErpRlUumx0X9WACMQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/10/14/E/s/D/Q/1760437066968_300.jpg"
      },
      {
        "key": "Yb0HQ2NRAwth",
        "title": "VACATION",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Hồ Đông Quan",
          "SWAN",
          "O.D",
          "LAVM"
        ],
        "duration": 191,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/ba/44/y19ms6nw6y.mp3?st=O_eNyvn-QCf1St5q-vafZg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/30/c/9/e/l/1759218965757_300.jpg"
      },
      {
        "key": "0lPagHRpjRBF",
        "title": "EXPOSURE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "LEON",
          "DYLAN",
          "minhtin",
          "PN"
        ],
        "duration": 182,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/c6/73/wojuczjam9.mp3?st=5dPxtRCKpK7uTU38Gu69zQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/10/03/q/n/c/n/1759476500771_300.jpg"
      },
      {
        "key": "j2x7DceziObK",
        "title": "Tùng Zin Zin",
        "artists": [
          "Kafkaf",
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TungZinZin-KafkafHangssiAriestis-38721452.mp3?st=_pNeH-Pf3XAuUlAZ0EcXpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/25/f/2/d/6/1758785635644_300.jpg"
      },
      {
        "key": "5KKSuQGSFvTF",
        "title": "Kết!",
        "artists": [
          "Pink Frog",
          "Hào",
          "Mạnh Ninh"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/Ket-PinkFrogHaoManhNinh-38690504.mp3?st=xa9nSS5cQb0IR0YBgG_udg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758616553322_300.jpg"
      },
      {
        "key": "9s2MMlYwb3Ux",
        "title": "Hát với tôi",
        "artists": [
          "Pink Frog",
          "Hào",
          "Huy Đẹp Trai"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HatVoiToi-PinkFrogHaoHuyDepTrai-38690453.mp3?st=SywMkzI1Ha5TX2XY15wmmQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758616400255_300.jpg"
      },
      {
        "key": "p36M0nuVmR9Z",
        "title": "Ghét Nhau Thêm",
        "artists": [
          "DJ Tít"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GhetNhauThem-DJTit-38722416.mp3?st=ArjqFa5qYDx2NUlTbCye_g&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/25/f/2/d/6/1758791814871_300.jpg"
      },
      {
        "key": "LVHXuUZMeBEK",
        "title": "SHOW ME",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Đông Quan",
          "BEX",
          "WONBI",
          "Minh Hiếu",
          "SWAN",
          "Hoàng Long",
          "DYLAN",
          "minhtin",
          "Đức Duy",
          "Lâm Anh",
          "PN"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/98/c3/3vah0ebtux.mp3?st=7aiv_cC5eksRoa2kIcEwVQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/17/u/v/t/l/1758100141398_300.jpg"
      },
      {
        "key": "B3EKeSSon6So",
        "title": "She Said She Wanna Go (REMIX)",
        "artists": [
          "Lil Liem",
          "brook"
        ],
        "duration": 134,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SheSaidSheWannaGoREMIX-LilLiemkidsaibrookVietNam-38503314.mp3?st=WCryurrFCm1OUmWLJZsJLA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/09/10/2/f/6/0/1757492833616_300.jpg"
      },
      {
        "key": "0xfmXrPXLLqm",
        "title": "LAMMOM",
        "artists": [
          "LAMOON",
          "JustaTee"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LAMMOM-LAMOONJustaTee-38289124.mp3?st=Ry7dy3GvGlqoGXZ8oVMdpw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373711209_300.jpg"
      },
      {
        "key": "q8SklmjW6OZD",
        "title": "Notice Me",
        "artists": [
          "LAMOON"
        ],
        "duration": 150,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/9a/3b/gz6ctppr9q.mp3?st=D5ltUuFjUW8IGyhzJtxoJQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756372935184_300.jpg"
      },
      {
        "key": "UHcetfIoDMVA",
        "title": "Trời Nồm",
        "artists": [
          "LAMOON"
        ],
        "duration": 223,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/51/1c/qjdn3n4qi4.mp3?st=Mef_FAeGdDiLNJlztUWm0Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373140385_300.jpg"
      },
      {
        "key": "porZF7XUoHf5",
        "title": "Nụ Hôn Dài Thoòng Loòng",
        "artists": [
          "LAMOON"
        ],
        "duration": 160,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/c5/8d/q0041gtph1.mp3?st=3iRyCt6SPeLPE-8MfRqw0w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756374141267_300.jpg"
      },
      {
        "key": "CDbWgYBIP0W3",
        "title": "Synth Chúc Nâng Ly",
        "artists": [
          "LAMOON"
        ],
        "duration": 181,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SynthChucNangLy-LAMOON-38149261.mp3?st=t7GCpOTMB_oQpgVPNaB0KQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/20/d/6/a/c/1755687383189_300.jpg"
      },
      {
        "key": "OMBOOAkmqQQs",
        "title": "Lại Gần Hôn Anh",
        "artists": [
          "Tr.D"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LaiGanHonAnh-TrD-38149001.mp3?st=qgYfCfqN6R4sn96tgLYymQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/20/d/6/a/c/1755686051911_300.jpg"
      },
      {
        "key": "jP640zaT55Ug",
        "title": "Get Down (Remix)",
        "artists": [
          "Đạt Dope"
        ],
        "duration": 168,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GetDownRemix-DatDope-38163551.mp3?st=L9OsDxQKP61Kz0Xm-OugLg&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/08/21/f/d/f/e/1755781826795_300.jpg"
      },
      {
        "key": "GhjCJqbl700Z",
        "title": "VỖ TAY",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Phương Ly"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/61/bf/b6kzt769ea.mp3?st=oPQJF8VH_aaag1XPdiCL1w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/p/8/e/b/1755557818393_300.jpg"
      },
      {
        "key": "pMMZVnHpHVJB",
        "title": "Anh Chưa Quên (House Lak)",
        "artists": [
          "Jea Nam"
        ],
        "duration": 270,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/AnhChuaQuenHouseLak-JeaNam-38133974.mp3?st=qqYwORdrWM32_hIzlar_CA&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/7/3/6/d/1755601282762_300.jpg"
      },
      {
        "key": "b1oUdFyBk8Sp",
        "title": "CÁCH (YÊU ĐÚNG) ĐIỆU",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Juky San",
          "LAMOON",
          "Mỹ Mỹ",
          "Quỳnh Anh Shyn"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/ab/bd/sqicol0oxo.mp3?st=CEf9fDjv6k7mDl_PlFrDXA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/02/c/a/5/c/1754116077508_300.jpg"
      },
      {
        "key": "LpTb2jrwOvMu",
        "title": "WE LIT THE SHOW",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Minh Hiếu",
          "BEX",
          "Lâm Anh",
          "LEON",
          "LEZII",
          "SWAN",
          "O.D",
          "PN",
          "Phi Long",
          "Hồ Đông Quan",
          "DYLAN",
          "WONBI",
          "minhtin"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/5d/ca/vyun4que6t.mp3?st=UVwR2K2JLw15D9YULxyo6g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/31/o/B/U/8/1753959247624_300.jpg"
      },
      {
        "key": "ALJhFwSKaOm6",
        "title": "NOT MY FAULT",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Mỹ Mỹ",
          "LyHan",
          "Liu Grace",
          "MAIQUINN"
        ],
        "duration": 245,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/a2/55/qy5ps38hfs.mp3?st=cgvZrUh7va1ZpCt_Qrsr9w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/19/0/d/b/6/1752878626972_300.jpg"
      },
      {
        "key": "vsof2Dbnkcis",
        "title": "QUẢ CHÍN QUÁ",
        "artists": [
          "EM XINH \"SAY HI\"",
          "52Hz",
          "Lâm Bảo Ngọc",
          "Pháo",
          "桃子A1J"
        ],
        "duration": 278,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/c1/7d/4nd3ryo1e4.mp3?st=j_Y6Hp3A-hz7_A3DGVLyRQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/19/0/d/b/6/1752878626972_300.jpg"
      },
      {
        "key": "djSI0psIaQZN",
        "title": "EM KHÔNG CÓ ƯA",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Tiên Tiên",
          "Bảo Anh",
          "Ánh Sáng AZA",
          "Saabirose"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/82/11/rm0sydyfl3.mp3?st=yceFbN0uHmJh3nfxCCaJFw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752211873082_300.jpg"
      },
      {
        "key": "p9RWHCldTEya",
        "title": "I'LL BE THERE",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Orange",
          "Phương Mỹ Chi",
          "Han Sara",
          "LAMOON"
        ],
        "duration": 235,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/05/dd/8p9gnv55rl.mp3?st=X29eCMIe22qZidgvTyE0Vg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752211873082_300.jpg"
      },
      {
        "key": "0ldBa1VMkozH",
        "title": "Điện Cao Thế",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Lezii",
          "Đông Quan",
          "Văn Tâm",
          "Minh Quân",
          "Hoàng Long",
          "O.D"
        ],
        "duration": 212,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/45/90/lwnmt94sg1.mp3?st=u4W0y8sdwFuu8kyD-0b_8w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201382671_300.jpg"
      },
      {
        "key": "3FwAZw1XiCUb",
        "title": "GEN-ZNIUS (GG)",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "SWAN",
          "minhtin",
          "Văn Khang",
          "Văn Liêm",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/d5/45/szhbcir1if.mp3?st=amsVWYawjE5nXN5JghuHmA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201267799_300.jpg"
      },
      {
        "key": "p5JIo6qHSteH",
        "title": "VAR",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "PN",
          "Lâm Anh",
          "DYLAN",
          "Phi Long"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/bc/23/p3fuv1f9qf.mp3?st=IBa53NbjRYRIk3tmk8Xr1g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201407404_300.jpg"
      },
      {
        "key": "bBO1iCakdpsh",
        "title": "Đạp số lên ga",
        "artists": [
          "KHOA",
          "BILLY100"
        ],
        "duration": 151,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/71/ee/lqf16mw83k.mp3?st=1-aFK90jETD_rwC-DMncvg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/09/d/b/c/5/1752056227262_300.jpg"
      },
      {
        "key": "VQBJAQHOWmgM",
        "title": "CON GÁI (REMIX)",
        "artists": [
          "FEEZY",
          "1DEE"
        ],
        "duration": 153,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/CONGAIREMIX-FEEZYVietNam1DEE-37323293.mp3?st=-qhhkaecZ_doES4dkOXgmw&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/06/26/c/3/4/b/1750927623899_300.jpg"
      },
      {
        "key": "n9Cr3A7N97rO",
        "title": "Anh Không Hợp Với Yêu Đương (Mannus Remix)",
        "artists": [
          "Cao Trung Hiếu",
          "Hast"
        ],
        "duration": 243,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/AnhKhongHopVoiYeuDuongMannusRemix-CaoTrungHieuHastVietNam-37440863.mp3?st=bmpDhaEfceygoFrktGVT4Q&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/07/02/0/3/b/6/1751435672790_300.jpg"
      },
      {
        "key": "8fBWGX9hPFRW",
        "title": "GÃ SĂN CÁ",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Lâm Bảo Ngọc",
          "Quỳnh Anh Shyn",
          "MAIQUINN",
          "Saabirose",
          "Quang Hùng MasterD"
        ],
        "duration": 232,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/fd/84/4g56qmjsg0.mp3?st=9x2NubS7cNqv04-ONlxQcw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/01/1/4/c/4/1751334001626_300.jpg"
      },
      {
        "key": "hzxaln2Xti2U",
        "title": "EM XINH EM BLING",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Pháo",
          "Phương Ly",
          "Juky San",
          "Chi Xê",
          "Hoàng Duyên"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/19/07/dwwjpscho6.mp3?st=EHGdPPlz9F7WfJ8OSvsi8w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/09/5/3/6/3/1749442857092_300.jpg"
      },
      {
        "key": "ZHbDkwNthphi",
        "title": "Thanh Xuân Yêu Em",
        "artists": [
          "Sing"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ThanhXuanYeuEm-Sing-37035931.mp3?st=6-xvN08x6uudlg9YdwnKAQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/29/9/8/7/1/1748488301882_300.jpg"
      },
      {
        "key": "9tnlqUId7YsA",
        "title": "ĐÃ XINH LẠI CÒN THÔNG MINH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Miu Lê",
          "Phương Ly",
          "Bảo Anh",
          "Orange",
          "Lyly",
          "Hoàng Duyên",
          "Chi Xê",
          "Vũ Thảo My",
          "Ngô Lan Hương",
          "LAMOON",
          "Quỳnh Anh Shyn",
          "Saabirose",
          "Liu Grace",
          "Mỹ Mỹ"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/1b/63/h48wv060p1.mp3?st=gge9MSKOZIh3d9ujfCgAuw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "gio1Wqg9NlIp",
        "title": "AAA",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Tiên Tiên",
          "Phương Mỹ Chi",
          "Juky San",
          "Lâm Bảo Ngọc",
          "52Hz",
          "Pháo",
          "Han Sara",
          "DANMY",
          "Muộii",
          "Ánh Sáng AZA",
          "桃子A1J",
          "LyHan",
          "MAIQUINN",
          "Châu Bùi",
          "Yeolan"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/a2/bd/xp08sucoef.mp3?st=w3OD2XKahYX-VOGougNDBw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "2b6tjPbaRCuX",
        "title": "Nắng cười",
        "artists": [
          "Namchan",
          "Tr.D"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NangCuoi-NamchanTrD-37028765.mp3?st=qSsOgbxL2lWxKUrZooShBw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748426069764_300.jpg"
      },
      {
        "key": "hXLHLBEXi5ur",
        "title": "Yêu Rồi Để Đó (Son2M Remix)",
        "artists": [
          "Đàm Vĩnh Hưng"
        ],
        "duration": 301,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/YeuRoiDeDoRemixSon2M-DamVinhHung-37027919.mp3?st=41MZkEjAAkWPMfayqvgDKA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748422502951_300.jpg"
      },
      {
        "key": "JGYZukyg4sH2",
        "title": "Bến Đỗ Hay Bão Tố (DJ Hiếu Phan Remix)",
        "artists": [
          "Đàm Vĩnh Hưng"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BenDoHayBaoToDJHieuPhan-DamVinhHung-37027918.mp3?st=rFxv_I4tnHmIAM4Usfg5MQ&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748422463780_300.jpg"
      },
      {
        "key": "QuQ5Abpdfad6",
        "title": "Đừng Phiền Anh (feat. Pháp Kiều)",
        "artists": [
          "Ali Hoàng Dương",
          "Pháp Kiều"
        ],
        "duration": 230,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DungPhienAnhfeatPhapKieu-AliHoangDuongPhapKieu-36947727.mp3?st=EqK7lwof2ttoQKhhuySK-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/19/3/3/a/8/1747628343192_300.jpg"
      },
      {
        "key": "qp02WBOaW992",
        "title": "Dance All Night (VN Ver.)",
        "artists": [
          "V2"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DanceAllNightVNVer-V2TrungQuoc-36951694.mp3?st=yWdt1_TYBjwTfhw09j3DyQ&e=1794662781&a=0&p=0&r=46cf0f3efbb722452b75be57348d9317",
        "image": "https://image-cdn.nct.vn/song/2025/06/12/5/2/0/b/1749719950868_300.jpg"
      },
      {
        "key": "F30FCLsZidVt",
        "title": "Lặng Im Xa Rời (Remix)",
        "artists": [
          "Vũ ZF"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/LangImXaRoiRemix-VuZF-36806721.mp3?st=T1qEysH2uGepkewQbYwbPA&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746614513870_300.jpg"
      },
      {
        "key": "mPYgFS68g2qD",
        "title": "Chúng Ta Sau Này (Remix)",
        "artists": [
          "Bác Sĩ Mập Hồng",
          "CM1X"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ChungTaSauNayRemix-BacSiMapHongCM1X-36697022.mp3?st=63fRgf55NezYw8z78MbamA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/04/28/4/0/2/0/1745812292191_300.jpg"
      },
      {
        "key": "Rj5mkaMoR6Df",
        "title": "Vấn Vương",
        "artists": [
          "buitruonglinh"
        ],
        "duration": 174,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/VanVuong-buitruonglinh-36582521.mp3?st=xry4bXer3Mk3hHuMKDYpvA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744790764751_300.jpg"
      },
      {
        "key": "NeENTMlkanrN",
        "title": "át chủ bài",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 206,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/AtChuBai-MiiNaDREAMeRRIN9DREAMeRVietNam-36456775.mp3?st=h9Iy7mJQPI7yhibml5wcXQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098333685_300.jpg"
      },
      {
        "key": "N1Z9rXnM46wW",
        "title": "tần số chung",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 166,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TanSoChung-MiiNaDREAMeRRIN9DREAMeRVietNam-36456985.mp3?st=Op9f1TaR4gKuAjq4xS8b9w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098980201_300.jpg"
      },
      {
        "key": "Xn47CgVKxTAw",
        "title": "siêu người yêu",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/SieuNguoiYeu-MiiNaDREAMeRRIN9DREAMeRVietNam-36456872.mp3?st=cTX3FvYEjRLbS_aCVrUOoQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098770926_300.jpg"
      },
      {
        "key": "pYS242rdOCNZ",
        "title": "gương kia ngự ở trên tường",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/GuongKiaNguOTrenTuong-MiiNaDREAMeRRIN9DREAMeRVietNam-36456956.mp3?st=-nglMmkw1Tr9bpCrmMVyrw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098936304_300.jpg"
      },
      {
        "key": "uIGOGELE6eHY",
        "title": "Ba Là Nhà (Remix Version)",
        "artists": [
          "Trung Tự",
          "BFF"
        ],
        "duration": 145,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BaLaNhaRemixVersion-TrungTuBFF-36561115.mp3?st=2t5v424zswrcJtZByX9Qvg&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/04/14/7/7/1/d/1744618274966_300.jpg"
      }
    ]
  }
];

  const STORAGE_KEYS = {
    AUTH: 'xmusic_auth_config',
    PLAYLISTS: 'xmusic_playlists',
    ACTIVE_PLAYLIST_ID: 'xmusic_active_playlist_id',
    AUTO_POPULATE: 'xmusic_auto_populate_on_load',
    SHUFFLE_ON_QUEUE: 'xmusic_shuffle_on_queue',
    PUBLISHER_CACHE: 'xmusic_publisher_playlists_cache',
    PLAYLISTS_VERSION: 'xmusic_playlists_version',
    GITHUB_REPO: 'xmusic_github_repo'
  };

  // State Management
  function getAuthConfig() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH);
      return data ? Object.assign({}, DEFAULT_AUTH, JSON.parse(data)) : DEFAULT_AUTH;
    } catch (e) {
      return DEFAULT_AUTH;
    }
  }

  function saveAuthConfig(config) {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(config));
  }

  function getPlaylists() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PLAYLISTS);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('[XMusic Assistant] Error loading playlists:', e);
    }
    savePlaylists(DEFAULT_PLAYLISTS);
    return DEFAULT_PLAYLISTS;
  }

  function savePlaylists(playlists) {
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(playlists));
  }

  function getActivePlaylistId() {
    const id = localStorage.getItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID);
    const playlists = getPlaylists();
    if (id && playlists.some(p => p.id === id)) return id;
    const def = playlists[0] ? playlists[0].id : '';
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID, def);
    return def;
  }

  function setActivePlaylistId(id) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID, id);
  }

  function isAutoPopulateEnabled() {
    const val = localStorage.getItem(STORAGE_KEYS.AUTO_POPULATE);
    return val === null ? true : val === 'true';
  }

  function setAutoPopulateEnabled(enabled) {
    localStorage.setItem(STORAGE_KEYS.AUTO_POPULATE, enabled ? 'true' : 'false');
  }

  function isShuffleOnQueueEnabled() {
    const val = localStorage.getItem(STORAGE_KEYS.SHUFFLE_ON_QUEUE);
    return val === 'true';
  }

  function setShuffleOnQueueEnabled(enabled) {
    localStorage.setItem(STORAGE_KEYS.SHUFFLE_ON_QUEUE, enabled ? 'true' : 'false');
  }

  // Publisher Playlists Cache
  let publisherPlaylistsCache = [];

  function getPublisherPlaylists() {
    if (publisherPlaylistsCache.length > 0) return publisherPlaylistsCache;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PUBLISHER_CACHE);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          publisherPlaylistsCache = parsed;
          return parsed;
        }
      }
    } catch (e) {
      console.warn('[XMusic Assistant] Error reading publisher cache:', e);
    }
    if (typeof DEFAULT_PUBLISHER_PLAYLISTS !== 'undefined' && Array.isArray(DEFAULT_PUBLISHER_PLAYLISTS) && DEFAULT_PUBLISHER_PLAYLISTS.length > 0) {
      publisherPlaylistsCache = DEFAULT_PUBLISHER_PLAYLISTS;
      return DEFAULT_PUBLISHER_PLAYLISTS;
    }
    return [];
  }

  async function fetchPublisherPlaylists() {
    try {
      const token = localStorage.getItem('token');
      if (!token) return getPublisherPlaylists();

      const userInfoStr = localStorage.getItem('userInfo');
      let userId = '';
      if (userInfoStr) {
        try { userId = JSON.parse(userInfoStr).id || ''; } catch (e) {}
      }

      const url = `https://web.xmusicstation.com/api/v1/player/playlist/list?${userId ? `userId=${userId}&` : ''}pageIndex=1&pageSize=50`;
      const res = await fetch(url, {
        headers: {
          'Token': token,
          'Authorization': 'Bearer ' + token,
          'x-bgm-lang': 'vi'
        }
      });
      const data = await res.json();
      if (data.code === 0 && data.data && Array.isArray(data.data.items)) {
        publisherPlaylistsCache = data.data.items;
        localStorage.setItem(STORAGE_KEYS.PUBLISHER_CACHE, JSON.stringify(data.data.items));
        console.log(`[XMusic Assistant] Đã tải thành công ${data.data.items.length} playlist từ nhà phát hành.`);
        return data.data.items;
      }
    } catch (err) {
      console.warn('[XMusic Assistant] Lỗi tải playlist nhà phát hành:', err);
    }
    return getPublisherPlaylists();
  }

  function getAllPublisherSongs() {
    const pubPlaylists = getPublisherPlaylists();
    const map = new Map();
    pubPlaylists.forEach(pl => {
      if (Array.isArray(pl.songDetails)) {
        pl.songDetails.forEach(s => {
          if (!map.has(s.key)) {
            map.set(s.key, Object.assign({}, s, {
              fromPublisherPlaylist: pl.name,
              publisherPlaylistId: pl.id
            }));
          }
        });
      }
    });
    return Array.from(map.values());
  }

  // Toast System
  function showToast(message, type = 'info', duration = 3000) {
    const existing = document.querySelector('.xmusic-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'xmusic-toast';
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = '<span>' + icon + '</span><span>' + message + '</span>';
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  const delay = (ms) => new Promise(r => setTimeout(r, ms));

  // Robust Element Click Dispatcher
  function robustClick(el) {
    if (!el) return;
    const opts = { bubbles: true, cancelable: true, view: window };
    el.dispatchEvent(new MouseEvent('mouseenter', opts));
    el.dispatchEvent(new MouseEvent('mouseover', opts));
    el.dispatchEvent(new MouseEvent('mousedown', opts));
    el.dispatchEvent(new MouseEvent('mouseup', opts));
    el.dispatchEvent(new MouseEvent('click', opts));
    if (typeof el.click === 'function') {
      try { el.click(); } catch (e) {}
    }
  }

  // Wait for selector with polling
  async function waitForSelector(selector, timeout = 10000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const el = document.querySelector(selector);
      if (el) return el;
      await delay(100);
    }
    return null;
  }

  // Close search modal reliably
  async function closeModal() {
    for (let attempt = 0; attempt < 3; attempt++) {
      const closeSelectors = [
        'a.ivu-modal-close',
        '.ivu-modal-close',
        '.ivu-modal-close i',
        '.ivu-icon-ios-close',
        '[class*="modal-close"]'
      ];
      for (const sel of closeSelectors) {
        const btn = document.querySelector(sel);
        if (btn) {
          robustClick(btn);
          await delay(150);
        }
      }

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
      document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));

      await delay(150);
      const modal = document.querySelector('.add-dong-modal') || document.querySelector('.ivu-modal-wrap');
      if (!modal || window.getComputedStyle(modal).display === 'none') {
        return true;
      }
    }
    return false;
  }

  // Find Add button (+) in a result row
  function findAddButtonInRow(row) {
    if (!row) return null;
    const svgUse = row.querySelector('use[*|href*="musicAdd"], use[*|href*="Add"], use[*|href*="add"]');
    if (svgUse) {
      const iconWrap = svgUse.closest('.icon-wrap') || svgUse.closest('div');
      if (iconWrap) return iconWrap;
    }
    const iconWraps = row.querySelectorAll('.actions-wrap .icon-wrap');
    if (iconWraps && iconWraps.length >= 2) return iconWraps[1];
    if (iconWraps && iconWraps.length === 1) return iconWraps[0];
    return row.querySelector('.actions-wrap > div:last-child');
  }

  // ==========================================
  // DIRECT IN-MEMORY QUEUE BRIDGE (VUE 3)
  // ==========================================
  function injectMainWorldBridge() {
    if (document.getElementById('xmusic-page-bridge')) return;
    const script = document.createElement('script');
    script.id = 'xmusic-page-bridge';
    script.textContent = `
      (function() {
        function findVuePlayerComponent() {
          const rootEl = document.getElementById('app');
          let target = null;

          // 1. Quét từ DOM element thuộc thanh phát nhạc thực tế
          const playerNodes = document.querySelectorAll('.player-bar, .bottom-bar, .player-wrap, footer, .play-bar, audio, .ivu-drawer');
          for (const el of playerNodes) {
            let curr = el;
            while (curr && curr !== document.body && !target) {
              if (curr.__vueParentComponent) {
                let p = curr.__vueParentComponent;
                while (p && !target) {
                  if (p.setupState && (p.setupState.y || p.setupState.SearchSong || p.setupState.I || p.setupState.playSong)) {
                    target = p;
                    return target;
                  }
                  p = p.parent;
                }
              }
              curr = curr.parentElement;
            }
          }

          // 2. Duyệt đệ quy vnode (hỗ trợ đầy đủ Vue 3 comp.subTree)
          if (rootEl && rootEl._vnode) {
            function walk(vnode) {
              if (!vnode || target) return;
              if (vnode.component) {
                const comp = vnode.component;
                if (comp.setupState) {
                  if (comp.setupState.y || comp.setupState.SearchSong || comp.setupState.getSongDetail || comp.setupState.I) {
                    target = comp;
                    return;
                  }
                  for (const k in comp.setupState) {
                    const val = comp.setupState[k];
                    if (Array.isArray(val) && val.length > 0 && val[0] && (val[0].key || val[0].streamUrl)) {
                      target = comp;
                      return;
                    }
                  }
                }
                if (comp.subTree) {
                  walk(comp.subTree);
                  if (target) return;
                }
              }
              if (Array.isArray(vnode.children)) {
                for (const c of vnode.children) {
                  if (c && typeof c === 'object') walk(c);
                  if (target) return;
                }
              }
              if (vnode.dynamicChildren && Array.isArray(vnode.dynamicChildren)) {
                for (const c of vnode.dynamicChildren) {
                  if (c && typeof c === 'object') walk(c);
                  if (target) return;
                }
              }
            }
            walk(rootEl._vnode);
          }
          return target;
        }

        window.addEventListener('xmusic_direct_queue_req', function(e) {
          try {
            const song = e.detail;
            const comp = findVuePlayerComponent();
            if (comp && comp.setupState) {
              const songData = JSON.parse(JSON.stringify(song));
              songData.source = 'add';
              if (typeof songData.artists === 'string') {
                songData.artists = [songData.artists];
              }

              let y = comp.setupState.y;
              if (y && y.value && Array.isArray(y.value)) y = y.value;
              songData.playKey = songData.key + '_' + (Array.isArray(y) ? y.length : Date.now());

              let added = false;
              if (typeof comp.setupState.I === 'function') {
                try {
                  comp.setupState.I({ type: 'add', data: songData });
                  added = true;
                } catch(err) {}
              }
              if (!added && Array.isArray(y)) {
                y.push(songData);
                added = true;
              }

              if (added) {
                window.dispatchEvent(new CustomEvent('xmusic_direct_queue_res', {
                  detail: { success: true, key: song.key, title: song.title }
                }));
                return;
              }
            }
          } catch (err) {
            console.warn('[XMusic Bridge] Lỗi nạp trực tiếp vào Vue:', err);
          }
          window.dispatchEvent(new CustomEvent('xmusic_direct_queue_res', {
            detail: { success: false, key: e.detail?.key }
          }));
        });
      })();
    `;
    (document.head || document.documentElement).appendChild(script);
  }

  function tryDirectQueue(song) {
    return new Promise((resolve) => {
      let resolved = false;
      const handler = (evt) => {
        if (evt.detail && evt.detail.key === song.key) {
          window.removeEventListener('xmusic_direct_queue_res', handler);
          resolved = true;
          resolve(evt.detail.success);
        }
      };
      window.addEventListener('xmusic_direct_queue_res', handler);
      window.dispatchEvent(new CustomEvent('xmusic_direct_queue_req', { detail: song }));
      setTimeout(() => {
        if (!resolved) {
          window.removeEventListener('xmusic_direct_queue_res', handler);
          resolve(false);
        }
      }, 600);
    });
  }

  // ==========================================
  // SMART SONG MATCHING ENGINE (DOM FALLBACK)
  // ==========================================
  function cleanSongTitle(title) {
    if (!title) return '';
    return title
      .replace(/\s*[\(\[][^\)\]]*(?:version|ver|remix|acoustic|beat|karaoke|live|cover)[^\)\]]*[\)\]]/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^\w\s]/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function scoreRowMatch(rowTitle, rowArtist, targetTitle, targetArtists) {
    const rTitle = normalizeText(rowTitle);
    const rArtist = normalizeText(rowArtist);
    const tTitle = normalizeText(targetTitle);
    const tCleanTitle = normalizeText(cleanSongTitle(targetTitle));
    const tArtists = (targetArtists || []).map(a => normalizeText(a)).filter(Boolean);

    let score = 0;

    // 1. Title Matching
    if (rTitle === tTitle) {
      score += 50;
    } else if (rTitle === tCleanTitle || rTitle.includes(tCleanTitle) || tTitle.includes(rTitle)) {
      score += 35;
    } else {
      const tWords = tCleanTitle.split(' ').filter(w => w.length > 1);
      const matchedWords = tWords.filter(w => rTitle.includes(w));
      if (tWords.length > 0 && matchedWords.length === tWords.length) {
        score += 25;
      } else if (tWords.length > 0) {
        score += Math.round((matchedWords.length / tWords.length) * 20);
      }
    }

    // 2. Artist Matching
    let artistMatched = false;
    for (const ta of tArtists) {
      if (ta && (rArtist.includes(ta) || ta.includes(rArtist))) {
        artistMatched = true;
        break;
      }
    }
    if (artistMatched) {
      score += 40;
    }

    // 3. Penalty for unwanted Beat / Karaoke / Instrumental
    const targetIsBeat = tTitle.includes('beat') || tTitle.includes('karaoke') || tTitle.includes('instrumental');
    const rowIsBeat = rTitle.includes('beat') || rTitle.includes('karaoke') || rTitle.includes('instrumental');
    if (rowIsBeat && !targetIsBeat) {
      score -= 55;
    }

    return score;
  }

  async function addSongViaSearchModal(song) {
    const songTitle = typeof song === 'string' ? song : song.title;
    const targetArtists = (typeof song === 'object' && song.artists) ? song.artists : [];

    console.log('[XMusic Assistant] >>> Bắt đầu tìm & khớp bài hát:', songTitle, targetArtists);

    // Mở modal nếu chưa mở
    const modal = document.querySelector('.add-dong-modal') || document.querySelector('.ivu-modal-wrap');
    const isModalOpen = modal && window.getComputedStyle(modal).display !== 'none';

    if (!isModalOpen) {
      const addSongBtn = Array.from(document.querySelectorAll('.add-song, .player-wrap .add-song, div')).find(el => {
        return el.classList?.contains('add-song') || (el.innerText && (el.innerText.includes('Add song') || el.innerText.includes('Thêm bài')));
      });

      if (!addSongBtn) {
        console.error('[XMusic Assistant] Không tìm thấy nút Add song trên trang web!');
        return false;
      }
      robustClick(addSongBtn);
      await delay(350);
    }

    const searchInput = await waitForSelector('input.search-input, .add-dong-modal input', 5000);
    if (!searchInput) {
      console.error('[XMusic Assistant] Không tìm thấy ô search-input!');
      closeModal();
      return false;
    }

    // Reset input cũ để tránh dính kết quả trước
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
    if (searchInput.value) {
      if (nativeSetter) nativeSetter.call(searchInput, '');
      else searchInput.value = '';
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      await delay(120);
    }

    const cleaned = cleanSongTitle(songTitle);
    const searchVariants = [songTitle];
    if (cleaned && cleaned !== songTitle) {
      searchVariants.push(cleaned);
    }

    let matchedRow = null;

    for (const term of searchVariants) {
      searchInput.focus();
      if (nativeSetter) nativeSetter.call(searchInput, term);
      else searchInput.value = term;
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      searchInput.dispatchEvent(new Event('change', { bubbles: true }));

      await delay(320); // Chờ debounce của Vue component (300ms)

      const searchIcon = document.querySelector('.add-dong-modal .s-icon') || 
                         document.querySelector('.search-wrap .s-icon') ||
                         document.querySelector('.search-wrap svg');
      if (searchIcon) robustClick(searchIcon);
      searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
      searchInput.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', keyCode: 13, bubbles: true }));

      const startTime = Date.now();
      let bestRow = null;
      let bestScore = -999;

      while (Date.now() - startTime < 6000) {
        const rows = Array.from(document.querySelectorAll('.add-dong-modal .tr-wrap, .search-list-table-wrap .tr-wrap'));
        if (rows.length > 0) {
          for (const row of rows) {
            const titleEl = row.querySelector('.name-wrap') || row.querySelector('span');
            const artistEl = row.querySelector('.artist-wrap') || row.querySelectorAll('div')[1];
            const rTitle = titleEl ? titleEl.innerText.trim() : '';
            const rArtist = artistEl ? artistEl.innerText.trim() : '';

            const score = scoreRowMatch(rTitle, rArtist, songTitle, targetArtists);
            if (score > bestScore) {
              bestScore = score;
              bestRow = row;
            }
          }

          if (bestScore >= 40) {
            matchedRow = bestRow;
            console.log(`[XMusic Assistant] Khớp bài hát thành công: "${bestRow.querySelector('.name-wrap')?.innerText}" (Điểm: ${bestScore})`);
            break;
          }
        }
        await delay(150);
      }

      if (matchedRow) break;
    }

    if (!matchedRow) {
      console.warn('[XMusic Assistant] ⚠️ Không tìm thấy bài hát khớp chính xác cho:', songTitle);
      await closeModal();
      return false;
    }

    const addBtn = findAddButtonInRow(matchedRow);
    if (!addBtn) {
      console.error('[XMusic Assistant] Không tìm thấy nút Add trên kết quả khớp!');
      await closeModal();
      return false;
    }

    robustClick(addBtn);
    console.log('[XMusic Assistant] ✅ Đã thêm bài hát khớp vào queue thành công!');
    await delay(400);
    await closeModal();
    await delay(200);
    return true;
  }

  // Unified Song Adder: tries direct injection first, then DOM fallback
  async function addSongToQueue(song) {
    if (typeof song === 'object' && song.key) {
      const directOk = await tryDirectQueue(song);
      if (directOk) {
        console.log('[XMusic Assistant] ⚡ Đã nạp trực tiếp siêu tốc vào Vue player:', song.title);
        return true;
      }
    }
    return await addSongViaSearchModal(song);
  }

  // ==========================================
  // SHUFFLE ALGORITHMS & CUSTOMIZATION
  // ==========================================
  function shuffleArray(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function smartShuffle(songs) {
    if (!songs || songs.length <= 2) return shuffleArray(songs || []);
    // 1. Fisher-Yates Shuffle toàn diện mảng: đảo ngẫu nhiên 100% mọi vị trí
    const shuffled = shuffleArray(songs);

    // 2. Smoothing pass: phân tách nghệ sĩ trùng lặp liên tiếp nếu có
    for (let i = 0; i < shuffled.length - 1; i++) {
      const curArtist = (shuffled[i].artists && shuffled[i].artists[0]) ? shuffled[i].artists[0].trim().toLowerCase() : '';
      const nextArtist = (shuffled[i + 1].artists && shuffled[i + 1].artists[0]) ? shuffled[i + 1].artists[0].trim().toLowerCase() : '';
      if (curArtist && nextArtist && curArtist === nextArtist) {
        // Tìm bài khác ca sĩ từ i + 2 trở đi để hoán đổi
        for (let j = i + 2; j < shuffled.length; j++) {
          const candidateArtist = (shuffled[j].artists && shuffled[j].artists[0]) ? shuffled[j].artists[0].trim().toLowerCase() : '';
          const candidatePrevArtist = (shuffled[j - 1].artists && shuffled[j - 1].artists[0]) ? shuffled[j - 1].artists[0].trim().toLowerCase() : '';
          if (candidateArtist !== curArtist && candidatePrevArtist !== curArtist) {
            const temp = shuffled[i + 1];
            shuffled[i + 1] = shuffled[j];
            shuffled[j] = temp;
            break;
          }
        }
      }
    }
    return shuffled;
  }

  let lastPlaylistUndoState = null;

  function shuffleCurrentPlaylist() {
    const playlists = getPlaylists();
    const activeId = getActivePlaylistId();
    const playlist = playlists.find(p => p.id === activeId);

    if (!playlist || !playlist.songs || playlist.songs.length < 2) {
      showToast('Cần ít nhất 2 bài hát để xáo trộn!', 'info');
      return;
    }

    lastPlaylistUndoState = {
      playlistId: activeId,
      songs: playlist.songs.slice()
    };

    playlist.songs = smartShuffle(playlist.songs);
    savePlaylists(playlists);
    renderCurrentPlaylistSongs();
    showToast('🔀 Đã xáo trộn danh sách phát thông minh (cách ca sĩ)!', 'success', 2500);
  }

  function undoShuffleCurrentPlaylist() {
    if (!lastPlaylistUndoState) return;
    const playlists = getPlaylists();
    const playlist = playlists.find(p => p.id === lastPlaylistUndoState.playlistId);
    if (playlist) {
      playlist.songs = lastPlaylistUndoState.songs.slice();
      savePlaylists(playlists);
      renderCurrentPlaylistSongs();
      lastPlaylistUndoState = null;
      showToast('↩ Đã khôi phục thứ tự danh sách ban đầu!', 'info', 2000);
    }
  }

  // Populate Queue from Playlist with Shuffle Support
  let isQueueing = false;
  async function populateQueue(playlist, forceShuffle = false) {
    if (isQueueing) return;
    if (!playlist || !playlist.songs || playlist.songs.length === 0) {
      showToast('Playlist không có bài hát nào.', 'error');
      return;
    }

    isQueueing = true;
    let songsToQueue = playlist.songs.slice();
    const shouldShuffle = forceShuffle || isShuffleOnQueueEnabled();

    if (shouldShuffle) {
      songsToQueue = smartShuffle(songsToQueue);
      showToast('🔀 Đã xáo trộn ngẫu nhiên thứ tự các bài trước khi nạp!', 'info', 1800);
    }

    const total = songsToQueue.length;
    const progressWrap = document.getElementById('xmusic-progress-wrap');
    const progressFill = document.getElementById('xmusic-progress-fill');
    const progressText = document.getElementById('xmusic-progress-text');
    const queueBtn = document.getElementById('xmusic-btn-queue');
    const shuffleBtn = document.getElementById('xmusic-btn-shuffle-queue');

    if (progressWrap) progressWrap.style.display = 'block';
    if (queueBtn) queueBtn.disabled = true;
    if (shuffleBtn) shuffleBtn.disabled = true;

    showToast('Bắt đầu nạp ' + total + ' bài vào hàng đợi...', 'info', 2000);

    let successCount = 0;
    for (let i = 0; i < total; i++) {
      const song = songsToQueue[i];
      const percent = Math.round(((i + 1) / total) * 100);

      if (progressFill) progressFill.style.width = percent + '%';
      if (progressText) progressText.innerText = 'Đang nạp ' + (i + 1) + '/' + total + ': ' + song.title;

      try {
        const ok = await addSongToQueue(song);
        if (ok) successCount++;
      } catch (err) {
        console.error('[XMusic Assistant] Lỗi khi nạp bài:', song.title, err);
        await closeModal();
      }

      await delay(300);
    }

    updateQueueCountUI();

    if (progressText) progressText.innerText = 'Hoàn tất! Đã thêm ' + successCount + '/' + total + ' bài.';
    showToast('Đã nạp xong! ' + successCount + ' bài đã được đưa vào hàng đợi phát.', 'success', 4000);

    setTimeout(() => {
      if (progressWrap) progressWrap.style.display = 'none';
      if (queueBtn) queueBtn.disabled = false;
      if (shuffleBtn) shuffleBtn.disabled = false;
      isQueueing = false;
    }, 1200);
  }

  function updateQueueCountUI() {
    setTimeout(() => {
      const count = document.querySelectorAll('.player-wrap .item.row').length;
      const countEl = document.getElementById('xmusic-queue-count');
      if (countEl) countEl.innerText = 'Đang phát: ' + count + ' bài';
    }, 400);
  }

  // Clear Queue via remove icons
  async function clearCurrentQueue() {
    const removeButtons = document.querySelectorAll('.player-wrap .remove-icon, .player-wrap .item .remove-icon');
    if (removeButtons.length === 0) {
      showToast('Hàng đợi phát hiện tại đang trống.', 'info');
      return;
    }

    showToast('Đang xóa ' + removeButtons.length + ' bài trong hàng đợi...', 'info');
    for (let i = 0; i < removeButtons.length; i++) {
      robustClick(removeButtons[i]);
      await delay(80);
    }
    updateQueueCountUI();
    showToast('Đã xóa sạch hàng đợi phát nhạc!', 'success');
  }

  // Add a single song to custom active playlist
  function addSongToActivePlaylist(song) {
    const playlists = getPlaylists();
    const activeId = getActivePlaylistId();
    const pl = playlists.find(p => p.id === activeId);
    if (!pl) return;

    if (pl.songs.some(s => s.key === song.key)) {
      showToast('Bài hát này đã có trong playlist!', 'info');
      return;
    }

    pl.songs.push({
      key: song.key,
      title: song.title,
      artists: song.artists || [],
      duration: song.duration || 0,
      kbit: song.kbit || 128,
      streamUrl: song.streamUrl || '',
      image: song.image || ''
    });

    savePlaylists(playlists);
    renderCurrentPlaylistSongs();
    updatePlaylistSelect();
    showToast('Đã thêm "' + song.title + '" vào ' + pl.name, 'success', 2000);
  }

  // Clone entire Publisher Playlist into User Personal Playlists
  function clonePublisherPlaylist(pubPlId) {
    const pubPlaylists = getPublisherPlaylists();
    const pub = pubPlaylists.find(p => String(p.id) === String(pubPlId));
    if (!pub || !pub.songDetails || pub.songDetails.length === 0) {
      showToast('Không tìm thấy bài hát trong playlist này.', 'error');
      return;
    }

    const playlists = getPlaylists();
    const newPl = {
      id: 'cloned-' + Date.now(),
      name: '⭐ ' + pub.name,
      description: 'Sao chép từ danh sách nhà phát hành (' + pub.songDetails.length + ' bài)',
      createdAt: new Date().toISOString(),
      songs: pub.songDetails.map(s => ({
        key: s.key,
        title: s.title,
        artists: s.artists || [],
        duration: s.duration || 0,
        kbit: s.kbit || 128,
        streamUrl: s.streamUrl || '',
        image: s.image || ''
      }))
    };

    playlists.push(newPl);
    savePlaylists(playlists);
    setActivePlaylistId(newPl.id);
    updatePlaylistSelect();
    renderCurrentPlaylistSongs();
    showToast('Đã sao chép "' + newPl.name + '" thành Playlist cá nhân của bạn!', 'success', 3000);
  }

  // Inject Left Sidebar Widget
  
  // =========================================================================
  // GITHUB UPDATE CENTER - NGUỒN CHÍNH THỨC DUY NHẤT TỪ ADMIN (KHÓA BẢO MẬT)
  // =========================================================================
  const OFFICIAL_GITHUB_REPO = Object.freeze({
    owner: 'hotrocvst-cell',
    repo: 'xmusic-station',
    fullName: 'hotrocvst-cell/xmusic-station',
    url: 'https://github.com/hotrocvst-cell/xmusic-station',
    rawVersionUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/version.json',
    rawPlaylistsUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/sample-playlists.json',
    rawUserscriptUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/userscript/xmusic-auto-playlist.user.js',
    releasesUrl: 'https://github.com/hotrocvst-cell/xmusic-station/releases/latest'
  });

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function compareVersions(v1, v2) {
    if (!v1 || !v2) return 0;
    const p1 = String(v1).replace(/^v/, '').split('.').map(Number);
    const p2 = String(v2).replace(/^v/, '').split('.').map(Number);
    for (let i = 0; i < Math.max(p1.length, p2.length); i++) {
      const num1 = p1[i] || 0;
      const num2 = p2[i] || 0;
      if (num1 > num2) return 1;
      if (num1 < num2) return -1;
    }
    return 0;
  }

  let isCheckingGithub = false;
  async function checkGithubUpdates(resultContainer) {
    if (!resultContainer) return;
    if (isCheckingGithub) return;
    isCheckingGithub = true;

    const btnCheckGithub = document.getElementById('xmusic-btn-check-github');
    if (btnCheckGithub) {
      btnCheckGithub.disabled = true;
      btnCheckGithub.innerHTML = '⏳ Đang kiểm tra GitHub...';
    }

    resultContainer.innerHTML = `
      <div style="color: #94a3b8; font-size: 12px; text-align: center; padding: 12px;">
        Đang kết nối tới GitHub Admin (${OFFICIAL_GITHUB_REPO.fullName})...
      </div>
    `;

    try {
      const rawVersionUrl = `${OFFICIAL_GITHUB_REPO.rawVersionUrl}?t=${Date.now()}`;
      const res = await fetch(rawVersionUrl);
      
      if (!res.ok) {
        resultContainer.innerHTML = `
          <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 8px; padding: 12px; color: #fca5a5; font-size: 12px; line-height: 1.5;">
            Không tìm thấy file <code>version.json</code> trên kho chính thức <b>${OFFICIAL_GITHUB_REPO.fullName}</b> (HTTP ${res.status}).<br>
            • Admin cần push commit đầu tiên lên nhánh <code>main</code> của GitHub.<br>
            • Link kho: <a href="${OFFICIAL_GITHUB_REPO.url}" target="_blank" style="color: #38bdf8; text-decoration: underline;">${OFFICIAL_GITHUB_REPO.fullName}</a>
          </div>
        `;
        showToast('Không tìm thấy version.json trên GitHub Admin (HTTP ' + res.status + ')', 'error');
        return;
      }

      const remote = await res.json();
      const currentVer = localStorage.getItem(STORAGE_KEYS.PLAYLISTS_VERSION) || APP_VERSION;
      const isNewer = compareVersions(remote.version, currentVer) > 0;

      let html = '';
      if (isNewer) {
        showToast('🎉 Phát hiện bản cập nhật mới v' + remote.version + ' từ Admin!', 'info', 2500);
        html = `
          <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); border-radius: 10px; padding: 14px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <span class="xmusic-ver-pill new">🎉 Có phiên bản mới: v${escapeHtml(remote.version)}</span>
              <span style="font-size: 11px; color: #94a3b8;">${escapeHtml(remote.updatedAt || '')}</span>
            </div>
            <div style="font-weight: 600; color: #fff; font-size: 13.5px; margin-bottom: 6px;">
              ${escapeHtml(remote.name || 'Bản phát hành từ Admin')}
            </div>
            <div class="xmusic-changelog-box">
              <div style="font-weight: 600; margin-bottom: 4px; color: #34d399;">Nội dung cập nhật mới:</div>
              <ul>
                ${(remote.releaseNotes || []).map(n => `<li>${escapeHtml(n)}</li>`).join('')}
              </ul>
            </div>
            <div class="xmusic-update-actions">
              <button id="xmusic-btn-apply-github-pl" class="xmusic-btn-primary" style="width: 100%;">
                ⚡ 1. Nạp Kho Nhạc Mới Từ Admin (Giữ Playlist Riêng)
              </button>
              <a href="${OFFICIAL_GITHUB_REPO.rawUserscriptUrl}" target="_blank" class="xmusic-btn-secondary" style="text-align: center; text-decoration: none; display: block; padding: 8px;">
                📥 2. Cập Nhật Tampermonkey Script
              </a>
              <a href="${OFFICIAL_GITHUB_REPO.releasesUrl}" target="_blank" class="xmusic-btn-secondary" style="text-align: center; text-decoration: none; display: block; padding: 8px;">
                📦 3. Tải Extension .zip Từ GitHub Releases
              </a>
            </div>
          </div>
        `;
      } else {
        showToast('✅ Bạn đang sử dụng phiên bản mới nhất (v' + currentVer + ')', 'success', 2000);
        html = `
          <div style="background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 10px; padding: 14px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <span style="font-size: 16px;">✅</span>
              <span style="font-weight: 700; color: #38bdf8;">Bạn đang sử dụng phiên bản mới nhất (v${escapeHtml(currentVer)})!</span>
            </div>
            <div style="font-size: 12px; color: #94a3b8; margin-bottom: 10px;">
              Kho chính thức từ Admin: <b>${OFFICIAL_GITHUB_REPO.fullName}</b> • Phiên bản: v${escapeHtml(remote.version)} (${remote.totalSongs || 300} bài hát).
            </div>
            <div class="xmusic-update-actions">
              <button id="xmusic-btn-force-github-pl" class="xmusic-btn-secondary" style="width: 100%;">
                🔄 Nạp lại kho ${remote.totalSongs || 300} bài từ Admin (Đồng bộ tức thì)
              </button>
              <a href="${OFFICIAL_GITHUB_REPO.url}" target="_blank" class="xmusic-btn-secondary" style="text-align: center; text-decoration: none; display: block; padding: 6px;">
                🌐 Truy cập Kho GitHub Admin
              </a>
            </div>
          </div>
        `;
      }

      resultContainer.innerHTML = html;

      const applyBtn = resultContainer.querySelector('#xmusic-btn-apply-github-pl') || resultContainer.querySelector('#xmusic-btn-force-github-pl');
      if (applyBtn) {
        const isForce = applyBtn.id === 'xmusic-btn-force-github-pl';
        applyBtn.onclick = async () => {
          applyBtn.textContent = '⏳ Đang tải từ Admin GitHub...';
          applyBtn.disabled = true;
          try {
            const plRes = await fetch(`${OFFICIAL_GITHUB_REPO.rawPlaylistsUrl}?t=${Date.now()}`);
            if (!plRes.ok) throw new Error('HTTP ' + plRes.status);
            const plData = await plRes.json();
            if (Array.isArray(plData) && plData.length > 0) {
              smartUpdatePlaylists(plData, true, remote.version);
              setActivePlaylistId(plData[0].id);
              updatePlaylistSelect();
              renderCurrentPlaylistSongs();
              showToast(`Đã đồng bộ thành công ${plData.length} playlist (v${remote.version}) từ Admin!`, 'success');
              checkGithubUpdates(resultContainer);
            } else {
              showToast('Dữ liệu playlist từ Admin không đúng định dạng!', 'error');
            }
          } catch (err) {
            showToast('Lỗi khi tải playlist từ GitHub: ' + err.message, 'error');
          } finally {
            applyBtn.textContent = isForce ? `🔄 Nạp lại kho ${remote.totalSongs || 300} bài từ Admin (Đồng bộ tức thì)` : '⚡ 1. Nạp Kho Nhạc Mới Từ Admin (Giữ Playlist Riêng)';
            applyBtn.disabled = false;
          }
        };
      }
    } catch (e) {
      resultContainer.innerHTML = `
        <div style="color: #f87171; font-size: 12px; background: rgba(239,68,68,0.1); padding: 10px; border-radius: 8px;">
          Lỗi kết nối GitHub Admin: ${escapeHtml(e.message)}
        </div>
      `;
      showToast('Lỗi kết nối GitHub Admin: ' + e.message, 'error');
    } finally {
      isCheckingGithub = false;
      if (btnCheckGithub) {
        btnCheckGithub.disabled = false;
        btnCheckGithub.innerHTML = '🔍 Kiểm Tra Bản Cập Nhật Từ Admin (GitHub)';
      }
    }
  }

  function injectLeftSidebarWidget() {
    if (document.getElementById('xmusic-assistant-root')) return;

    try {
      const root = document.createElement('div');
      root.id = 'xmusic-assistant-root';

      const playlists = getPlaylists();
      const activeId = getActivePlaylistId();
      const auth = getAuthConfig();
      const isAutoPop = isAutoPopulateEnabled();
      const isShuffleOnQ = isShuffleOnQueueEnabled();
      const token = localStorage.getItem('token');

    root.innerHTML = `
      <!-- Launch Button (Fixed on the LEFT edge) -->
      <button id="xmusic-floating-btn" class="xmusic-floating-btn" title="Bật/Tắt Sidebar Quản Lý Playlist">
        <span>🎵</span>
        <span>XMusic Assistant</span>
        <span class="xmusic-badge">${playlists.length} List</span>
      </button>

      <!-- Backdrop Overlay -->
      <div id="xmusic-backdrop" class="xmusic-backdrop"></div>

      <!-- LEFT SIDEBAR -->
      <aside id="xmusic-sidebar" class="xmusic-sidebar">
        <!-- Header -->
        <div class="xmusic-header">
          <div class="xmusic-title-wrap">
            <div class="xmusic-logo-icon">XM</div>
            <div>
              <div class="xmusic-title">XMusic Assistant</div>
              <div style="font-size: 11.5px; color: #94a3b8;">Quản lý & Tự động tạo Playlist v2.0</div>
            </div>
          </div>
          <div class="xmusic-header-actions">
            <div id="xmusic-auth-status" class="xmusic-status-pill ${token ? 'logged-in' : 'logged-out'}">
              ${token ? '● ' + (auth.username || 'Đã đăng nhập') : '○ Chưa đăng nhập'}
            </div>
            <button id="xmusic-btn-close-sidebar" class="xmusic-btn-close" title="Đóng Sidebar">✕</button>
          </div>
        </div>

        <!-- Quick Action Bar -->
        <div class="xmusic-quick-bar">
          <div class="xmusic-quick-row">
            <select id="xmusic-playlist-select" class="xmusic-select">
              ${playlists.map(p => `<option value="${p.id}" ${p.id === activeId ? 'selected' : ''}>${p.name} (${p.songs.length} bài)</option>`).join('')}
            </select>
          </div>

          <!-- Dual Queue Buttons: Normal & Shuffle -->
          <div class="xmusic-quick-btn-group">
            <button id="xmusic-btn-queue" class="xmusic-btn-queue" title="Nạp bài hát theo thứ tự danh sách">
              <span>▶</span>
              <span>Nạp Queue</span>
            </button>
            <button id="xmusic-btn-shuffle-queue" class="xmusic-btn-shuffle" title="Xáo trộn ngẫu nhiên thứ tự các bài hát trước khi nạp">
              <span>🔀</span>
              <span>Nạp Trộn Bài</span>
            </button>
          </div>

          <div class="xmusic-quick-sub">
            <label class="xmusic-checkbox-label" title="Tự động đảo ngẫu nhiên danh sách trước khi đưa vào hàng đợi">
              <input type="checkbox" id="xmusic-check-shuffle" ${isShuffleOnQ ? 'checked' : ''} />
              <span>Trộn bài khi nạp</span>
            </label>
            <label class="xmusic-checkbox-label">
              <input type="checkbox" id="xmusic-check-autopop" ${isAutoPop ? 'checked' : ''} />
              <span>Tự nạp khi vào web</span>
            </label>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; font-size: 12px; margin-top: 2px;">
            <span id="xmusic-queue-count" style="font-weight: 600; color: #34d399;">Đang phát: 0 bài</span>
            <button id="xmusic-btn-clear-queue" class="xmusic-btn-clear-queue">Xóa sạch queue</button>
          </div>
        </div>

        <!-- Progress Bar -->
        <div id="xmusic-progress-wrap" class="xmusic-progress-wrap">
          <div id="xmusic-progress-text" class="xmusic-progress-text">Đang chuẩn bị...</div>
          <div class="xmusic-progress-track">
            <div id="xmusic-progress-fill" class="xmusic-progress-fill"></div>
          </div>
        </div>

        <!-- Tabs Navigation -->
        <div class="xmusic-tabs">
          <button class="xmusic-tab-btn active" data-tab="tab-playlist">📋 Playlist</button>
          <button class="xmusic-tab-btn" data-tab="tab-publisher">📻 Nhà Phát Hành</button>
          <button class="xmusic-tab-btn" data-tab="tab-search">🔍 Tìm Bài</button>
          <button class="xmusic-tab-btn" data-tab="tab-update">🚀 Cập Nhật</button>
          <button class="xmusic-tab-btn" data-tab="tab-config">⚙ Cấu Hình</button>
        </div>

        <!-- Tab 1: Playlist Details -->
        <div id="tab-playlist" class="xmusic-content tab-content">
          <div class="xmusic-list-toolbar" id="xmusic-list-toolbar">
            <span id="xmusic-list-meta-text">0 bài hát</span>
            <div class="xmusic-toolbar-actions">
              <button class="xmusic-btn-share-current" id="xmusic-btn-share-curr" title="Chia sẻ playlist này qua mã hoặc file">🔗 Chia Sẻ</button>
              <button class="xmusic-btn-shuffle-list" id="xmusic-btn-shuffle-list" title="Xáo trộn ngẫu nhiên thứ tự các bài hát trong danh sách">🔀 Đảo Thứ Tự</button>
              <button class="xmusic-btn-undo" id="xmusic-btn-undo-shuffle" style="display: none;" title="Hoàn tác thứ tự vừa đảo">↩ Hoàn tác</button>
            </div>
          </div>
          <div id="xmusic-song-list">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- Tab 2: Publisher Playlists Catalog -->
        <div id="tab-publisher" class="xmusic-content tab-content" style="display: none;">
          <div class="xmusic-publisher-header">
            <div class="xmusic-publisher-header-title">
              <span>📻</span>
              <span>Kho Playlist Nhà Phát Hành</span>
            </div>
            <div class="xmusic-publisher-meta" id="xmusic-pub-meta">Đang tải danh sách từ hệ thống...</div>
            <select id="xmusic-publisher-select" class="xmusic-select xmusic-publisher-select">
              <option value="">Đang tải...</option>
            </select>
            <button id="xmusic-btn-clone-publisher" class="xmusic-publisher-btn-clone">
              📋 Sao Chép Thành Playlist Cá Nhân Của Tôi
            </button>
            <button id="xmusic-btn-recent-songs" class="xmusic-btn-secondary" style="width: 100%; margin-top: 6px; padding: 8px; font-size: 12px;">
              🆕 Kiểm Tra Bài Hát Mới Cập Nhật Vào Kho
            </button>
          </div>
          <div id="xmusic-publisher-song-list">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- Tab 3: Search & Add Songs -->
        <div id="tab-search" class="xmusic-content tab-content" style="display: none;">
          <div class="xmusic-search-box">
            <span class="xmusic-search-icon">🔍</span>
            <input type="text" id="xmusic-live-search" class="xmusic-search-input" placeholder="Tìm tên bài hát hoặc ca sĩ (Online + Nhà phát hành)..." />
          </div>
          <div id="xmusic-search-results" class="xmusic-search-results"></div>
          <div style="font-size: 12px; color: #94a3b8; text-align: center; margin-top: 14px; line-height: 1.6;">
            Tìm kiếm kết hợp thông minh: Tìm trên toàn bộ kho online và toàn bộ các bài hát độc quyền từ các Playlist Nhà phát hành.
          </div>
        </div>

        
        <!-- Tab 5: GitHub Update Center -->
        <div id="tab-update" class="xmusic-content tab-content" style="display: none;">
          <div class="xmusic-update-card">
            <div class="xmusic-update-status">
              <span style="font-size: 22px;">🚀</span>
              <div>
                <div style="font-weight: 700; color: #fff; font-size: 14px;">Trung Tâm Cập Nhật GitHub</div>
                <div style="font-size: 12px; color: #94a3b8; margin-top: 2px;">
                  Bản hiện tại: <span class="xmusic-ver-pill current">v${APP_VERSION}</span> • 300 bài tuyển chọn
                </div>
              </div>
            </div>

            <!-- Locked Official Repository Card -->
            <div style="background: rgba(15, 23, 42, 0.65); border: 1px solid rgba(99, 102, 241, 0.4); border-radius: 10px; padding: 12px 14px; margin-bottom: 14px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                <span style="font-size: 11px; font-weight: 700; color: #a5b4fc; text-transform: uppercase; letter-spacing: 0.5px;">Kho Nguồn Chính Thức (Admin Duy Nhất)</span>
                <span style="font-size: 10.5px; background: rgba(16, 185, 129, 0.2); color: #34d399; padding: 2px 8px; border-radius: 12px; border: 1px solid rgba(16, 185, 129, 0.4); font-weight: 700;">🔒 ĐÃ KHÓA BẢO MẬT</span>
              </div>
              <div style="font-weight: 700; color: #38bdf8; font-size: 13.5px; font-family: monospace;">
                hotrocvst-cell/xmusic-station
              </div>
              <div style="font-size: 11px; color: #64748b; margin-top: 4px; line-height: 1.4;">
                Nguồn cập nhật được khóa cứng từ Admin. Người dùng không thể can thiệp hoặc thay đổi địa chỉ khác.
              </div>
            </div>

            <button id="xmusic-btn-check-github" class="xmusic-btn-primary" style="width: 100%;">
              🔍 Kiểm Tra Bản Cập Nhật Từ Admin (GitHub)
            </button>

            <!-- Live check result area -->
            <div id="xmusic-github-check-result" style="margin-top: 14px;"></div>
          </div>
        </div>

        <!-- Tab 4: Configuration -->
        <div id="tab-config" class="xmusic-content tab-content" style="display: none;">
          <div class="xmusic-form-group">
            <label class="xmusic-form-label">Tài khoản XMusicStation</label>
            <input type="text" id="xmusic-cfg-user" class="xmusic-input" value="${auth.username || ''}" placeholder="Nhập tên tài khoản" />
          </div>
          <div class="xmusic-form-group">
            <label class="xmusic-form-label">Mật khẩu</label>
            <input type="password" id="xmusic-cfg-pass" class="xmusic-input" value="${auth.password || ''}" placeholder="Nhập mật khẩu" />
          </div>
          <div class="xmusic-form-group">
            <label class="xmusic-checkbox-label">
              <input type="checkbox" id="xmusic-cfg-autologin" ${auth.autoLogin ? 'checked' : ''} />
              <span>Tự động đăng nhập khi mở trang</span>
            </label>
          </div>
          <div style="display: flex; gap: 10px; margin-top: 16px;">
            <button id="xmusic-btn-save-cfg" class="xmusic-btn-primary" style="flex: 1;">💾 Lưu Cấu Hình</button>
            <button id="xmusic-btn-relogin" class="xmusic-btn-secondary" style="flex: 1;">🔑 Đăng Nhập Lại</button>
          </div>
        </div>

        <!-- Bottom Actions Bar -->
        <div class="xmusic-bottom-bar">
          <button id="xmusic-btn-new-pl" class="xmusic-btn-secondary" style="flex: 1;">➕ Tạo List</button>
          <button id="xmusic-btn-share-pl" class="xmusic-btn-secondary" style="flex: 1;" title="Chia sẻ playlist hiện tại (Mã / File)">🔗 Chia Sẻ</button>
          <button id="xmusic-btn-import" class="xmusic-btn-secondary" style="flex: 1;" title="Nhập playlist từ File sao lưu JSON hoặc Mã chia sẻ">📥 Nhập</button>
          <button id="xmusic-btn-sync-cloud" class="xmusic-btn-secondary" style="flex: 1.2;" title="Kiểm tra và đồng bộ kho nhạc từ GitHub Admin">☁️ Cập Nhật</button>
          <button id="xmusic-btn-export" class="xmusic-btn-secondary" style="flex: 0.8;" title="Xuất sao lưu JSON">📤 Xuất</button>
          <button id="xmusic-btn-reset-pl" class="xmusic-btn-secondary" style="flex: 0.8;" title="Khôi phục 3 playlist mẫu v2.5.0 (300 bài)">🔄 Mẫu</button>
          <input type="file" id="xmusic-file-import" accept=".json" style="display: none;" />
        </div>
      </aside>
    `;

    const targetContainer = document.body || document.documentElement;
    if (targetContainer) {
      targetContainer.appendChild(root);
      console.log('[XMusic Assistant] Floating button & Left Sidebar injected into DOM.');
    }

    bindSidebarEvents();
    renderCurrentPlaylistSongs();
    updateQueueCountUI();
    loadAndRenderPublisherTab();
  } catch (err) {
    console.error('[XMusic Assistant] Error injecting Left Sidebar Widget:', err);
  }
}

  function renderCurrentPlaylistSongs() {
    const playlists = getPlaylists();
    const activeId = getActivePlaylistId();
    const playlist = playlists.find(p => p.id === activeId);
    const container = document.getElementById('xmusic-song-list');
    const metaText = document.getElementById('xmusic-list-meta-text');
    const undoBtn = document.getElementById('xmusic-btn-undo-shuffle');

    if (!container) return;

    if (undoBtn) {
      undoBtn.style.display = (lastPlaylistUndoState && lastPlaylistUndoState.playlistId === activeId) ? 'inline-block' : 'none';
    }

    if (!playlist || !playlist.songs || playlist.songs.length === 0) {
      if (metaText) metaText.innerText = '0 bài hát';
      container.innerHTML = '<div style="text-align: center; color: #64748b; padding: 32px 0; font-size: 13px;">Chưa có bài hát nào trong playlist này.<br>Chuyển qua tab <b>"List Nhà Phát Hành"</b> hoặc <b>"Tìm & Thêm Bài"</b> để thêm nhạc!</div>';
      return;
    }

    const totalSec = playlist.songs.reduce((acc, s) => acc + (s.duration || 0), 0);
    const min = Math.round(totalSec / 60);
    if (metaText) metaText.innerText = `${playlist.songs.length} bài hát • ~${min} phút`;

    container.innerHTML = playlist.songs.map((song, idx) => `
      <div class="xmusic-song-item" data-index="${idx}">
        <div class="xmusic-song-info">
          <div class="xmusic-song-title">${idx + 1}. ${song.title}</div>
          <div class="xmusic-song-meta">${(song.artists || []).join(', ') || 'Nhiều ca sĩ'} • ${formatDuration(song.duration)}</div>
        </div>
        <div class="xmusic-song-actions">
          <button class="xmusic-btn-sm xmusic-btn-play-single" data-index="${idx}" title="Nạp bài này vào Đang Phát">▶</button>
          <button class="xmusic-btn-sm xmusic-btn-move-up" data-index="${idx}" title="Lên trên" ${idx === 0 ? 'disabled' : ''}>▲</button>
          <button class="xmusic-btn-sm xmusic-btn-move-down" data-index="${idx}" title="Xuống dưới" ${idx === playlist.songs.length - 1 ? 'disabled' : ''}>▼</button>
          <button class="xmusic-btn-sm xmusic-btn-del" data-index="${idx}" title="Xóa">✕</button>
        </div>
      </div>
    `).join('');

    // Play single song
    container.querySelectorAll('.xmusic-btn-play-single').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.index);
        const song = playlist.songs[idx];
        if (song) {
          showToast('Đang thêm bài hát vào hàng đợi phát...', 'info', 1500);
          addSongToQueue(song).then(ok => {
            if (ok) {
              updateQueueCountUI();
              showToast('Đã thêm "' + song.title + '" vào đang phát!', 'success', 2500);
            }
          });
        }
      };
    });

    container.querySelectorAll('.xmusic-btn-move-up').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.index);
        if (idx > 0) {
          const temp = playlist.songs[idx];
          playlist.songs[idx] = playlist.songs[idx - 1];
          playlist.songs[idx - 1] = temp;
          savePlaylists(playlists);
          renderCurrentPlaylistSongs();
        }
      };
    });

    container.querySelectorAll('.xmusic-btn-move-down').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.index);
        if (idx < playlist.songs.length - 1) {
          const temp = playlist.songs[idx];
          playlist.songs[idx] = playlist.songs[idx + 1];
          playlist.songs[idx + 1] = temp;
          savePlaylists(playlists);
          renderCurrentPlaylistSongs();
        }
      };
    });

    container.querySelectorAll('.xmusic-btn-del').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.index);
        const removed = playlist.songs.splice(idx, 1);
        savePlaylists(playlists);
        renderCurrentPlaylistSongs();
        updatePlaylistSelect();
        showToast('Đã xóa bài "' + (removed[0]?.title || '') + '"', 'info', 1500);
      };
    });
  }

  function updatePlaylistSelect() {
    const select = document.getElementById('xmusic-playlist-select');
    if (!select) return;
    const playlists = getPlaylists();
    const activeId = getActivePlaylistId();
    select.innerHTML = playlists.map(p => `<option value="${p.id}" ${p.id === activeId ? 'selected' : ''}>${p.name} (${p.songs.length} bài)</option>`).join('');
  }

  function formatDuration(sec) {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  // Publisher Tab Renderer
  async function loadAndRenderPublisherTab() {
    const pubSelect = document.getElementById('xmusic-publisher-select');
    const pubMeta = document.getElementById('xmusic-pub-meta');
    const songContainer = document.getElementById('xmusic-publisher-song-list');
    const cloneBtn = document.getElementById('xmusic-btn-clone-publisher');

    if (!pubSelect || !songContainer) return;

    let pubPlaylists = getPublisherPlaylists();
    if (pubPlaylists.length === 0) {
      pubPlaylists = await fetchPublisherPlaylists();
    }

    if (!pubPlaylists || pubPlaylists.length === 0) {
      if (pubMeta) pubMeta.innerText = 'Chưa thể kết nối kho bài hát nhà phát hành.';
      pubSelect.innerHTML = '<option value="">Không có dữ liệu</option>';
      songContainer.innerHTML = '<div style="text-align: center; color: #64748b; padding: 20px;">Vui lòng đăng nhập lại để xem danh sách nhà phát hành.</div>';
      return;
    }

    if (pubMeta) pubMeta.innerText = `Có ${pubPlaylists.length} danh sách phát có sẵn từ nhà phát hành`;

    pubSelect.innerHTML = pubPlaylists.map((p, idx) => 
      `<option value="${p.id}" ${idx === 0 ? 'selected' : ''}>${p.name} (${p.songDetails ? p.songDetails.length : (p.songKeys?.length || 0)} bài)</option>`
    ).join('');

    function renderPublisherSongList(songList, showDate = false) {
      songContainer.innerHTML = songList.map((song, idx) => {
        let dateStr = '';
        if (showDate && song.modifiedAt) {
          const d = new Date(song.modifiedAt);
          if (!isNaN(d.getTime())) {
            dateStr = ` • 📅 ${d.toLocaleDateString('vi-VN')}`;
          }
        }
        const sourceBadge = showDate && song.fromPublisherPlaylist
          ? `<div style="font-size: 10.5px; color: #38bdf8; margin-top: 2px;">📻 ${escapeHtml(song.fromPublisherPlaylist)}</div>`
          : '';
        return `
        <div class="xmusic-song-item" data-key="${song.key}">
          <div class="xmusic-song-info">
            <div class="xmusic-song-title">${idx + 1}. ${song.title}</div>
            <div class="xmusic-song-meta">${(song.artists || []).join(', ') || 'Nhiều ca sĩ'} • ${formatDuration(song.duration)}${dateStr}</div>
            ${sourceBadge}
          </div>
          <div class="xmusic-song-actions">
            <button class="xmusic-btn-sm xmusic-btn-add-to-mine" data-idx="${idx}" title="Thêm vào Playlist cá nhân đang chọn">+ List tôi</button>
            <button class="xmusic-btn-sm xmusic-btn-queue-single" data-idx="${idx}" title="Nạp trực tiếp vào hàng đợi đang phát">▶ Queue</button>
          </div>
        </div>
      `;
      }).join('');

      songContainer.querySelectorAll('.xmusic-btn-add-to-mine').forEach(btn => {
        btn.onclick = () => {
          try {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const song = songList[idx];
            if (song) addSongToActivePlaylist(song);
          } catch (e) {
            console.error('[XMusic Assistant] Lỗi thêm bài từ nhà phát hành:', e);
          }
        };
      });

      songContainer.querySelectorAll('.xmusic-btn-queue-single').forEach(btn => {
        btn.onclick = () => {
          try {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const song = songList[idx];
            if (!song) return;
            showToast('Đang nạp bài hát vào hàng đợi phát...', 'info', 1500);
            addSongToQueue(song).then(ok => {
              if (ok) {
                updateQueueCountUI();
                showToast('Đã thêm "' + song.title + '" vào đang phát!', 'success', 2500);
              }
            });
          } catch (e) {
            console.error('[XMusic Assistant] Lỗi nạp queue bài từ nhà phát hành:', e);
          }
        };
      });
    }

    function renderPublisherSongsForSelected() {
      const selectedId = pubSelect.value;
      const currentPub = pubPlaylists.find(p => String(p.id) === String(selectedId));
      if (!currentPub || !currentPub.songDetails || currentPub.songDetails.length === 0) {
        songContainer.innerHTML = '<div style="text-align: center; color: #64748b; padding: 20px;">Danh sách này chưa có bài hát chi tiết.</div>';
        return;
      }

      if (pubMeta) pubMeta.innerText = `Có ${pubPlaylists.length} danh sách phát có sẵn từ nhà phát hành`;
      const songList = currentPub.songDetails || currentPub.songs || [];
      renderPublisherSongList(songList, false);
    }

    pubSelect.onchange = renderPublisherSongsForSelected;
    renderPublisherSongsForSelected();

    if (cloneBtn) {
      cloneBtn.onclick = () => {
        clonePublisherPlaylist(pubSelect.value);
      };
    }

    const recentBtn = document.getElementById('xmusic-btn-recent-songs');
    if (recentBtn) {
      recentBtn.onclick = async () => {
        recentBtn.disabled = true;
        recentBtn.innerText = '⏳ Đang quét bài hát mới từ kho nhạc...';
        try {
          const freshPlaylists = await fetchPublisherPlaylists();
          if (freshPlaylists && freshPlaylists.length > 0) {
            pubPlaylists = freshPlaylists;
          }
          const allPubSongs = getAllPublisherSongs();
          const newest = [...allPubSongs]
            .sort((a, b) => (b.modifiedAt || 0) - (a.modifiedAt || 0))
            .slice(0, 50);

          if (newest.length === 0) {
            songContainer.innerHTML = '<div style="text-align: center; color: #64748b; padding: 20px;">Chưa có dữ liệu bài hát mới.</div>';
            return;
          }
          if (pubMeta) {
            pubMeta.innerText = `🆕 Top ${newest.length} bài hát mới cập nhật gần nhất (trên tổng ${allPubSongs.length} bài)`;
          }
          renderPublisherSongList(newest, true);
          showToast(`Đã lọc ${newest.length} bài hát mới cập nhật nhất!`, 'success', 2000);
        } catch (err) {
          showToast('Lỗi khi kiểm tra bài hát mới: ' + err.message, 'error');
        } finally {
          recentBtn.disabled = false;
          recentBtn.innerText = '🆕 Kiểm Tra Bài Hát Mới Cập Nhật Vào Kho';
        }
      };
    }
  }

  
  // ==========================================
  // MODAL & SHARE & SYNC ENGINE (v2.5.0)
  // ==========================================
  const CURATED_IDS = ['playlist-soi-dong-remix', 'playlist-rap-viet-thinh-hanh', 'playlist-party-dance-remix', 'playlist-ballad-cam-xuc'];

  function showModal(title, bodyHtml, onMount) {
    const existing = document.getElementById('xmusic-active-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'xmusic-active-modal';
    overlay.className = 'xmusic-modal-overlay';
    overlay.innerHTML = `
      <div class="xmusic-modal-card">
        <div class="xmusic-modal-header">
          <div class="xmusic-modal-title">${title}</div>
          <button class="xmusic-modal-close" id="xmusic-modal-btn-close">✕</button>
        </div>
        <div class="xmusic-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeModal = () => overlay.remove();
    const closeBtn = overlay.querySelector('#xmusic-modal-btn-close');
    if (closeBtn) closeBtn.onclick = closeModal;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeModal();
    };

    if (typeof onMount === 'function') {
      onMount(overlay, closeModal);
    }
  }

  function createShareCode(playlist) {
    if (!playlist) return '';
    const compact = {
      n: playlist.name,
      d: playlist.description,
      s: (playlist.songs || []).map(s => ({
        k: s.key,
        t: s.title,
        a: s.artists || [],
        d: s.duration || 0,
        u: s.streamUrl || '',
        i: s.image || ''
      }))
    };
    const jsonStr = JSON.stringify(compact);
    const b64 = btoa(encodeURIComponent(jsonStr).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode('0x' + p1);
    }));
    return 'XMPL2:' + b64;
  }

  function decodeShareCode(codeStr) {
    const clean = codeStr.trim();
    let jsonStr = '';
    if (clean.startsWith('XMPL2:') || clean.startsWith('XMPL:')) {
      const b64 = clean.replace(/^XMPL[0-9]*:/, '');
      jsonStr = decodeURIComponent(Array.prototype.map.call(atob(b64), c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
    } else if (clean.startsWith('{') || clean.startsWith('[')) {
      jsonStr = clean;
    } else {
      throw new Error('Mã không hợp lệ (cần bắt đầu bằng XMPL2: hoặc file JSON chuẩn)');
    }

    const obj = JSON.parse(jsonStr);
    if (Array.isArray(obj)) return obj;
    if (obj.n && Array.isArray(obj.s)) {
      return {
        id: 'playlist-shared-' + Date.now(),
        name: obj.n,
        description: obj.d || ('Được chia sẻ ngày ' + new Date().toLocaleDateString('vi-VN')),
        createdAt: new Date().toISOString(),
        songs: obj.s.map(s => ({
          key: s.k || s.key,
          title: s.t || s.title,
          artists: s.a || s.artists || [],
          duration: s.d || s.duration || 0,
          streamUrl: s.u || s.streamUrl || '',
          image: s.i || s.image || ''
        }))
      };
    }
    if (obj.name && Array.isArray(obj.songs)) {
      return {
        id: obj.id || ('playlist-shared-' + Date.now()),
        name: obj.name,
        description: obj.description || '',
        createdAt: obj.createdAt || new Date().toISOString(),
        songs: obj.songs
      };
    }
    throw new Error('Dữ liệu không đúng cấu trúc playlist chuẩn');
  }

  function smartUpdatePlaylists(newCuratedPlaylists, keepUserCustom = true, targetVersion = null) {
    const current = getPlaylists();
    const verToSave = targetVersion || (newCuratedPlaylists[0] && newCuratedPlaylists[0].version) || APP_VERSION;
    if (!keepUserCustom) {
      savePlaylists(newCuratedPlaylists);
      localStorage.setItem(STORAGE_KEYS.PLAYLISTS_VERSION, verToSave);
      return newCuratedPlaylists;
    }
    const userCustomPlaylists = current.filter(p => !CURATED_IDS.includes(p.id));
    const merged = [...newCuratedPlaylists, ...userCustomPlaylists];
    savePlaylists(merged);
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS_VERSION, verToSave);
    return merged;
  }

  function openShareModal(playlist) {
    if (!playlist) {
      showToast('Vui lòng chọn playlist muốn chia sẻ!', 'error');
      return;
    }
    const shareCode = createShareCode(playlist);
    const bodyHtml = `
      <div style="font-weight: 700; font-size: 15px; color: #38bdf8; margin-bottom: 4px;">
        🎵 ${escapeHtml(playlist.name)}
      </div>
      <div style="color: #94a3b8; font-size: 12px; margin-bottom: 14px;">
        ${playlist.songs ? playlist.songs.length : 0} bài hát • ${escapeHtml(playlist.description || '')}
      </div>

      <div style="background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 12px; margin-bottom: 14px;">
        <div style="font-weight: 700; color: #a5b4fc; font-size: 12.5px; margin-bottom: 4px;">
          📋 CÁCH 1: MÃ CHIA SẺ NHANH (Gửi qua Zalo, Messenger, Teams...)
        </div>
        <div style="font-size: 11.5px; color: #94a3b8; margin-bottom: 8px; line-height: 1.4;">
          Mã bên dưới chứa toàn bộ danh sách bài hát. Người nhận chỉ cần bấm nút <b>"📥 Nhập"</b> trên công cụ XMusic và dán mã vào là nghe được ngay!
        </div>
        <textarea id="xmusic-share-code-box" class="xmusic-share-textarea" readonly style="width: 100%; height: 75px; font-family: monospace; font-size: 11px; background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 6px; color: #cbd5e1; padding: 8px;">${shareCode}</textarea>
        <button id="xmusic-btn-copy-code" class="xmusic-btn-primary" style="width: 100%; margin-top: 8px;">
          📋 Sao Chép Mã Chia Sẻ (1-Click)
        </button>
      </div>

      <div style="background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 12px;">
        <div style="font-weight: 700; color: #34d399; font-size: 12.5px; margin-bottom: 4px;">
          💾 CÁCH 2: TẢI FILE JSON RIÊNG
        </div>
        <div style="font-size: 11.5px; color: #94a3b8; margin-bottom: 8px;">
          Lưu file <code>.json</code> về máy để chia sẻ đính kèm hoặc sao lưu riêng playlist này.
        </div>
        <button id="xmusic-btn-dl-json" class="xmusic-btn-secondary" style="width: 100%;">
          💾 Tải File JSON (${escapeHtml(playlist.name)}.json)
        </button>
      </div>
    `;

    showModal('🔗 Chia Sẻ Playlist Cho Người Khác', bodyHtml, (overlay, closeModal) => {
      const copyBtn = overlay.querySelector('#xmusic-btn-copy-code');
      if (copyBtn) {
        copyBtn.onclick = () => {
          navigator.clipboard.writeText(shareCode).then(() => {
            showToast('✓ Đã sao chép mã chia sẻ vào Clipboard!', 'success');
          }).catch(() => {
            const ta = overlay.querySelector('#xmusic-share-code-box');
            if (ta) {
              ta.select();
              document.execCommand('copy');
              showToast('✓ Đã sao chép mã chia sẻ!', 'success');
            }
          });
        };
      }

      const dlBtn = overlay.querySelector('#xmusic-btn-dl-json');
      if (dlBtn) {
        dlBtn.onclick = () => {
          const blob = new Blob([JSON.stringify(playlist, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = (playlist.name.replace(/[^a-zA-Z0-9-_]/g, '_') || 'playlist') + '.json';
          a.click();
          URL.revokeObjectURL(url);
          showToast('Đã tải xuống file ' + a.download, 'success');
        };
      }
    });
  }

  function openImportModal() {
    const bodyHtml = `
      <div style="background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 10px; padding: 12px; margin-bottom: 14px;">
        <div style="font-weight: 700; color: #a5b4fc; font-size: 13px; margin-bottom: 4px;">
          📁 CÁCH 1: NHẬP TỪ FILE SAO LƯU JSON TRÊN MÁY
        </div>
        <div style="font-size: 11.5px; color: #94a3b8; margin-bottom: 10px;">
          Khôi phục playlist từ file bạn đã bấm <b>"📤 Xuất"</b> hoặc file <code>.json</code> được người khác gửi.
        </div>
        <button id="xmusic-btn-choose-file" class="xmusic-btn-primary" style="width: 100%;">
          📂 Chọn File JSON Từ Máy Tính Của Bạn
        </button>
      </div>

      <div style="background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 12px;">
        <div style="font-weight: 700; color: #38bdf8; font-size: 13px; margin-bottom: 4px;">
          📋 CÁCH 2: DÁN MÃ CHIA SẺ HOẶC LINK URL
        </div>
        <div style="font-size: 11.5px; color: #94a3b8; margin-bottom: 8px;">
          Dán mã chia sẻ (bắt đầu bằng <code>XMPL2:</code>) hoặc đường link file JSON:
        </div>
        <textarea id="xmusic-import-input" class="xmusic-share-textarea" placeholder="Dán mã XMPL2:... hoặc nội dung JSON vào đây..." style="width: 100%; height: 70px; font-family: monospace; font-size: 11px; background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 6px; color: #cbd5e1; padding: 8px;"></textarea>
        <div id="xmusic-import-preview" style="margin-top: 8px; font-size: 12px; min-height: 20px;"></div>
        <div style="display: flex; gap: 8px; margin-top: 10px;">
          <button id="xmusic-btn-preview-import" class="xmusic-btn-secondary" style="flex: 1;">🔍 Kiểm Tra</button>
          <button id="xmusic-btn-confirm-import" class="xmusic-btn-primary" style="flex: 1;" disabled>➕ Thêm Vào Danh Sách</button>
        </div>
      </div>
    `;

    showModal('📥 Nhập Playlist (File JSON / Mã Chia Sẻ)', bodyHtml, (overlay, closeModal) => {
      // Cách 1: Chọn file JSON
      const chooseFileBtn = overlay.querySelector('#xmusic-btn-choose-file');
      const fileInput = document.getElementById('xmusic-file-import');
      if (chooseFileBtn && fileInput) {
        chooseFileBtn.onclick = () => {
          fileInput.click();
        };
      }

      // Cách 2: Nhập mã
      const inputEl = overlay.querySelector('#xmusic-import-input');
      const previewEl = overlay.querySelector('#xmusic-import-preview');
      const previewBtn = overlay.querySelector('#xmusic-btn-preview-import');
      const confirmBtn = overlay.querySelector('#xmusic-btn-confirm-import');

      let parsedData = null;

      const runPreview = async () => {
        const text = inputEl.value.trim();
        if (!text) {
          previewEl.innerHTML = '<span style="color: #f87171;">Vui lòng nhập mã hoặc URL!</span>';
          confirmBtn.disabled = true;
          return;
        }

        previewEl.innerHTML = '<span style="color: #94a3b8;">Đang kiểm tra và giải mã...</span>';

        try {
          if (text.startsWith('http://') || text.startsWith('https://')) {
            const res = await fetch(text);
            const json = await res.json();
            parsedData = decodeShareCode(JSON.stringify(json));
          } else {
            parsedData = decodeShareCode(text);
          }

          if (Array.isArray(parsedData)) {
            previewEl.innerHTML = `<span style="color: #34d399; font-weight: 600;">✓ Hợp lệ: Bộ sưu tập gồm ${parsedData.length} playlist (${parsedData.reduce((acc, p) => acc + (p.songs ? p.songs.length : 0), 0)} bài hát).</span>`;
            confirmBtn.disabled = false;
          } else if (parsedData && parsedData.name) {
            previewEl.innerHTML = `<span style="color: #34d399; font-weight: 600;">✓ Hợp lệ:</span> <b>${escapeHtml(parsedData.name)}</b> (${parsedData.songs ? parsedData.songs.length : 0} bài hát).`;
            confirmBtn.disabled = false;
          } else {
            previewEl.innerHTML = '<span style="color: #f87171;">Không nhận dạng được playlist hợp lệ!</span>';
            confirmBtn.disabled = true;
          }
        } catch (e) {
          previewEl.innerHTML = `<span style="color: #f87171;">Lỗi giải mã: ${escapeHtml(e.message)}</span>`;
          confirmBtn.disabled = true;
        }
      };

      if (previewBtn) previewBtn.onclick = runPreview;
      if (inputEl) {
        inputEl.oninput = () => {
          if (inputEl.value.trim().length > 15) runPreview();
        };
      }

      if (confirmBtn) {
        confirmBtn.onclick = () => {
          if (!parsedData) return;
          const playlists = getPlaylists();
          if (Array.isArray(parsedData)) {
            parsedData.forEach(p => {
              if (!p.id) p.id = 'playlist-shared-' + Date.now() + Math.random().toString(36).substring(2, 5);
              playlists.push(p);
            });
            savePlaylists(playlists);
            setActivePlaylistId(parsedData[0].id);
            showToast(`Đã nạp thành công ${parsedData.length} playlist mới!`, 'success');
          } else {
            parsedData.id = 'playlist-shared-' + Date.now();
            playlists.push(parsedData);
            savePlaylists(playlists);
            setActivePlaylistId(parsedData.id);
            showToast(`Đã thêm playlist "${parsedData.name}" (${parsedData.songs.length} bài)!`, 'success');
          }
          updatePlaylistSelect();
          renderCurrentPlaylistSongs();
          closeModal();
        };
      }
    });
  }

  function openSyncCloudModal() {
    // Chuyển thẳng sang tab "🚀 Cập Nhật" và kích hoạt kiểm tra ngay
    const updateTabBtn = document.querySelector('.xmusic-tab-btn[data-tab="tab-update"]');
    if (updateTabBtn) {
      updateTabBtn.click();
      const resEl = document.getElementById('xmusic-github-check-result');
      if (resEl) {
        checkGithubUpdates(resEl);
      }
      showToast('Đang kết nối trung tâm cập nhật GitHub Admin...', 'info', 1500);
    }
  }

  function bindSidebarEvents() {
    const floatBtn = document.getElementById('xmusic-floating-btn');
    const sidebar = document.getElementById('xmusic-sidebar');
    const backdrop = document.getElementById('xmusic-backdrop');
    const closeBtn = document.getElementById('xmusic-btn-close-sidebar');
    const queueBtn = document.getElementById('xmusic-btn-queue');
    const shuffleQueueBtn = document.getElementById('xmusic-btn-shuffle-queue');
    const clearQueueBtn = document.getElementById('xmusic-btn-clear-queue');
    const playlistSelect = document.getElementById('xmusic-playlist-select');
    const autoPopCheck = document.getElementById('xmusic-check-autopop');
    const shuffleCheck = document.getElementById('xmusic-check-shuffle');
    const btnShuffleList = document.getElementById('xmusic-btn-shuffle-list');
    const btnUndoShuffle = document.getElementById('xmusic-btn-undo-shuffle');

    function openSidebar() {
      if (sidebar) sidebar.classList.add('open');
      if (backdrop) backdrop.classList.add('active');
      updateQueueCountUI();
      fetchPublisherPlaylists().then(() => loadAndRenderPublisherTab());
    }

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('open');
      if (backdrop) backdrop.classList.remove('active');
    }

    if (floatBtn) floatBtn.onclick = openSidebar;
    if (closeBtn) closeBtn.onclick = closeSidebar;
    if (backdrop) backdrop.onclick = closeSidebar;

    // Shuffle Buttons
    if (btnShuffleList) {
      btnShuffleList.onclick = shuffleCurrentPlaylist;
    }

    if (btnUndoShuffle) {
      btnUndoShuffle.onclick = undoShuffleCurrentPlaylist;
    }

    // Clear Queue
    if (clearQueueBtn) {
      clearQueueBtn.onclick = () => {
        if (confirm('Xác nhận xóa sạch hàng đợi phát nhạc hiện tại?')) {
          clearCurrentQueue();
        }
      };
    }

    // Playlist Change
    if (playlistSelect) {
      playlistSelect.onchange = (e) => {
        setActivePlaylistId(e.target.value);
        lastPlaylistUndoState = null;
        renderCurrentPlaylistSongs();
      };
    }

    // Standard Queue Button Click
    if (queueBtn) {
      queueBtn.onclick = () => {
        const playlists = getPlaylists();
        const activeId = getActivePlaylistId();
        const playlist = playlists.find(p => p.id === activeId);
        if (playlist) populateQueue(playlist, false);
      };
    }

    // Shuffle & Queue Button Click
    if (shuffleQueueBtn) {
      shuffleQueueBtn.onclick = () => {
        const playlists = getPlaylists();
        const activeId = getActivePlaylistId();
        const playlist = playlists.find(p => p.id === activeId);
        if (playlist) populateQueue(playlist, true);
      };
    }

    // Checkboxes
    if (autoPopCheck) {
      autoPopCheck.onchange = (e) => {
        setAutoPopulateEnabled(e.target.checked);
        showToast(e.target.checked ? 'Đã bật tự động nạp playlist khi vào web' : 'Đã tắt tự động nạp playlist', 'info');
      };
    }

    if (shuffleCheck) {
      shuffleCheck.onchange = (e) => {
        setShuffleOnQueueEnabled(e.target.checked);
        showToast(e.target.checked ? 'Đã bật tự động xáo trộn ngẫu nhiên khi nạp queue' : 'Đã tắt trộn bài khi nạp', 'info');
      };
    }

    // Tabs Switching
    document.querySelectorAll('.xmusic-tab-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.xmusic-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
        btn.classList.add('active');
        const targetId = btn.dataset.tab;
        const target = document.getElementById(targetId);
        if (target) target.style.display = 'block';

        if (targetId === 'tab-publisher') {
          loadAndRenderPublisherTab();
        }
        if (targetId === 'tab-update') {
          const resEl = document.getElementById('xmusic-github-check-result');
          if (resEl && !resEl.hasChildNodes()) {
            checkGithubUpdates(resEl);
          }
        }
      };
    });

    // Create New Playlist
    const newPlBtn = document.getElementById('xmusic-btn-new-pl');
    if (newPlBtn) {
      newPlBtn.onclick = () => {
        const name = prompt('Nhập tên Playlist mới:');
        if (name && name.trim()) {
          const playlists = getPlaylists();
          const newPl = {
            id: 'playlist-' + Date.now(),
            name: name.trim(),
            description: 'Tạo ngày ' + new Date().toLocaleDateString('vi-VN'),
            createdAt: new Date().toISOString(),
            songs: []
          };
          playlists.push(newPl);
          savePlaylists(playlists);
          setActivePlaylistId(newPl.id);
          updatePlaylistSelect();
          renderCurrentPlaylistSongs();
          showToast('Đã tạo playlist "' + newPl.name + '"', 'success');
        }
      };
    }

    // Share & Sync Actions (v2.2.0)
    const sharePlBtn = document.getElementById('xmusic-btn-share-pl');
    const shareCurrBtn = document.getElementById('xmusic-btn-share-curr');
    const importCodeBtn = document.getElementById('xmusic-btn-import-code');
    const syncCloudBtn = document.getElementById('xmusic-btn-sync-cloud');

    const handleShareActive = () => {
      const playlists = getPlaylists();
      const activeId = getActivePlaylistId();
      const pl = playlists.find(p => p.id === activeId);
      if (pl) openShareModal(pl);
    };

    if (sharePlBtn) sharePlBtn.onclick = handleShareActive;
    if (shareCurrBtn) shareCurrBtn.onclick = handleShareActive;
    const importBtn = document.getElementById('xmusic-btn-import');
    if (importBtn) importBtn.onclick = () => openImportModal();
    if (importCodeBtn) importCodeBtn.onclick = () => openImportModal();
    if (syncCloudBtn) syncCloudBtn.onclick = () => openSyncCloudModal();

    // Reset to Sample Playlists
    
    // GitHub Update Center bindings (Locked to official Admin source)
    const btnCheckGithub = document.getElementById('xmusic-btn-check-github');
    const resultArea = document.getElementById('xmusic-github-check-result');

    if (btnCheckGithub && resultArea) {
      btnCheckGithub.onclick = () => {
        checkGithubUpdates(resultArea);
      };
    }

    const resetPlBtn = document.getElementById('xmusic-btn-reset-pl');
    if (resetPlBtn) {
      resetPlBtn.onclick = () => {
        if (confirm('Khôi phục lại 3 playlist mẫu tuyển chọn V-Pop đỉnh cao (300 bài hát)?')) {
          savePlaylists(DEFAULT_PLAYLISTS);
          setActivePlaylistId(DEFAULT_PLAYLISTS[0].id);
          updatePlaylistSelect();
          renderCurrentPlaylistSongs();
          showToast('Đã khôi phục 3 danh sách phát mẫu tuyển chọn v2.5.0 (300 bài)!', 'success');
        }
      };
    }

    // Export Playlists
    const exportBtn = document.getElementById('xmusic-btn-export');
    if (exportBtn) {
      exportBtn.onclick = () => {
        const playlists = getPlaylists();
        const blob = new Blob([JSON.stringify(playlists, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'xmusic_playlists_backup.json';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Đã xuất file xmusic_playlists_backup.json', 'success');
      };
    }

    // File Import Change Listener
    const fileImport = document.getElementById('xmusic-file-import');
    if (fileImport) {
      fileImport.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            const imported = JSON.parse(evt.target.result);
            if (Array.isArray(imported) && imported.length > 0) {
              savePlaylists(imported);
              setActivePlaylistId(imported[0].id);
              updatePlaylistSelect();
              renderCurrentPlaylistSongs();
              showToast('Đã nhập thành công ' + imported.length + ' playlist!', 'success');
            } else {
              showToast('File JSON không hợp lệ!', 'error');
            }
          } catch (err) {
            showToast('Lỗi đọc file: ' + err.message, 'error');
          }
        };
        reader.readAsText(file);
      };
    }

    // Hybrid Song Search in Tab 3
    const searchInput = document.getElementById('xmusic-live-search');
    const searchResults = document.getElementById('xmusic-search-results');
    let searchTimer = null;

    if (searchInput && searchResults) {
      searchInput.oninput = () => {
        clearTimeout(searchTimer);
        const kw = searchInput.value.trim();
        if (!kw) {
          searchResults.style.display = 'none';
          searchResults.innerHTML = '';
          return;
        }

        searchTimer = setTimeout(async () => {
          searchResults.style.display = 'block';
          searchResults.innerHTML = '<div style="padding: 14px; text-align: center; color: #94a3b8; font-size: 12px;">Đang tìm kiếm bài hát thông minh...</div>';

          try {
            const token = localStorage.getItem('token') || '';
            const kwNorm = normalizeText(kw);

            // 1. Search locally in publisher songs catalog (Instant + covers unsearchable songs)
            const pubSongs = getAllPublisherSongs();
            const matchedPubSongs = pubSongs.filter(s => {
              const t = normalizeText(s.title);
              const a = normalizeText((s.artists || []).join(' '));
              return t.includes(kwNorm) || a.includes(kwNorm);
            });

            // 2. Search online API
            let onlineSongs = [];
            try {
              const res = await fetch('https://web.xmusicstation.com/api/v1/player/playlist/search-songs?keyword=' + encodeURIComponent(kw), {
                headers: {
                  'Token': token,
                  'Authorization': 'Bearer ' + token,
                  'x-bgm-lang': 'vi'
                }
              });
              const data = await res.json();
              if (data.code === 0 && Array.isArray(data.data)) {
                onlineSongs = data.data;
              }
            } catch (err) {}

            // 3. Merge & Deduplicate results
            const combined = [];
            const seenKeys = new Set();

            matchedPubSongs.forEach(s => {
              seenKeys.add(s.key);
              combined.push(Object.assign({}, s, { isFromPublisher: true }));
            });

            onlineSongs.forEach(s => {
              if (!seenKeys.has(s.key)) {
                seenKeys.add(s.key);
                combined.push(Object.assign({}, s, { isFromPublisher: false }));
              }
            });

            if (combined.length === 0) {
              searchResults.innerHTML = '<div style="padding: 14px; text-align: center; color: #94a3b8; font-size: 12px;">Không tìm thấy bài hát phù hợp.</div>';
              return;
            }

            searchResults.innerHTML = combined.slice(0, 20).map((s, idx) => `
              <div class="xmusic-search-result-item">
                <div style="flex: 1; overflow: hidden; margin-right: 10px;">
                  <div style="font-weight: 600; font-size: 13px; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${s.title}
                  </div>
                  <div style="font-size: 11.5px; color: #94a3b8;">
                    ${(s.artists || []).join(', ')} • ${formatDuration(s.duration)}
                  </div>
                  ${s.isFromPublisher ? `<span class="xmusic-tag-source publisher">📻 Kho Nhà Phát Hành: ${s.fromPublisherPlaylist || ''}</span>` : `<span class="xmusic-tag-source online">🌐 Online XMusic</span>`}
                </div>
                <div style="display: flex; gap: 6px;">
                  <button class="xmusic-btn-sm xmusic-btn-add-search" data-idx="${idx}" style="padding: 6px 10px;">+ List tôi</button>
                  <button class="xmusic-btn-sm xmusic-btn-quick-play" data-idx="${idx}" style="padding: 6px 10px; color: #34d399;">▶ Queue</button>
                </div>
              </div>
            `).join('');

            // Add to My Playlist
            searchResults.querySelectorAll('.xmusic-btn-add-search').forEach(addBtn => {
              addBtn.onclick = () => {
                try {
                  const idx = parseInt(addBtn.getAttribute('data-idx'), 10);
                  const songData = combined[idx];
                  if (songData) {
                    addSongToActivePlaylist(songData);
                    addBtn.innerText = '✓ Đã thêm';
                    addBtn.disabled = true;
                    addBtn.style.color = '#4ade80';
                  }
                } catch (e) {
                  console.error('[XMusic Assistant] Lỗi thêm bài từ tìm kiếm:', e);
                }
              };
            });

            // Quick Queue Single Song
            searchResults.querySelectorAll('.xmusic-btn-quick-play').forEach(qBtn => {
              qBtn.onclick = () => {
                try {
                  const idx = parseInt(qBtn.getAttribute('data-idx'), 10);
                  const songData = combined[idx];
                  if (!songData) return;
                  showToast('Đang nạp bài vào hàng đợi...', 'info', 1500);
                  addSongToQueue(songData).then(ok => {
                    if (ok) {
                      updateQueueCountUI();
                      qBtn.innerText = '✓ Đang phát';
                      qBtn.disabled = true;
                      showToast('Đã nạp "' + songData.title + '" vào đang phát!', 'success', 2500);
                    }
                  });
                } catch (e) {
                  console.error('[XMusic Assistant] Lỗi nạp queue bài từ tìm kiếm:', e);
                }
              };
            });

          } catch (e) {
            searchResults.innerHTML = '<div style="padding: 14px; text-align: center; color: #ef4444; font-size: 12px;">Lỗi tìm kiếm: ' + e.message + '</div>';
          }
        }, 300);
      };
    }

    // Save Config
    const saveCfgBtn = document.getElementById('xmusic-btn-save-cfg');
    const reloginBtn = document.getElementById('xmusic-btn-relogin');
    if (saveCfgBtn) {
      saveCfgBtn.onclick = () => {
        const u = document.getElementById('xmusic-cfg-user')?.value.trim();
        const p = document.getElementById('xmusic-cfg-pass')?.value.trim();
        const auto = document.getElementById('xmusic-cfg-autologin')?.checked;

        if (!u || !p) {
          showToast('Vui lòng nhập tài khoản và mật khẩu!', 'error');
          return;
        }

        saveAuthConfig({ username: u, password: p, autoLogin: !!auto });
        showToast('Đã lưu cấu hình tài khoản vào LocalStorage!', 'success');
      };
    }

    // Re-login Button
    if (reloginBtn) {
      reloginBtn.onclick = async () => {
        const u = document.getElementById('xmusic-cfg-user')?.value.trim();
        const p = document.getElementById('xmusic-cfg-pass')?.value.trim();
        if (!u || !p) {
          showToast('Vui lòng nhập tài khoản và mật khẩu!', 'error');
          return;
        }
        showToast('Đang đăng nhập lại...', 'info');
        try {
          const res = await fetch('https://web.xmusicstation.com/api/v1/pub/player/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: u, password: p })
          });
          const d = await res.json();
          if (d.code === 0 && d.data && d.data.token) {
            localStorage.setItem('token', d.data.token);
            localStorage.setItem('userInfo', JSON.stringify(d.data.userInfo));
            saveAuthConfig({ username: u, password: p, autoLogin: true });
            showToast('Đăng nhập lại thành công: ' + (d.data.userInfo.fullname || u), 'success');
            const authStatus = document.getElementById('xmusic-auth-status');
            if (authStatus) {
              authStatus.className = 'xmusic-status-pill logged-in';
              authStatus.innerText = '● ' + u;
            }
            fetchPublisherPlaylists().then(() => loadAndRenderPublisherTab());
          } else {
            showToast('Đăng nhập thất bại: ' + (d.msg || 'Lỗi'), 'error');
          }
        } catch (e) {
          showToast('Lỗi mạng khi đăng nhập', 'error');
        }
      };
    }
  }

  // Session & Initialization Controller
  async function init() {
    injectMainWorldBridge();

    // 1. Auto-login check
    const token = localStorage.getItem('token');
    const isLoginPage = window.location.pathname.includes('/login') || !!document.querySelector('.login-form-wrap');
    const auth = getAuthConfig();

    if ((!token || isLoginPage) && auth.autoLogin && auth.username && auth.password) {
      console.log('[XMusic Assistant] Triggering auto-login for user:', auth.username);
      try {
        const res = await fetch('https://web.xmusicstation.com/api/v1/pub/player/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: auth.username, password: auth.password })
        });
        const data = await res.json();
        if (data.code === 0 && data.data?.token) {
          localStorage.setItem('token', data.data.token);
          localStorage.setItem('userInfo', JSON.stringify(data.data.userInfo));
          if (isLoginPage) {
            window.location.href = '/';
            return;
          }
        }
      } catch (err) {
        console.warn('Auto-login error:', err);
      }
    }

    // 2. Fetch publisher playlists in background
    fetchPublisherPlaylists();

    // 3. Inject Left Sidebar UI immediately & retry until attached
    function tryInject() {
      if (document.getElementById('xmusic-assistant-root')) return true;
      if (document.body || document.documentElement) {
        injectLeftSidebarWidget();
        return !!document.getElementById('xmusic-assistant-root');
      }
      return false;
    }

    if (!tryInject()) {
      let attempts = 0;
      const checkInterval = setInterval(() => {
        attempts++;
        if (tryInject() || attempts > 25) {
          clearInterval(checkInterval);
        }
      }, 250);
    }

    // 4. Auto-populate playlist on load if enabled
    if (isAutoPopulateEnabled() && !window.location.pathname.includes('/login')) {
      const autoKey = 'xmusic_autopopulated_session_' + new Date().toDateString();
      if (!sessionStorage.getItem(autoKey)) {
        sessionStorage.setItem(autoKey, 'true');
        setTimeout(() => {
          const playlists = getPlaylists();
          const activeId = getActivePlaylistId();
          const activePl = playlists.find(p => p.id === activeId);
          if (activePl && activePl.songs && activePl.songs.length > 0) {
            console.log('[XMusic Assistant] Tự động nạp playlist khi vào web...');
            populateQueue(activePl, isShuffleOnQueueEnabled());
          }
        }, 1800);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
