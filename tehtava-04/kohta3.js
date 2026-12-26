const textarea = document.querySelector("#message");
const btn = document.querySelector("#add");
const messages = document.querySelector("#messages");

btn.addEventListener("click", (e) => {
    const text = textarea.value.trim();
    if (text === "") return; //Do nothing with an empty message.

    const p = document.createElement("p");
    p.textContent = text;
    messages.append(p); //Add it below the old message.

    textarea.value = ""; //clear the text area.
    textarea.focus(); //put the cursor back.

})