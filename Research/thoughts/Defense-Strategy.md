# My Security Strategy — From Vulnerability Analysis to Defence

## Introduction

Application security does not begin with installing an antivirus or adding another security layer. It begins with understanding how a system works, identifying where its security model can fail, and correcting the underlying weaknesses.

My approach to defence is built around three connected stages. It is inspired by the principles of defensive security and practical penetration testing, but I treat it as a flexible methodology rather than a rigid checklist.

My usual workflow looks like this:

1. Security auditing
2. Understanding vulnerabilities
3. Strengthening security and redesigning application logic

The central idea is simple: **to build effective protection, you first need to understand what you are protecting — and how it could fail.**

Let's take a closer look at each stage.

## 1. Security Auditing — Looking at the System from the Outside

A proper security audit starts with examining the application from an attacker's perspective — but always within an authorised scope.

To understand how vulnerabilities can be discovered, it helps to temporarily adopt the mindset of someone looking for weaknesses. This does not mean causing damage or attempting to access data without permission. It means asking the same technical questions an attacker might ask:

- What services and components are exposed?
- How does the application process user input?
- Which endpoints and resources are available?
- Are authentication and access controls applied consistently?
- Do the server's responses reveal anything the application should keep private?

For me, this stage is closely connected to penetration testing. I use the methodology described in **[Pentest-Strategy.md](Pentest-Strategy.md)** as the foundation for this part of the process.

A security audit should not be reduced to running a scanner and copying its output. Tools can reveal potential weaknesses, but the results still need to be investigated and verified.

## 2. Understanding Vulnerabilities — Knowing What Needs Protection

Understanding a vulnerability is one of the most important parts of defensive security.

If you know how a weakness works, you can recognise the conditions that make it possible and choose a more reliable way to prevent it. Here are two familiar examples from web application security.

### SQL Injection (SQLi)

SQL Injection is a vulnerability that occurs when an application builds database queries unsafely using untrusted input.

The problem is not simply that a user enters SQL code. The real issue is that the application allows user-controlled data to become part of a query's structure instead of treating it strictly as data.

A classic illustrative example is:

```sql
' OR 1=1 --
```

This string is often used to demonstrate how unsafe query construction can change the meaning of a database condition. The exact result depends on the query and the database engine; it is not a universal key that works on every website.

**Defence:** use parameterised queries (prepared statements) so user input is handled as data, not executable SQL. An ORM can help, but it does not automatically make every database operation safe. Input validation and least-privilege database accounts provide additional layers of protection.

### Insecure Direct Object Reference (IDOR)

IDOR is an access-control weakness in which an application exposes an object identifier but does not properly verify whether the current user is allowed to access that object.

For example, imagine a service with a URL like:

```text
https://example-chat.com/shared/638162729
```

The identifier may refer to a particular chat or document. If the application relies only on the identifier and fails to check the current user's permission, a user could potentially access an object that belongs to someone else.

The important detail is that **knowing an object's ID must never be treated as proof of permission to access it**.

**Defence:** perform server-side authorisation checks for every sensitive object and every relevant request. The server must verify that the authenticated user is allowed to access the specific resource — not merely that the user is logged in or has a general user role.

These examples are common topics in web security, but they are not present in every application. Modern systems may already have effective protections, while new implementation mistakes can still introduce similar weaknesses.

### Game Security — Server Logic and Client-Side Data

The same defensive principles apply to games, although the technical details can be different.

A game may have many protective mechanisms, but its security still depends heavily on how the client and server divide responsibility.

Consider a few broad examples:

- **Server-side manipulation:** a weakness in server logic or request validation may allow unauthorised changes to game-related data, such as scores, statistics, or resource balances.
- **Untrusted client data:** if the server accepts important values directly from the game client without independently validating them, the system may be vulnerable to manipulation.
- **Client-side information exposure:** even when a player cannot change server data, the client may receive information that should not be available to them. For example, unnecessary opponent-position data could make unfair third-party overlays possible.

The last case is important: not every cheat changes server values or sends suspicious requests. Sometimes the problem is that the client receives more information than it needs.

**Defence:** keep authoritative game state on the server, validate important actions and values server-side, and minimise the sensitive information sent to clients. Anti-cheat systems, telemetry, anomaly detection, and a review process for suspicious activity can support these measures, but no single anti-cheat component guarantees complete protection.

## 3. Strengthening Security — Fixing the Underlying Logic

Cybersecurity contains a huge range of technologies, standards, and vulnerabilities. Effective defence requires continuous learning: reading technical documentation, reviewing security advisories, and following newly disclosed CVEs that are relevant to the systems being maintained.

One particularly useful reference for application security is **OWASP**. Its resources help developers and security specialists understand common application risks and recommended defensive practices.

However, fixing a vulnerability is not always a matter of adding one condition or blocking one suspicious request. Sometimes the weakness is rooted in the application's design:

- A server trusts data that should be considered untrusted.
- Access checks are performed inconsistently.
- A component is outdated or incorrectly configured.
- Sensitive information is sent to a client unnecessarily.
- Different services apply different security rules.

That is why I pay attention not only to the visible vulnerability, but also to the logic and components behind it. A reliable fix should address the root cause rather than hide one symptom.

There is also an important distinction between a known vulnerability and a **zero-day vulnerability**. A zero-day is generally a security flaw that is unknown to the vendor or has no available fix at the time it is discovered or exploited. It is not necessarily impossible to fix; it means defenders may have to reduce exposure and apply mitigations before an official patch becomes available.

No system can be guaranteed to remain 100% secure forever. Security is an ongoing process of reducing risk, detecting problems, and improving the system as new threats emerge.

## Conclusion

My approach to defensive security is built around one principle: **understand the weakness, verify its cause, and fix the logic behind it.**

Blue Team work is not limited to blocking suspicious activity. It also involves protecting data, maintaining access boundaries, monitoring system behaviour, and making sure that applications handle information responsibly.

Every service we rely on — from websites and games to large online platforms — depends on security decisions made across many layers. Good defensive engineering helps keep those systems trustworthy, but trust should always be supported by verification, monitoring, and continuous improvement.

### Core Principles

- **Think like an attacker, work as a defender** — examine systems from an adversarial perspective, but test only with proper authorisation.
- **Understand before fixing** — identify the actual cause instead of treating only the visible symptom.
- **Validate on the server** — never rely on the client to enforce critical permissions or game rules.
- **Apply least privilege** — users, services, and database accounts should have only the access they need.
- **Minimise exposed data** — do not send clients information they do not need.
- **Keep learning** — follow documentation, security advisories, CVEs, and established guidance such as OWASP.
- **Verify every fix** — confirm that the original weakness is resolved and that the change has not introduced another one.

*Good security is not the absence of visible vulnerabilities. It is the discipline of continuously understanding, testing, and improving the system.*
