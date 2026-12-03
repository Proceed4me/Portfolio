# CTF Write-up — From Enumeration to Privilege Escalation

## Introduction

At first, the target looked like an ordinary single-page website. It had a few buttons, but they did not appear to provide any meaningful functionality, and there were no obvious connections to external resources.

The browser's developer tools (`F12`) did not reveal anything particularly interesting, so I decided to inspect the page source instead using `Ctrl + U`.

That was where I noticed a reference to an endpoint named `/devops`.

As I understand it, DevOps brings together software development and operations, covering the process of building, deploying, and maintaining applications. DevSecOps extends this approach by integrating security throughout the software development lifecycle.

It was a small clue, but it gave me a direction to investigate.

## 1. Web Enumeration

I started by looking for hidden directories and endpoints.

Using `ffuf` with wordlists available in Kali Linux, I began enumerating possible paths. I also tried `rockyou.txt`, a well-known and sizeable wordlist containing many commonly used passwords.

The results were less useful than I had hoped. Most of the discoveries turned out to be noise and did not bring me much closer to the objective.

Still, the `/devops` endpoint remained an interesting lead.

## 2. Network Enumeration — Nmap

After the initial web investigation, I moved on to examining the host's exposed services.

This was where my favourite tool, **Nmap**, came into play.

The scan revealed an accessible FTP service. More interestingly, the server allowed connections through the `Anonymous` account, without requiring a password.

I was able to connect and start exploring the available files.

While examining the directory structure, I noticed some unusual details. There were directories such as `/var`, which are common on Linux systems, but I also came across references to `winget`. This made me question what kind of environment I was actually dealing with.

It did not look like a completely standard setup.

## 3. FTP Enumeration and Script Analysis

I continued exploring the files available through FTP and began investigating how some of the scripts were related.

One file caught my attention. For convenience, I will refer to it as **A-1**.

From what I could determine, this script accessed another executable file, read its contents, and then executed it.

My permissions were limited, but I found that I could modify one of the scripts used in this process.

That looked like a potentially interesting lead for investigating remote code execution (RCE).

I tested my hypothesis in the lab environment, but the expected result never appeared. The attempt did not work, so I moved on rather than assuming the theory was correct.

## 4. Environment Analysis and SSH

Since the previous approach had not worked, I decided to examine the environment more closely.

I used Ncat to prepare a local listener on port `4444` and check whether the expected connection could be established.

Nothing came through.

While reviewing the available files, I found useful information in `bash_history`. It contained references to SSH credentials, as well as indications that SSH-related components had been removed.

This changed how I viewed the target.

According to my Nmap scan, port `22` was not reported as open. The environment also looked more like a container than a conventional, fully configured Linux host.

Simply restoring SSH did not seem like an obvious solution.

## 5. SSH Access

I returned to the information I had collected and continued analysing the discovered credentials.

Eventually, I found what appeared to be valid SSH login details. When I tested them in the lab, the password turned out to be surprisingly simple:

`12345678`

Not exactly the most original password.

With SSH access established, I was able to move further into the machine and retrieve the first flag.

However, the challenge was not over yet.

## 6. Privilege Escalation

The next objective was to investigate privilege escalation.

I found a script intended to check for potential privilege-escalation paths and decided to try it.

Unfortunately, it did not run successfully.

After looking into the issue, I suspected a Python version compatibility problem. The environment's Python version was recorded in my notes as `6.3`, while the script appeared to target a newer interpreter.

I used an AI assistant to help adapt the code to the environment. After making the necessary compatibility changes, I was able to run the script and continue the investigation.

Eventually, I obtained the required higher privileges and retrieved the final flag.

> **Note:** Verify the Python version before publishing this write-up. You may have meant Python `3.6.3` rather than `6.3`. The distinction matters for technical accuracy.

## Conclusion

This machine turned out to be more interesting than I initially expected.

It began with what looked like an almost empty web page and very few obvious clues. By investigating one lead at a time, I discovered an anonymous FTP service, explored the available files, examined command history, obtained SSH access, and eventually completed the privilege-escalation stage.

Not every idea worked. Some findings were irrelevant, some assumptions turned out to be wrong, and one of the scripts needed compatibility adjustments before it could run.

That was probably the most valuable part of the experience: learning to investigate methodically, verify assumptions, and change direction when an approach does not produce results.

### What I learned

- Web enumeration with `ffuf`
- Inspecting page source and identifying interesting endpoints
- Network enumeration with `Nmap`
- FTP enumeration and anonymous access
- Exploring Linux directory structures
- Reviewing Bash command history
- Investigating SSH access and discovered credentials
- Analysing Python scripts and interpreter compatibility
- Understanding the privilege-escalation workflow

*Sometimes the most interesting part begins when it seems there is nothing left to investigate.*
