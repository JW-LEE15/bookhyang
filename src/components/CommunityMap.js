import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { COLORS } from '../constants/theme';
import { CAMPUS_CENTER } from '../mocks/communitySample';

const LOAD_TIMEOUT_MS = 10000;

// 지도 표시 설정: 초기 반경 약 1km, 축소 시 반경 약 10km까지
const INITIAL_ZOOM = 14.5;
const MIN_ZOOM = 11;
// 내 위치 표시색(파란색)은 theme.js COLORS에 없어서 여기에 둔다. 글 핀(COLORS.primary 갈색)과 구분용.
const ME_COLOR = '#2F7DE1';
const ME_RGB = '47, 125, 225';
const ACCURACY_M = 90; // 정확도 원 반경(m, 샘플 값)

// Leaflet + OpenStreetMap 타일(CDN). 위치 권한은 쓰지 않고 고정 좌표만 사용한다.
const buildHtml = () => `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<style>
  html, body, #map { height: 100%; margin: 0; padding: 0; background: ${COLORS.background}; }
  .leaflet-control-attribution { font-size: 10px; }
  /* 내 위치: 파란 중심점 + 흰 테두리 + 잔잔한 펄스 */
  .me-wrap { position: relative; width: 22px; height: 22px; }
  .me-pulse {
    position: absolute; left: 0; top: 0; width: 22px; height: 22px; border-radius: 50%;
    background: rgba(${ME_RGB}, 0.35);
    animation: me-pulse 2.4s ease-out infinite;
  }
  .me-dot {
    position: absolute; left: 3px; top: 3px; width: 16px; height: 16px; border-radius: 50%;
    background: ${ME_COLOR}; border: 3px solid #FFFFFF; box-sizing: border-box;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.35);
  }
  @keyframes me-pulse {
    0%   { transform: scale(0.8); opacity: 0.9; }
    70%  { transform: scale(2.6); opacity: 0; }
    100% { transform: scale(2.6); opacity: 0; }
  }
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  function post(msg) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(msg);
  }
  try {
    if (typeof L === 'undefined') throw new Error('leaflet');
    // 초기 화면은 반경 약 1km(zoom 14.5), 축소하면 반경 약 10km(minZoom 11)까지
    var map = L.map('map', {
      zoomControl: true, attributionControl: false,
      zoomSnap: 0.5, minZoom: ${MIN_ZOOM}, maxZoom: 19
    }).setView([${CAMPUS_CENTER.latitude}, ${CAMPUS_CENTER.longitude}], ${INITIAL_ZOOM});
    L.control.attribution({ position: 'bottomright', prefix: false })
      .addAttribution('© OpenStreetMap contributors').addTo(map);
    var tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    var loaded = false;
    tiles.on('tileload', function () { if (!loaded) { loaded = true; post('ready'); } });
    tiles.on('tileerror', function () { if (!loaded) post('error'); });

    var me = [${CAMPUS_CENTER.latitude}, ${CAMPUS_CENTER.longitude}];
    // 연한 반투명 정확도 원 (실제 미터 단위라 줌에 따라 크기가 변한다)
    L.circle(me, {
      radius: ${ACCURACY_M}, stroke: true, color: '${ME_COLOR}', weight: 1, opacity: 0.5,
      fillColor: '${ME_COLOR}', fillOpacity: 0.12, interactive: false
    }).addTo(map);
    // 파란 중심점 + 흰 테두리 + 펄스 (CSS divIcon)
    L.marker(me, {
      icon: L.divIcon({
        className: '', iconSize: [22, 22], iconAnchor: [11, 11],
        html: '<div class="me-wrap"><div class="me-pulse"></div><div class="me-dot"></div></div>'
      }),
      zIndexOffset: 1000
    }).addTo(map).bindTooltip('내 위치', { permanent: false });

    // 글 핀: 줌이 작을수록(넓게 볼수록) 작게 그려 겹침을 줄인다
    var layer = L.layerGroup().addTo(map);
    function pinRadius() {
      var z = map.getZoom();
      return z < 12 ? 4 : z < 13.5 ? 5 : z < 15 ? 6 : 7;
    }
    window.setPins = function (pins) {
      layer.clearLayers();
      pins.forEach(function (p) {
        L.circleMarker([p.latitude, p.longitude], {
          radius: pinRadius(), color: '#FFFFFF', weight: 2, fillColor: '${COLORS.primary}', fillOpacity: 1
        }).addTo(layer).bindTooltip(p.title);
      });
    };
    map.on('zoomend', function () {
      var r = pinRadius();
      layer.eachLayer(function (m) { m.setRadius(r); });
    });
    post('init');
  } catch (e) {
    post('error');
  }
</script>
</body>
</html>`;

// pins: [{ id, title, latitude, longitude }]
export default function CommunityMap({ pins, height = 220 }) {
  const webRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const html = useMemo(buildHtml, []);

  const pushPins = useCallback(() => {
    const script = `window.setPins && window.setPins(${JSON.stringify(pins)}); true;`;
    webRef.current?.injectJavaScript(script);
  }, [pins]);

  useEffect(() => {
    if (ready) pushPins();
  }, [ready, pushPins]);

  // 일정 시간 안에 타일이 뜨지 않으면 지도 영역만 숨긴다
  useEffect(() => {
    if (ready || failed) return undefined;
    const timer = setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [ready, failed]);

  if (failed) return null;

  return (
    <View style={[styles.wrap, { height }]}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://localhost' }}
        style={styles.web}
        javaScriptEnabled
        onMessage={(e) => {
          const msg = e.nativeEvent.data;
          if (msg === 'error') setFailed(true);
          if (msg === 'ready' || msg === 'init') setReady(true);
        }}
        onError={() => setFailed(true)}
        onHttpError={() => setFailed(true)}
        nestedScrollEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  web: { flex: 1, backgroundColor: COLORS.background },
});
