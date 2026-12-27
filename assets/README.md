<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d0d0d,50:1a0a2e,100:00ff9c&height=160&section=header&text=assets&fontColor=ffffff&fontSize=54&fontAlignY=40&desc=SUPPORTING%20MATERIALS%20FOR%20THE%20WRITE-UPS&descSize=16&descAlignY=62&animation=fadeIn" alt="assets banner" width="100%">

![Files](https://img.shields.io/badge/FILES-5-0d0d0d?style=for-the-badge&logo=files&logoColor=00ff9c)
![Screenshots](https://img.shields.io/badge/SCREENSHOTS-4-0d0d0d?style=for-the-badge&logo=gimp&logoColor=00ff9c)
![Payloads](https://img.shields.io/badge/PAYLOADS-1-0d0d0d?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Scope](https://img.shields.io/badge/SCOPE-LAB%20ONLY-0d0d0d?style=for-the-badge&logo=kalilinux&logoColor=00ff9c)

</div>

---

## 01 / Overview

This directory holds the files that the write-ups in [`WriteUp/`](../WriteUp/) refer to: screenshots of the lab environments and the payload used in one of the challenges. Nothing here is meant to be run outside an isolated lab.

```text
assets/
├── README.md
├── Payload.js
└── Screenshot/
    ├── BreakOutTheCage.png
    ├── BreakOutTheCage(2).png
    ├── BreakOutTheCage(3).png
    └── TheStickerShop.jpg
```

---

## 02 / Contents

| File | Type | Used in | Description |
|---|---|---|---|
| [`Payload.js`](Payload.js) | JavaScript | [The Sticker Shop](../WriteUp/WriteUp-The-Sticker-Shop.md) | Client-side payload adapted for the challenge environment. Reads the protected resource and sends the result to a listener on the tester's machine. |
| [`Screenshot/BreakOutTheCage.png`](Screenshot/BreakOutTheCage.png) | PNG, 875 x 957 | [Break Out The Cage](../WriteUp/WriteUp-BreakOutTheCage.md) | Screenshot from the lab session. |
| [`Screenshot/BreakOutTheCage(2).png`](Screenshot/BreakOutTheCage%282%29.png) | PNG | [Break Out The Cage](../WriteUp/WriteUp-BreakOutTheCage.md) | Screenshot from the lab session. |
| [`Screenshot/BreakOutTheCage(3).png`](Screenshot/BreakOutTheCage%283%29.png) | PNG | [Break Out The Cage](../WriteUp/WriteUp-BreakOutTheCage.md) | Screenshot from the lab session. |
| [`Screenshot/TheStickerShop.jpg`](Screenshot/TheStickerShop.jpg) | JPEG, 1426 x 912 | [The Sticker Shop](../WriteUp/WriteUp-The-Sticker-Shop.md) | Screenshot from the lab session. |

---

## 03 / Screenshots

<table>
  <tr>
    <td width="50%" valign="top" align="center">
      <img src="Screenshot/BreakOutTheCage.png" alt="Break Out The Cage" width="100%">
      <br><sub>Break Out The Cage</sub>
    </td>
    <td width="50%" valign="top" align="center">
      <img src="Screenshot/TheStickerShop.jpg" alt="The Sticker Shop" width="100%">
      <br><sub>The Sticker Shop</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top" align="center">
      <img src="Screenshot/BreakOutTheCage%282%29.png" alt="Break Out The Cage 2" width="100%">
      <br><sub>Break Out The Cage (2)</sub>
    </td>
    <td width="50%" valign="top" align="center">
      <img src="Screenshot/BreakOutTheCage%283%29.png" alt="Break Out The Cage 3" width="100%">
      <br><sub>Break Out The Cage (3)</sub>
    </td>
  </tr>
</table>

---

## 04 / Payload notes

`Payload.js` is published for documentation, as a reference for the write-up, and not as a ready-to-use tool.

| Property | Value |
|---|---|
| Purpose | Demonstrates the client-side step of The Sticker Shop challenge |
| Target | Challenge host inside a lab network only |
| Callback address | Placeholder (`MY_IP`), replaced with the tester's own address during the exercise |
| Listener | Netcat on port `4444` |
| Status | Reference copy; adapt it to your own lab before any use |

---

## 05 / Conventions

| Rule | Details |
|---|---|
| Screenshots | Stored in `Screenshot/`, named after the matching write-up |
| Payloads | Stored in the root of `assets/`, one file per challenge |
| Links | Write-ups reference these files by relative path |
| Sensitive data | Only lab data appears here; no real credentials, hosts or personal information |

---

## 06 / Disclaimer

These materials are for educational use in authorized lab and CTF environments only. Do not use them against systems you do not own or have explicit written permission to test.

[⬅ Back to portfolio](../README.md)

<div align="center">

```
> back to the write-ups: ../WriteUp/
```

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00ff9c,50:1a0a2e,100:0d0d0d&height=100&section=footer" alt="footer" width="100%">

</div>
