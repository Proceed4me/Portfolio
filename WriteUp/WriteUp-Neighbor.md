TryHackMe — Neighbor

Category: Web Exploitation
Vulnerability: IDOR (Insecure Direct Object Reference)
Difficulty: Easy

1. Initial Reconnaissance

Upon accessing the website, we are presented with a standard authentication form containing username and password fields.

Below the login form, a notice indicates that guest authentication is available.

To gather additional information, we inspect the source code of the "index.html" document. The HTML source reveals the following guest credentials:

Username: guest
Password: guest

2. Authentication

Using the discovered credentials, we authenticate to the application:

guest:guest

After successful authentication, we are redirected to the user's profile page.

The page displays the following welcome message:

Hi, guest. Welcome to our site.
Try not to peep your neighbor's profile

A logout button is also available.

3. Vulnerability Identification — IDOR

The TryHackMe machine description explicitly mentions an IDOR (Insecure Direct Object Reference) vulnerability.

We examine the current page URL and identify the following parameter:

/profile.php?user=guest

The "user" parameter determines which user profile is requested by the application.

This suggests that the application may not properly enforce access control when handling requests for user profiles.

4. Exploitation

To verify this assumption, we modify the "user" parameter from "guest" to "admin".

The server responds with the administrator's profile, confirming the presence of an IDOR vulnerability.

Root Cause:

The application trusts the user-controlled "user" parameter without properly validating authorization on the server side.

As a result, an authenticated user can access other users' resources simply by modifying the identifier in the URL.

5. Conclusion

During the Neighbor challenge, an IDOR vulnerability was successfully identified and exploited.

The underlying issue was the lack of proper server-side access control when processing user profile requests.

Security Recommendations:

- Implement server-side authorization checks for every resource request.
- Never trust user identifiers supplied through URL parameters.
- Use a centralized authorization mechanism.
- Verify that the requested resource belongs to the authenticated user.

Result: Successful identification and exploitation of an IDOR vulnerability.
