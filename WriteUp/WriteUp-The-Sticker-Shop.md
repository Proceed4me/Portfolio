# CTF Write-up --- The Sticker Shop

## Introduction

The challenge description immediately caught my attention:

> Your local sticker shop has finally developed its own webpage. They do
> not have too much experience regarding web development, so they
> decided to develop and host everything on the same computer that they
> use for browsing the internet and looking at customer feedback. Smart
> move!

It also provided a direct path to the flag:

`http://10.10.182.219:8080/flag.txt`

At first, I considered this a fairly obvious hint. However, opening the
endpoint in the browser returned **HTTP 401 Unauthorized**. The resource
existed, but I was not authorized to access it directly.

That meant I needed to understand how the website handled user input and
whether the feedback functionality could provide another route to the
objective.

## 1. Initial Web Enumeration

The main page was a simple online shop selling cat-themed stickers. The
website also had a separate **Feedback** page, which immediately looked
more interesting than the rest of the application.

The challenge description suggested that the website and the owner's
everyday browsing environment were running on the same computer. I kept
that detail in mind while examining the available functionality.

## 2. Inspecting the Feedback Functionality

I opened Burp Suite and configured my browser to send its traffic
through the local proxy. I then submitted several test values through
the feedback form and inspected the resulting requests.

After submitting the form, the page displayed the following message:

> Thanks for your feedback! It will be evaluated shortly by our staff

This confirmed that the submitted feedback was being accepted for
processing. The form was therefore more than a static page element and
deserved further investigation.

## 3. Investigating Client-Side Input Handling

Rather than spending time on broad network enumeration, I focused on the
feedback functionality and the possibility of client-side input handling
issues.

I researched an appropriate proof of concept and found a public payload
reference on GitHub. With some assistance from an AI tool, I adapted the
JavaScript for the challenge environment.

I also prepared a Netcat listener on port `4444` to receive the expected
callback during my test.

The payload used for this challenge is stored separately in the
portfolio repository:

`/assets`

## 4. Receiving and Analysing the Result

After submitting the adapted input through the feedback form, I received
a response containing encoded data.

I copied the returned value into Burp Suite and analysed it until I
could recover the flag.

This confirmed that the feedback functionality was the key to completing
the challenge. I was able to reach the objective without relying on
tools such as **Nmap** or **Nikto**.

## Conclusion

The Sticker Shop was a useful introduction to investigating client-side
vulnerabilities through an application's ordinary functionality.

The most important clue was not a complicated endpoint or an exposed
network service. It was the challenge description itself, which hinted
that the website was hosted on a computer also used for everyday
browsing. The feedback form then provided the functionality worth
investigating.

This challenge was a good example of how an input field can become an
important part of a web application's attack surface when its submitted
content is processed in an unsafe way.

## What I Learned

-   Analysing HTTP requests and responses with Burp Suite
-   Inspecting how a web application processes submitted feedback
-   Recognising client-side input handling as a potential security issue
-   Understanding the role of XSS in a web application security
    assessment
-   Analysing encoded data returned during testing
-   Using challenge descriptions as clues when planning an investigation

*Sometimes, the most useful attack surface is hidden in the feature that
looks the most ordinary.*
