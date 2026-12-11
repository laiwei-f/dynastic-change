import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  staticFile,
} from 'remotion';
import { Audio } from '@remotion/media';

interface Dynasty {
  name: string;
  period: string;
  tag: string;
  color: string;
  bg: string;
  icon: string;
}

const DYNASTIES: Dynasty[] = [
  { name: '夏 · 商 · 周', period: '约前2070 - 前256', tag: '青铜时代与礼乐开端', color: '#FDE047', bg: '#292524', icon: '🏺' },
  { name: '秦', period: '前221 - 前207', tag: '统一度量衡“强迫症”', color: '#F87171', bg: '#18181B', icon: '⚔️' },
  { name: '汉', period: '前202 - 220', tag: '犯我强汉者，虽远必诛', color: '#FB923C', bg: '#450A0A', icon: '🐎' },
  { name: '三国两晋南北朝', period: '220 - 589', tag: '英雄辈出的大型群像剧', color: '#38BDF8', bg: '#0F172A', icon: '🎭' },
  { name: '隋 · 唐', period: '581 - 907', tag: '万国来朝的盛世顶流', color: '#FBBF24', bg: '#4C0519', icon: '🏮' },
  { name: '宋', period: '960 - 1279', tag: '搞钱与极简美学天花板', color: '#34D399', bg: '#064E3B', icon: '🍵' },
  { name: '元', period: '1271 - 1368', tag: '地图版图直接拉满', color: '#60A5FA', bg: '#1E3A8A', icon: '🏹' },
  { name: '明', period: '1368 - 1644', tag: '天子守国门，下西洋', color: '#F472B6', bg: '#500724', icon: '⛵' },
  { name: '清', period: '1636 - 1912', tag: '最后一个封建王朝落幕', color: '#A78BFA', bg: '#2E1065', icon: '🐉' },
];

const DynastyCard: React.FC<{ item: Dynasty; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });

  const rotate = interpolate(scale, [0, 1], [index % 2 === 0 ? -8 : 8, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: item.bg,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif',
      }}
    >
      {/* 背景超大水印字 */}
      <div
        style={{
          position: 'absolute',
          fontSize: 520,
          fontWeight: 900,
          color: 'rgba(255, 255, 255, 0.04)',
          userSelect: 'none',
          transform: `scale(${1 + frame * 0.005})`,
        }}
      >
        {item.name.slice(0, 1)}
      </div>

      {/* 核心卡片 */}
      <div
        style={{
          transform: `scale(${scale}) rotate(${rotate}deg)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '60px 100px',
          borderRadius: 36,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          border: `3px solid ${item.color}`,
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
        }}
      >
        <div style={{ fontSize: 90, marginBottom: 10 }}>{item.icon}</div>
        <div
          style={{
            fontSize: 120,
            fontWeight: 900,
            color: item.color,
            letterSpacing: 8,
            textShadow: '0 6px 20px rgba(0,0,0,0.5)',
          }}
        >
          {item.name}
        </div>
        <div
          style={{
            fontSize: 38,
            color: '#E5E7EB',
            marginTop: 12,
            fontWeight: 600,
            letterSpacing: 4,
          }}
        >
          {item.period}
        </div>
        <div
          style={{
            marginTop: 32,
            padding: '14px 36px',
            borderRadius: 999,
            backgroundColor: item.color,
            color: '#111827',
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          {item.tag}
        </div>
      </div>

      {/* 底部进度条 */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          width: '70%',
          height: 12,
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: 6,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${((index + 1) / DYNASTIES.length) * 100}%`,
            height: '100%',
            backgroundColor: item.color,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const DynastyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const outroFrame = Math.max(0, frame - 366);
  const outroOpacity = interpolate(outroFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const outroScale = spring({
    frame: outroFrame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // 背景鼓点最后 45 帧（1.5秒）平滑淡出
  const bgmVolume = interpolate(frame, [0, 15, 405, 450], [0.1, 0.35, 0.35, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#09090B' }}>
      {/* 🎵 音轨 1：全程古风鼓点铺底循环 */}
      <Audio src={staticFile('drum-bgm.ogg')} volume={bgmVolume} loop />

      {/* 🎵 音轨 2：开场大锣震响 (0 - 90帧) */}
      <Sequence from={0} durationInFrames={90}>
        <Audio src={staticFile('gong.ogg')} volume={0.85} />
      </Sequence>

      {/* 第一幕：0 ~ 2秒 (0 - 60帧) 震撼开场 */}
      <Sequence from={0} durationInFrames={60}>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle, #7F1D1D 0%, #09090B 100%)',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif',
          }}
        >
          <div style={{ transform: `scale(${introScale})`, textAlign: 'center' }}>
            <div style={{ fontSize: 42, color: '#FBBF24', letterSpacing: 12, fontWeight: 700 }}>
              ⚡ 15秒极速穿越 ⚡
            </div>
            <div
              style={{
                fontSize: 135,
                fontWeight: 900,
                color: '#FFFFFF',
                marginTop: 20,
                letterSpacing: 10,
                textShadow: '0 10px 30px rgba(251, 191, 36, 0.4)',
              }}
            >
              中国朝代更替
            </div>
            <div style={{ fontSize: 36, color: '#D1D5DB', marginTop: 24, letterSpacing: 6 }}>
              上下五千年 · 一眼看尽兴衰
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 第二幕：2 ~ 12.2秒 (60 - 366帧) 9个朝代快闪 + 每次切换鼓点重击 */}
      {DYNASTIES.map((dynasty, index) => {
        const startFrame = 60 + index * 34;
        return (
          <Sequence key={dynasty.name} from={startFrame} durationInFrames={34}>
            <DynastyCard item={dynasty} index={index} />
            {/* 🎵 音轨 3：每次朝代弹出时的清脆钹鼓卡点重音 */}
            <Audio src={staticFile('drum-bgm.ogg')} volume={0.75} durationInFrames={12} />
          </Sequence>
        );
      })}

      {/* 第三幕：12.2 ~ 15秒 (366 - 450帧) 霸气收尾 + 终章锣声 */}
      <Sequence from={366} durationInFrames={84}>
        <Audio src={staticFile('gong.ogg')} volume={0.9} />
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle, #B45309 0%, #18181B 100%)',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: outroOpacity,
            fontFamily: '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif',
          }}
        >
          <div style={{ transform: `scale(${outroScale})`, textAlign: 'center' }}>
            <div style={{ fontSize: 95, marginBottom: 20 }}>🇨🇳✨</div>
            <div
              style={{
                fontSize: 110,
                fontWeight: 900,
                color: '#FDE047',
                letterSpacing: 8,
              }}
            >
              朝代会更替 · 文明永流传
            </div>
            <div style={{ fontSize: 40, color: '#F3F4F6', marginTop: 28, letterSpacing: 6 }}>
              这就是我们的历史！
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
