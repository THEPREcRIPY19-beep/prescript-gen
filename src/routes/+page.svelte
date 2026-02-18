<script>
    import IndexLogo from "../img/TheIndex.webp";
    import startAudio from '$lib/audio/starting.mp3'
    import finishAudio from '$lib/audio/finishing.mp3'

    import favicon from '../img/favicon.ico';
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
  return new Promise(resolve => setTimeout(resolve, ms));
    }

    let loading
    let decrypt

    function loadPrescript(){
        loading?.load()
        loading?.play()
    }

    function decryptPrescript (){
        loading?.pause()
        decrypt?.load()
        decrypt?.play()
    }

    function message(){
        decrypt?.pause()
    }

    async function typewriter() {
        prescript = generatePrescript()
        let finishWord = prescript.text
        let scrambleWord = "";

        loadPrescript()
        for (let j = 0; j <= finishWord.length; j++) {
            scrambleWord = ""
            scrambleWord += finishWord.slice(0,j)
            for (let i = 1; i <=finishWord.length-j; i++) {
                scrambleWord += scramble[getRandomInt(67)];
            }
            prescript.text = scrambleWord
            
            if (j == Math.round(finishWord.length/2)){
                decryptPrescript()
            }

            await sleep(20)
        }

        message()

    }


    let prescript = generatePrescript();
    prescript.text = "Welcome Back"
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
        <button on:click={typewriter}>
            <img src={IndexLogo} alt="Index" />
        </button>
        <h1 class="prescriptText">{prescript.text}</h1>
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

        /* border: 1px solid red; */
    }

    button {
        width: fit-content;
        border: none;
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
</style>
