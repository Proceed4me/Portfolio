<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1000&color=00FF9C&center=true&vCenter=true&width=620&lines=%24+cat+portfolio.md;Web+application+security;Recon+%2F+Analysis+%2F+Reporting;Every+dead+end+is+documented)](https://github.com/Proceed4me)

![Focus](https://img.shields.io/badge/FOCUS-WEB%20SECURITY-0d0d0d?style=for-the-badge&logo=owasp&logoColor=00ff9c)
![Format](https://img.shields.io/badge/FORMAT-CTF%20WRITE--UPS-0d0d0d?style=for-the-badge&logo=hackthebox&logoColor=00ff9c)
![Write-ups](https://img.shields.io/badge/WRITE--UPS-3-0d0d0d?style=for-the-badge&logo=markdown&logoColor=00ff9c)
![Environment](https://img.shields.io/badge/ENVIRONMENT-LAB%20ONLY-0d0d0d?style=for-the-badge&logo=kalilinux&logoColor=00ff9c)

</div>

---

## 01 / About

```bash
$ whoami
Proceed4me

$ cat README.md
Practical write-ups from CTF challenges and lab environments.
Each report follows the same path: recon, analysis, exploitation,
impact, and what I learned along the way.

$ ls
WriteUp/  Development/  Research/  Lab/  knowledge-base/  assets/

$ status
[+] methodical recon
[+] failed attempts documented, not hidden
[+] legal targets only
```

This repository collects my hands-on work in web application security and offensive security fundamentals. The write-ups are written as readable reports rather than command dumps: they explain why each step was taken, what did not work, and how the final result was reached.

---

## 02 / Write-ups

| # | Write-up | Category | Key techniques | Tools |
|---|---|---|---|---|
| 01 | [Break Out The Cage](WriteUp/WriteUp-BreakOutTheCage.md) | Enumeration to Privilege Escalation | Web and network enumeration, anonymous FTP, command history review, SSH access, privilege escalation | ffuf, Nmap, Ncat, SSH |
| 02 | [Neighbor](WriteUp/WriteUp-Neighbor.md) | Web Exploitation, Easy | IDOR, broken access control, page source analysis | Browser, page source |
| 03 | [The Sticker Shop](WriteUp/WriteUp-The-Sticker-Shop.md) | Web, client-side | Cross-site scripting (XSS) through a feedback form, request analysis, encoded data recovery | Burp Suite, Netcat |

### 01 / Break Out The Cage

A near-empty single-page site hides its first clue in the page source. From there the path leads through Nmap, an FTP service that accepts anonymous logins, leftover shell history, SSH access and, finally, privilege escalation. The write-up is honest about hypotheses that failed, including an RCE idea that never worked.

![Enumeration](https://img.shields.io/badge/-ENUMERATION-0d0d0d?style=flat-square&logoColor=00ff9c)
![FTP](https://img.shields.io/badge/-ANONYMOUS%20FTP-0d0d0d?style=flat-square&logoColor=00ff9c)
![SSH](https://img.shields.io/badge/-SSH-0d0d0d?style=flat-square&logoColor=00ff9c)
![PrivEsc](https://img.shields.io/badge/-PRIVESC-0d0d0d?style=flat-square&logoColor=00ff9c)

### 02 / Neighbor

A login page with guest credentials left in the HTML. After signing in, a user-controlled `user` parameter in the profile URL exposes another account. The write-up covers root cause, impact and remediation, and stresses that authentication and authorization are not the same thing.

![IDOR](https://img.shields.io/badge/-IDOR-0d0d0d?style=flat-square&logoColor=00ff9c)
![Access Control](https://img.shields.io/badge/-BROKEN%20ACCESS%20CONTROL-0d0d0d?style=flat-square&logoColor=00ff9c)
![TryHackMe](https://img.shields.io/badge/-TRYHACKME-212C42?style=flat-square&logo=tryhackme&logoColor=white)

### 03 / The Sticker Shop

A cat-themed sticker shop where the flag is protected by a 401 response. The way in is the feedback form: the challenge description hints that staff review feedback on the same machine that hosts the site. The lab payload is stored in [`assets`](assets/).

![XSS](https://img.shields.io/badge/-XSS-0d0d0d?style=flat-square&logoColor=00ff9c)
![Burp Suite](https://img.shields.io/badge/-BURP%20SUITE-0d0d0d?style=flat-square&logo=portswigger&logoColor=FF6633)

---

## 03 / Projects and research

| Item | Description |
|---|---|
| 📦 [Packet-shell](Development/Packet-shell/) | Android app: local proxy, traffic viewer, PCAP export (Kotlin) |
| ⚡ [MarMar](Development/Mar-Mar/) | 2D electronics and logic sandbox, alpha builds (Rust, egui) |
| 🗜️ [Compact LinPEAS](Development/compressed%20LinPeas/) | Repacked archive of [PEASS-ng](https://github.com/peass-ng/PEASS-ng), a third-party project |
| 🔬 [Research](Research/) | Pentest and defence strategies, CVE analysis in progress |
| 🐉 [Kali Linux Notes](Lab/Kali-Linux-Notes.md) | Personal experience: strengths, downsides, isolation |
| 🎓 [Knowledge base](knowledge-base/) | Cisco Networking Academy badge and references |

---

## 04 / Screenshots

<table>
  <tr>
    <td width="50%" valign="top" align="center">
      <img src="assets/Screenshot/BreakOutTheCage.png" alt="Break Out The Cage screenshot" width="100%">
      <br><sub>Break Out The Cage</sub>
    </td>
    <td width="50%" valign="top" align="center">
      <img src="assets/Screenshot/TheStickerShop.jpg" alt="The Sticker Shop screenshot" width="100%">
      <br><sub>The Sticker Shop</sub>
    </td>
  </tr>
</table>

---

## 05 / Toolset

<p>
  <img src="https://img.shields.io/badge/KALI%20LINUX-0d0d0d?style=for-the-badge&logo=kalilinux&logoColor=557C94" alt="Kali Linux">
  <img src="https://img.shields.io/badge/BURP%20SUITE-0d0d0d?style=for-the-badge&logo=portswigger&logoColor=FF6633" alt="Burp Suite">
  <img src="https://img.shields.io/badge/NMAP-0d0d0d?style=for-the-badge&logoColor=00ff9c" alt="Nmap">
  <img src="https://img.shields.io/badge/FFUF-0d0d0d?style=for-the-badge&logoColor=00ff9c" alt="ffuf">
  <img src="https://img.shields.io/badge/NETCAT-0d0d0d?style=for-the-badge&logoColor=00ff9c" alt="Netcat">
  <img src="https://img.shields.io/badge/SSH-0d0d0d?style=for-the-badge&logo=gnubash&logoColor=00ff9c" alt="SSH">
  <img src="https://img.shields.io/badge/JAVASCRIPT-0d0d0d?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/badge/MARKDOWN-0d0d0d?style=for-the-badge&logo=markdown&logoColor=00ff9c" alt="Markdown">
</p>

---

## 06 / Repository structure

```text
Portfolio/
├── README.md
├── Proceed4me_Portfolio.pdf   # printable portfolio (4 pages)
├── WriteUp/                   # CTF and lab reports
├── Development/
│   ├── Packet-shell/          # Android proxy and packet viewer
│   ├── Mar-Mar/               # 2D electronics sandbox (Rust)
│   └── compressed LinPeas/    # compact PEASS-ng archive
├── Research/                  # strategy notes and CVE analysis
├── Lab/                       # Kali Linux notes
├── knowledge-base/            # certificate and references
└── assets/                    # screenshots and lab payload
```

---

## 07 / How each write-up is built

| Stage | What it answers |
|---|---|
| Introduction | What does the target look like at first glance? |
| Reconnaissance | Which endpoints, services and clues are visible? |
| Analysis | Which hypotheses were tested, and which of them failed? |
| Exploitation | How was the objective reached? |
| Impact and fix | Why does it matter, and how should it be remediated? |
| What I learned | Which skills and lessons came out of it? |

---

## 08 / PDF portfolio

A short, printable version of this profile is available as [Proceed4me_Portfolio.pdf](Proceed4me_Portfolio.pdf). It covers areas of interest, working approach and focus areas: reconnaissance, web, network analysis, and technical reporting.

---

## 09 / Disclaimer

All material in this repository is for educational purposes. Every technique described was performed only in authorized lab and CTF environments. Credentials, addresses and flags that appear in the write-ups belong to those environments. Do not use these techniques against systems you do not own or do not have explicit permission to test.

---

## 10 / Contact

<p>
  <a href="https://t.me/Proceed4me"><img src="https://img.shields.io/badge/Telegram-@Proceed4me-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram"></a>
  <a href="https://github.com/Proceed4me"><img src="https://img.shields.io/badge/GitHub-Proceed4me-0d0d0d?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
</p>

<div align="center">

```
> connection closed. stay curious. stay legal. keep proceeding.
```

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00ff9c,50:1a0a2e,100:0d0d0d&height=100&section=footer" alt="footer" width="100%">

</div>
