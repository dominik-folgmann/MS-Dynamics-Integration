let webex;
let autoOpen = localStorage.getItem("autoOpen") === "true";

document.addEventListener("DOMContentLoaded", async () => {
    webex = new window.Webex.EmbeddedAppSdk();
    await webex.initialize();

    document.getElementById("autoOpenToggle").checked = autoOpen;

    document.getElementById("autoOpenToggle").addEventListener("change", e => {
        autoOpen = e.target.checked;
        localStorage.setItem("autoOpen", autoOpen);
    });

    document.getElementById("openDynamics").addEventListener("click", openDynamics);

    startCallListener();
});

function startCallListener() {
    webex.listen("call:started", (event) => {
        const callerId = event?.data?.remote?.number || "unbekannt";

        document.getElementById("status").innerText = "Anruf erkannt!";
        document.getElementById("callInfo").classList.remove("hidden");
        document.getElementById("caller").innerText = callerId;

        if (autoOpen) {
            openDynamics();
        }
    });
}

function openDynamics() {
    const caller = document.getElementById("caller").innerText;
    const url = `https://msdynamics365.dachser.com/Customeroverview/callernumber=${caller}`;
    window.open(url, "_blank");
}
``