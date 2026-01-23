Reflection:



1.How did event.preventDefault() help in handling form submission?

Using event.preventDefault() prevented the form from submitting and reloading the page when the Register button was clicked. It allowed me to validate each input field,   continue on only when all validation checks passed



2.What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

\- HTML5 validation attributes provide built-in validation that are easy to implement in your project  

\- JavaScript-based validation, provides more control by allowing you to write custom error messages for example. Using both together ensures a higher level of security



3.Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

I used localStorage to persist the username by saving it when the form was successfully submitted after all validation checks passed. The username was stored as a key–value pair and when the page loaded, it checks if a saved username exits in localStorage. If it does, it retrieves the value and pre-fills the username in the input field making this info persistent across page reloads and browser sessions. However, LocalStorage can be a high security risk because data is stored in plain text and therefore things like passwords or personal data are susceptible to being compromised.



4.Describe a challenge you faced in implementing the real-time validation and how you solved it.

A challenge I faced when implementing real-time validation was ensuring that error messages updated correctly as the user typed, instead of  only appearing after the form was submitted. the blur feature did not work for me. So I opted for the non-blur effect



5.How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

By writing clear, meaningful messages that the issue was and how to fix it, for example by indicating when a field was required or when an email format was invalid, or when passwords did not match. 

