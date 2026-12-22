---
permalink: /classic/
title: "Hongzhan Lin"
seo_title: "Hongzhan Lin (林鸿展) | Research Fellow at NUS"
author_profile: true
site_variant: classic
excerpt: "Hongzhan Lin is a Research Fellow at the National University of Singapore studying multimodal social intelligence and trustworthy AI."
---

{% assign latest = site.data.research_interests.preprints | first %}

☀️About Me
======

I am Hongzhan Lin (林鸿展), a Research Fellow at the [Centre for Trusted Internet and Community (CTIC)](https://ctic.nus.edu.sg/), National University of Singapore.

My research focuses on **multimodal social intelligence and trustworthy AI**. {{ site.data.research_interests.statement }}

I work closely with [Prof. Mong-Li Lee](https://www.comp.nus.edu.sg/~leeml/) (Director of CTIC), [Prof. Wynne Hsu](https://www.comp.nus.edu.sg/~whsu/) (Director of IDS), and [Prof. Tat-Seng Chua](https://www.comp.nus.edu.sg/~chuats/) (Director of NExT++).

I received my PhD from the NLP Group at Hong Kong Baptist University in 2026, advised by [Prof. Jing Ma](https://majingcuhk.github.io/). From 2024 to 2025, I was a visiting PhD student at the [NExT++ Research Centre](https://www.nextcenter.org) at NUS under the guidance of [Prof. Tat-Seng Chua](https://www.comp.nus.edu.sg/~chuats/).

Before that, I earned my bachelor's and master's degrees from the PRIS Lab at Beijing University of Posts and Telecommunications in 2019 and 2022, advised by [Prof. Guang Chen](https://x.com/fly51fly). Earlier in my career, I worked as an NLP research intern at Tencent AI Lab.

🔬Research Interests
======

<p id="research">{{ site.data.research_interests.intro | escape }}</p>

<ul class="research-areas">
  {% for area in site.data.research_interests.areas %}
  <li>
    <strong>{{ area.title | escape }}:</strong> {{ area.description | escape }}
    {% include research-topics.html topics=area.topics %}
  </li>
  {% endfor %}
</ul>

<p>{{ site.data.research_interests.goal | escape }}</p>

[View all publications](/publications/)

📢Current Highlights
======

- **Latest work:** [{{ latest.title }}]({{ latest.project }})
- **Community:** [ACM WebSci ’27](https://websci27.webscience.org), Web & Registration Chair
- **Opportunities:** I welcome [research interns and visiting PhD students](/mentorship/) at CTIC, including NUS undergraduate and master's students. I am also open to remote collaborations.

📚Academic Experience
======

- Research Fellow, Centre for Trusted Internet and Community, National University of Singapore [2026 - Present]
- Visiting PhD Student, NExT++ Research Centre, National University of Singapore [2024 - 2025]
- PhD in Computer Science, Hong Kong Baptist University [2022 - 2026]
- Master in Artificial Intelligence, Beijing University of Posts and Telecommunications [2019 - 2022]

📑Selected Publications
======

{% for paper in site.data.selected_publications -%}
- "{{ paper.title }}", *{{ paper.venue }}* &middot; {{ paper.role }}. [[{{ paper.label | default: "Paper" }}]({{ paper.url }})]
{% endfor %}

🏅Honors and Research Support
======

- Rising Star Award, BESC (2026)
- Top Area Chair Award, NeurIPS (2026)
- Best Student Paper Nominee, INTERSPEECH (2026)
- RPg Research Performance Award, HKBU (2023–2025)
- Outstanding Graduate of Beijing, Beijing Municipal Education Commission (2019)
- **NUS HPC Compute Grant** (2026–2027)<br>
  *Causal Integration of Distributed Evidence in Video Models*
- **OpenAI’s ChatGPT for Academic Researchers** (2026–2027)<br>
  Complimentary access to ChatGPT Plus for three users.

💁‍♂️Professional Services
======

- Conference Organiser: [ACM WebSci ’27](https://websci27.webscience.org) (Web & Registration Chair)
- Conference Area Chair: ACL, EMNLP, NeurIPS, AAAI, NAACL, COLING, EACL
- Conference Reviewer: ACL, EMNLP, WWW, AAAI, NeurIPS, ICLR, CVPR, NAACL, COLING, ACM MM, IJCAI, ECAI
- Journal Reviewer: TPAMI, TKDE, TOIS, CL, TOMM, TMM, TCSS, TCSVT, TALLIP, JAIR, EAAI, ESWA
