import { writeFile } from 'node:fs/promises';

// Only include project releases and companion repositories, not forks or models
// that merely cite a paper. Regenerate the bundled snapshot after editing this list.
const sources = {
  github: {
    'Tulirous/ARC-AGI-3D': 'ARC-AGI-3D',
    'InfRec-Cardinal/AAAWorld': 'AAAWorld',
    'InfRec-Cardinal/The-Trinity': 'The Trinity',
    'zhenye234/LLaSA_training': 'Llasa',
    'zhenye234/X-Codec-2.0': 'Llasa',
    'zhenye234/xcodec': 'X-Codec',
    'zhenye234/Talker-T2AV': 'Talker-T2AV',
    'likaixin2000/ScreenSpot-Pro-GUI-Grounding': 'ScreenSpot-Pro',
    'LongHorizonSWE/Awesome-LongHorizonSWE': 'Long-Horizon SWE Survey',
    'PhysicalWorldAgent/Awesome-PhysicalWorldAgent': 'Physical World Agents Survey',
    'Physical2RSI/Awesome-Physical2RSI': 'Physical AI Survey',
    'Eurekaleo/awesome-ai-for-games': 'AI for Games Survey',
    'FeishuLuo/Evolving-LLM-Agent-Memory-Survey': 'Agent Memory Survey',
    'DanielLin97/FACT-AUDIT': 'FACT-AUDIT',
    'DanielLin97/GOAT-Bench': 'GOAT-Bench',
    'DanielLin97/ACLR4RUMOR-NAACL2022': 'ACLR4RUMOR',
    'HKBUNLP/ExplainHM-WWW2024': 'ExplainHM',
    'caoshidong66/safeact': 'SafeAct',
    'caoshidong66/DiffCoT': 'DiffCoT',
    'viczxchen/AdamMeme': 'AdamMeme',
    'viczxchen/CofiPara': 'CofiPara',
    'viczxchen/MemeArena': 'MemeArena',
    'wskbest/MFC-Bench': 'MFC-Bench',
    'CodeLLM-Research/CodeJudge-Eval': 'CodeJudge-Eval',
    'Nicozwy/CofCED': 'CofCED',
    'wangbo9719/L-Defense_EFND': 'L-Defense',
    'zhenye234/LLaSA_inference': 'Llasa',
    'PengyaoYi/zeroRumor_AAAI': 'ZeroRumor',
    'HKBUNLP/Mr.Harm-EMNLP2023': 'Mr.Harm',
    'Eurekaleo/awesome-jev-survey': 'Jev Survey',
    'Jianzhao-Huang/LoReHM': 'LoReHM',
    'HKBUNLP/WSDMS-EMNLP2023': 'WSDMS',
    'rfww/CMTMEME': 'Meme Trojan',
    'HKBUNLP/ScratchEval': 'ScratchEval',
    'bianyufan/DSR': 'DSR',
    'CodeLLM-Research/Tree-of-Evolution': 'Tree-of-Evolution',
    'Healthcare-Data-Mining-Laboratory/ClinRaGen': 'ClinRaGen',
    '2302Jerry/Data-Repo': 'Rumor & Stance Data',
    'renatz/REFLEX': 'REFLEX',
    'GoatLMM/goatbench': 'GOAT-Bench',
    'GoatLMM/mrharm': 'Mr.Harm',
    'Healthcare-Data-Mining-Laboratory/PromptMedTS-V1': 'ProMedTS',
    'HKBUNLP/AMR-Evol': 'AMR-Evol',
    'MichaelZeng0420/MM-Critic': 'MM-CRITIC',
    'renatz/SHARP': 'SHARP',
    'MichaelZeng0420/MemeAegis-AAAI': 'MemeAegis'
  },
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

const snapshot = { stars: 0, downloads: 0 };
for (const [group, entries] of Object.entries(sources)) {
  const ids = group === 'github' ? Object.keys(entries) : entries;
  if (new Set(ids.map(id => id.toLowerCase())).size !== ids.length) throw new Error('Duplicate in ' + group);
  let total = 0;
  for (const id of ids) total += await readCount(group, id);
  if (!total) throw new Error('Empty count for ' + group);
  snapshot[group === 'github' ? 'stars' : 'downloads'] += total;
  console.log(group, ids.length, total);
}

// Never replace the last complete snapshot with a partial result.
snapshot.updated = new Date().toISOString().slice(0, 10);
await writeFile(process.argv[2] || '_data/impact.json', JSON.stringify(snapshot, null, 2) + '\n');
