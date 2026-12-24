/* admin-sw.js — 스퀘어짐 후기 관리자(admin.html) 전용 최소 서비스 워커 (2026-12-25)
 *
 * 보안 원칙(필수):
 *  - API 응답 · 회원 원본 · 사진/인바디 · 로그인/세션 데이터 · Apps Script 호출은 절대 캐싱하지 않습니다.
 *  - Cache Storage를 사용하지 않습니다(캐시 저장/조회 코드 없음).
 *  - admin.html 문서의 이동(navigation) 요청만 네트워크 우선으로 처리하고,
 *    네트워크가 끊겼을 때만 짧은 오프라인 안내 화면을 돌려줍니다.
 *  - 그 밖의 모든 요청(스크립트·이미지·API 등)은 가로채지 않고 브라우저 기본 처리로 넘깁니다.
 *
 * 등록 위치: admin.html에서만 scope="./admin.html"로 등록합니다.
 */
"use strict";

const ADMIN_PATH = "/admin.html";
const SW_VERSION = "sg-admin-shell-v1";

const OFFLINE_HTML =
  "<!DOCTYPE html>" +
  '<html lang="ko"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<meta name="robots" content="noindex, nofollow">' +
  "<title>오프라인 · 스퀘어짐 후기 관리</title>" +
  "<style>" +
  "html,body{margin:0;height:100%}" +
  "body{display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;" +
  "background:#F8FAFC;color:#0F172A;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,system-ui,sans-serif;text-align:center}" +
  ".box{max-width:340px;background:#fff;border:1px solid #E2E8F0;border-radius:20px;padding:28px 22px;box-shadow:0 1px 2px rgba(15,23,42,.05)}" +
  ".badge{display:inline-block;padding:3px 10px;border-radius:999px;background:#FFF7ED;color:#D97706;border:1px solid #FDE68A;font-size:11px;font-weight:800;margin-bottom:10px}" +
  "h1{font-size:17px;font-weight:800;margin:0 0 8px}" +
  "p{font-size:12px;line-height:1.6;color:#64748B;margin:0 0 16px}" +
  "button{width:100%;padding:12px;border:0;border-radius:12px;background:#0F172A;color:#fff;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer}" +
  "</style></head><body>" +
  '<div class="box">' +
  '<span class="badge">스퀘어짐 후기 관리</span>' +
  "<h1>지금은 오프라인 상태예요</h1>" +
  "<p>인터넷 연결을 확인한 뒤 다시 시도해 주세요.<br>회원 후기·사진 데이터는 기기에 저장해 두지 않습니다.</p>" +
  '<button type="button" onclick="location.reload()">다시 시도</button>' +
  "</div></body></html>";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  // 문서 이동(navigation) 요청만 처리합니다. API·사진·스크립트·세션 요청은 가로채지 않습니다.
  if (req.mode !== "navigate") return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname !== ADMIN_PATH) return;

  // 네트워크 우선: 항상 서버의 최신 admin.html을 받고, 실패할 때만 안내 화면 표시
  event.respondWith(
    fetch(req, { cache: "no-store" }).catch(function () {
      return new Response(OFFLINE_HTML, {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-SG-SW": SW_VERSION
        }
      });
    })
  );
});
