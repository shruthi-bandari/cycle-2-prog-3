function performSearch() {
    var inputText = document.getElementById("inputText").value;
    var searchText = document.getElementById("searchText").value;
    var resultText = document.getElementById("outputText");

    if (!searchText) {
        alert("Please enter a search term");
        return;
    }

    try {
        // 'g' flag stands for global search
        var matches = inputText.match(new RegExp(searchText, "g"));
        resultText.value = matches ? "Found " + matches.length + " matches:\n" + matches.join("\n") : "No matches found";
    } catch (error) {
        resultText.value = "Invalid regular expression";
    }
}

function performReplace() {
    var inputText = document.getElementById("inputText").value;
    var searchText = document.getElementById("searchText").value;
    var replaceText = document.getElementById("replaceText").value;
    var resultText = document.getElementById("outputText");

    try {
        // Replaces all occurrences using the global 'g' flag
        resultText.value = inputText.replace(new RegExp(searchText, "g"), replaceText);
    } catch (error) {
        resultText.value = "Invalid regular expression";
    }
}

function performFormat() {
    var inputText = document.getElementById("inputText").value;
    var resultText = document.getElementById("outputText");

    // This RegEx finds the first letter of every word (\b\w) 
    // and converts it to Upper Case
    resultText.value = inputText.replace(/\b\w/g, char => char.toUpperCase());
}