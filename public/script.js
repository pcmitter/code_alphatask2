let userName = "";

const typing =
document.getElementById("typing");

function sendMessage()
{
    let input =
    document.getElementById("userInput");

    let text = input.value.trim();

    if(text === "")
    {
        alert("Please type a message.");

        return;
    }

    addMessage(text, "user-message");

    input.value = "";

    typing.style.display = "block";

    setTimeout(() =>
    {
        typing.style.display = "none";

        let response =
        getBotResponse(text);

        addMessage(response,
        "bot-message");

    }, 700);
}

function addMessage(message, className)
{
    let chatbox =
    document.getElementById("chatbox");

    let div =
    document.createElement("div");

    div.className = className;

    div.innerHTML = message;

    chatbox.appendChild(div);

    chatbox.scrollTop =
    chatbox.scrollHeight;
}

function correctSpelling(text)
{
    text = text.toLowerCase();

    const corrections =
    {
        "helo": "hello",
        "hii": "hi",
        "hw are you": "how are you",
        "waht": "what",
        "jav": "java"
    };

    for(let wrong in corrections)
    {
        if(text.includes(wrong))
        {
            text =
            text.replace(
            wrong,
            corrections[wrong]);
        }
    }

    return text;
}

function getBotResponse(text)
{
    text = correctSpelling(text);

    if(userName === "")
    {
        if(text.includes("my name is"))
        {
            userName =
            text.replace(
            "my name is",
            "").trim();
        }

        else if(text.includes("i am"))
        {
            userName =
            text.replace(
            "i am",
            "").trim();
        }

        else if(text.includes("i'm"))
        {
            userName =
            text.replace(
            "i'm",
            "").trim();
        }

        else if(
        text.includes("hello")
        || text.includes("hi")
        || text.includes("hey"))
        {
            return "Hello 👋 What should I call you?";
        }

        else
        {
            userName = text;
        }

        return "Nice to meet you, "
        + capitalize(userName)
        + " 😊";
    }

    if(text.includes("hello")
    || text.includes("hi"))
    {
        return "Hey "
        + capitalize(userName)
        + "! How's your day going?";
    }

    else if(text.includes("how are you"))
    {
        return "I'm doing amazing today! What about you?";
    }

    else if(text.includes("good"))
    {
        return "That's wonderful to hear ✨";
    }

    else if(text.includes("sad"))
    {
        return "I'm here for you 💙 Better days are coming.";
    }

    else if(text.includes("time"))
    {
        return new Date()
        .toLocaleTimeString();
    }

    else if(text.includes("date"))
    {
        return new Date()
        .toLocaleDateString();
    }

    else if(text.includes("java"))
    {
        return "Java is a powerful programming language ☕";
    }

    else if(text.includes("ai"))
    {
        return "Artificial Intelligence simulates human intelligence 🤖";
    }

    else if(text.includes("joke"))
    {
        return "Why do programmers prefer dark mode? Because light attracts bugs 😂";
    }

    else if(text.includes("motivate"))
    {
        return "Success starts with consistency and self-belief 🚀";
    }

    else if(text.includes("your name"))
    {
        return "I'm Alap AI 😊";
    }

    else if(text.includes("bye"))
    {
        return "Goodbye "
        + capitalize(userName)
        + "! 🌟";
    }

    else
    {
        return "That's interesting 👀 Tell me more.";
    }
}

function capitalize(word)
{
    return word.charAt(0)
    .toUpperCase()
    + word.slice(1);
}


document
.getElementById("userInput")
.addEventListener(
"keypress",
function(event)
{
    if(event.key === "Enter")
    {
        sendMessage();
    }
});


function toggleTheme()
{
    document.body
    .classList
    .toggle("light-mode");

    let button =
    document.getElementById(
    "themeButton");

    if(document.body
    .classList
    .contains("light-mode"))
    {
        button.innerHTML =
        "☀️ Light";
    }

    else
    {
        button.innerHTML =
        "🌙 Dark";
    }
}