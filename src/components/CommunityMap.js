import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { COLORS } from '../constants/theme';
import { CAMPUS_CENTER } from '../mocks/communitySample';

const LOAD_TIMEOUT_MS = 10000;

// Leaflet + OpenStreetMap 타일(CDN). 위치 권한은 쓰지 않고 고정 좌표만 사용한다.
const buildHtml = () => `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<style>
  html, body, #map { height: 100%; margin: 0; padding: 0; background: ${COLORS.background}; }
  .leaflet-control-attribution { font-size: 10px; }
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
    var map = L.map('map', { zoomControl: true, attributionControl: false })
      .setView([${CAMPUS_CENTER.latitude}, ${CAMPUS_CENTER.longitude}], 15);
    L.control.attribution({ position: 'bottomright', prefix: false })
      .addAttribution('© OpenStreetMap contributors').addTo(map);
    var tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    var loaded = false;
    tiles.on('tileload', function () { if (!loaded) { loaded = true; post('ready'); } });
    tiles.on('tileerror', function () { if (!loaded) post('error'); });

    L.circleMarker([${CAMPUS_CENTER.latitude}, ${CAMPUS_CENTER.longitude}], {
      radius: 9, color: '#FFFFFF', weight: 3, fillColor: '${COLORS.accent}', fillOpacity: 1
    }).addTo(map).bindTooltip('내 위치', { permanent: false });

    var layer = L.layerGroup().addTo(map);
    window.setPins = function (pins) {
      layer.clearLayers();
      pins.forEach(function (p) {
        L.circleMarker([p.latitude, p.longitude], {
          radius: 7, color: '#FFFFFF', weight: 2, fillColor: '${COLORS.primary}', fillOpacity: 1
        }).addTo(layer).bindTooltip(p.title);
      });
    };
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
