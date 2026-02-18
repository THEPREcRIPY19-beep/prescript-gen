<script>
    import IndexLogo from "../img/TheIndex.webp";
    import startAudio from "$lib/audio/starting.mp3";
    import finishAudio from "$lib/audio/finishing.mp3";

    import favicon from "../img/favicon.ico";
    import { onMount } from "svelte";

    import {
        generatePrescript,
        generateBatch,
        WORDBANK,
    } from "$lib/prescript.js";

    let scramble =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!@/#$";

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    let loading;
    let decrypt;

    function loadPrescript() {
        loading?.load();
        loading?.play();
    }

    function decryptPrescript() {
        loading?.pause();
        decrypt?.load();
        decrypt?.play();
    }

    function message() {
        decrypt?.pause();
    }

    async function createMessage() {
        prescript = generatePrescript();
        let finishWord = prescript.text;
        let scrambleWord = "";

        loadPrescript();
        for (let j = 0; j <= finishWord.length; j++) {
            scrambleWord = "";
            scrambleWord += finishWord.slice(0, j);
            for (let i = 1; i <= finishWord.length - j; i++) {
                scrambleWord += scramble[getRandomInt(67)];
            }
            prescript.text = scrambleWord;

            if (j == Math.round(finishWord.length * 0.4)) {
                decryptPrescript();
            }

            await sleep(20);
        }

        message();
    }

    async function typewriter(targetText) {
        prescript = generatePrescript();
        let finishWord = targetText;
        let scrambleWord = "";
        decryptPrescript()
        for (let j = 0; j <= finishWord.length; j++) {
            scrambleWord = "";
            scrambleWord += finishWord.slice(0, j);
            for (let i = 1; i <= finishWord.length - j; i++) {
                scrambleWord += scramble[getRandomInt(67)];
            }
            prescript.text = scrambleWord;

            await sleep(50);
        }

        
    }

    let startButton;
    let statusButton;
    let busy = false

    function start() {
        if (busy) return;
        busy = true

        createMessage();
        startButton.style.display = "none";
        statusButton.style.display = "flex";

        busy = false
    }

    async function pass(){
        if (busy) return;
        busy = true

        typewriter(".CLEAR_");
        grace += 1
        await sleep(2000)
        createMessage()
        await sleep(2000)

        busy = false
    }

    async function fail(){
        if (busy) return;
        busy = true

        typewriter(".FAIL_");
        karmic += 1
        await sleep(2000)
        createMessage()
        await sleep(2000)

        busy = false
    }

    let grace = 0
    let karmic = 0

    let prescript = generatePrescript();
    prescript.text = ".INIT_";
</script>

<svelte:head>
    <!-- this asset will be inlined as a base64 URL -->
    <link rel="icon" href={favicon} />
</svelte:head>

<audio bind:this={loading}>
    <source src={startAudio} type="audio/mpeg" />
    Your browser does not support the audio element.
</audio>
<audio bind:this={decrypt}>
    <source src={finishAudio} type="audio/mpeg" />
    Your browser does not support the audio element.
</audio>

<div class="webContainer">
    <div class="mainPrescript">
        <button on:click={createMessage}>
            <img src={IndexLogo} alt="Index" />
        </button>
        <h1 class="prescriptText">{prescript.text}</h1>
        <div bind:this={startButton} id="startButton" class="options">
            <button on:click={start}>
                <h3>START</h3>
            </button>
        </div>
        <div bind:this={statusButton} id="statusButton" class="options">
            <button disabled={busy} on:click={pass}>
                <h3>Pass</h3>
            </button>
            <button disabled={busy} on:click={fail}>
                <h3>Fail</h3>
            </button>
            
        </div>
    </div>
</div>

<style>
    * {
        margin: 0;
        padding: 0;

        background-color: black;

        font-family: "Pixelify Sans", sans-serif;
        font-optical-sizing: auto;
        font-style: normal;

        /* border: 0.1px solid red; */
        box-sizing: border-box;
    }

    button {
        width: fit-content;
        border: none;
        color: inherit;
        text-shadow: inherit;
        font-size: inherit;
    }

    img {
        width: 15vw;
    }

    .webContainer {
        width: 100%;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .mainPrescript {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .prescriptText {
        font-size: 1.5vw;
        color: #99caff;
        text-shadow: 0 0 15px #00aaff;
        font-weight: 500;
    }

    .options {
        width: 15vw;
        display: flex;
        margin-top: 20px;
        justify-content: space-between;

        color: #65b0ff;
        text-shadow: 0 0 15px #00aaff;
        font-size: 1.75vw;
    }

    #startButton {
        display: flex;
        justify-content: center;
    }

    #statusButton {
        display: none;
    }
</style>
