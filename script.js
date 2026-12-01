
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background: #100e13;
    color: white;
    font-family: "Space Grotesk", sans-serif;
}

a {
    color: inherit;
    text-decoration: none;
}

/* HERO */

.hero {
    height: 100vh;
    min-height: 650px;
    position: relative;
    overflow: hidden;

    background:
        linear-gradient(
            rgba(20, 12, 24, 0.40),
            rgba(10, 8, 13, 0.65)
        ),
        url("images/cherry-grove.jpg");

    background-size: cover;
    background-position: center;
}

/* NAVIGATION */

header {
    width: 90%;
    max-width: 1150px;
    height: 75px;
    margin: auto;

    display: flex;
    align-items: center;
    justify-content: space-between;

    position: relative;
    z-index: 10;
}

.logo {
    display: flex;
    align-items: center;
    gap: 9px;

    font-weight: 900;
    font-size: 15px;
    letter-spacing: 1px;
}

.logo-icon {
    color: #ff9bc9;
    font-size: 29px;
    font-weight: 900;
    font-style: italic;
}

nav {
    display: flex;
    gap: 27px;
}

nav a {
    font-size: 10px;
    font-weight: 700;
    color: #eee;
}

nav a:hover {
    color: #ff9bc9;
}

.nav-buttons {
    display: flex;
    align-items: center;
    gap: 9px;
}

.nav-button,
.dashboard {
    padding: 11px 15px;
    border-radius: 10px;
    font-size: 9px;
    font-weight: 800;
    background: #ffffff19;
    border: 1px solid #ffffff35;
}

.dashboard {
    background: #ffb6d5;
    color: #29121e;
}

.menu {
    display: none;
}

/* HERO CONTENT */

.hero-content {
    position: absolute;
    top: 48%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 95%;
    text-align: center;
}

.big-logo {
    font-family: "Barlow Condensed";
    font-size: 125px;
    font-weight: 900;
    font-style: italic;
    line-height: 1;
    color: #ffb0d1;
    text-shadow: 0 5px 35px #0006;
    margin-bottom: 15px;
}

.hero h1 {
    font-family: "Barlow Condensed";
    font-size: clamp(40px, 5vw, 68px);
    font-weight: 900;
    line-height: 1;
}

.hero h1 span {
    color: #ff83b7;
}

.hero p {
    color: #f5eaf0;
    font-family: Georgia, serif;
    font-size: 15px;
    line-height: 1.8;
    margin: 20px 0 24px;
    text-shadow: 0 2px 8px #000;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 12px;
}

.button {
    display: inline-block;
    padding: 15px 23px;
    border-radius: 12px;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: .5px;
    transition: .2s;
}

.button:hover {
    transform: translateY(-3px);
}

.pink {
    background: linear-gradient(#ffc8df, #f38bb9);
    color: #28121e;
    box-shadow: 0 8px 25px #f27cab45;
}

.dark {
    background: #17131bbd;
    border: 1px solid #ffffff35;
    color: white;
}

/* SCROLL */

.scroll {
    position: absolute;
    bottom: 28px;
    left: 50%;
    transform: translateX(-50%);

    display: flex;
    align-items: center;
    gap: 12px;

    font-size: 8px;
    letter-spacing: 1.5px;
    white-space: nowrap;
}

.mouse {
    width: 18px;
    height: 28px;
    border: 2px solid white;
    border-radius: 12px;
}

/* SECTIONS */

.section {
    padding: 100px max(25px, calc((100% - 1050px) / 2));
    background: #100e13;
}

.section small,
.download small {
    color: #ff9dc6;
    letter-spacing: 2px;
    font-size: 10px;
}

.section h2,
.download h2 {
    font-family: "Barlow Condensed";
    font-size: 60px;
    line-height: 1;
    margin: 25px 0;
}

.section h2 span,
.download h2 span {
    color: #f58bb9;
}

.cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin-top: 40px;
}

.cards article {
    padding: 30px;
    background: #1b1720;
    border: 1px solid #ffffff15;
    border-radius: 10px;
    min-height: 160px;
}

.cards h3 {
    color: #ff9dc6;
    margin-bottom: 15px;
}

.cards p,
.section p,
.download p {
    color: #aaa1ad;
    font-size: 12px;
    line-height: 1.8;
}

.setup {
    background: #211823;
}

.download {
    text-align: center;
    padding: 100px 20px;
    background: linear-gradient(120deg, #291b29, #15111a);
}

.download h2 {
    font-size: 65px;
}

.disabled {
    opacity: .5;
    pointer-events: none;
}

.faq details {
    padding: 20px 0;
    border-bottom: 1px solid #ffffff20;
}

.faq summary {
    cursor: pointer;
    font-size: 13px;
}

.faq details p {
    margin-top: 12px;
}

footer {
    padding: 25px 5%;
    background: #09080c;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
}

footer span,
footer>a:last-child {
    color: #888;
    font-size: 9px;
}

/* MOBILE */

@media(max-width: 750px) {
    header {
        width: 92%;
    }

    .menu {
        display: block;
        background: #ffffff20;
        border: 1px solid #ffffff40;
        color: white;
        padding: 9px;
        border-radius: 7px;
    }

    nav,
    .nav-buttons {
        display: none;
    }

    nav.open {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 65px;
        left: 0;
        right: 0;
        padding: 22px;
        background: #17121b;
        border-radius: 10px;
    }

    .hero h1 {
        font-size: 42px;
    }

    .big-logo {
        font-size: 90px;
    }

    .hero p {
        font-size: 12px;
    }

    .buttons {
        flex-direction: column;
        align-items: center;
    }

    .button {
        width: 210px;
        text-align: center;
    }

    .cards {
        grid-template-columns: 1fr;
    }

    .section h2 {
        font-size: 48px;
    }

    footer {
        flex-direction: column;
    }
}
