# 멍냥이 돌봄수첩 · 강아지·고양이 케어 (Pet Care Log)

노령견·반려묘 보호자를 위한 일상 돌봄, 복약 체크(완료/횟수), 60초 수면 호흡수 측정, 진료 기록, 병원비 가계부, 검사자료 보관함(PWA + Android Capacitor AAB)입니다.

- **라이브 웹앱 (PWA)**: https://sungiepoo-byte.github.io/pet-care-log/
- **개인정보처리방침**: https://sungiepoo-byte.github.io/pet-care-log/privacy.html
- **광고 수익화 설정 안내**: [ADMOB-SETUP.md](ADMOB-SETUP.md)

## 빌드 및 배포
- `.github/workflows/pages.yml`: `docs/` 폴더를 GitHub Pages에 자동 배포합니다.
- `.github/workflows/android-aab.yml`: Capacitor Android 프로젝트에서 Debug `.apk`와 Release `.aab`(Google Play 제출용)를 자동 빌드합니다.
- 현재 Google AdMob은 구글 공식 테스트 ID(`isTesting: true`)로 설정되어 있으며, 실제 광고 수익을 켜려면 `docs/ads-config.js`의 ID 2개와 Android App ID를 교체하면 됩니다.
