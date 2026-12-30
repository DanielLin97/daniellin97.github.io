import { writeFile } from 'node:fs/promises';

// Only include project releases and companion repositories, not forks or models
// that merely cite a paper. Regenerate the bundled snapshot after editing this list.
const sources = {
  github: [
    'Tulirous/ARC-AGI-3D',
    'InfRec-Cardinal/AAAWorld',
    'InfRec-Cardinal/The-Trinity',
    'zhenye234/LLaSA_training',
    'zhenye234/X-Codec-2.0',
    'zhenye234/xcodec',
    'zhenye234/Talker-T2AV',
    'likaixin2000/ScreenSpot-Pro-GUI-Grounding',
    'LongHorizonSWE/Awesome-LongHorizonSWE',
    'PhysicalWorldAgent/Awesome-PhysicalWorldAgent',
    'Physical2RSI/Awesome-Physical2RSI',
    'Eurekaleo/awesome-ai-for-games',
    'FeishuLuo/Evolving-LLM-Agent-Memory-Survey',
    'DanielLin97/FACT-AUDIT',
    'DanielLin97/GOAT-Bench',
    'DanielLin97/ACLR4RUMOR-NAACL2022',
    'HKBUNLP/ExplainHM-WWW2024',
    'caoshidong66/safeact',
    'caoshidong66/DiffCoT',
    'viczxchen/AdamMeme',
    'viczxchen/CofiPara',
    'viczxchen/MemeArena',
    'wskbest/MFC-Bench',
    'CodeLLM-Research/CodeJudge-Eval'
  ],
  models: [
    'ZhenYe234/hubert_base_general_audio',
    'ZhenYe234/xcodec',
    'hf-audio/xcodec-hubert-librispeech',
    'hf-audio/xcodec-hubert-general',
    'hf-audio/xcodec-hubert-general-balanced',
    'hf-audio/xcodec-wavlm-mls',
    'hf-audio/xcodec-wavlm-more-data',
    'HKUSTAudio/xcodec2',
    'HKUSTAudio/xcodec2-hf',
    'HKUSTAudio/Llasa-1B',
    'HKUSTAudio/Llasa-3B',
    'HKUSTAudio/Llasa-8B',
    'HKUSTAudio/Llasa-1B-Multilingual',
    'HKUSTAudio/Llasa-1B-multi-speakers-genshin-zh-en-ja-ko',
    'HKUSTAudio/Llasa-3B-Preserve-TextChat',
    'HKUSTAudio/Llasa-1B-Preserve-TextChat',
    'HKUSTAudio/Llasa-1B-two-speakers-kore-puck',
    'HKUSTAudio/Talker-T2AV',
    'Lance1573/AAAWorld-GRA-35B-A3B'
  ],
  datasets: [
    'likaixin/ScreenSpot-Pro',
    'HKUSTAudio/Llasa_opensource_speech_data_160k_hours_tokenized',
    'HKUSTAudio/Talker-T2AV-Data',
    'Lance1573/AAAWorld-Open-Set',
    'Tulirous/ARC-AGI-3D'
  ]
};

async function readCount(group, id) {
  const github = group === 'github';
  const url = github ? 'https://api.github.com/repos/' + id
    : 'https://huggingface.co/api/' + group + '/' + id + '?expand[]=downloadsAllTime';
  const headers = {};
  if (github && process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const count = github ? data.stargazers_count : data.downloadsAllTime;
      const name = github ? data.full_name : data.id;
      if (name?.toLowerCase() !== id.toLowerCase() || !Number.isSafeInteger(count) || count < 0) {
        throw new Error('Unexpected source or missing count');
      }
      return count;
    } catch (error) {
      if (attempt === 2) throw new Error(id + ': ' + error.message);
      await new Promise(resolve => setTimeout(resolve, 2000 * (attempt + 1)));
    }
  }
}

const snapshot = {};
for (const [group, ids] of Object.entries(sources)) {
  if (new Set(ids.map(id => id.toLowerCase())).size !== ids.length) throw new Error('Duplicate in ' + group);
  const rows = [];
  for (const id of ids) rows.push([id, await readCount(group, id)]);
  snapshot[group] = Object.fromEntries(rows.sort((a, b) => b[1] - a[1]));
  console.log(group, rows.length, rows.reduce((sum, row) => sum + row[1], 0));
}

// Never replace the last complete snapshot with a partial result.
snapshot.updated = new Date().toISOString();
await writeFile(process.argv[2] || '_data/impact.json', JSON.stringify(snapshot, null, 2) + '\n');
