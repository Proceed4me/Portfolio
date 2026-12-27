# TryHackMe Write-up --- Neighbor

`<sub>`{=html}**Category:** Web Exploitation   \|   **Vulnerability:**
IDOR   \|   **Difficulty:** Easy`</sub>`{=html}

------------------------------------------------------------------------

## Introduction

The **Neighbor** room focuses on identifying and exploiting an
**Insecure Direct Object Reference (IDOR)** vulnerability in a web
application.

The target initially presents a simple login page. A closer look at the
page source reveals guest credentials, which provide an entry point for
examining the application's profile functionality and its access-control
mechanisms.

## 1. Initial Reconnaissance

After accessing the website, I was presented with a standard
authentication form containing username and password fields.

Below the login form, a notice indicated that guest authentication was
available. To gather more information, I inspected the source code of
the `index.html` document.

The HTML source revealed the following credentials:

``` text
Username: guest
Password: guest
```

This provided a straightforward way to access the application and
continue the investigation.

## 2. Authentication

Using the credentials discovered in the page source, I authenticated to
the application:

``` text
guest:guest
```

After a successful login, the application redirected me to the user's
profile page.

The page displayed the following welcome message:

> Hi, guest. Welcome to our site.\
> Try not to peep your neighbor's profile.

A logout button was also available.

The wording of the message was a useful hint: it suggested that the
application contained other user profiles and encouraged me to examine
how profile access was handled.

## 3. Vulnerability Identification --- IDOR

The TryHackMe room description explicitly mentioned an **IDOR (Insecure
Direct Object Reference)** vulnerability.

I inspected the current page URL and noticed the following parameter:

``` text
/profile.php?user=guest
```

The `user` parameter determines which profile the application requests.
Since this value is supplied directly through the URL, I considered
whether the application properly checked that the authenticated user was
authorized to access the requested profile.

This became the main point of investigation.

## 4. Exploitation

To test the access-control behaviour, I changed the value of the `user`
parameter from `guest` to `admin`.

The application returned the administrator's profile. This confirmed
that the server did not properly restrict access to the requested
resource.

`<text>`{=html}`</text>`{=html}

**Root cause**

The application trusted the user-controlled `user` parameter without
performing an adequate server-side authorization check.

As a result, an authenticated user could request another user's profile
simply by changing the identifier in the URL.

## 5. Security Impact and Recommendations

The vulnerability allowed access to a profile that should not have been
available to the authenticated guest account.

To prevent this type of issue, applications should:

-   Perform server-side authorization checks for every resource request.
-   Never rely on user-supplied URL parameters as proof of
    authorization.
-   Use a centralized and consistent authorization mechanism.
-   Verify that the requested resource is accessible to the currently
    authenticated user.

## Conclusion

The **Neighbor** challenge demonstrated how a seemingly minor weakness
in access-control logic can expose resources belonging to other users.

The investigation began with a basic login page. By inspecting the HTML
source, I found the guest credentials and gained access to the
application. Examining the profile URL then revealed a user-controlled
parameter that could be modified to access the administrator's profile.

The key lesson is that **authentication and authorization are not the
same thing**. Successfully logging in does not automatically grant
permission to access every resource in an application. Each request must
be checked against the authenticated user's permissions.

### What I learned

-   Inspecting HTML source code for useful application information
-   Identifying exposed or hardcoded guest credentials
-   Understanding the difference between authentication and
    authorization
-   Recognizing IDOR patterns in URL parameters
-   Testing access-control enforcement
-   Understanding the importance of server-side authorization checks

------------------------------------------------------------------------

*An application should never assume that changing a resource identifier
grants the user permission to access that resource.*
