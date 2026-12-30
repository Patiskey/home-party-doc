import Link from 'next/link';
import { ArrowUpRight, Boxes, ClipboardCheck, Cpu, KeyRound, Layers, Play, Waypoints } from 'lucide-react';

export function Overview({ lang }: { lang: string }) {
  const zh = lang === 'zh';
  const stages = [Cpu, KeyRound, Play, ClipboardCheck];
  const flow = [
    [zh ? '硬件选择' : 'Hardware', zh ? 'G1 / RP1 · Revo2' : 'G1 / RP1 · Revo2'],
    [zh ? '键值配对' : 'KV Pairing', zh ? '按需裁剪观测' : 'Tailored Grants'],
    [zh ? '50 Hz 闭环' : '50 Hz Loop', zh ? 'ref50 / ref49' : 'ref50 / ref49'],
    [zh ? '终局判分' : 'Judge', zh ? 'finish + PolicyJudge' : 'finish + PolicyJudge'],
  ];
  const items = [
    {
      url: '/' + lang + '/docs/homeparty#baselines',
      title: zh ? '已接入 Baseline 总览' : 'Integrated Baselines',
      icon: Layers,
      desc: zh ? '赛道一 Coding Agents 与赛道二 RAX / Open-RUA / HITCH' : 'Track 1 Coding Agents & Track 2 RAX / Open-RUA / HITCH',
    },
    {
      url: '/' + lang + '/docs/homeparty#hardware-config',
      title: zh ? '硬件与三路相机配置' : 'Hardware & 3-Camera Config',
      icon: Boxes,
      desc: zh ? 'BrainCo Revo2 Touch · g1-revo2-3cam & rp1-revo2-3cam' : 'BrainCo Revo2 Touch · g1-revo2-3cam & rp1-revo2-3cam',
    },
    {
      url: '/' + lang + '/docs/homeparty#kv-observation',
      title: zh ? '键值（KV）观测配对' : 'KV Observation Pairing',
      icon: KeyRound,
      desc: zh ? '标准源键空间、key_map 配对与 HTTP 403 越权拦截' : 'Canonical keys, key_map pairing & HTTP 403 fail-closed guard',
    },
    {
      url: '/' + lang + '/docs/homeparty/rax',
      title: zh ? 'RAX 接入详解' : 'RAX Integration Guide',
      icon: Waypoints,
      desc: zh ? 'HumanoidBackend · FormalMCP · semantic40 → ref50_chunk' : 'HumanoidBackend · FormalMCP · semantic40 → ref50_chunk',
    },
  ];
  return (
    <div className="not-prose overview">
      <div className="bench-flow">
        {flow.map(([title, sub], index) => {
          const Icon = stages[index];
          return (
            <div key={title}>
              <span aria-hidden="true">
                <Icon size={17} />
              </span>
              <strong>{title}</strong>
              <small>{sub}</small>
            </div>
          );
        })}
      </div>
      <div className="start-links">
        {items.map(({ url, title, desc, icon: Icon }) => (
          <Link href={url} key={url}>
            <div>
              <Icon size={18} />
              <ArrowUpRight size={16} />
            </div>
            <strong>{title}</strong>
            <small>{desc}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
