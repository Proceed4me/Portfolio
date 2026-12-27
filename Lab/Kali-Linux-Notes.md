# Kali Linux --- A Tool, a Workspace, and Part of My Journey

## Introduction

**Kali Linux** is a Debian-based Linux distribution designed for
penetration testing, security auditing, digital forensics, and other
cybersecurity tasks. It comes with a large collection of tools that help
security professionals examine systems, networks, and applications.

For me, however, Kali Linux has never been just a collection of
preinstalled utilities. It was one of the environments that helped me
become interested in Linux, understand the terminal, and gradually find
my direction in cybersecurity.

This is my personal experience with Kali: what first attracted me to it,
what I find useful, and what I believe users should understand before
making it their main operating system.

## 1. How It All Started --- From OSINT to Linux

I first used Kali Linux mainly for **OSINT**, especially **Maltego**. At
the time, I did not fully understand how Maltego worked or how to use
all of its capabilities, but I could already see why it was useful.

I also used Kali to run various tools and scripts from the internet.
Back then, I was closer to a script-kiddie than a security researcher: I
could launch tools, but I did not always understand what was happening
behind the scenes.

Eventually, my interest shifted from OSINT to the Linux terminal itself.
A couple of films about hackers helped fuel that curiosity, and I
started exploring Linux more seriously.

That was the beginning of my journey into cybersecurity --- and,
honestly, it was a great experience.

## 2. The Downsides --- Kali Is Not Always Convenient

Kali Linux has its disadvantages, and some of them become obvious when
you start building your own working environment.

One issue I have encountered is **unexpected breakage after updates or
changes to the environment**. You install additional scripts, experiment
with dependencies, or modify configurations, and suddenly something that
used to work no longer does.

In a virtual machine, this can turn into an unpleasant maintenance
session. Instead of working on a lab or learning something new, you may
end up spending hours restoring packages, fixing dependencies, or
rebuilding the environment.

This is not unique to Kali, of course. It is part of working with a
specialised Linux environment --- especially one that is frequently
modified for security testing.

My advice is simple: keep snapshots of virtual machines, document
important changes, and avoid treating your testing environment as
disposable if you rely on it every day.

## 3. Kali Linux Is Not a Server Distribution

Running permanent production services on Kali Linux is, in my opinion, a
poor choice.

Kali is built around security testing and investigation, not around
being a stable, general-purpose server platform. If the goal is to host
a website, an application, or company infrastructure, a server-focused
distribution is usually a more appropriate choice.

There is a difference between using Kali to test a service and choosing
Kali to host that service permanently. Those are two very different
tasks.

Use the environment for what it was designed to do.

## 4. Kali Is Not the Only Choice

Kali Linux is far from being the only operating system used in
penetration testing.

Inside my `/Lab` directory, I have documented other interesting
operating systems and environments related to hacking and security
testing. Each has its own philosophy, advantages, and limitations.

Recently, I have seen many people criticise Kali or discourage beginners
from using it. Some of that criticism is reasonable: Kali is
specialised, and its default setup is not necessarily the best starting
point for someone who is still learning basic Linux administration.

For a beginner, distributions such as **Ubuntu** can provide a more
comfortable introduction to Linux. **Arch Linux** can also be a valuable
learning experience, although it expects users to be more involved in
configuring and maintaining their system.

You do not need Kali to learn cybersecurity. You need to understand the
systems and tools you are working with.

## 5. Where Kali Fits Best in My Workflow

I personally see Kali as a practical environment for a **portable
security-testing workstation**, especially on a laptop.

A laptop gives you a consistent environment that you can carry between
locations. You do not have to spend time configuring a different office
computer every time you need your tools, scripts, wordlists, and
preferred settings.

Moving all of that between machines can become inconvenient. Keeping a
dedicated environment makes the workflow more predictable.

That does not mean Kali cannot run on a desktop. It simply means that
portability is one of the advantages I value when using it.

## 6. Is Kali Linux More Secure Than Windows?

This question comes up quite often: **is Kali Linux safer than
Windows?**

I would not give either operating system an automatic advantage. Neither
Kali nor Windows is secure simply because of its name. Security depends
on configuration, updates, user permissions, installed software, network
exposure, and the way the system is used.

Windows provides several built-in security components, including
Microsoft Defender Firewall and Microsoft Defender Antivirus. They can
help detect or block certain suspicious activity, but they are not a
guarantee that every threat or unusual network event will be identified.

Kali Linux gives users a different experience. It is a specialised
environment, and users should be comfortable inspecting system
behaviour, managing services, understanding permissions, and reviewing
logs. Its security also depends heavily on how it is configured.

For me, the important distinction is not that one operating system is
automatically safe and the other is not. It is that **both require
proper configuration and an understanding of their security
boundaries**.

## 7. Virtual Machines, Shared Resources, and Isolation

When Kali runs inside a virtual machine, the security of the environment
depends partly on how the virtual machine is connected to the host
computer.

Virtualisation software may provide settings for:

-   Shared folders
-   Clipboard sharing
-   Drag-and-drop file transfer
-   USB device access
-   Network modes and connectivity

These features are convenient, but they also create connections between
the guest system and the host. The more resources a virtual machine can
access, the more carefully those permissions should be considered.

For an isolated lab, I prefer to minimise unnecessary integration with
the host. Disabling shared folders, clipboard transfer, and other
features that are not required can reduce the number of connections
between the two environments.

Network configuration matters as well. A bridged network, NAT, and a
host-only network provide different levels of connectivity and serve
different purposes. None should be treated as a universal security
setting: the right choice depends on what the lab needs to access.

One important point: **a virtual machine is not an absolute security
boundary**. Isolation can reduce risk, but it does not make the host
invulnerable. Keep the hypervisor and guest system updated, use only the
access the lab requires, and avoid opening untrusted files on the host.

## Conclusion

Kali Linux played an important role in my introduction to cybersecurity.
I started with OSINT and tools I barely understood, became interested in
the Linux terminal, and gradually developed a more serious interest in
how systems work.

Over time, I also learned that Kali is not a magic solution. It can be
inconvenient to maintain, it is not intended to replace a dedicated
server distribution, and it is not the only environment suitable for
security testing.

The most important thing is not which distribution you install. It is
whether you understand the environment, the tools, and the systems you
are testing.

### My Takeaways

-   **Kali is a specialised toolkit** --- use it when its purpose
    matches your task.
-   **Learn Linux fundamentals first** --- understanding the terminal
    matters more than collecting tools.
-   **Keep your lab maintainable** --- snapshots and organised
    configurations can save a lot of time.
-   **Choose the right platform** --- a testing workstation and a
    production server have different requirements.
-   **Understand virtualisation** --- shared folders, clipboard access,
    and networking all affect isolation.
-   **No operating system is secure by default** --- configuration and
    maintenance matter.

*An operating system does not make someone a security researcher.
Curiosity, technical understanding, and the ability to analyse what is
happening do.*
