var e=`
:host { --g: #c6ff00; --or: #ff7a1a; --bg: #0b0b0d; --card: #151518; --line: #26262b; --mut: #9a9aa3; }
* { box-sizing: border-box; }
.rb { position: absolute; inset: 0; overflow: hidden; contain: layout paint; background: var(--bg); } .scr { position: absolute; inset: 0; overflow-x: hidden; overflow-y: auto; } .room { position: relative; background: var(--bg); padding-bottom: calc(var(--plh, 0px) + 30px); min-height: 100%; }
.room, .player, .modal, .prof, .ibx, .toast, .fpop, .mtp { color: #fff; font-family: Archivo, system-ui, sans-serif; line-height: normal; }
button { cursor: pointer; }
button { font-family: inherit; cursor: pointer; }
h2 { font: 400 28px Anton, sans-serif; letter-spacing: .03em; text-transform: uppercase; margin: 0 0 14px; display: flex; align-items: baseline; gap: 12px; }
h2 small { font: 600 13px Archivo; color: var(--mut); text-transform: none; letter-spacing: 0; }
.wrap { max-width: 1320px; margin: 0 auto; padding: 0 24px; }

/* barre du haut : 4 verbes, rien d'autre */
.top { position: sticky; top: 0; z-index: 30; background: rgba(11,11,13,.92); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
.top .wrap { display: flex; align-items: center; gap: 10px; height: 68px; }
.logo { font: 400 26px Anton; letter-spacing: .02em; background: #f3eee2; color: #000; padding: 4px 10px; border-radius: 4px; margin-right: 14px; }
.verb { background: none; border: 0; color: #ddd; font: 400 19px Anton; letter-spacing: .05em; padding: 10px 14px; border-radius: 8px; }
.verb:hover { color: var(--g); background: #17171b; }
.post { margin-left: auto; background: var(--g); color: #000; border: 0; font: 400 19px Anton; letter-spacing: .05em; padding: 12px 22px; border-radius: 10px; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(198,255,0,.5); } 50% { box-shadow: 0 0 0 8px rgba(198,255,0,0); } }
.me { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 2px solid var(--g); }

/* LA CARTE */
.mapbox { position: relative; margin: 18px auto 0; max-width: 1320px; aspect-ratio: 1752 / 897; background: #000 url(carte.jpg) center / 100% 100% no-repeat; border-radius: 14px; overflow: hidden; }
.maptitle { position: absolute; left: 3%; top: 4%; font: 400 clamp(26px, 3.calc(var(--rw) * .04), 46px) Anton; line-height: 1; text-transform: uppercase; }
.maptitle span { color: var(--g); }
.maptitle small { display: block; font: 600 14px Archivo; color: #cfcfd4; margin-top: 8px; text-transform: none; }
.dot { position: absolute; transform: translate(calc(var(--s) / -2), -50%); background: none; border: 0; padding: 0; color: #fff; display: flex; align-items: center; gap: 6px; }
.dot i { width: var(--s); height: var(--s); border-radius: 50%; background: radial-gradient(circle, #fff 0 18%, #ff3b3b 30%, rgba(255,40,40,.25) 70%, transparent 72%); animation: breathe 2.6s ease-in-out infinite; flex: none; }
.dot.on i { box-shadow: 0 0 0 3px rgba(198,255,0,.85); }
.dot b { font: 800 12px Archivo; text-shadow: 0 1px 3px #000; white-space: nowrap; opacity: .9; }
.dot b em { font-style: normal; color: var(--g); margin-left: 3px; }
.dot.off { opacity: .15; }
.dot.sel i { background: radial-gradient(circle, #fff 0 18%, var(--g) 30%, rgba(198,255,0,.3) 70%, transparent 72%); }
.dot:hover b { opacity: 1; color: var(--g); }
@keyframes breathe { 50% { transform: scale(1.25); } }
.zone { position: absolute; transform: translate(-50%, -50%); width: 13%; aspect-ratio: 1; border-radius: 50%; border: 2px dashed rgba(198,255,0,.7); pointer-events: none; animation: spin 40s linear infinite; }
.zone-l { position: absolute; transform: translate(-50%, 0); font: 400 15px Anton; letter-spacing: .08em; color: var(--g); white-space: nowrap; pointer-events: none; text-shadow: 0 1px 4px #000; }
@keyframes spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
/* les radios par style posées dans l'océan Pacifique */
.ocean { position: absolute; left: 3%; top: 15.5%; width: 62%; z-index: 4; }
.ocean p { margin: 0 0 6px; font: 400 15px Anton; letter-spacing: .08em; color: var(--g); }
.ocean div { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { background: rgba(20,20,24,.85); border: 1px solid #3a3a40; color: #fff; font: 800 12px Archivo; padding: 7px 11px; border-radius: 999px; }
.chip:hover, .chip.sel { background: var(--g); color: #000; border-color: var(--g); }
.live { position: absolute; right: 3%; top: 5%; text-align: right; font: 700 13px Archivo; color: #cfcfd4; line-height: 1.7; }
.live b { font: 400 22px Anton; color: #fff; letter-spacing: .03em; }
.live .g { color: var(--g); }

/* tiroir d'un pays */
.drawer { z-index: 10; position: absolute; right: 0; top: 0; bottom: 0; width: min(420px, 92%); background: rgba(12,12,14,.96); border-left: 1px solid var(--line); padding: 22px; overflow: auto; transform: translateX(105%); transition: transform .3s; }
.drawer { overscroll-behavior: contain; } .drawer.open { transform: none; }
.drawer .x { position: absolute; right: 14px; top: 12px; background: none; border: 0; color: #aaa; font-size: 26px; }
.dflag { font-size: 54px; line-height: 1; }
.dname { font: 400 34px Anton; text-transform: uppercase; margin: 6px 0 2px; }
.dsub { color: var(--mut); font-weight: 700; font-size: 13px; }
.bigplay { display: flex; align-items: center; gap: 12px; width: 100%; margin: 16px 0; background: var(--g); color: #000; border: 0; border-radius: 12px; padding: 14px 16px; font: 400 20px Anton; letter-spacing: .04em; text-align: left; }
.bigplay span { width: 40px; height: 40px; border-radius: 50%; background: #000; color: var(--g); display: grid; place-items: center; font-size: 15px; flex: none; }
.bigplay.empty { background: #1b1b20; color: #fff; border: 1px dashed #4a4a52; }
.bigplay.empty span { background: var(--g); color: #000; }
.dh { font: 400 15px Anton; letter-spacing: .08em; color: var(--g); margin: 18px 0 8px; }

/* cartes membres : on agit sans chercher */
.row { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; }
.mem { flex: none; width: 168px; background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; }
.mem .av { position: relative; }
.mem img { width: 84px; height: 84px; border-radius: 50%; object-fit: cover; background: #222; }
.mem .av i { position: absolute; right: 4px; bottom: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--g); border: 3px solid var(--card); }
.mem b { font-size: 14px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mem small { color: var(--mut); font-size: 11.5px; font-weight: 700; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tags { display: flex; gap: 4px; flex-wrap: wrap; justify-content: center; min-height: 20px; }
.tags span { background: #000; font: 400 11px Anton; letter-spacing: .04em; padding: 2px 6px; border-radius: 3px; text-transform: uppercase; }
.acts { display: flex; gap: 6px; width: 100%; margin-top: 4px; }
.acts button { flex: 1; white-space: nowrap; min-width: 0; border-radius: 8px; padding: 8px 0; font: 800 12px Archivo; border: 1px solid #3a3a40; background: #1d1d22; color: #fff; }
.acts .f { flex: 2.2; background: #fff; color: #000; border-color: #fff; }
.acts .f.on { background: none; color: var(--g); border-color: var(--g); }
.acts button:hover { border-color: var(--g); }
.drawer .mem { width: 150px; }

/* sections */
section { margin-top: 44px; }
.today { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.tcard { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 18px; display: flex; gap: 16px; align-items: center; min-height: 150px; }
.tcard .k { font: 400 14px Anton; letter-spacing: .1em; color: var(--g); }
.tcard .t { font-weight: 800; font-size: 17px; margin: 6px 0 4px; line-height: 1.25; }
.tcard .s { color: var(--mut); font-size: 13px; font-weight: 600; }
.tcard img { width: 110px; height: 110px; border-radius: 12px; object-fit: cover; flex: none; }
.tcard img.r { border-radius: 50%; }
.tcard .go { margin-top: 12px; background: var(--g); color: #000; border: 0; border-radius: 8px; padding: 9px 14px; font: 400 15px Anton; letter-spacing: .05em; }
.tcard .big { font-size: 46px; width: 110px; height: 110px; display: grid; place-items: center; background: #0e0e11; border-radius: 12px; flex: none; }
.radios { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.rad { position: relative; aspect-ratio: 1; border-radius: 16px; border: 1px solid var(--line); background: linear-gradient(160deg, #1b1b20, #0e0e11); color: #fff; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; padding: 14px; text-align: left; overflow: hidden; }
.rad .fl { position: absolute; top: 10px; left: 12px; font-size: 44px; }
.rad b { font: 400 20px Anton; letter-spacing: .03em; text-transform: uppercase; }
.rad small { color: var(--mut); font-weight: 700; font-size: 12px; }
.rad .p { position: absolute; right: 12px; top: 12px; width: 40px; height: 40px; border-radius: 50%; background: var(--g); color: #000; display: grid; place-items: center; font-size: 14px; opacity: 0; transition: opacity .15s; }
.rad:hover { border-color: var(--g); } .rad:hover .p, .rad.on .p { opacity: 1; }
.rad.on { border-color: var(--g); box-shadow: inset 0 0 0 1px var(--g); }
.rad.style { background: linear-gradient(160deg, #20260a, #0e0e11); }
.covers { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 8px; }
.cov { flex: none; width: 170px; background: none; border: 0; color: #fff; padding: 0; text-align: left; }
.cov .im { position: relative; width: 170px; height: 170px; border-radius: 12px; overflow: hidden; background: #222; }
.cov img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cov .pl { position: absolute; left: 10px; bottom: 10px; width: 44px; height: 44px; border-radius: 50%; background: var(--g); color: #000; display: grid; place-items: center; font-size: 15px; }
.cov .rx { position: absolute; right: 8px; bottom: 8px; display: flex; gap: 4px; }
.rxb { background: rgba(10,10,12,.85); border: 1px solid #3a3a40; color: var(--or); border-radius: 999px; padding: 6px 9px; font: 800 13px Archivo; }
.rxb.on { background: var(--or); color: #000; border-color: var(--or); }
.cov b { display: block; margin-top: 8px; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cov small { color: var(--mut); font-weight: 700; font-size: 12px; }
.mattpick { color: #000; background: var(--g); font: 400 12px Anton; letter-spacing: .06em; position: absolute; top: 8px; left: 8px; padding: 3px 7px; border-radius: 4px; }
.shelf + .shelf { margin-top: 28px; }
.shelf h3 { margin: 0 0 10px; font: 800 17px Archivo; display: flex; gap: 10px; align-items: baseline; }
.shelf h3 small { color: var(--mut); font-weight: 600; font-size: 13px; }
.talk { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.tk { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.tk .sal { font: 400 13px Anton; letter-spacing: .08em; color: var(--g); }
.tk p { margin: 0; font-weight: 600; font-size: 14px; line-height: 1.4; flex: 1; }
.tk button { align-self: flex-start; background: #fff; color: #000; border: 0; border-radius: 8px; padding: 8px 14px; font: 800 13px Archivo; }

/* le lecteur radio, toujours en bas, avec TOUTES les actions dessus */
.player { position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; background: #101013; border-top: 2px solid var(--g); transform: translateY(110%); }
.player.show { transform: none; }
.player .wrap { display: flex; align-items: center; gap: 14px; height: 92px; }
.player img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; }
.pinfo { min-width: 0; flex: 1; }
.pinfo .q { font: 400 13px Anton; letter-spacing: .1em; color: var(--g); }
.pinfo b { display: block; font-size: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pinfo small { color: var(--mut); font-weight: 700; }
.bar { height: 4px; background: #2a2a30; border-radius: 2px; margin-top: 6px; overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; background: var(--g); }
.pbtn { width: 50px; height: 50px; border-radius: 50%; background: var(--g); color: #000; border: 0; font-size: 17px; flex: none; }
.pnext { background: #1d1d22; color: #fff; border: 1px solid #3a3a40; }
.pacts { display: flex; gap: 8px; }
.pacts button { border-radius: 10px; padding: 12px 16px; font: 800 15px Archivo; border: 1px solid #3a3a40; background: #1d1d22; color: #fff; }
.pacts .rxb { padding: 12px 16px; font-size: 16px; }
.pacts .fol.on { color: var(--g); border-color: var(--g); }

.ptr { display: flex; align-items: center; gap: 8px; flex: none; }
.ptr .pnext { width: 42px; height: 42px; font-size: 15px; } .ptr .pnext:disabled { opacity: .3; cursor: default; }
#pCom.on { color: var(--g); border-color: var(--g); }
/* la liste des commentaires, lisible par tous */
.clist { display: none; max-width: 1232px; margin: 0 auto; padding: 14px 24px 4px; max-height: 260px; overflow-y: auto; border-bottom: 1px solid var(--line); }
.clist.show { display: block; }
.clist h5 { margin: 0 0 8px; font: 400 17px Anton; letter-spacing: .04em; } .clist h5 small { font: 600 12.5px Archivo; color: var(--mut); letter-spacing: 0; margin-left: 8px; }
.player .cl { display: flex; align-items: center; gap: 10px; padding: 7px 0; font: 600 14.5px Archivo; }
.player .cl img { width: 32px; height: 32px; border-radius: 50%; cursor: pointer; flex: none; }
.cl b { cursor: pointer; } .cl span { overflow-wrap: anywhere; }
.cl button { background: #1d1d22; border: 1px solid #3a3a40; color: var(--g); border-radius: 6px; font: 800 12px Archivo; padding: 4px 7px; flex: none; }
.cov .nc { position: absolute; right: 8px; top: 8px; background: rgba(10,10,12,.85); border: 1px solid #3a3a40; color: #fff; border-radius: 999px; padding: 5px 9px; font: 800 12px Archivo; }

/* fenêtres */
.modal { position: fixed; inset: 0; z-index: 60; background: rgba(0,0,0,.7); display: none; place-items: center; }
.modal.show { display: grid; }
.box { width: min(480px, calc(var(--rw) * .92)); background: #121215; border: 1px solid #2e2e34; border-radius: 18px; padding: 24px; }
.box h4 { margin: 0 0 4px; font: 400 26px Anton; text-transform: uppercase; }
.box p { margin: 0 0 14px; color: var(--mut); font-weight: 600; font-size: 14px; }
.quick { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.quick button { background: #1d1d22; color: #fff; border: 1px solid #3a3a40; border-radius: 999px; padding: 9px 13px; font: 700 13px Archivo; }
.quick button:hover { border-color: var(--g); }
textarea { width: 100%; min-height: 80px; background: #0b0b0d; color: #fff; border: 1px solid #3a3a40; border-radius: 12px; padding: 12px; font: 600 15px Archivo; resize: vertical; }
.send { margin-top: 12px; width: 100%; background: var(--g); color: #000; border: 0; border-radius: 12px; padding: 14px; font: 400 20px Anton; letter-spacing: .05em; }
.ways { display: grid; gap: 10px; }
.ways button { display: flex; align-items: center; gap: 14px; background: #1b1b20; border: 1px solid #34343a; color: #fff; border-radius: 14px; padding: 16px; text-align: left; font: 400 20px Anton; letter-spacing: .04em; }
.ways button span { font-size: 28px; }
.ways button small { display: block; font: 600 13px Archivo; color: var(--mut); letter-spacing: 0; }
.ways button:hover { border-color: var(--g); }
.toast { position: fixed; left: 50%; bottom: 230px; transform: translateX(-50%) translateY(20px); background: var(--g); color: #000; font: 800 15px Archivo; padding: 12px 18px; border-radius: 12px; opacity: 0; transition: .25s; z-index: 70; pointer-events: none; }
.player.show ~ .toast { bottom: auto; top: 112px; }
.toast.show { opacity: 1; transform: translateX(-50%); }

/* EN LIGNE : le cœur des interactions */
.onl { margin-top: 16px; background: linear-gradient(90deg, #142000, #0b0b0d 70%); border: 1px solid #3a5200; border-radius: 16px; padding: 14px 16px; display: flex; align-items: center; gap: 16px; }
.onl-h { flex: none; }
.onl-h b { display: block; font: 400 26px Anton; color: var(--g); letter-spacing: .03em; line-height: 1; }
.onl-h small { color: #cfe89a; font-weight: 700; font-size: 12.5px; }
.onl-h i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--g); margin-right: 6px; animation: pulse 1.4s infinite; }
.onl-list { display: flex; gap: 14px; overflow-x: auto; flex: 1; padding: 4px 2px; }
.on1 { flex: none; display: flex; align-items: center; gap: 10px; background: #111316; border: 1px solid #2c3a10; border-radius: 999px; padding: 5px 6px 5px 5px; }
.on1 img { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px var(--g); }
.on1 div { min-width: 0; }
.on1 b { display: block; font-size: 13.5px; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.on1 small { color: var(--mut); font-size: 11.5px; font-weight: 700; }
.wave { width: 40px; height: 40px; border-radius: 50%; border: 0; background: var(--g); font-size: 19px; flex: none; }
.wave:hover { transform: rotate(-18deg) scale(1.1); }
.wave.done { background: #26301a; }
.mface { position: absolute; transform: translate(-50%, -50%); width: 38px; height: 38px; padding: 0; border: 0; border-radius: 50%; background: none; z-index: 3; animation: float 3s ease-in-out infinite; }
.mface img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px var(--g), 0 0 14px rgba(198,255,0,.6); }
.mface span { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); margin-top: 3px; background: var(--g); color: #000; font: 800 10px Archivo; padding: 1px 5px; border-radius: 4px; white-space: nowrap; opacity: 0; transition: opacity .15s; }
.mface:hover span { opacity: 1; }
@keyframes float { 50% { transform: translate(-50%, calc(-50% - 5px)); } }
.ticker { position: absolute; left: 50%; bottom: 4%; transform: translateX(-50%); background: rgba(12,12,14,.88); border: 1px solid #2c3a10; border-radius: 999px; padding: 9px 16px; font: 700 13.5px Archivo; white-space: nowrap; transition: opacity .4s; }
.ticker b { color: var(--g); }

/* commentaires DANS le son, comme SoundCloud */
.player .wrap { height: auto; padding-top: 12px; padding-bottom: 12px; flex-wrap: wrap; row-gap: 10px; }
.wave2 { position: relative; flex: 1 1 100%; order: 9; height: 46px; cursor: pointer; display: flex; align-items: center; gap: 2px; }
.wave2 > i { flex: 1; background: #3a3a40; border-radius: 2px; }
.wave2 > i.p { background: var(--g); }
.player .cm { position: absolute; bottom: -4px; transform: translateX(-50%); width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--g); object-fit: cover; background: #222; z-index: 2; }
.bub { position: absolute; bottom: 30px; transform: translateX(-50%); background: #fff; color: #000; font: 700 13px Archivo; padding: 7px 11px; border-radius: 10px; white-space: nowrap; pointer-events: none; animation: pop .25s; z-index: 3; }
.bub b { color: #555; margin-right: 6px; }
@keyframes pop { from { transform: translateX(-50%) scale(.6); opacity: 0; } }
.cbox { order: 10; flex: 1 1 100%; display: flex; gap: 8px; }
.cbox input { flex: 1; background: #1b1b20; border: 1px solid #3a3a40; color: #fff; border-radius: 999px; padding: 11px 16px; font: 600 14px Archivo; }
.cbox input:focus { outline: none; border-color: var(--g); }
.cbox button { background: var(--g); color: #000; border: 0; border-radius: 999px; padding: 0 18px; font: 400 16px Anton; letter-spacing: .05em; }
.pls { display: grid; gap: 8px; margin-bottom: 12px; }
.pls label { display: flex; align-items: center; gap: 12px; background: #1b1b20; border: 1px solid #34343a; border-radius: 12px; padding: 13px 14px; font: 700 15px Archivo; cursor: pointer; }
.pls input { width: 20px; height: 20px; accent-color: #c6ff00; }
.pls small { margin-left: auto; color: var(--mut); font-weight: 600; }
.newpl { display: flex; gap: 8px; }
.newpl input { flex: 1; background: #0b0b0d; border: 1px solid #3a3a40; color: #fff; border-radius: 10px; padding: 12px; font: 600 14px Archivo; }
.newpl button { background: #fff; color: #000; border: 0; border-radius: 10px; padding: 0 14px; font: 800 13px Archivo; }

.modes { position: absolute; left: 50%; bottom: 3.5%; transform: translateX(-50%); display: flex; gap: 6px; background: rgba(10,10,12,.85); border: 1px solid #2e2e34; border-radius: 999px; padding: 5px; z-index: 5; }
.modes button { background: none; border: 0; color: #ddd; font: 400 15px Anton; letter-spacing: .05em; padding: 9px 14px; border-radius: 999px; white-space: nowrap; }
.modes button b { font: 800 12px Archivo; margin-left: 5px; color: var(--mut); }
.modes button.sel { background: var(--g); color: #000; } .modes button.sel b { color: #000; }
.dot.plug i { background: radial-gradient(circle, #fff 0 18%, #ffd400 30%, rgba(255,212,0,.3) 70%, transparent 72%); }
.dot.plug b em { color: #ffd400; }
.dot.lv i { background: radial-gradient(circle, #fff 0 18%, var(--g) 30%, rgba(198,255,0,.3) 70%, transparent 72%); }
.ticker { left: auto !important; right: 3%; bottom: auto !important; top: 17.5%; transform: none !important; }
.mface.hide { display: none; }

/* LE PROFIL, façon MySpace : simple, années 2000, le mur au centre */
.prof { position: fixed; inset: 0; z-index: 55; background: rgba(0,0,0,.75); overflow: auto; display: none; padding: 30px 16px 230px; }
.prof.show { display: block; }
.pf { max-width: 980px; margin: 0 auto; background: #101013; border: 1px solid #2e2e34; border-radius: 14px; overflow: hidden; position: relative; }
.pf-ban { height: 190px; background: #1a1a1f center / cover no-repeat; position: relative; }
.pf-ban::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 30%, #101013); }
.pf-x { position: absolute; right: 12px; top: 10px; z-index: 3; width: 40px; height: 40px; border-radius: 50%; border: 0; background: rgba(0,0,0,.6); color: #fff; font-size: 22px; }
.pf-head { display: flex; gap: 22px; padding: 0 24px; margin-top: -80px; position: relative; z-index: 2; align-items: flex-end; }
.pf-head img { width: 150px; height: 150px; border-radius: 10px; object-fit: cover; border: 4px solid #101013; background: #222; }
.pf-name { font: 400 44px Anton; text-transform: uppercase; line-height: 1; }
.pf-on { display: inline-block; background: var(--g); color: #000; font: 400 14px Anton; letter-spacing: .06em; padding: 3px 8px; border-radius: 4px; margin-left: 10px; vertical-align: middle; animation: pulse 1.6s infinite; }
.pf-meta { color: #cfcfd4; font-weight: 700; font-size: 14px; margin-top: 6px; }
.pf-mood { color: var(--g); font-weight: 700; font-size: 14px; margin-top: 4px; }
.pf-body { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 18px; padding: 20px 24px 26px; }
.pbx { border: 1px solid #2e2e34; border-radius: 10px; overflow: hidden; margin-bottom: 16px; }
.pbx h5 { margin: 0; background: #1b1b20; border-bottom: 1px solid #2e2e34; font: 400 15px Anton; letter-spacing: .07em; color: var(--g); padding: 9px 12px; text-transform: uppercase; }
.pbx .in { padding: 12px; }
.contact { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.contact button { background: #1b1b20; border: 1px solid #34343a; color: #fff; border-radius: 8px; padding: 11px 6px; font: 800 13px Archivo; }
.contact button:hover { border-color: var(--g); }
.contact .f.on { color: var(--g); border-color: var(--g); }
.det { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.det td { padding: 6px 0; border-bottom: 1px dashed #2a2a30; } .det td:first-child { color: var(--mut); font-weight: 700; width: 90px; }
.psong { display: flex; align-items: center; gap: 12px; }
.psong img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; }
.psong button { width: 48px; height: 48px; border-radius: 50%; background: var(--g); border: 0; font-size: 16px; flex: none; }
.psong b { display: block; font-size: 15px; } .psong small { color: var(--mut); font-weight: 700; }
.t8 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.t8 button { background: none; border: 0; color: #fff; padding: 0; font: 700 12px Archivo; display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; }
.t8 img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; background: #222; }
.t8 span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wpost { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid #222228; }
.wpost:last-child { border: 0; }
.wpost > button { background: none; border: 0; padding: 0; flex: none; }
.wpost > button img { width: 52px; height: 52px; border-radius: 8px; object-fit: cover; }
.wpost b { font-size: 14px; color: var(--g); } .wpost small { color: var(--mut); font-weight: 600; margin-left: 6px; font-size: 12px; }
.wpost p { margin: 4px 0 0; font-size: 14.5px; line-height: 1.4; font-weight: 500; }
.wpost img.gif { max-width: 220px; border-radius: 8px; margin-top: 6px; display: block; }
.wwrite textarea { min-height: 60px; }
.wfeed { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.wf { display: flex; gap: 12px; background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px; text-align: left; color: #fff; }
.wf img.a { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex: none; }
.wf .w { font-size: 13px; color: var(--mut); font-weight: 700; } .wf .w b { color: #fff; }
.wf p { margin: 4px 0 0; font-weight: 600; font-size: 14px; line-height: 1.35; }
.wf img.gif { height: 70px; border-radius: 6px; margin-top: 4px; display: block; }
[data-prof] { cursor: pointer; }
@media (max-width: 800px) { .pf-body { grid-template-columns: minmax(0, 1fr); } .wfeed { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 900px) { .today, .talk { grid-template-columns: minmax(0, 1fr); } .verb { display: none; } .ocean { width: 40%; } .pacts .txt { display: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }

/* ===== Messages + boîte à idées de Matt (22 déc) ===== */
.inbx { position: relative; width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--line); background: var(--card); color: #fff; font-size: 18px; cursor: pointer; }
.inbx b { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; border-radius: 9px; background: #ff3b3b; color: #fff; font: 800 11px/18px Archivo; padding: 0 4px; }
.ibx { position: fixed; top: 0; right: 0; bottom: 0; z-index: 70; width: min(430px, 100%); background: #0f0f12; border-left: 1px solid var(--line); display: flex; flex-direction: column; transform: translateX(105%); transition: transform .28s; }
.ibx.show { transform: none; }
.ibx-h { display: flex; align-items: center; gap: 8px; padding: 14px 14px 10px; border-bottom: 1px solid var(--line); }
.ibx-h .tabs { display: flex; gap: 6px; flex: 1; }
.ibx-h .tabs button { border: 1px solid var(--line); background: var(--card); color: #fff; border-radius: 999px; padding: 7px 12px; font: 800 12px Archivo; cursor: pointer; }
.ibx-h .tabs button.sel { background: var(--g); color: #000; border-color: var(--g); }
.ibx-x { background: none; border: 0; color: #fff; font-size: 22px; cursor: pointer; }
.ibx-b { flex: 1; overflow: auto; padding: 10px 12px 18px; }
.cv-row { display: flex; gap: 10px; align-items: center; width: 100%; background: none; border: 0; border-bottom: 1px solid var(--line); color: #fff; padding: 10px 4px; text-align: left; cursor: pointer; }
.cv-row img, .chat-h img, .idea img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; flex: none; }
.cv-row span { flex: 1; min-width: 0; } .cv-row b { display: block; font-size: 14px; }
.cv-row small { display: block; color: var(--mut); font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cv-row em { font-style: normal; background: #ff3b3b; border-radius: 9px; font: 800 11px/18px Archivo; padding: 0 6px; }
.chat-h { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.chat-h button { background: none; border: 0; color: var(--g); font: 800 13px Archivo; cursor: pointer; }
.ibx .bub { position: relative; max-width: 80%; margin: 6px 0; padding: 8px 11px 16px; border-radius: 10px 10px 10px 3px; background: #202c33; font: 500 14px/1.35 Archivo; }
.ibx .bub small { position: absolute; right: 8px; bottom: 3px; font-size: 10px; color: #8a96a0; }
.ibx .bub.me { margin-left: auto; background: var(--g); color: #000; border-radius: 10px 10px 3px 10px; } .ibx .bub.me small { color: #4a5a00; }
.pin { position: absolute; top: -10px; right: -12px; width: 26px; height: 26px; border-radius: 50%; border: 1px solid #3a3a3a; background: #151518; font-size: 13px; cursor: pointer; opacity: 0; transition: opacity .12s; display: grid; place-items: center; padding: 0; }
.ibx .bub:hover .pin { opacity: .9; } .pin:hover { border-color: var(--g); opacity: 1; }
.pin.on { opacity: 1; background: var(--g); border-color: var(--g); }
.chat-in { display: flex; gap: 6px; margin-top: 12px; } .chat-in input { flex: 1; background: var(--card); border: 1px solid var(--line); border-radius: 999px; color: #fff; padding: 9px 13px; font: 600 14px Archivo; }
.chat-in button { background: var(--g); border: 0; border-radius: 999px; font: 800 13px Archivo; padding: 0 14px; cursor: pointer; }
.ib-note { color: var(--mut); font-size: 12.5px; font-weight: 700; margin: 2px 0 12px; }
.idea { display: flex; gap: 10px; background: var(--card); border: 1px solid var(--line); border-left: 4px solid var(--g); border-radius: 10px; padding: 11px; margin-bottom: 10px; }
.idea.done { opacity: .45; border-left-color: var(--line); }
.idea div { flex: 1; min-width: 0; } .idea b { font-size: 13.5px; } .idea p { margin: 4px 0 8px; font: 600 14px/1.35 Archivo; }
.idea .tag { display: inline-block; background: #2a2a10; color: var(--g); border-radius: 6px; padding: 2px 7px; font: 800 11px Archivo; margin-right: 6px; }
.idea .acts button { background: none; border: 1px solid var(--line); color: #fff; border-radius: 999px; padding: 4px 10px; font: 800 11.5px Archivo; cursor: pointer; margin-right: 4px; }

/* ================= VERSION « PAGES » : moins d'app, plus de bordel ================= */
.room, .player, .modal, .prof, .ibx, .toast, .fpop, .mtp { font-family: Verdana, Geneva, sans-serif; font-size: 13px; }
h2 { font-size: 34px; border-bottom: 3px solid #fff; padding-bottom: 6px; }
.verb { font: 700 13px Verdana, sans-serif; letter-spacing: 0; padding: 8px 10px; border-radius: 0; color: #fff; } .verb:hover { background: none; text-decoration: underline; }
.post { animation: none; border-radius: 0; font: 700 13px Verdana, sans-serif; letter-spacing: 0; padding: 11px 16px; }
.logo, .me, .inbx, .mapbox, .pf, .pbx, .tk, .wf, .contact button, .cov .im, .drawer .mem, .acts button, .chip, .modes, .modes button, .ticker, .box, .ways button, .player img, .pacts button, .cbox input, .cbox button, .bigplay, .send, textarea { border-radius: 0 !important; }
.me, .mem img, .wf img.a, .pf-head img, .psong img, .t8 img, .wpost > button img, .mface img, .mface { border-radius: 0 !important; }
.wf img.a { width: 52px; height: 52px; } .pf-on { animation: none; background: none; color: var(--a); font: 700 12px Verdana; padding: 0; }
.onl { background: none; border: 0; border-bottom: 1px solid #333; border-radius: 0; padding: 0 0 12px; margin-top: 14px; align-items: flex-start; } .onl > b { color: var(--g); padding-top: 4px; white-space: nowrap; }
.onl-list { gap: 10px; padding: 0; } .onl-list button { flex: none; width: 58px; background: none; border: 0; padding: 0; color: #ccc; font: 400 10px Verdana; } .onl-list img { width: 58px; height: 58px; object-fit: cover; display: block; } .onl-list span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 3px; }
.pgbar { display: flex; gap: 8px; align-items: center; margin-bottom: 16px; } .pgbar input { width: 340px; max-width: 50%; background: #fff; color: #000; border: 0; padding: 9px 10px; font: 400 13px Verdana; } .pgbar button, .more { background: none; color: #fff; border: 1px solid #fff; padding: 8px 12px; font: 700 12px Verdana; } .pgbar button:hover, .more:hover { background: #fff; color: #000; } .pgbar span { color: var(--mut); }
.pgs { column-count: 3; column-gap: 16px; }
.pg { break-inside: avoid; margin: 0 0 16px; background: #0f0f11; border: 2px solid var(--a); }
.pg-b { height: 96px; background: var(--a); overflow: hidden; } .pg-b img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pg-h { display: flex; gap: 10px; padding: 0 10px; margin-top: -30px; position: relative; align-items: flex-end; } .pg-h img { width: 84px; height: 84px; object-fit: cover; border: 2px solid var(--a); background: #222; flex: none; } .pg-h > div { min-width: 0; padding-bottom: 2px; } .pg-h b { display: block; font: 400 21px/1.1 Anton; color: var(--a); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pg-h small { font-size: 10.5px; color: #ccc; } .pg-h i { color: var(--g); font-style: normal; }
.pg p { margin: 9px 10px 0; line-height: 1.45; overflow-wrap: anywhere; font-size: 12px; } .pg-m { color: var(--a); font-style: italic; } .pg-t { white-space: pre-line; }
.pg-w { border-top: 1px dotted #555; padding-top: 8px; color: #ccc; } .pg-w b { color: var(--a); }
.pg-s { display: flex; align-items: center; gap: 9px; width: calc(100% - 20px); margin: 10px 10px 0; background: var(--a); border: 0; color: #000; padding: 0; text-align: left; font: 700 11.5px Verdana; } .pg-s img { width: 44px; height: 44px; object-fit: cover; flex: none; } .pg-s span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 8px; }
.pg-8 { display: flex; gap: 4px; margin: 10px 10px 0; } .pg-8 img { width: calc((100% - 28px) / 8); aspect-ratio: 1; object-fit: cover; }
.pg-f { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; padding: 6px 10px; border-top: 1px solid #2a2a2e; color: #9a9aa3; font-size: 10.5px; } .pg-f button { background: none; border: 0; padding: 0; color: var(--a); font: 400 10.5px Verdana; text-decoration: underline; }
.more { margin-top: 4px; }
.radios { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-bottom: 18px; } .rad { aspect-ratio: auto; background: none !important; border: 0 !important; box-shadow: none !important; border-radius: 0; padding: 0; flex-direction: row; gap: 5px; align-items: baseline; } .rad b { font: 700 13px Verdana; text-transform: none; letter-spacing: 0; text-decoration: underline; } .rad small { font: 400 11px Verdana; } .rad.on b, .rad:hover b { color: var(--g); }
.covers { flex-wrap: wrap; overflow: visible; } .mattpick { border-radius: 0; }
.tk { background: none; border: 0; border-bottom: 1px solid #333; padding: 10px 0; } .talk { display: block; } .tk { flex-direction: row; align-items: baseline; gap: 14px; } .tk .sal { width: 170px; flex: none; font: 700 12px Verdana; letter-spacing: 0; } .tk p { font: 400 13px Verdana; } .tk button { background: none; color: #fff; padding: 0; font: 400 12px Verdana; text-decoration: underline; }
.wf p, .wpost p { font-weight: 400; }
.prof { background: #000 center / cover fixed; } .pf { border: 2px solid var(--a); background: rgba(12,12,14,.93); } .pf-head img { border-color: var(--a); } .pf-name, .wpost b, .pf-mood { color: var(--a); } .pf-ban::after { background: none; } .pf-head { margin-top: -60px; }
.pbx { border-color: var(--a); } .pbx h5 { background: var(--a); color: #000; font: 700 13px Verdana; letter-spacing: 0; text-transform: none; border: 0; padding: 7px 10px; } .psong button, .send { background: var(--a) !important; color: #000; } .psong button { border-radius: 0; }
@media (max-width: 1000px) { .pgs { column-count: 2; } }

/* la carte du clan */
h2 { font: 700 40px UnifrakturCook, serif; text-transform: none; letter-spacing: 0; border-bottom: 1px solid #ff1e2d; padding-bottom: 4px; }
.mapbox { background: #000 url(carte-fr.jpg) center / 100% 100% no-repeat; max-width: none; margin-top: 0; }
.wrap > .mapbox { margin-left: -24px; margin-right: -24px; }
.live { left: 0; right: 0; top: 9%; text-align: center; font: 400 max(10px, calc(14px * var(--k, 1)))/1.55 Helvetica, Arial, sans-serif; color: #dcdcdc; pointer-events: none; } .live b { font: inherit; font-weight: 700; } .live i { font-style: normal; color: #ff1e2d; margin: 0 .2em; }
#leads, #mlayer { position: absolute; inset: 0; width: 100%; height: 100%; } #leads { pointer-events: none; } #leads line { stroke: rgba(255,80,90,.75); stroke-width: 1.1; } #leads line.f { stroke: rgba(198,255,0,.55); stroke-dasharray: 2 3; }
.wm-pt { position: absolute; width: 0; height: 0; padding: 0; border: 0; background: none; } .wm-pt i { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); border-radius: 50%; }
.wm-pt .gl { background: radial-gradient(circle, rgba(255,90,100,.95) 0%, rgba(255,30,45,.55) 22%, rgba(255,30,45,.18) 50%, rgba(255,30,45,0) 70%); animation: gl 2.8s ease-in-out infinite; } @keyframes gl { 50% { transform: translate(-50%, -50%) scale(1.3); } }
.wm-pt .co { background: #fff; box-shadow: 0 0 6px 2px rgba(255,40,55,.9); } .wm-pt.off { opacity: .15; } .wm-pt.on .co { box-shadow: 0 0 9px 4px var(--g); }
.wm-pt .ping { width: 14px; height: 14px; border: 2px solid #ff3b4a; animation: pg 1.4s ease-out forwards; } @keyframes pg { to { width: 90px; height: 90px; opacity: 0; } }
.wm-lb { position: absolute; z-index: 4; display: flex; align-items: center; justify-content: center; gap: calc(6px * var(--k, 1)); white-space: nowrap; background: rgba(0,0,0,.82); border: 0; border-radius: 3px; padding: 0; box-shadow: 0 0 0 1px rgba(255,30,45,.42); } .wm-lb b { font: 400 max(15px, calc(21px * var(--k, 1)))/1 "Bebas Neue"; color: #fff; } .wm-lb em { font: 400 max(10.5px, calc(12.5px * var(--k, 1)))/1 "Bebas Neue"; letter-spacing: .08em; color: #ffc2c6; } .wm-lb:hover b { color: #ff3b4a; } .wm-lb.on { box-shadow: 0 0 0 1px var(--g); } .wm-lb.on b { color: var(--g); }
.mapbox[data-tone=on] .gl { background: radial-gradient(circle, rgba(140,255,170,.95) 0%, rgba(61,255,110,.6) 22%, transparent 70%); } .mapbox[data-tone=on] .wm-lb { box-shadow: 0 0 0 1px rgba(61,255,110,.5); } .mapbox[data-tone=on] .wm-lb em { color: #b6ffc9; }
.mapbox[data-tone=plug] .gl { background: radial-gradient(circle, rgba(220,190,255,.95) 0%, rgba(178,123,255,.6) 22%, transparent 70%); } .mapbox[data-tone=plug] .wm-lb { box-shadow: 0 0 0 1px rgba(178,123,255,.5); }
.mface { transform: none; animation: none; z-index: 5; } .mface img { box-shadow: 0 0 0 1px #000, 0 0 0 2px var(--g); display: block; } .mface:hover { z-index: 9; } .mface span { border-radius: 0; font: 700 11px Verdana; }
.mbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 0; flex-wrap: wrap; } .modes { position: static; transform: none; background: none; border: 0; padding: 0; gap: 8px; } .modes button { font: 400 18px "Bebas Neue"; letter-spacing: .07em; padding: 7px 14px; border: 1px solid #2c2c31; background: #141416; color: #bbb; } .modes button.sel { background: #2a0b0e; border-color: #ff1e2d; color: #ff6b75; } .modes button b, .modes button.sel b { font: inherit; color: inherit; opacity: .65; }
#styleChips { display: flex; flex-wrap: wrap; gap: 4px 12px; } .chip { background: none !important; border: 0 !important; padding: 0; color: #aaa; font: 400 12px Verdana; text-decoration: underline; } .chip:hover { color: #fff; } .chip.sel { color: var(--g); font-weight: 700; }
.ticker { position: static !important; background: none; border: 0; padding: 0; margin: 0 0 4px; color: #888; font: 400 12px Verdana; } .ticker b { color: #ddd; }
.dname { font: 700 42px UnifrakturCook, serif; text-transform: none; } .drawer { background: rgba(6,6,7,.95); border-left: 1px solid #ff1e2d; }
.dgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(68px, 1fr)); gap: 10px 8px; margin-top: 16px; } .dgrid button { background: none; border: 0; padding: 0; color: #ccc; font: 400 10px Verdana; min-width: 0; } .dgrid img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; background: #222; } .dgrid .on img { box-shadow: 0 0 0 2px var(--g); } .dgrid span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 3px; }
/* les monstres */
.mon { position: absolute; padding: 0; border: 0; background: none; opacity: .16; mix-blend-mode: luminosity; z-index: 6; transition: opacity .2s; } .mon:hover { opacity: 1; mix-blend-mode: normal; } .mon img { width: 100%; display: block; }
#mons { display: grid; grid-template-columns: repeat(12, 1fr); gap: 6px; margin: 60px 0 30px; } #mons i { aspect-ratio: 1; border: 1px dashed #333; display: grid; place-items: center; color: #333; font: 700 24px UnifrakturCook; } #mons button { padding: 0; border: 0; background: none; } #mons img { width: 100%; display: block; }
.monbig { position: fixed; inset: 0; z-index: 99; background: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; } .monbig img { width: min(calc(var(--rh) * .56), calc(var(--rw) * .8)); } .monbig b { font: 700 54px UnifrakturCook, serif; margin-top: 14px; } .monbig span { color: #ff3b4a; font: 400 22px "Bebas Neue"; }
.pgbar > i { flex: 1; } .pgbar input { width: 300px; } #pgPlay { background: var(--g); color: #000; border-color: var(--g); } #pgClr { border: 0; text-decoration: underline; padding: 8px 4px; } .pg-f u { color: var(--a); text-decoration: none; font-weight: 700; }
.fl { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin: 10px 10px 0; } .fl img { width: 26px; height: 26px; object-fit: cover; display: block; } .flb { background: none; border: 1px solid #333; padding: 0; width: 26px; height: 26px; font-size: 13px; line-height: 1; display: grid; place-items: center; } button.flb:not(.on) { opacity: .45; } button.flb:hover, .flb.on { opacity: 1; border-color: #ff7a1a; } .fl small { color: #999; }
.fl.big { margin: 0 0 16px; gap: 6px; } .fl.big img, .fl.big .flb { width: 42px; height: 42px; font-size: 20px; }
.pg-s small { display: block; font-weight: 400; font-size: 10px; } .cov small.ec { display: block; color: #ccc; }
.mypl div { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; border-bottom: 1px dashed #2a2a30; } .mypl span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .mypl .tt { border: 0; color: var(--a); font-weight: 700; }
.cpt { display: flex; justify-content: center; align-items: center; gap: 2px; padding: 6px 0 24px; } .cpt i { font: 700 20px "Courier New", monospace; background: linear-gradient(#222 49%, #000 50%, #1a1a1a); color: #fff; border: 1px solid #555; padding: 3px 6px; } .cpt span { margin-left: 8px; color: #aaa; font-size: 11px; }
.pf-head { align-items: flex-start; } .pf-head > div { padding: 68px 0 0 !important; }
.cline { order: 9; flex: 1 1 100%; height: 26px; display: flex; align-items: center; gap: 8px; font-size: 13px; overflow: hidden; white-space: nowrap; } .player .cline img { width: 24px; height: 24px; } .cline em { font-style: normal; color: #888; font-size: 11px; } .cline span { overflow: hidden; text-overflow: ellipsis; }

.keep { margin: 0 0 12px; font-size: 12px; color: #999; } .keep summary { cursor: pointer; display: inline-block; list-style: none; } .keep summary::-webkit-details-marker { display: none; } .keep summary::before { content: "▸ "; } .keep[open] summary::before { content: "▾ "; } .keep summary:hover, .keep[open] summary { color: #fff; }
#keepL { border-left: 1px solid #333; margin: 8px 0 4px 4px; padding-left: 12px; max-width: 620px; max-height: 260px; overflow-y: auto; } .kr { display: flex; align-items: center; gap: 10px; padding: 4px 0; } .kr button, .ka { background: none; border: 0; color: #bbb; padding: 2px 4px; font: 400 12px Verdana; } .kr button:hover, .ka:hover { color: var(--g); } .kr span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #eee; cursor: pointer; } .kr small { color: #888; } .kr .kx { font-size: 15px; } .ka { display: block; text-decoration: underline; padding: 4px 0; }
.ctog { order: 9; flex: 1 1 100%; background: none; border: 0; padding: 0; text-align: left; color: #999; font: 400 12px Verdana; } .ctog:hover, .co .ctog { color: #fff; }
.player .clist, .player .cbox { display: none; } .player.co .clist { display: block; order: 10; flex: 1 1 100%; max-width: none; margin: 0; padding: 0 0 0 12px; border: 0; border-left: 1px solid #333; max-height: 150px; } .player.co .cbox { display: flex; order: 11; } .clist small { color: #777; font-size: 11px; }
.player .cl { font: 400 13px Verdana; padding: 4px 0; } .player .cl img { width: 24px; height: 24px; } .player .cl button { background: none; border: 0; color: #888; padding: 0; font: 400 11px Verdana; } .cbox input { padding: 8px 12px; font: 400 13px Verdana; }
/* le lecteur reste devant les pages, et se réduit en une ligne */
.player { z-index: 57; border-top: 0; } .pbar { height: 2px; background: #333; } .pbar i { display: block; height: 100%; background: var(--g); width: 0; }
#pMini { padding: 12px 14px; } .pinfo b[id=pT] { font-size: 15px; }
.player.mini .wrap { flex-wrap: nowrap; padding-top: 5px; padding-bottom: 5px; gap: 10px; }
.player.mini #pCv, .player.mini #pQ, .player.mini #pPl, .player.mini #pFol, .player.mini #pMsg, .player.mini .wave2, .player.mini .ctog, .player.mini .clist, .player.mini .cbox { display: none !important; }
.player.mini .pinfo { display: flex; align-items: baseline; gap: 10px; } .player.mini .pinfo b { font: 700 12.5px Verdana; flex: 0 1 auto; min-width: 0; } .player.mini .pinfo small { font-size: 11px; white-space: nowrap; flex: none; }
.player.mini .ptr { gap: 2px; } .player.mini .pbtn { width: 28px; height: 28px; font-size: 11px; background: none; border: 0; color: #fff; } .player.mini #pPlay { color: var(--g); }
.player.mini .pacts { gap: 4px; } .player.mini .pacts button { padding: 4px 9px; font-size: 12px; background: none; border: 0; } .player.mini .pacts .on { color: var(--or); }
.rb:not(.pmini), .rb:not(.pmini) .prof { padding-bottom: 360px; } .rb.pmini { padding-bottom: 70px; } .rb.pmini .prof { padding-bottom: 70px; } .rb.pmini .prof + .toast { bottom: 60px; }
#tgOn { display: flex; flex-wrap: wrap; gap: 14px; } #tgOn:not(:empty) { margin: 4px 0 16px; } .tgo { position: relative; background: #000; border: 2px solid #fff; padding: 6px 16px 8px; line-height: 1.05; transform: rotate(-1.5deg); } .tgo:nth-child(2n) { transform: rotate(1.2deg); } .tgo span { font-size: 38px; line-height: 1.1; } .tgo i { position: absolute; right: -9px; top: -10px; width: 20px; height: 20px; background: #ff1e2d; color: #fff; font: 700 14px/20px Verdana; } .tgo:hover { border-color: #ff1e2d; }
#tgNav { font-size: 12px; margin-bottom: 8px; } #tgNav button { background: none; border: 0; padding: 0; color: #888; font: 400 12px Verdana; } #tgNav button:hover { color: #fff; } #tgNav button.on { color: #ff3b4a; font-weight: 700; } #tgNav button.ok:not(.on) { text-decoration: line-through; } #tgNav i { font-style: normal; color: #444; margin: 0 8px; }
#tg { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 20px; margin-bottom: 18px; } .tgt { background: none; border: 0; padding: 0; white-space: nowrap; } .tgt span { line-height: 1.2; display: inline-block; } .tgt sup { color: #777; font: 400 10px Verdana; margin-left: 3px; } .tgt:hover { transform: rotate(-2deg) scale(1.06); } .tgt:hover sup { color: #fff; } .tgt.sel { outline: 2px solid #fff; outline-offset: 3px; } .tgd { color: #666; font-size: 10.5px; }
#myCity { width: 100%; background: #000; border: 1px solid #444; color: #fff; padding: 4px 6px; font: 400 13px Verdana; }
/* la page d'un membre */
.prof { padding: 0 0 230px; } .pf { max-width: 1120px; margin: 0 auto; border-width: 0 2px; background: rgba(9,9,11,.94); min-height: var(--rh); }
.pf-ban { height: 330px; } .pf-ban::after { background: linear-gradient(transparent 25%, rgba(9,9,11,.92)); } .pf-x { border-radius: 0; }
.pf-top { position: absolute; left: 24px; right: 24px; bottom: 14px; z-index: 2; display: flex; gap: 22px; align-items: flex-end; } .pf-av > img { width: 150px; height: 150px; flex: none; object-fit: cover; border: 3px solid var(--a); background: #222; } .pf-top > div { min-width: 0; }
.pf-name { font-family: var(--fn), Anton, sans-serif; text-transform: none; line-height: 1.05; } .pf-name b { font-weight: inherit; display: block; overflow-wrap: anywhere; } .pf-meta { font: 700 13px Verdana; color: #ddd; }
.pf-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 14px 24px; border-top: 2px solid var(--a); border-bottom: 1px solid #2a2a30; } .pf-bar > button { height: 42px; background: none; border: 1px solid #666; color: #fff; padding: 0 14px; font: 700 13px Verdana; } .pf-bar > button:hover, .pf-bar > button.on { border-color: var(--a); color: var(--a); } .pf-bar .pf-go { background: var(--a); border-color: var(--a); color: #000 !important; display: flex; align-items: center; gap: 10px; max-width: 420px; } .pf-go i { font-style: normal; } .pf-go span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pf-bar .fl.big { margin: 0 0 0 auto; }
.pf-body { grid-template-columns: 330px minmax(0, 1fr); } .prof .pbx { border: 0; } .prof .pbx h5 { background: none; color: var(--a); font: 400 26px/1.1 var(--fh), Anton; border-bottom: 1px solid var(--a); padding: 0 0 5px; } .prof .pbx .in { padding: 12px 0; } .pf-bio { font: 400 14px/1.55 Verdana; white-space: pre-line; } .prof .pf-mood { font: italic 400 13px Verdana; margin-top: 8px; } .mu { color: var(--mut); }
.pf-songs { display: grid; gap: 2px; } .pf-songs button { display: flex; align-items: center; gap: 12px; background: none; border: 0; border-bottom: 1px solid #26262b; color: #fff; padding: 7px 4px; text-align: left; } .pf-songs button:hover { background: var(--a); color: #000; } .pf-songs button:hover small { color: #000; } .pf-songs img { width: 54px; height: 54px; object-fit: cover; flex: none; } .pf-songs span { flex: 1; min-width: 0; } .pf-songs b { display: block; font: 700 14px Verdana; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pf-songs small { color: var(--mut); font: 400 11px Verdana; } .pf-songs i { font-style: normal; padding: 0 8px; }
.prof[data-fx=neon] .fxn, .fxn[data-fx=neon] { color: #fff !important; text-shadow: 0 0 6px var(--a), 0 0 18px var(--a), 0 0 40px var(--a); } .prof[data-fx=glitch] .pf-name, .fxn[data-fx=glitch] { text-shadow: 3px 0 #ff2b3d, -3px 0 #3d6bff; } .prof[data-fx=ombre] .pf-name, .fxn[data-fx=ombre] { text-shadow: 4px 4px 0 #000, 5px 5px 0 #888; }
.prof[data-fx=feu] .pf-name b, .fxn[data-fx=feu] { background: linear-gradient(#fff3a0, #ffb000 40%, #ff3b00 75%, #7a0000) !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; } .prof[data-fx=chrome] .pf-name b, .fxn[data-fx=chrome] { background: linear-gradient(#fff, #9db4c8 45%, #1e2a35 52%, #dfe8ef 70%, #fff) !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; }
#lkB { padding: 16px 24px 14px; border-bottom: 1px solid #2a2a30; background: #000; } .lks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; } .lks button { height: 78px; border: 2px solid #333; padding: 0 8px; overflow: hidden; display: grid; place-items: center; } .lks button span { font-size: 27px; line-height: 1.15; white-space: nowrap; } .lks button:hover { border-color: #fff; } .lks button.on { border-color: #fff; outline: 2px solid #fff; }
.lkr { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; padding: 5px 0; } .lkr b { width: 62px; font: 400 11px Verdana; color: #888; } .lkr button { background: none; border: 1px solid transparent; color: #ccc; padding: 3px 7px; font: 400 12px Verdana; } .lkr button:hover { color: #fff; } .lkr button.on { border-color: #fff; color: #fff; } .lkr .sw { width: 26px; height: 26px; padding: 0; } .lkr .sw.on { outline: 2px solid #fff; outline-offset: 2px; } .lkr input { width: 34px; height: 28px; padding: 0; background: none; border: 0; } .lkr > i { flex: 1; } .lkr .un { text-decoration: underline; color: #888; }
.mypl #myCity { width: 150px; } .wwrite { display: flex; gap: 8px; align-items: stretch; } .wwrite textarea { flex: 1; min-width: 0; margin: 0; } .prof .wwrite .send { width: auto; margin: 0; padding: 0 16px; font: 700 13px Verdana; } .pf-ban { background-position: center 30%; }
.pf-meta.f2 { font-size: 21px; font-weight: 400; line-height: 1.2; } .pf-lab { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 9px; } .pf-lab em { font-style: normal; font-size: 17px; margin-right: 6px; letter-spacing: 1px; } .pf-lab span { text-transform: uppercase; } .pf-lab span, .pf-lab b { font: 400 16px/1 "Bebas Neue"; letter-spacing: .05em; padding: 5px 9px 4px; border: 1px solid var(--a); color: var(--a); background: rgba(0,0,0,.6); } .pf-lab b { background: var(--g); border-color: var(--g); color: #000; }
.pf-ban { height: 360px; } .prof .pbx h5 { display: flex; align-items: baseline; justify-content: space-between; } #pfAdd { background: none; border: 0; color: #bbb; font: 400 12px Verdana; text-decoration: underline; padding: 0; } #pfAdd:hover { color: #fff; }
.dk { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .dk.vide { grid-template-columns: repeat(4, 1fr); } .dk.vide .dv { font-size: 22px; } .dk > div { position: relative; min-width: 0; } .dk button, .dk span { display: block; width: 100%; padding: 0; background: none; border: 0; } .dk img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; } .dk small { display: block; font: 400 11px Verdana; color: #aaa; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .dk .dv { aspect-ratio: 1; border: 1px dashed #555; color: #777; font: 400 34px Verdana; } .dk .dv:hover, .dk .dv.on { border-color: var(--a); color: var(--a); } .dk .dx { position: absolute; right: 0; top: 0; width: 24px; height: 24px; background: #000; color: #fff; font-size: 15px; opacity: 0; } .dk > div:hover .dx, .dk .dx:focus { opacity: 1; }
#dQ { width: 100%; margin-top: 10px; background: #fff; color: #000; border: 0; padding: 9px 10px; font: 400 13px Verdana; } #dR button { display: flex; gap: 10px; align-items: center; width: 100%; background: none; border: 0; border-bottom: 1px solid #26262b; color: #fff; text-align: left; padding: 6px 0; } #dR button:hover { background: var(--a); color: #000; } #dR img { width: 42px; height: 42px; flex: none; } #dR span { min-width: 0; } #dR b, #dR small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 12px Verdana; } #dR button small { font: 400 11px Verdana; opacity: .75; }
.lkr.em button { font-size: 18px; padding: 2px 4px; } #lkT { width: 110px !important; background: #111 !important; border: 1px solid #444 !important; color: #fff; padding: 0 8px !important; font: 400 12px Verdana; } .lkr b { width: 74px; }
.meb { background: none; border: 0; padding: 0; display: block; cursor: pointer; line-height: 0; } .meb:hover .me { border-color: #fff; }
/* sons Spotify / SoundCloud dans le lecteur du bas */
.player .pext { order: 8; flex: 1 1 100%; line-height: 0; } .pext iframe { border: 0; display: block; width: 100%; } .player.mini .pext { position: absolute; width: 1px; height: 1px; flex: none; overflow: hidden; opacity: .01; } .rb.pext:not(.pmini), .rb.pext:not(.pmini) .prof { padding-bottom: 470px; }
.pf-songs button.now { color: var(--a); } .pf-songs button.now:hover { color: #000; }
/* messages privés, GIF */
#dmAll { background: none; border: 0; color: #bbb; font: 400 12px Verdana; text-decoration: underline; padding: 0; } #dmAll:hover { color: #fff; } #pfDm .in { padding: 4px 0; } .prof .cv-row:hover { background: #1b1b20; } .prof .cv-row img { border-radius: 0; }
.pftabs { display: flex; gap: 22px; } .pftabs button { background: none; border: 0; padding: 0; font: inherit; color: #777; } .pftabs button:hover { color: #fff; } .pftabs button.on { color: var(--a); }
.thr { display: flex; flex-direction: column; max-height: 420px; overflow-y: auto; padding: 4px 16px 4px 0; } .ibx .thr { max-height: none; } .thr .bub { position: relative; bottom: auto; transform: none; animation: none; white-space: normal; overflow-wrap: anywhere; align-self: flex-start; max-width: 78%; margin: 5px 0; padding: 9px 12px 18px; border-radius: 0; background: #222228; color: #fff; font: 400 14px/1.4 Verdana; pointer-events: auto; z-index: auto; } .thr .bub.mi { align-self: flex-end; background: var(--a, var(--g)); color: #000; border-radius: 0; } .thr .bub { min-width: 92px; } .thr .bub small { white-space: nowrap; position: absolute; right: 9px; bottom: 3px; font-size: 10px; color: inherit; opacity: .6; } .thr .bub:hover .pin { opacity: .9; } .thr .bub.bg { padding: 0 0 18px; } .thr .bub.bg img { display: block; max-width: 240px; width: 100%; }
.ibx .thr .bub.mi { background: var(--g); }
.chat-in input { min-width: 0; border-radius: 0; font: 400 14px Verdana; } .chat-in button { border-radius: 0; height: 40px; } .chat-in .gfb, .wwrite .gfb { background: none; border: 1px solid #666; color: #fff; font: 700 12px Verdana; padding: 0 12px; } .gfb:hover { border-color: #fff !important; }
.gfp { background: #000; border: 1px solid #333; padding: 10px; margin-top: 8px; } .gft { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-bottom: 8px; } .gft button { background: none; border: 0; color: #888; padding: 0; font: 400 12px Verdana; } .gft button.on { color: #fff; text-decoration: underline; } .gfg { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 6px; max-height: 240px; overflow-y: auto; } .gfg button { padding: 0; border: 0; background: #1b1b20; height: 74px; overflow: hidden; } .gfg img { width: 100%; height: 100%; object-fit: cover; display: block; } .gfg button:hover { outline: 2px solid #fff; outline-offset: -2px; } .gfp > small { color: #777; font-size: 10px; }
.dk small b { color: #fff; font-weight: 700; }
/* ================= VERSION RONDE : la douceur de la Room d'avant, sur les pages d'aujourd'hui ================= */
.rd { font-family: Archivo, Helvetica, sans-serif; font-size: 14px; }
.rd .me, .rd .inbx, .rd .mem img, .rd .wf img.a, .rd .pf-av > img, .rd .wpost > button img, .rd .mface, .rd .mface img, .rd .cv-row img, .rd .chat-h img, .rd .pg-h img, .rd .on1 img, .rd .onl img, .rd .cl img, .rd .pf-x { border-radius: 50% !important; }
.rd .mapbox, .rd .wf, .rd .box, .rd .drawer .mem { border-radius: 18px !important; } .rd .pg { border-radius: 18px; overflow: hidden; } .rd .pg-s img, .rd.player img:not(.cm), .rd .pf-songs img, .rd .dk img, .rd .dk .dv, .rd .cov .im, .rd .gfg button, .rd .wpost img.gif, .rd .wf img.gif { border-radius: 12px !important; } .rd.player .cline img, .rd.player .cl img { border-radius: 50% !important; }
.rd .post, .rd .send, .rd .pf-bar > button, .rd .pacts button, .rd .cbox input, .rd .cbox button, .rd .chip, .rd .modes, .rd .modes button, .rd .chat-in input, .rd .chat-in button, .rd .gfb, .rd #dQ, .rd .pg-s, .rd .pgbar button, .rd .pgbar input, .rd .tgo { border-radius: 999px !important; } .rd .pf-lab span, .rd .pf-lab b { border-radius: 999px; padding: 5px 12px 4px; } .rd textarea { border-radius: 16px !important; } .rd .gfp { border-radius: 16px; }
.rd .pf { border-width: 0; background: rgba(14,14,17,.95); } .rd .pf-meta, .rd .pf-bio, .rd .pf-bar > button, .rd .pf-songs b, .rd .pf-songs small, .rd .thr .bub, .rd .wpost p, .rd .dk small { font-family: Archivo, Helvetica, sans-serif; } .rd .pf-meta.f2 { font-family: inherit; }
.rd .pf-av > img { width: 164px; height: 164px; border-width: 4px; box-shadow: 0 10px 34px rgba(0,0,0,.6); } .rd .pf-bar { border-top: 0; padding-top: 18px; }
.rd.prof .pbx { background: #17171c; border-radius: 20px !important; padding: 16px 18px 8px; } .rd.prof .pbx h5 { border-bottom: 0; padding: 0; } .rd .pf-songs button { border: 0; border-radius: 14px; padding: 7px 8px; } .rd .cv-row { border: 0; border-radius: 14px; padding: 8px; } .rd .t8 span { text-align: center; display: block; }
.rd .thr .bub { border-radius: 18px 18px 18px 5px; } .rd .thr .bub.mi { border-radius: 18px 18px 5px 18px; } .rd .thr .bub.bg { overflow: hidden; }
.rd .wpost { border: 0 !important; align-items: flex-end; } .rd .wpost > div { background: #26262d; border-radius: 18px 18px 18px 5px; padding: 9px 14px 11px; max-width: 82%; }
.rd .fl button, .rd .fl img { border-radius: 50%; } .rd.player { border-radius: 22px 22px 0 0; overflow: hidden; } .rd .lkr button, .rd .lks button { border-radius: 10px; } .rd .cpt i { border-radius: 6px; } .rd.toast { border-radius: 999px; }
.pf-act { position: absolute; right: 64px; top: 10px; z-index: 3; display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 8px; max-width: calc(100% - 90px); } .pf-act > button { height: 40px; background: rgba(0,0,0,.72); border: 1px solid rgba(255,255,255,.45); color: #fff; padding: 0 16px; font: 700 13px Archivo; border-radius: 999px; } .pf-act > button:hover, .pf-act > button.on { border-color: var(--a); color: var(--a); } .pf-act .fl.big { margin: 0 6px 0 0; } .pf-act .fl.big img, .pf-act .fl.big .flb { width: 40px; height: 40px; } .pf-act .flb { background: rgba(0,0,0,.72); }
.pf-body { padding-bottom: 0; } .pf-body.solo { grid-template-columns: minmax(0, 1fr); } .pf-body.solo > div:empty { display: none; } .pf-body.solo { gap: 0; } .rd .fl > *, .rd .fl .flb { border-radius: 50% !important; overflow: hidden; } .pf-w { padding: 0 24px 26px; }
#pfT8 .t8 { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 10px; } .rd .t8 img, .rd .pg-8 img { border-radius: 12px !important; } .rd .pg-8 img { border-radius: 7px !important; } @media (max-width: 1000px) { #pfT8 .t8 { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
#wList { display: grid; gap: 4px; } #pfWallT, #pfDmT { max-width: 640px; margin: 0 auto; } .prof #pfWallBox h5 { justify-content: center; text-align: center; font-size: 34px; } #wList .wpost > div { flex: 1; min-width: 0; max-width: none; }
#pfWallBox .gfb { background: #0b0b0d; } .chat-in .emb, .wwrite .emb { font-size: 20px; line-height: 1; } .emg { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 2px; max-height: 230px; overflow-y: auto; } .emg button { background: none; border: 0; padding: 0; height: 42px; font-size: 24px; line-height: 1; border-radius: 10px; } .emg button:hover { background: #26262d; }
/* le papier peint du mur : les petits monstres, dans la couleur de la page */
#pfWallBox { position: relative; overflow: hidden; } #pfWallBox > * { position: relative; z-index: 1; } #pfWallBox::before { content: ""; position: absolute; inset: 0; z-index: 0; background: var(--a); opacity: .17; -webkit-mask: url(motif.png) center top / 560px 560px repeat; mask: url(motif.png) center top / 560px 560px repeat; pointer-events: none; }
.prof:not(.rd) #pfWallBox { background: #0c0c0f; padding: 0 16px; } .prof:not(.rd) #pfWallBox h5 { margin: 0 -16px; padding: 12px 16px 6px; } .prof:not(.rd) #pfWallBox .wpost { border: 0; } .prof:not(.rd) #pfWallBox .wpost > div { background: #1e1e24; padding: 9px 13px 11px; }
#pfWallBox { min-height: 420px; }
.rd .pg.sq, .rd .pg.sq img, .rd .pg.sq .pg-s, .rd .pg.sq .fl > *, .rd .pg.sq .flb { border-radius: 0 !important; } .prof:not(.rd) .pf-act > button { border-radius: 0; font-family: Verdana; } .prof .chat-in button:not(.gfb) { background: var(--a); }
.pf-songs { grid-template-columns: minmax(0, 1fr); }
.pacts [hidden] { display: none; }
.covers.court > :nth-child(n+13) { display: none; } #sgMore { margin-top: 14px; } #flux > .more, #flux .more { align-self: start; } #flux { display: flex; flex-direction: column; } #map { scroll-margin-top: 200px; } #flux > section { min-width: 0; scroll-margin-top: 84px; } #murs { order: 2; } #parler { order: 3; } #pages { order: 1; } #ecouter { order: 4; } #flux.sons #ecouter { order: 1; } #flux.sons #pages { order: 4; }
#pfDmT .cv-row { background: #1e1e24; border: 0; border-radius: 0; margin-bottom: 8px; padding: 12px 14px; } .rd #pfDmT .cv-row { border-radius: 18px; background: #26262d; } .prof #pfDmT .cv-row:hover { background: #33333c; }
.pf-av { position: relative; flex: none; } .pf-av > img { display: block; } .flp { position: absolute; left: 50%; bottom: -9px; transform: translateX(-50%); display: flex; background: #0b0b0d; border: 1px solid var(--a); } .flp:empty { display: none; } .rd .flp { border-radius: 999px; } .flp button { background: none; border: 0; color: #fff; height: 28px; padding: 0 11px; font: 700 13px/28px Archivo; white-space: nowrap; } .flp .flo { padding: 0 9px; opacity: .55; } .flp .flo.on, .flp .flo:hover { opacity: 1; } .flp .flo + .fln { padding-left: 1px; } .flp .fln:hover { color: var(--a); }
.flw { position: fixed; z-index: 60; min-width: 170px; max-height: 262px; overflow-y: auto; background: #0b0b0d; border: 1px solid #3a3a42; padding: 6px; box-shadow: 0 14px 40px rgba(0,0,0,.7); } .rd .flw { border-radius: 16px; } .flw button { display: flex; align-items: center; gap: 10px; width: 100%; background: none; border: 0; color: #fff; padding: 6px 10px 6px 6px; font: 600 14px Archivo; text-align: left; } .flw button:hover { background: #22222a; } .rd .flw button { border-radius: 10px; } .flw img { width: 30px; height: 30px; object-fit: cover; } .rd .flw img { border-radius: 50%; }
/* mur : photo et bulle démarrent sur la même ligne, la case pour écrire aussi */
#pfWallT .wwrite { align-items: center; gap: 12px; } .wme { width: 60px; height: 60px; flex: none; object-fit: cover; display: block; } .rd .wme { border-radius: 50%; } #pfWallT .wwrite textarea { height: 60px; min-height: 60px; resize: none; } #pfWallT .wwrite .gfb { width: 46px; height: 46px; padding: 0; flex: none; } #pfWallT .wwrite .send { height: 46px; padding: 0 20px; }
#pfWallBox #wList .wpost { align-items: flex-start; padding: 9px 0; } #pfWallBox .wpost > button img { width: 60px; height: 60px; display: block; } #pfWallBox #wList .wpost > div { position: relative; min-height: 60px; box-sizing: border-box; } .rd #pfWallBox .wpost > div { border-radius: 5px 18px 18px 18px; }
.lm { position: absolute; z-index: 2; right: 14px; bottom: -11px; height: 24px; padding: 0 9px; background: #0b0b0d; border: 1px solid #44444c; color: #fff; font: 700 12px/22px Archivo; white-space: nowrap; opacity: 0; transition: opacity .12s; } .rd .lm { border-radius: 999px; } .lm.on { opacity: 1; border-color: var(--a, #ff7a1a); } [data-lm]:hover > .lm:not(.on) { opacity: .6; } .lm:not(.on):hover { opacity: 1 !important; }
.thr .lm { right: auto; left: 12px; } .thr { padding-bottom: 14px; } .thr .bub { margin: 7px 0; } .rd .thr .bub.bg { overflow: visible; } .rd .thr .bub.bg img { border-radius: 18px 18px 18px 5px; } #pfDmT .thr { padding-right: 0; } #pfDmT .thr .pin { right: -4px; }
.lmp { position: absolute; left: 50%; top: 50%; font-size: 46px; line-height: 1; font-style: normal; pointer-events: none; z-index: 3; animation: lmp .65s ease-out both; } @keyframes lmp { 0% { transform: translate(-50%, -50%) scale(.3); opacity: 0; } 35% { transform: translate(-50%, -55%) scale(1.25); opacity: 1; } 100% { transform: translate(-50%, -110%) scale(.9); opacity: 0; } }
.inbx { display: grid; place-items: center; padding: 0; } .inbx svg, .pfi svg { display: block; transform: translate(-1px, 1px); } .pf-act > .pfi { position: relative; width: 40px; padding: 0; display: grid; place-items: center; } .pfi b { position: absolute; top: -5px; right: -5px; min-width: 19px; height: 19px; border-radius: 10px; background: #ff3b3b; color: #fff; font: 800 11px/19px Archivo; padding: 0 5px; box-sizing: border-box; }
.ticker { display: none; }
.stu { margin: 14px 0 16px; } .stu-h { display: flex; align-items: baseline; gap: 12px; margin-bottom: 10px; } .stu-h b { font: 400 24px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .03em; color: var(--g); } .stu-h small { color: #888; font-size: 12px; }
.stu-l { display: flex; gap: 12px; overflow-x: auto; align-items: center; padding: 2px 2px 6px; } .sc { position: relative; flex: 0 0 232px; height: 92px; display: flex; background: #151518; border: 1px solid #2b2b31; border-radius: 18px; overflow: hidden; } .sc.hot { animation: schot .9s ease-out; } @keyframes schot { 30% { border-color: #ff7a1a; box-shadow: 0 0 26px rgba(255,110,20,.55); } }
.sc-p { position: relative; flex: none; width: 92px; padding: 0; border: 0; background: #000; } .sc-p > img:first-child { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; opacity: .85; } .sc-p .a { position: absolute; right: -12px; bottom: 8px; width: 46px; height: 46px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 3px #151518, 0 0 0 5px var(--g); z-index: 1; }
.sc-t { flex: 1; min-width: 0; padding: 9px 10px 8px 22px; display: flex; flex-direction: column; } .sc-t b { font: 700 14px/1.2 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sc-t small { color: #a9a9b2; font: 600 12px/1.3 Archivo; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 6px; margin-top: 2px; }
.eq { display: inline-flex; gap: 2px; align-items: flex-end; height: 10px; flex: none; } .eq i { width: 2px; height: 100%; background: var(--g); transform-origin: bottom; animation: eq .9s ease-in-out infinite alternate; } .eq i:nth-child(2) { animation-duration: .6s; } .eq i:nth-child(3) { animation-duration: .75s; } @keyframes eq { from { transform: scaleY(.25); } to { transform: scaleY(1); } }
.sc-b { display: flex; gap: 6px; margin-top: auto; } .sc-b button { width: 38px; height: 30px; padding: 0; display: grid; place-items: center; background: #26262d; border: 1px solid transparent; border-radius: 999px; color: #fff; font-size: 16px; line-height: 1; } .sc-b button:hover { border-color: #fff; } .sc-b button.on { border-color: #ff7a1a; } .sc-b [data-w1].on { border-color: var(--g); color: var(--g); } .sc-b svg { transform: translate(-1px, 1px); }
.sc-f { position: absolute; left: 112px; right: 8px; bottom: 7px; display: flex; gap: 5px; z-index: 2; } .sc-f[hidden] { display: none; } .sc.w { flex-basis: 320px; } .sc.w .sc-b { visibility: hidden; } .sc-f input { flex: 1; min-width: 0; height: 32px; box-sizing: border-box; background: #000; border: 1px solid #55555f; border-radius: 999px; color: #fff; padding: 0 12px; font: 500 13px Archivo; } .sc-f button { width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: var(--g); color: #000; }
.sf { flex: 0 0 62px; background: none; border: 0; padding: 0; color: #aaa; font: 500 11px Archivo; } .sf img { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; display: block; margin: 0 auto 5px; } .sf span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.up { position: fixed; z-index: 90; font-size: 26px; line-height: 1; font-style: normal; pointer-events: none; animation: up 1.05s ease-out both; } @keyframes up { 0% { transform: translate(0, 0) scale(.4); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(var(--dx), -150px) scale(1.35); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .eq i, .sc.hot, .up { animation-duration: .01s; } }
.stu-h { align-items: center; } .stu-o { display: flex; } .stu-o button { padding: 0; border: 0; background: none; margin-left: -7px; } .stu-o button:first-child { margin-left: 0; } .stu-o img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; display: block; box-shadow: 0 0 0 2px #0e0e10; } .stu-h .dm0 { margin-left: auto; color: #666; }
.sc { flex: 1 0 270px; max-width: 340px; } .sc.lk { border-color: var(--g); } .sc.w { flex-basis: 270px; } .sc-t { justify-content: center; gap: 1px; padding-right: 4px; } .sc-c { font: 600 12.5px/1.35 Archivo; color: #ddd; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .sc-c u { text-decoration: none; color: var(--g); font-weight: 800; margin-right: 3px; } .sc-b { flex-direction: column; justify-content: center; margin: 0; padding-right: 9px; } .sc.w .sc-t small { visibility: hidden; }
#arc { position: absolute; inset: 0; z-index: 7; pointer-events: none; } #arc svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } #arc path { fill: none; stroke-linecap: round; } #arc .a0 { stroke: var(--g); stroke-width: 2.4; opacity: .9; animation: arc 1.2s ease-out both; } @keyframes arc { from { stroke-dashoffset: var(--n); } to { stroke-dashoffset: 0; } } #arc .a1 { stroke: #fff; stroke-width: 3.4; stroke-dasharray: 3 60; animation: arc1 1.8s linear infinite; } @keyframes arc1 { to { stroke-dashoffset: -63; } }
.af { position: absolute; width: calc(50px * var(--k, 1)); height: calc(50px * var(--k, 1)); transform: translate(-50%, -50%); padding: 0; border: 0; background: none; border-radius: 50%; pointer-events: auto; } .af img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; box-shadow: 0 0 0 2px #000, 0 0 0 4px var(--g), 0 0 26px rgba(198,255,0,.55); } .af.hit::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 3px solid #ff7a1a; animation: hit .9s ease-out both; } .af.hit img { animation: hitb .5s ease-out; } @keyframes hit { to { transform: scale(3.2); opacity: 0; } } @keyframes hitb { 40% { transform: scale(1.35); } }
.voy { position: absolute; transform: translate(-50%, -50%); font-size: 34px; line-height: 1; font-style: normal; z-index: 2; } .voy u { display: block; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 0 22px 8px var(--g); }
.lien { position: absolute; left: 49%; bottom: 16px; z-index: 8; display: flex; align-items: center; gap: 16px; background: rgba(8,8,10,.88); border: 1px solid #3a5200; border-radius: 16px; padding: 9px 18px; pointer-events: none; } .lien span { text-align: center; } .lien b { display: block; font: 400 28px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .03em; color: #fff; } .lien span:last-child b { color: var(--g); } .lien small { color: #aaa; font: 600 12px Archivo; } .lien i { font: 700 12.5px Archivo; font-style: normal; color: #ddd; border-bottom: 2px dashed var(--g); padding: 0 6px 5px; margin-bottom: 4px; }
@media (max-width: 800px) { .lien { left: 12px; bottom: 8px; } .stu-h .dm0 { display: none; } }
.mapbox[data-tone=on] .wm-pt.off { display: none; } .mapbox[data-tone=on] .wm-pt { opacity: .45; } .mapbox[data-tone=on] #leads { display: none; }
.mapbox[data-tone=on]::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; top: 17%; background: rgba(0,0,0,.42); pointer-events: none; z-index: 1; }
.af { width: calc(66px * var(--k, 1)); height: calc(66px * var(--k, 1)); } #arc .a0 { stroke-width: 3; }
.mc, .yc { position: absolute; z-index: 8; color: #fff; text-shadow: 0 1px 8px #000, 0 0 3px #000; } .mc { transform: translateX(-50%); text-align: center; font: 600 14px/1.3 Archivo; color: #ccc; pointer-events: none; white-space: nowrap; } .mc b, .yt { display: block; font: 400 34px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .03em; color: #fff; }
.yc { width: 250px; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; } .yc.mid { align-items: center; } .yc.rt { align-items: flex-end; } .yt { font-size: 50px; color: var(--g); } .yn { font: 500 16px/1.3 Archivo; } .yn b { font-weight: 800; cursor: pointer; } .yp { display: flex; align-items: center; gap: 7px; font: 600 14px/1.3 Archivo; color: #ccc; }
.ya, .yc form { display: flex; gap: 8px; margin-top: 10px; } .ya[hidden], .yc form[hidden] { display: none; } .ya button { width: 56px; height: 42px; padding: 0; display: grid; place-items: center; border: 1px solid #55555f; border-radius: 999px; background: #18181c; color: #fff; font-size: 21px; line-height: 1; } .ya button:hover { border-color: #fff; } .ya .on { border-color: #ff7a1a; }
.yc input { width: 200px; height: 42px; box-sizing: border-box; background: #000; border: 1px solid var(--g); border-radius: 999px; color: #fff; padding: 0 16px; font: 500 14px Archivo; } .yc form button { width: 42px; height: 42px; padding: 0; border: 0; border-radius: 50%; background: var(--g); color: #000; }
.stu { margin: 18px 0 20px; text-align: center; } .stu-l { justify-content: center; gap: 30px; } .so { background: none; border: 0; padding: 0; color: #999; width: 92px; opacity: .6; } .so:hover, .so.lk { opacity: 1; } .so img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; display: block; margin: 0 auto 7px; } .so.lk img { box-shadow: 0 0 0 3px #0e0e10, 0 0 0 5px var(--g); } .so b { display: block; font: 700 13px/1.3 Archivo; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .so small { font: 600 12.5px Archivo; } .stu > .dm0 { display: block; color: #666; font-size: 11.5px; margin-top: 8px; }
#arc .a2 { stroke: var(--g); stroke-width: 3; opacity: .55; } .stu-l { padding-top: 8px; }
.mc { transform: none; text-align: left; } .mc.lf { transform: translateX(-100%); text-align: right; }
.stu h3 { margin: 0 0 10px; font: 400 22px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .04em; color: var(--g); } .so { opacity: .92; }
.mbar { display: block !important; text-align: center; border: 0 !important; margin: 0 0 6px !important; } .mbar .modes { display: flex; justify-content: center; gap: 26px; background: none !important; border: 0 !important; } .mbar .modes button, .rd .mbar .modes button { background: none !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; padding: 4px 0 !important; color: #8d8d96 !important; } .mbar .modes button:hover, .mbar .modes button.sel { color: #fff !important; } .mbar .modes button.sel { box-shadow: inset 0 -2px 0 #e5322d !important; } .mbar .modes button[hidden], .mbar .modes b { display: none; }
#styleChips { display: none !important; } #styleChips.op { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 4px 14px; margin-top: 10px; }
/* la carte ET les têtes tiennent toujours dans la fenêtre, même petite (plugin) */
.wrap > .mapbox { width: min(calc(100% + 48px), max(560px, calc((var(--rh) - 262px) * 1.953))); margin-left: 50%; margin-right: 0; transform: translateX(-50%); }
.stu { margin: 12px 0 14px; } .stu h3 { margin-bottom: 6px; }
.yt { font-size: clamp(30px, calc(44px * var(--k, 1)), 52px); } .yc { gap: 1px; } .ya, .yc form { margin-top: 7px; } .ya button { height: 38px; }
.ch-n { display: flex; flex-direction: column; } .ch-n small { color: #a9a9b2; font: 600 12.5px/1.4 Archivo; } .ch-n u { text-decoration: none; color: var(--g); font-weight: 800; }
#ibxB:has(.chat-in) { display: flex; flex-direction: column; overflow: hidden; } #ibxB:has(.chat-in) > :has(> .thr) { flex: 1; min-height: 0; display: flex; flex-direction: column; } #ibxB .thr { flex: 1; min-height: 0; } #ibxB .chat-in { margin-top: 8px; } #ibxB .thr > :first-child { margin-top: auto; }
.dall { width: 100%; height: 48px; margin: 0; background: none; border: 1px solid #6a6a74; border-radius: 999px; color: #fff; font: 700 15px Archivo; } .dall:hover { border-color: #fff; background: #1c1c21; } .dall i { font-style: normal; color: var(--g); margin-left: 6px; } .drawer .bigplay { margin-bottom: 10px; }
#map > .modes { position: absolute; left: 16px; bottom: 10px; z-index: 9; display: flex; gap: 16px; background: none !important; border: 0 !important; padding: 0; } #map > .modes button { background: none !important; border: 0 !important; border-radius: 0 !important; padding: 6px 0 !important; font: 400 18px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .05em; color: #a5a5ae !important; text-shadow: 0 1px 6px #000; box-shadow: none !important; } #map > .modes button:hover, #map > .modes button.sel { color: #fff !important; } #map > .modes button.sel { box-shadow: inset 0 -2px 0 #e5322d !important; } #map > .modes button[hidden], #map > .modes b { display: none; }
/* ===== redesign : onglets nets, studio compact, recherche fine, forums en grille ===== */
.wrap > .mapbox { width: min(calc(100% + 48px), max(560px, calc((var(--rh) - 238px) * 1.953))); }
#map > .modes, .rd #map > .modes { left: 16px; bottom: 14px; gap: 2px; padding: 3px !important; background: rgba(0,0,0,.88) !important; border: 1px solid #5a5a64 !important; border-radius: 999px !important; } #map > .modes button { padding: 0 12px !important; height: 32px; border-radius: 999px !important; color: #fff !important; font: 400 17.5px/34px "Bebas Neue", Anton, sans-serif; text-shadow: none; } #map > .modes button:hover { background: #2a2a31 !important; } #map > .modes button.sel { background: var(--g) !important; color: #000 !important; box-shadow: none !important; }
.stu { margin: 9px 0 0; scroll-margin-top: 78px; } .stu h3 { font-size: 17px; margin-bottom: 0; } .stu h3 small { color: #77777f; font: 500 11px Archivo; letter-spacing: 0; margin-left: 6px; } .stu-l { gap: 18px; padding: 6px 5px; } .so { display: grid; grid-template-columns: 38px auto; column-gap: 9px; align-items: center; text-align: left; width: auto; } .so img { width: 38px; height: 38px; margin: 0; grid-row: 1 / 3; } .so b { align-self: end; font-size: 12.5px; max-width: 110px; } .so small { align-self: start; font-size: 11.5px; } .so.lk img { box-shadow: 0 0 0 2px #0e0e10, 0 0 0 4px var(--g); }
#flux { margin: 0; } #flux > section { margin: 0 0 34px; padding: 0; } .ph { display: flex; align-items: center; justify-content: space-between; gap: 14px; border-bottom: 1px solid #7a1219; margin: 8px 0 12px; padding-bottom: 7px; } .ph h2 { font-size: 27px; border: 0; margin: 0; padding: 0; line-height: 1.1; }
#plugs { display: none; } #flux.t-pages > #pages, #flux.t-sons > #ecouter, #flux.t-plugs > #plugs, #flux.t-forums > #parler { order: 1; } #flux > #murs { order: 2; } #flux > #parler { order: 3; } #flux.t-pages > #ecouter { order: 4; } #flux:not(.t-pages) > #pages { order: 5; } #flux:not(.t-sons) > #ecouter { order: 6; } #flux.t-plugs > #plugs { display: block; }
.ph .pgbar { margin: 0; gap: 7px; } .rd .pgbar button, .rd .pgbar input { height: 32px; padding: 0 13px; font: 600 12.5px Archivo; border-color: #45454d; box-sizing: border-box; } .rd .pgbar input { width: 190px; background: #17171b; border: 1px solid #45454d; color: #fff; } .rd .pgbar input:focus { border-color: var(--g); outline: none; } .rd #pgPlay { border-color: var(--g); background: none; color: var(--g); } .rd #pgPlay:hover { background: var(--g); color: #000; }
.tgl { display: flex; align-items: center; gap: 12px; margin-bottom: 9px; min-height: 30px; } #tgNav { display: flex; align-items: center; gap: 8px; margin: 0; } #tgNav em { color: #55555e; font-style: normal; } #tgNav .tn { color: #8d8d96; font: 600 13px Archivo; } #tgNav .tn.on { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: var(--g); text-underline-offset: 6px; text-decoration-thickness: 2px; } #pgN { color: #8d8d96; font: 500 12.5px Archivo; margin-left: auto; } #pgClr { background: none; border: 0; padding: 0; color: #bbb; font: 600 12.5px Archivo; text-decoration: underline; }
#tg { gap: 7px; margin-bottom: 16px; } .tc, #tgNav .tc { background: #131316; border: 1px solid #303037; border-radius: 8px; color: #dcdce2; height: 31px; padding: 0 12px; font: 600 13px Archivo; white-space: nowrap; } .tc:hover { border-color: #fff; color: #fff; } .tc sup { color: #77777f; font: 500 10px Archivo; margin-left: 5px; } #tgNav .tc.on { border-color: var(--g); color: #fff; } #tgNav .tc i { color: var(--g); margin: 0 0 0 8px; } .tc.pl { color: #8d8d96; }
@media (min-width: 1000px) { .pgs { column-count: 4; column-gap: 13px; } } .pg { margin-bottom: 13px; border-width: 1px; } .pg-b { height: 74px; } .pg-h { margin-top: -26px; } .pg-h img { width: 64px; height: 64px; } .pg-h b { font-size: 17px !important; } .pg-s img { width: 36px; height: 36px; }
.fo-s { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 14px; } .fo-p { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; } .fo-s button, .fo-p button { min-width: 0; text-align: left; background: #131316; border: 1px solid #26262c; border-radius: 12px; color: #fff; } .fo-s button { height: 54px; padding: 0 13px; } .fo-s button { border-color: #4b6a00; } .fo-p button { display: flex; align-items: center; gap: 11px; height: 58px; padding: 6px 10px 6px 6px; } .fo-s button:hover, .fo-p button:hover { border-color: var(--g); } .fo-p img { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; object-position: top; flex: none; } .fo-p span { min-width: 0; } .fo-s b, .fo-p b { display: block; font: 700 13.5px/1.25 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .fo-s small, .fo-p small { display: block; color: #8d8d96; font: 500 11.5px/1.35 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .fo-p small.lv { color: var(--g); font-weight: 700; } .rd .chat-h img.fo-i { border-radius: 8px !important; }
.fo-p.big button { height: 74px; } .fo-p.big img { width: 60px; height: 60px; } @media (max-width: 800px) { .fo-s { grid-template-columns: repeat(2, 1fr); } .stu-l { overflow-x: auto; justify-content: flex-start; } .ph { flex-wrap: wrap; } }
.covers { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 18px 16px; padding: 0; } .covers > .cov { width: auto; min-width: 0; } @media (max-width: 900px) { .covers { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.radios { gap: 7px; margin-bottom: 14px; } .rad { background: #131316 !important; border: 1px solid #303037 !important; border-radius: 8px !important; height: 31px; padding: 0 12px; align-items: center; } .rad b { font: 600 13px Archivo; text-decoration: none; color: #dcdce2; } .rad small { font: 500 11px Archivo; color: #77777f; } .rad:hover, .rad.on { border-color: var(--g) !important; }
.covers > .cov .im { width: 100%; height: auto; aspect-ratio: 1; }
.top .logo { background: none !important; border: 0; padding: 0; margin: 0 auto 0 0; height: auto; line-height: 0; cursor: pointer; } .top .logo img { height: 34px; width: auto; display: block; } .top .wrap { height: 60px; }

/* onglets juste sous la carte : plus rien ne cache l'Amérique du Sud */
.stu { position: relative; min-height: 62px; } .stu > .modes, .rd .stu > .modes { position: absolute; left: 0; top: 50%; transform: translateY(-50%); z-index: 9; margin: 0; display: flex; flex-wrap: nowrap; gap: 2px; padding: 3px !important; background: #000 !important; border: 1px solid #5a5a64 !important; border-radius: 999px !important; } .stu > .modes button { padding: 0 12px !important; height: 34px; border: 0; background: none; border-radius: 999px !important; color: #fff !important; font: 400 18px/36px "Bebas Neue", Anton, sans-serif; } .stu > .modes button:hover { background: #2a2a31 !important; } .stu > .modes button.sel { background: var(--g) !important; color: #000 !important; box-shadow: none !important; }
@media (max-width: 1020px) { .stu > .modes, .rd .stu > .modes { position: static; transform: none; width: max-content; margin: 0 auto 8px; } }
.dpl { display: grid; gap: 5px; margin-top: 12px; } .dpl button { display: flex; align-items: center; gap: 11px; background: #131316; border: 1px solid #26262c; border-radius: 10px; color: #fff; padding: 5px 13px 5px 5px; text-align: left; } .dpl button:hover { border-color: var(--g); } .dpl img { width: 36px; height: 36px; border-radius: 7px; object-fit: cover; object-position: top; } .dpl b { flex: 1; font: 700 13.5px Archivo; } .dpl span { font: 400 20px "Bebas Neue"; color: var(--g); } .dgrid[hidden] { display: none; }
.fw { display: flex; align-items: center; gap: 7px; margin: 10px 0 3px; } .fw img { width: 22px; height: 22px; border-radius: 50% !important; object-fit: cover; } .fw b { font: 700 12.5px Archivo; color: #cfcfd6; } .fw[data-prof] { cursor: pointer; }
#fpop { position: fixed; right: 20px; bottom: 20px; width: min(280px, calc(var(--rw) - 40px)); z-index: 60; background: #141417; border: 1px solid #34343b; border-left: 4px solid var(--g); border-radius: 14px; transform: translateY(30px); opacity: 0; pointer-events: none; transition: .3s; } #fpop.show { transform: none; opacity: 1; pointer-events: auto; } .player.show ~ #fpop { bottom: 230px; } .player.show.mini ~ #fpop { bottom: 70px; } #fpop .fb { display: flex; gap: 11px; align-items: center; width: 100%; background: none; border: 0; color: #fff; text-align: left; padding: 11px 28px 11px 11px; } #fpop img { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; flex: none; } #fpop span { min-width: 0; } #fpop small { display: block; color: #9a9aa3; font: 500 12.5px Archivo; } #fpop small b { color: var(--g); } #fpop em { display: block; font: 600 13px/1.35 Archivo; margin-top: 2px; overflow-wrap: anywhere; } #fpop .fx { position: absolute; right: 8px; top: 6px; background: none; border: 0; color: #888; font-size: 18px; z-index: 1; }
.stu > .modes, .rd .stu > .modes { height: 42px !important; box-sizing: border-box; align-items: center; } @media (min-width: 1021px) and (max-width: 1240px) { .stu { padding-left: 44px; } }
/* dispo pour collab */
/* dispo pour collab : une étiquette comme les autres, à la suite des styles */
.pf-lab:empty { display: none; } .dsp { display: inline-flex; align-items: center; gap: 7px; font: 400 16px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .05em; text-transform: uppercase; padding: 5px 9px 4px; border: 1px solid #77777f; background: rgba(0,0,0,.6); color: #b4b4bc; cursor: pointer; } .rd .dsp { border-radius: 999px; padding: 5px 12px 4px; } .dsp u { text-decoration: none; } .dsp i { width: 20px; height: 11px; margin-top: -1px; border-radius: 999px; background: #55555e; position: relative; flex: none; } .dsp i::after { content: ""; position: absolute; left: 2px; top: 2px; width: 7px; height: 7px; border-radius: 50%; background: #ddd; transition: left .2s; } .dsp:hover { border-color: #fff; } .dsp.on { background: var(--g); border-color: var(--g); color: #000; } .dsp.on i { background: #000; } .dsp.on i::after { left: 11px; background: var(--g); } .dsp.on:hover { border-color: #fff; }
.dsf { display: inline-flex; align-items: center; gap: 8px; height: 31px; padding: 0 13px !important; border-radius: 8px; border: 1px solid #4b6a00 !important; background: #131316 !important; color: #fff !important; font: 700 13px Archivo !important; } .dsf i { width: 9px; height: 9px; border-radius: 50%; background: var(--g); margin: 0 !important; } .dsf:hover { border-color: var(--g) !important; } .dsf.on { background: var(--g) !important; border-color: var(--g) !important; color: #000 !important; } .dsf.on i { background: #000; } #tgNav .dv { width: 1px; height: 18px; background: #3a3a42; margin: 0 6px; }
.pg-d { display: inline-block; margin: 9px 10px 0; padding: 4px 10px 3px; border-radius: 999px; background: var(--g); color: #000; font: 400 15px/1 "Bebas Neue"; letter-spacing: .04em; }
#tg .tc sup { color: #b4b4bd; font-size: 11px; font-weight: 700; } #tg .tc.all { border-color: #fff; color: #fff; } #tg .tc.all sup { color: var(--g); }
.rd .ph .pgbar #pgQ { width: 230px; max-width: 100%; -webkit-appearance: none; appearance: none; } #pgQ::-webkit-search-cancel-button { display: none; } #pgQ::placeholder { color: #a2a2ab; }
.pg-av { position: relative; flex: none; display: block; } .pg-av img { display: block; } .pg-p { position: absolute; right: -7px; bottom: -3px; width: 29px; height: 29px; padding: 0; border-radius: 50%; border: 3px solid #131316; background: var(--a); color: #000; display: grid; place-items: center; cursor: pointer; } .pg-p svg { width: 16px; height: 16px; fill: #000; display: block; } .pg-p:hover { transform: scale(1.15); } .pg-p::before { content: ""; position: absolute; inset: -8px; }
.pg-t { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; } .pg-h small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pg-f { align-items: center; }
.pg-i { margin: 12px 10px 0; } .pg-i h6 { margin: 0 0 6px; font: 400 15px/1 "Bebas Neue"; letter-spacing: .05em; color: var(--a); } .pg-i > div { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; } .pg-i img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; border-radius: 7px; }
.pg-f .flc { display: inline-flex; align-items: center; gap: 5px; font-size: 14px; line-height: 1; padding: 5px 0; text-decoration: none; opacity: .45; } .pg-f .flc.on { opacity: 1; } .pg-f .flc b { font: 700 12px Archivo; color: #dcdce2; } .pg-f .flc[data-fl]:hover { opacity: 1; transform: scale(1.12); }
/* onglet En ligne */
.stu { height: 66px; min-height: 66px; box-sizing: border-box; } .stu:not(.enl) h3, .stu:not(.enl) .stu-l { display: none; }
@media (min-width: 1021px) { .stu.enl { padding-left: calc(var(--mw, 336px) + 16px); display: flex; align-items: center; } .stu.enl .stu-l { justify-content: flex-start; gap: 13px; padding: 5px; } .stu.enl h3 { order: 2; margin: 0 0 0 auto; line-height: 1; } .stu.enl .so b { max-width: 84px; } }
.stu > .modes button { display: flex; align-items: center; } .stu > .modes .lvd { width: 8px; height: 8px; border-radius: 50%; background: var(--g); margin-right: 7px; flex: none; } .stu > .modes .sel .lvd { background: #000; }
@media (prefers-reduced-motion: no-preference) { .stu > .modes .lvd { animation: dotp 1.8s ease-in-out infinite; } } @keyframes dotp { 50% { opacity: .35; } }
#flux.t-live > #pages { order: 1; } #flux.t-live > #ecouter { order: 4; } #yoC.in { animation: ycin .5s ease-out; } @keyframes ycin { from { opacity: 0; } }
@media (max-width: 1020px) { .stu { height: auto; } }
#onT button { background: none; border: 0; color: #888; font: inherit; padding: 6px 7px; cursor: pointer; } #onT button.on { color: var(--g); }
@media (prefers-reduced-motion: no-preference) { #mlayer.fd { animation: ycin .7s ease-out; } }
.thr .bub:has(> .lm.on) { margin-bottom: 17px; } .ibx .lm.on { border-color: #ff3b5c; }
.thr .bub:not(:has(> small)) { padding-bottom: 10px !important; } .thr .bub.bg:not(:has(> small)) { padding-bottom: 0 !important; } .thr .bub:not(:has(> small)):has(> .lm.on) { padding-bottom: 15px !important; }
/* créer un forum + abonnés */
#foNew { background: none; border: 1px solid #4b6a00; border-radius: 999px; color: #fff; font: 700 14px Archivo; padding: 9px 16px; cursor: pointer; } #foNew:hover { border-color: var(--g); color: var(--g); }
#foM { grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); } #foM[hidden] { display: none; } #foM button { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-color: var(--g); } #foM button > span:first-child { min-width: 0; }
.gf { display: inline-flex; align-items: center; flex: none; } .gf img { width: 26px !important; height: 26px !important; border-radius: 50% !important; object-fit: cover; margin-left: -7px; border: 2px solid #131316; background: #222; } .gf img:first-child { margin-left: 0; } .gf i { font: 700 12px Archivo; color: #bbb; margin-left: 4px; }
.chat-h .gm { margin-left: auto; display: flex; align-items: center; gap: 10px; }
.gn { overflow-y: auto; min-height: 0; } .gn h3 { font: 400 26px/1.1 "Bebas Neue"; letter-spacing: .03em; margin: 4px 0 12px; } .gn h4 { font: 400 20px/1 "Bebas Neue"; letter-spacing: .04em; margin: 20px 0 10px; }
.gn input { width: 100%; box-sizing: border-box; height: 44px; background: #17171c; border: 1px solid #34343b; border-radius: 999px; color: #fff; font: 600 15px Archivo; padding: 0 18px; margin-bottom: 10px; outline: none; } .gn input:focus { border-color: var(--g); }
.gc { display: flex; flex-wrap: wrap; gap: 6px; } .gc:not(:empty) { margin-bottom: 10px; } .gc button { display: flex; align-items: center; gap: 7px; background: #26262d; border: 0; border-radius: 999px; color: #fff; font: 600 13px Archivo; padding: 4px 11px 4px 4px; cursor: pointer; } .gc img { width: 24px; height: 24px; border-radius: 50%; object-fit: cover; } .gc i { font-style: normal; color: #999; }
.gl { max-height: 330px; overflow-y: auto; } .gl .cv-row:hover { background: #1b1b20; } .gn .cv-row span { flex: 1; min-width: 0; } .gn .cv-row b, .gn .cv-row small { display: block; } .gp { font: 700 20px Archivo; color: var(--g); padding: 0 8px; } .gin .cv-row { cursor: default; } .gin [data-prof] { cursor: pointer; } .gx { background: none; border: 0; color: #888; font-size: 20px; padding: 6px 10px; cursor: pointer; } .gx:hover { color: #fff; }
#gGo { width: 100%; height: 46px; margin-top: 14px; background: var(--g); color: #000; border: 0; border-radius: 999px; font: 700 16px Archivo; cursor: pointer; } #gGo:disabled { background: #26262d; color: #777; cursor: default; } #gDel { background: none; border: 0; color: #888; font: 600 13px Archivo; margin: 18px 0 8px; padding: 6px 0; cursor: pointer; } #gDel:hover, #gDel.sure { color: #ff5a68; }
.pf-fl { display: flex; gap: 14px; margin-top: 6px; } .pf-fl:empty { display: none; } .pf-fl button, .fl-t button { background: none; border: 0; padding: 2px 0; color: #bdbdc5; font: 500 13px Archivo; cursor: pointer; } .pf-fl button b, .fl-t button b { color: #fff; font-weight: 700; } .pf-fl button:hover, .fl-t button:hover { color: #fff; text-decoration: underline; }
.fl-t { display: flex; gap: 18px; margin: 0 0 10px; } .fl-t button { font-size: 14.5px; padding: 6px 0; border-bottom: 2px solid transparent; } .fl-t button.on { border-color: var(--g); color: #fff; } #flMore { width: 100%; background: none; border: 0; color: var(--g); font: 700 14px Archivo; padding: 14px; cursor: pointer; }
/* pays : sobre, un titre, une ligne, les têtes */
.dhd { display: flex; align-items: center; gap: 12px; padding-right: 34px; margin-bottom: 6px; } .dhd .dflag { font-size: 26px; } .dhd .dname { margin: 0; line-height: 1.1; min-width: 0; }
.dsub i { font-style: normal; color: #ff1e2d; margin: 0 .2em; }
.dln { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 14px; padding-top: 6px; border-top: 1px solid #2a2a30; } .dln:empty { display: none; }
.dln button { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0; background: none; border: 0; color: #cfcfd6; font: 600 14px Archivo; cursor: pointer; } .dln button:hover { color: #fff; text-decoration: underline; text-underline-offset: 4px; }
.dln svg { width: 17px; height: 17px; fill: var(--g); } .dln #dAll { margin-left: auto; } .drawer .dgrid { margin-top: 8px; }
/* écrire, répondre, taguer */
.native-typing { color: transparent !important; caret-color: transparent !important; } .native-typing::placeholder { color: transparent !important; }
.rp { background: none !important; border: 0 !important; padding: 6px 8px !important; margin: -6px 0 -6px 4px; height: auto !important; color: #8d8d97; font: 600 12px Archivo; cursor: pointer; } .rp:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
b.at { color: var(--a, var(--g)) !important; font: inherit !important; font-weight: 700 !important; cursor: pointer; } .bub.mi b.at { color: inherit !important; text-decoration: underline; text-underline-offset: 2px; }
.mtp { position: fixed; z-index: 9999; width: 280px; background: #17171b; border: 1px solid #3a3a42; border-radius: 14px; padding: 5px; box-shadow: 0 12px 34px rgba(0,0,0,.6); }
.mtp button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 9px; background: none; border: 0; border-radius: 10px; color: #fff; font: 600 14px Archivo; text-align: left; cursor: pointer; } .mtp button.on, .mtp button:hover { background: #2a2a31; }
.mtp img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; flex: none; } .mtp b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .mtp small { color: #8d8d97; margin-left: auto; }
/* répondre partout */
.player .cl { position: relative; } .player .cl .rp { background: none; border: 0; color: #8d8d97; font: 600 12px Archivo; } .player .cl .lm { position: static; margin-left: auto; height: 24px; padding: 0 9px; } .player .cl:hover .lm { opacity: 1; }
.thr .bub:has(> .rq) { max-width: 74%; } .rq { position: absolute; left: 100%; top: 50%; transform: translateY(-50%); margin: 0 0 0 4px !important; white-space: nowrap; }
.qt { display: block; quotes: none; margin: 0 0 6px; padding: 1px 0 1px 9px; border-left: 2px solid currentColor; opacity: .65; font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rqs { display: flex; align-items: center; gap: 10px; margin: 6px 0 0; padding: 0 4px 0 11px; border-left: 2px solid var(--g); color: #b9b9c2; font: 500 13px Archivo; } .rqs span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .rqs button { background: none; border: 0; color: #aaa; font-size: 20px; width: 32px; height: 32px; padding: 0; }
.wf { position: relative; cursor: pointer; } .wf > .rp { position: absolute; right: 10px; top: 14px; margin: -5px 0 0 !important; } .wf .w { padding-right: 74px; } .wf:hover .lm { opacity: 1; }

/* ===== dans l'app ===== */
.rb { padding-bottom: 0 !important; }
slot { display: block; }
.lgs { margin-left: auto; display: flex; align-items: center; gap: 5px; } .lgs button { width: 24px; height: 17px; padding: 0; border: 0; background: none; opacity: .42; transition: opacity .15s; } .lgs button:hover, .lgs button.on { opacity: 1; } .lgs svg { display: block; width: 24px; height: 17px; border-radius: 3px; } .lgs button.on svg { box-shadow: 0 0 0 1.5px var(--bg), 0 0 0 3px #fff; } .lgs + .post { margin-left: 6px; }
.clt { position: absolute; left: 0; right: 0; top: 1.6%; text-align: center; font: 700 calc(33px * var(--k, 1))/1.05 'Pirata One', 'Grenze Gotisch', serif; color: #fff; pointer-events: none; margin: 0; } .clt em { font-style: normal; color: #e01020; }
.dl { opacity: 0; } .bub:hover .dl, .wpost:hover .dl, .cl:hover .dl, .dl:focus-visible, .dl.sure { opacity: 1; } .dl.sure { color: #ff5a68 !important; }
.thr .bub.mi .dl { position: absolute; right: 100%; top: 50%; transform: translateY(-50%); margin: 0 4px 0 0 !important; white-space: nowrap; }
.sg { display: flex; align-items: center; gap: 12px; width: min(340px, 100%); margin-top: 6px; padding: 8px; background: rgba(0,0,0,.35); border: 0; border-radius: 12px; color: #fff; text-align: left; } .sg img { width: 48px; height: 48px; object-fit: cover; border-radius: 8px; flex: none; } .sg span { min-width: 0; flex: 1; } .sg b { display: block !important; font: 700 14px Archivo !important; color: #fff !important; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sg small { color: #a5a5ae; } .sg i { font-style: normal; color: var(--a, var(--g)); padding: 0 8px; }
.pks { display: flex; flex-direction: column; gap: 4px; max-height: 260px; overflow-y: auto; }
.pf-songs .ed { margin-left: 8px; color: #8d8d97; font: 600 12px Archivo; text-decoration: underline; text-underline-offset: 3px; } .pf-songs .ed:hover { color: #fff; }
.pf-soc { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 10px; } .pf-soc button { background: none; border: 0; padding: 2px 0; color: #b9b9c2; font: 600 13px Archivo; } .pf-soc button:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
.t8 .t8b { position: relative; } .t8 .t8x { position: absolute; right: 2px; top: 2px; width: 24px; height: 24px; padding: 0; border-radius: 50% !important; border: 0; background: rgba(0,0,0,.8); color: #fff; font: 700 14px/24px Archivo; opacity: 0; } .t8 .t8b:hover .t8x, .t8 .t8x:focus-visible { opacity: 1; } .t8.mv { touch-action: none; user-select: none; } .t8.mv .t8b.dg { opacity: .35; }
.bub .tx { background: none; border: 0; padding: 0 0 0 8px; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 2px; }
.mid { display: inline-flex; align-items: center; gap: 10px; } .mid button { background: rgba(0,0,0,.3); border: 0; border-radius: 999px; color: inherit; font: 600 12px Archivo; padding: 6px 12px; }
.ib-off { padding: 12px; color: #ffb37a; font: 600 13px Archivo; }
.tr-o { color: #8d8d97; }
.pf-songs button:hover .ed { color: #000; }
.pks .sg { width: 100%; margin: 0; }
#pfD #dQ { background: #000; color: #fff; border: 1px solid #3a3a42; }
.rtop { flex-basis: 100%; display: flex; align-items: center; gap: 7px; } .rtop em { width: 1px; height: 18px; background: #303037; margin: 0 8px; }
.rv { background: none; border: 0; padding: 4px 6px; color: #8d8d96; font: 600 13px Archivo; } .rv:hover { color: #fff; } .rv.on { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: var(--g); text-underline-offset: 6px; text-decoration-thickness: 2px; }
#sgMore[hidden] { display: none; }

/* le texte du haut reste lisible sur une photo claire */
.prof .pf-top .pf-meta, .prof .pf-top a, .prof .pf-top small { text-shadow: 0 0 3px #000, 0 1px 6px #000, 0 0 14px #000; }
/* recadrer la photo du haut */
.pf-cr, .pf-crb { position: absolute; left: 14px; top: 10px; z-index: 4; } .pf-cr, .pf-crb button { height: 40px; padding: 0 15px; border: 1px solid rgba(255,255,255,.55); border-radius: 999px; background: rgba(0,0,0,.6); color: #fff; font: 700 13px Archivo; cursor: pointer; display: inline-flex; align-items: center; gap: 7px; } .pf-cr:hover { background: #000; border-color: #fff; } .pf-crb { display: none; gap: 8px; } .pf-crb #crOk { background: var(--g); border-color: var(--g); color: #000; padding: 0 22px; }
.pf-ban.crop { cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; outline: 2px dashed rgba(255,255,255,.75); outline-offset: -3px; } .pf-ban.grab { cursor: grabbing; } .pf-ban.crop .pf-crb { display: flex; } .pf-ban.crop .pf-cr, .pf-ban.crop .pf-act, .pf-ban.crop .pf-x { display: none; } .pf-ban.crop .pf-top { opacity: .3; pointer-events: none; }
@media (max-width: 620px) { .pf-cr { left: 10px; width: 36px; height: 36px; padding: 0; justify-content: center; font-size: 0; gap: 0; } .pf-crb { left: 10px; } }
/* qui a fait quoi sur un son */
.crd { display: block !important; margin-top: 3px; font: 600 12px/1.35 Archivo, sans-serif !important; color: var(--g) !important; white-space: normal; } .crd:empty { display: none !important; } .prof .crd, .peek .crd { color: var(--a) !important; } .pf-songs button:hover .crd { color: #000 !important; } .player.mini .crd { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 0 1 auto !important; margin-top: 0; }
@media (max-width: 620px) { .player.mini .crd { display: none !important; } }
/* En studio : l'aperçu d'un membre, sur un quart de l'écran à droite */
.peek { position: fixed; top: 0; right: 0; bottom: 0; z-index: 69; width: max(25%, 310px); max-width: 100%; box-sizing: border-box; background: #0f0f12; border-left: 1px solid var(--line); overflow-y: auto; overscroll-behavior: contain; transform: translateX(105%); visibility: hidden; transition: transform .28s, visibility 0s .28s; }
.peek.show { transform: none; visibility: visible; transition: transform .28s; }
.peek.inm { position: absolute; z-index: 11; width: min(420px, 92%); border-left-color: #ff1e2d; } .pk-r { position: absolute; left: 14px; top: 12px; z-index: 3; height: 36px; padding: 0 15px; border: 0; border-radius: 999px; background: rgba(0,0,0,.72); color: #fff; font: 700 13px Archivo; cursor: pointer; } .pk-r:hover { background: #000; }
.pk-b { height: 200px; background: #1a1a1f center / cover no-repeat; -webkit-mask-image: linear-gradient(#000 62%, transparent); } .pk-in { position: relative; padding: 0 18px 90px; margin-top: -66px; }
.rd.peek .pf-av { width: max-content; } .rd.peek .pf-av > img { width: 104px; height: 104px; border-width: 3px; } .peek .pf-name { margin-top: 18px; color: var(--a); } .pk-m { font: 600 13px/1.4 Archivo; color: #d0d0d6; margin-top: 5px; }
.pk-on { display: flex; align-items: center; gap: 6px; font: 700 13px Archivo; color: var(--g); margin-top: 8px; } .pk-on i { width: 8px; height: 8px; border-radius: 50%; background: var(--g); }
.pk-a { display: flex; gap: 8px; margin: 14px 0; } .pk-a button { flex: 1; height: 40px; border-radius: 999px; border: 1px solid #5a5a64; background: none; color: #fff; font: 700 13px Archivo; cursor: pointer; white-space: nowrap; } .pk-a .pk-go { background: var(--g); border-color: var(--g); color: #000; } .pk-a button:not(.pk-go):hover { border-color: #fff; }
.peek h5 { color: var(--a); font: 400 24px/1.1 "Bebas Neue", Anton; margin: 22px 0 8px; letter-spacing: .02em; } .peek .pf-songs { margin: 0 -8px; } .pk-i { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; } .pk-i img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 10px; display: block; }
/* dans un plugin (Mac) : la case du plugin dessine le texte par-dessus le champ */
.native-typing { color: transparent !important; caret-color: transparent !important; -webkit-text-fill-color: transparent !important; }
.native-typing::placeholder { color: transparent !important; }

/* la petite fenêtre des plugins (320 à 620 px de large) */
@media (max-width: 620px) {
  .wrap { padding-left: 14px !important; padding-right: 14px !important; }
  .top .wrap { gap: 9px; height: 54px; } .top .logo img { height: 25px; }
  .lgs { gap: 3px; } .lgs button, .lgs svg { width: 19px; height: 14px; }
  .rd .top .post, .top .post { width: 36px; height: 36px; flex: none; padding: 0; font-size: 0 !important; border-radius: 50% !important; margin: 0; } .top .post::before { content: "+"; font: 700 23px/34px Archivo, sans-serif; }
  .top .inbx, .top .me { width: 36px !important; height: 36px !important; flex: none; } .top .meb { flex: none; }
  .wrap > .mapbox { width: calc(100% + 28px); }
  #tg { flex-wrap: nowrap !important; overflow-x: auto; scrollbar-width: none; } #tg.suite { -webkit-mask-image: linear-gradient(90deg, #000 88%, transparent); } #tg > * { flex: none; white-space: nowrap; } #tg::-webkit-scrollbar { display: none; }
  .pf-body, .pf-body.solo { grid-template-columns: minmax(0, 1fr); padding: 14px 14px 0; gap: 14px; } .pf-w { padding: 14px 14px 26px; }
  .pf-ban { height: auto !important; min-height: 380px; } .pf-act { right: 60px; } .pf-act > button { height: 36px; padding: 0 12px; } .pf-act > .pfi { width: 36px; }
  .pf-top { position: relative; left: auto; right: auto; bottom: auto; padding: 66px 14px 24px; gap: 14px; min-height: 380px; box-sizing: border-box; } .rd .pf-av > img { width: 104px; height: 104px; border-width: 3px; }
}
/* lecteur : on arrive à la page de l'artiste depuis la pochette, le titre, son nom, ou le bouton (Matt 25 déc) */
.player [data-prof]:not([data-prof=""]) { cursor: pointer; } .player .pinfo [data-prof]:not([data-prof=""]):hover { text-decoration: underline; text-underline-offset: 3px; } #pCv:hover { outline: 2px solid var(--g); outline-offset: 2px; }
.pinfo .q, .pinfo small[id=pU] { width: fit-content; max-width: 100%; } .pinfo b[id=pT] { width: fit-content; max-width: 100%; }
#pPg { display: inline-flex; align-items: center; gap: 8px; } .player #pPg img { width: 26px; height: 26px; margin: -5px 0 -5px -4px; border-radius: 50% !important; object-fit: cover; flex: none; } .player.mini #pPg img { width: 22px; height: 22px; margin: 0; } .player.mini #pPg .txt { display: none; }
/* une flamme là où on écoutait (Matt 25 déc) */
.wfl { position: absolute; top: -9px; transform: translateX(-50%); line-height: 1; z-index: 3; cursor: pointer; text-shadow: 0 0 6px #000, 0 0 2px #000; } .wfl i { position: absolute; left: 72%; top: -3px; min-width: 14px; padding: 1px 3px; border-radius: 8px; background: #000; color: #fff; font: 700 9px/12px Archivo, sans-serif; text-align: center; }
.wfl.hit { animation: wfl 1.1s ease-out; z-index: 4; } @keyframes wfl { 0% { transform: translateX(-50%) scale(1); } 25% { transform: translateX(-50%) translateY(-3px) scale(1.7); } 100% { transform: translateX(-50%) scale(1); } }
.wbu { position: absolute; font-size: 20px; line-height: 1; opacity: 0; pointer-events: none; z-index: 5; animation: wbu .9s ease-out; } @keyframes wbu { 0% { opacity: 1; transform: translate(-50%, 0) scale(.6); } 100% { opacity: 0; transform: translate(calc(-50% + var(--x)), var(--y)) scale(1.3); } }
@media (prefers-reduced-motion: reduce) { .wfl.hit, .wbu { animation: none; } .wbu { display: none; } }
/* En studio : tout le monde sur la carte en même temps, relié à toi (Matt 25 déc) */
.cwl { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 4; } .cwl path { fill: none; stroke-linecap: round; } .cwl .c0 { stroke: var(--g); stroke-width: 1.4; opacity: .42; } .cwl .c1 { stroke: #fff; stroke-width: 2.6; stroke-dasharray: 2 70; opacity: .85; }
.cw { position: absolute; z-index: 5; padding: 0; border: 0; background: none; color: #fff; text-align: center; cursor: pointer; } .cw img { width: var(--s); height: var(--s); border-radius: 50% !important; object-fit: cover; display: block; margin: 0 auto; box-shadow: 0 0 0 1px #000, 0 0 0 3px var(--g); background: #222; }
.cw > b { display: block; margin-top: 4px; font: 700 10px/1 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 4px #000, 0 0 3px #000; } .cw.tx { display: flex; align-items: center; gap: 8px; text-align: left; } .cw.tx img { margin: 0; flex: none; } .cw span { min-width: 0; text-shadow: 0 1px 5px #000, 0 0 3px #000; }
.cw span b { display: block; font: 800 13px/1.15 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .cw small { display: block; font: 600 11.5px/1.25 Archivo; color: #cfcfd6; white-space: nowrap; } .cw u { text-decoration: none; }
.cw:hover { z-index: 9; } .cw:hover b { color: var(--g); } .cw:hover img { box-shadow: 0 0 0 1px #000, 0 0 0 4px #fff; } .cw.moi { z-index: 6; } .cw.moi img { box-shadow: 0 0 0 1px #000, 0 0 0 3px #fff; }
@media (prefers-reduced-motion: no-preference) { .cwl .c1 { animation: cwl 2.6s linear infinite; } } @keyframes cwl { to { stroke-dashoffset: -72; } }
.mapbox.many .wm-pt .ping { display: none; }
.pk-h { margin: 12px 0 0; } .pk-h span { font: 600 16px/1.3 Archivo; color: #fff; } .pk-h b { font: 800 16px/1.3 Archivo; color: var(--g); white-space: nowrap; } .pk-h u { display: block; text-decoration: none; font: 500 12px/1.35 Archivo; color: #85858e; } .pk-on { align-items: baseline; margin: 7px 0 4px; font-size: 14px; line-height: 1.35; } .pk-on i { flex: none; animation: pkon 1.4s ease-in-out infinite; } @keyframes pkon { 50% { opacity: .25; } }
.peek[data-at="gch"]:not(.inm) { left: 0; right: auto; border-left: 0; border-right: 1px solid var(--line); } .peek[data-at="gch"]:not(.inm):not(.show) { transform: translateX(-102%); }
.peek[data-at="bas"]:not(.inm) { top: var(--pt); left: 0; width: 100%; border-left: 0; border-top: 1px solid var(--line); } .peek[data-at="bas"]:not(.inm):not(.show) { transform: translateY(102%); }
/* jamais de barre grise sous les rangées (Matt 25 déc : « c'est moche ») : molette, trackpad, et le bord s'efface */
.try :is(.row, .covers, .onl-list, .stu-l) { scrollbar-width: none; } .try .row::-webkit-scrollbar, .try .covers::-webkit-scrollbar, .try .onl-list::-webkit-scrollbar, .try .stu-l::-webkit-scrollbar { display: none; }
.try .stu-l.suite { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); } .try .stu-l .so { flex: none; } .try .stu-l .so b, .try .stu.enl .so b { max-width: 110px; }
.xlk { color: var(--g); font-weight: 700; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; overflow-wrap: anywhere; } .xlk:hover { color: #fff; }
@media (max-width: 1120px) { .bkp .top .wrap { padding-left: 54px !important; } .bkp .pf-cr { left: 54px; } }
.ibx:not(.show) { visibility: hidden; transition: transform .28s, visibility 0s .28s; } /* fermée : on ne peut plus y entrer au clavier (la page se décalait) */

/* LES SONS : playlists en petit, tags en texte, liste fine en deux colonnes (Matt 25 déc) */
.soh { font: 600 14px/1 Archivo; color: #e6e6ea; margin: 0 0 10px; }
.rpl { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; margin-bottom: 22px; }
.rpl button { position: relative; aspect-ratio: 1; border: 0; padding: 0; border-radius: 10px; overflow: hidden; background: #151518; color: #fff; cursor: pointer; text-align: left; }
.rpl img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 0; }
.rpl button::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 35%, rgba(0,0,0,.9) 84%); }
.rpl i { position: absolute; z-index: 1; right: 8px; top: 8px; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; color: #000; font: 9px Archivo; transition: transform .15s; } .rpl button:hover i { transform: scale(1.15); }
.rpl span { position: absolute; z-index: 1; left: 10px; right: 10px; bottom: 9px; } .rpl b { display: block; font: 600 13px/1.2 Archivo; } .rpl small { font: 500 10.5px/1.3 Archivo; color: #b5b5bd; }
.mpl { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 20px; margin-bottom: 24px; min-height: 24px; }
.mpl button, .sof button, .som button, .pvb, .pvd { background: none; border: 0; padding: 4px 0; color: #a5a5ae; font: 500 12.5px Archivo; cursor: pointer; } .mpl button { color: #e6e6ea; } .mpl .mpa { color: #a5a5ae; }
.mpl button:hover, .sof button:hover, .som button:hover, .pvb:hover, .pvd:hover { color: var(--g); } .mpl small, .som small { font: 500 10.5px Archivo; color: #6d6d76; margin-left: 5px; }
.mpl form { display: flex; gap: 10px; } .mpl input, .sof input { background: none; border: 0; border-bottom: 1px solid #303037; border-radius: 0; color: #fff; font: 500 12.5px Archivo; padding: 4px 0; outline: none; width: 180px; } .mpl input:focus, .sof input:focus { border-color: var(--g); } .mpl form button { color: var(--g); }
.sof { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 24px; margin-bottom: 6px; } .sof #soF { display: flex; flex-wrap: wrap; gap: 4px 22px; } .sof .on { color: #fff; } .sof i { font-style: normal; font-size: 10px; } .sof .on i { color: var(--g); font-size: 12.5px; } .sof > small { margin-left: auto; font: 500 11.5px Archivo; color: #6d6d76; }
.som { display: flex; flex-wrap: wrap; gap: 2px 18px; } .som:not(:empty) { margin-bottom: 10px; } .som button { font-size: 12px; }
.srs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 28px; } .srs.one { grid-template-columns: minmax(0, 1fr); align-content: start; }
.sr { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto auto auto; align-items: center; gap: 12px; padding: 5px 8px; border-radius: 8px; } .sr:hover { background: #131316; }
.sr button { background: none !important; border: 0 !important; box-shadow: none; border-radius: 0; padding: 6px 0; min-width: 0; height: auto; color: #85858e; font: 500 11.5px Archivo; cursor: pointer; white-space: nowrap; } .sr button:hover { color: #fff; } .sr .rxb.on { color: var(--or); } .sr .sp { font-size: 17px; line-height: 1; padding: 4px 6px; }
.sr .si { position: relative; width: 40px; height: 40px; padding: 0; } .sr .si img { width: 40px; height: 40px; object-fit: cover; display: block; border-radius: 6px; } .sr .si::after { content: "▶"; position: absolute; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.55); border-radius: 6px; color: #fff; font-size: 12px; opacity: 0; } .sr:hover .si::after { opacity: 1; }
.sr .st b { display: block; font: 600 13px/1.25 Archivo; color: #f2f2f5; cursor: pointer; } .sr .st small { display: block; font: 500 11.5px/1.35 Archivo; color: #85858e; } .sr .st b, .sr .st small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sr [data-prof] { cursor: pointer; } .sr [data-prof]:hover { color: #fff; text-decoration: underline; }
.so0 { font: 500 12.5px Archivo; color: #85858e; margin: 10px 0 20px; }
.pvb { margin-bottom: 12px; } .pv { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 28px; } .pvh img { width: 210px; height: 210px; object-fit: cover; border-radius: 12px; display: block; margin-bottom: 12px; } .pvh h3 { font: 600 18px/1.2 Archivo; margin: 0 0 4px; color: #fff; overflow-wrap: anywhere; } .pvh p { font: 500 12px/1.45 Archivo; color: #85858e; margin: 0 0 12px; } .pvp { background: var(--g); color: #000; border: 0; border-radius: 999px; padding: 9px 18px; font: 700 12.5px Archivo; cursor: pointer; } .pvd { display: block; margin-top: 12px; font-size: 11.5px; }
@media (max-width: 760px) { .rpl { grid-template-columns: repeat(3, minmax(0, 1fr)); } .srs, .pv { grid-template-columns: minmax(0, 1fr); } .pv { gap: 14px; } .pvh { display: flex; gap: 14px; align-items: center; } .pvh img { width: 110px; height: 110px; margin: 0; } .sof input { width: 100%; } .sr { padding: 5px 0; } }
#sgMore { background: none; border: 0; box-shadow: none; padding: 6px 0; color: #a5a5ae; font: 500 12.5px Archivo; text-transform: none; } #sgMore:hover { color: var(--g); }

/* mes playlists : une pochette (celle du premier son), plus petite que celles de la Room (Matt 25 déc) */
.mpl { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px 12px; }
.mpl > button { display: flex; align-items: center; gap: 10px; padding: 0 !important; min-width: 0; text-align: left; background: #131316 !important; border-radius: 8px; overflow: hidden; } .mpl > button:hover { background: #1b1b20 !important; }
.mpl > button img, .mpl > button i { width: 46px; height: 46px; flex: none; object-fit: cover; display: grid; place-items: center; background: #1f1f25; color: #85858e; font: 400 18px Archivo; border-radius: 0; } .mpl .mpa i { color: var(--g); }
.mpl span { min-width: 0; padding-right: 10px; } .mpl b { display: block; font: 600 12.5px/1.25 Archivo; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .mpl .mpa b { font-weight: 500; } .mpl span small { display: block; margin: 1px 0 0; } .mpl form { grid-column: span 2; align-items: center; min-height: 46px; }
@media (max-width: 760px) { .mpl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* carte d'un bord à l'autre (Matt 25 déc : « carte pas en plein écran ») : elle ne s'arrête que pour laisser voir les onglets, et le noir continue jusqu'aux bords */
@media (min-width: 621px) { .wrap > .mapbox { width: min(var(--rw, 100%), max(560px, calc((var(--rh) - 122px) * 1.953))); } }
.wrap > .mapbox.mapbox.mapbox { border-radius: 0 !important; box-shadow: 0 0 0 100vmax #000; clip-path: inset(0 -100vmax); }
.chat-h .bkp-p { display: inline-flex; align-items: center; gap: 6px; flex: none; height: 34px; padding: 0 14px 0 11px; border-radius: 999px; background: var(--g); color: #000; font: 800 13px Archivo; } .chat-h .bkp-p:hover { background: #fff; }
.pvb { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 18px 0 14px; margin-bottom: 18px; border-radius: 999px; background: var(--g); color: #000; font: 800 13.5px Archivo; } .pvb:hover { background: #fff; color: #000; }
.pvd { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 14px; border: 1px solid #34343c; border-radius: 999px; color: #d6d6dc; font: 600 12.5px Archivo; } .pvd:hover { border-color: #ff4b57; color: #ff4b57; } .pvd.sure { background: #e5182a; border-color: #e5182a; color: #fff; } .pvq { display: flex; flex-wrap: wrap; gap: 0 8px; }
.mpc { display: flex; align-items: center; min-width: 0; background: #131316; border-radius: 8px; overflow: hidden; } .mpc:hover { background: #1b1b20; } .mpc > [data-mp] { flex: 1; display: flex; align-items: center; gap: 10px; min-width: 0; padding: 0; text-align: left; } .mpc img, .mpc i { width: 46px; height: 46px; flex: none; object-fit: cover; display: grid; place-items: center; background: #1f1f25; color: #85858e; font: 400 18px Archivo; border-radius: 0; }
.mpl .mpd { flex: none; width: 36px; height: 46px; padding: 0; display: grid; place-items: center; color: #85858e; } .mpl .mpd:hover { color: #ff4b57; } .mpc.ask { min-height: 46px; padding-left: 12px; } .mpc.ask span { flex: 1; } .mpc.ask button { flex: none; padding: 0 10px; height: 46px; font-weight: 700; } .mpc.ask [data-mpy] { color: #ff4b57; }
.mpl { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); } @media (max-width: 760px) { .mpl { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (max-width: 460px) { .mpl { grid-template-columns: minmax(0, 1fr); } .mpl form { grid-column: auto; } }
.cw small { display: flex; align-items: center; gap: 4px; } .cw small i { font-style: normal; min-width: 0; overflow: hidden; text-overflow: ellipsis; } .cw small u { flex: none; } .vil { font: 500 11.5px Archivo; color: #85858e; margin: 0 6px 0 2px; }
.so .soh2 { display: flex; gap: 4px; max-width: 130px; } .soh2 i { font-style: normal; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .soh2 u { flex: none; text-decoration: none; }
@media (max-width: 540px) { .stu > .modes, .rd .stu > .modes { max-width: 100%; box-sizing: border-box; gap: 0; } .stu > .modes button { padding: 0 6.5px !important; font-size: clamp(11.5px, 3.75vw, 15.5px); letter-spacing: .01em; } .stu > .modes .lvd { width: 6px; height: 6px; margin-right: 4px; } }
.fn { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 5px; box-sizing: border-box; border-radius: 999px; background: var(--g); color: #000; font: 800 11.5px/1 Archivo; font-style: normal; letter-spacing: 0; }
.fo-s button, .fo-p button { position: relative; } .fo-s .fn, .fo-p .fn { position: absolute; top: -7px; right: -5px; box-shadow: 0 0 0 3px #0a0a0c; } .rd .nv { border-color: var(--g) !important; } .nv small { color: #fff !important; }
.modes .fn { margin-left: 6px; } .modes .sel .fn { background: #000; color: var(--g); } @media (max-width: 540px) { .modes .fn { margin-left: 4px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 10px; } }
.nwl { display: flex; align-items: center; gap: 10px; margin: 14px 0 6px; color: var(--g); font: 700 12px Archivo; } .nwl::before, .nwl::after { content: ""; flex: 1; height: 1px; background: var(--g); opacity: .5; }

/* Le clan : nos studs en grand, les nouveaux, le mur des studios (Matt 25 déc 2026) */
.ph > small { color: #8d8d96; font: 500 12.5px Archivo; margin-right: auto; align-self: flex-end; padding-bottom: 3px; } .cln:empty { display: none; }
#cl[hidden], #cl > [hidden], #tlT[hidden] { display: none; } #cl > div { margin-bottom: 28px; } #tlT { margin-top: 6px; }
.sdh { position: relative; height: clamp(240px, 36vw, 460px); border-radius: 14px; overflow: hidden; background: #17171b; } #clP { position: absolute; inset: 0; } .sdh .sdj { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; cursor: pointer; } .sdh::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(0deg, rgba(0,0,0,.88), transparent); pointer-events: none; }
.sdj.in { animation: sdin .9s ease both; } @keyframes sdin { from { opacity: 0; } } .sda { position: absolute; z-index: 2; left: 12px; top: 50%; width: 38px; height: 38px; margin-top: -19px; border: 0; border-radius: 50%; background: rgba(0,0,0,.5); color: #fff; font: 400 24px/34px Archivo; padding: 0; cursor: pointer; } .sda.r { left: auto; right: 12px; } .sda:hover { background: var(--g); color: #000; }
.sdt { position: absolute; left: 18px; top: 16px; background: var(--g); color: #000; border-radius: 99px; padding: 8px 14px; font: 800 12.5px/1 Archivo; text-transform: uppercase; }
.sdi { position: absolute; z-index: 1; left: 20px; right: 20px; bottom: 18px; display: flex; align-items: center; gap: 13px; } .sdi > img { width: 60px; height: 60px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 3px var(--g); cursor: pointer; flex: none; } .sdi > div { min-width: 0; } .sdi b { display: block; font: 800 22px/1.15 Archivo; color: #fff; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sdi small { color: #d0d0d6; font: 500 13px Archivo; }
.sdi p { margin: 0 0 0 auto; display: flex; align-items: center; gap: 9px; flex: none; } .sdi p > button { height: 36px; padding: 0 16px; border-radius: 99px; border: 1px solid #5a5a63; background: rgba(0,0,0,.62); color: #fff; font: 700 13px Archivo; cursor: pointer; white-space: nowrap; } .sdf .flc { height: 36px; padding: 0 13px; border-radius: 99px; border: 1px solid #5a5a63; background: rgba(0,0,0,.62); color: #fff; font: 400 15px/1 Archivo; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; } .sdf .flc b { font: 700 13px/1 Archivo; } .sdf .flc.on, .sdf .flc:hover { border-color: var(--g); } .sdi p > button:hover { border-color: var(--g); } .sdi p > .y { background: var(--g); color: #000; border-color: var(--g); }
.nwr { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 84px) / 8); gap: 12px; overflow-x: auto; padding: 5px 0 8px; } .nw { text-align: center; min-width: 0; } .nw > img { width: min(92px, 82%); aspect-ratio: 1; border-radius: 50%; object-fit: cover; display: block; margin: 0 auto 10px; box-shadow: 0 0 0 2px #0a0a0c, 0 0 0 4px var(--g); cursor: pointer; } .nw b { display: block; font: 700 13.5px/1.3 Archivo; color: #fff; cursor: pointer; } .nw b, .nw small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .nw small { display: block; min-height: 16px; color: #9a9aa3; font: 500 11.5px/1.4 Archivo; }
.nw button { margin-top: 8px; height: 29px; padding: 0 14px; border-radius: 99px; border: 1px solid #4b6a00; background: none; color: var(--g); font: 700 12px Archivo; cursor: pointer; } .nw button:hover:not(:disabled) { background: var(--g); color: #000; } .nw .ok { border-color: transparent; color: #8d8d96; cursor: default; }
#clW nav { display: flex; flex-wrap: wrap; gap: 2px 16px; } #clW nav button, .wfv button, .sdq p button { background: none; border: 0; padding: 4px 0; color: #9a9aa3; font: 600 12.5px Archivo; cursor: pointer; } #clW nav button:hover, #clW nav .on, .wfv button:hover, .wfv .on { color: var(--g); } .wfv { display: flex; flex-wrap: wrap; gap: 2px 16px; margin: -4px 0 12px; } .wfv sup { font-size: 9.5px; color: #6d6d76; }
.sds { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; } .sd { position: relative; aspect-ratio: 3 / 2; border-radius: 11px; overflow: hidden; cursor: pointer; background: #17171b; } .sd > img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s; } .sd:hover > img { transform: scale(1.04); } .sd::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(0deg, rgba(0,0,0,.88), transparent); pointer-events: none; }
.sd > i { position: absolute; z-index: 1; right: 9px; top: 9px; background: var(--g); color: #000; border-radius: 99px; padding: 5px 9px; font: 800 10.5px/1 Archivo; text-transform: uppercase; } .sd > div { position: absolute; z-index: 1; left: 10px; right: 10px; bottom: 9px; display: flex; align-items: center; gap: 8px; } .sd > div img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; flex: none; } .sd span { min-width: 0; } .sd b, .sd small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sd b { font: 700 13px/1.25 Archivo; color: #fff; } .sd small { font: 500 11.5px/1.3 Archivo; color: #c5c5cc; }
.sd em { position: absolute; z-index: 2; left: 8px; top: 8px; display: flex; gap: 5px; opacity: 0; } .sd:hover em, .sd:focus-within em, .sdq .sd em { opacity: 1; } .sd em button { background: rgba(0,0,0,.8); border: 1px solid #55555e; border-radius: 99px; color: #fff; font: 600 10.5px/1 Archivo; padding: 5px 8px; cursor: pointer; } .sd em button:hover { border-color: var(--g); color: var(--g); }
#clW .more { margin-top: 14px; } .sd0, .sdq p { color: #8d8d96; font: 500 12.5px Archivo; margin: 0 0 10px; } .sdq p button { text-decoration: underline; margin-left: 8px; }
@media (max-width: 900px) { .nwr { grid-auto-columns: 104px; } .sds { grid-template-columns: repeat(3, minmax(0, 1fr)); } } @media (max-width: 640px) { .sds { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; } .sdi { flex-wrap: wrap; gap: 9px 11px; left: 14px; right: 14px; bottom: 13px; } .sdi > img { width: 46px; height: 46px; } .sdi b { font-size: 18px; } .sdi p { margin: 0; width: 100%; } .sdh { height: 300px; } }

/* La balade */ #vyB[hidden] { display: none; } #vyB { margin-bottom: 28px; }
.vy { position: relative; height: clamp(380px, 52vw, 620px); overflow: hidden; border-radius: 4px; background: #101013; } #vyP, .vyb, .vyb > img:first-child { position: absolute; inset: 0; width: 100%; height: 100%; } .vyb > img:first-child { object-fit: cover; } .vyb.cv { background: #101013; } .vyb.cv > img:first-child { opacity: .22; transform: scale(1.15); } .vyc { position: absolute; left: 50%; top: 45%; width: auto; height: 52%; aspect-ratio: 1; object-fit: cover; transform: translate(-50%, -50%); box-shadow: 0 18px 50px rgba(0,0,0,.6); } .vyb.in { animation: sdin .9s ease both; }
.vy::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.72), transparent 24%, transparent 52%, rgba(0,0,0,.92)); pointer-events: none; }
.vyt { position: absolute; z-index: 1; left: 24px; right: 24px; top: 18px; display: flex; align-items: center; gap: 16px; color: #fff; } .vyt span { flex: none; max-width: 38%; } .vyt b, .vyt small { display: block; font: 700 14px/1.3 Archivo; } .vyt small { color: var(--g); } .vyt span:last-child { text-align: right; } .vyt i { flex: 1; height: 0; border-top: 1px dashed rgba(255,255,255,.55); position: relative; font-style: normal; } .vyt em { position: absolute; left: 50%; top: -11px; transform: translateX(-50%); background: #000; border-radius: 99px; padding: 4px 12px; font: 700 12.5px/14px Archivo; white-space: nowrap; }
.vyi { position: absolute; z-index: 1; left: 24px; right: 24px; bottom: 22px; display: flex; align-items: flex-end; gap: 18px; } #vyG { flex: none; width: 74px; height: 74px; border: 0; border-radius: 50%; background: var(--g); color: #000; font-size: 24px; cursor: pointer; } #vyI { min-width: 0; flex: 1; } #vyI h3 { margin: 0 0 8px; font: 800 clamp(22px, 3vw, 36px)/1.1 Archivo; color: #fff; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; } #vyG[hidden] { display: none; } #vyI p { margin: 0; color: #fff; font: 600 15px Archivo; display: flex; align-items: center; gap: 9px; cursor: pointer; } #vyI p img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; } #vyI p b { font: 700 15px Archivo; color: #fff; } #vyI p small { font: 500 12.5px Archivo; color: #c5c5cc; }
.vys { display: flex; gap: 8px; margin-bottom: 10px; } .vys:empty { display: none; } .vys span { height: 26px; padding: 0 12px; border-radius: 99px; font: 800 12px/26px Archivo; } .vys .on { background: var(--g); color: #000; } .vys .on::before { content: "● "; font-size: 9px; vertical-align: 1px; } .vys .co { border: 1px solid var(--g); color: var(--g); line-height: 24px; background: rgba(0,0,0,.5); } #vyI h3 { cursor: pointer; } #vyI ul { list-style: none; margin: 9px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font: 600 13px Archivo; color: #c5c5cc; } #vyI li.eq { color: #fff; } #vyI li.on { color: var(--g); } #vyI li.on::before { content: "● "; font-size: 9px; vertical-align: 1px; } .vyo { font: 700 13px/36px Archivo; color: var(--g); padding: 0 6px; } #vyA > .y { background: var(--g) !important; color: #000 !important; border-color: var(--g) !important; } .vyk { display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow: auto; } .vyk button { text-align: left; height: 34px; padding: 0 14px; border-radius: 99px; border: 1px solid #5a5a63; background: rgba(0,0,0,.8); color: #fff; font: 600 13px Archivo; cursor: pointer; } .vyk button:hover { border-color: var(--g); }
#vyA { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; flex: 0 1 auto; max-width: 46%; } #vyA > button { height: 36px; padding: 0 15px; border-radius: 99px; border: 1px solid #5a5a63; background: rgba(0,0,0,.62); color: #fff; font: 700 13px Archivo; cursor: pointer; } #vyA > button:hover { border-color: var(--g); } #pages.vyn:not(.tgo) #tg { display: none; } #pages.vyn #pgs, #pages.vyn #pgMore { display: none !important; }
@media (max-width: 760px) { .vyi { flex-wrap: wrap; gap: 12px; } #vyG { width: 58px; height: 58px; } #vyA { max-width: 100%; width: 100%; justify-content: flex-start; } #vyI { flex: 1 1 60%; } .vyt { left: 14px; right: 14px; gap: 10px; } .vyi { left: 14px; right: 14px; bottom: 14px; } }

/* la carte : les dispos collab, et leur bulle */
.cw.di img { box-shadow: 0 0 0 1px #000, 0 0 0 2px #8d8d96; } .cw.di:hover img { box-shadow: 0 0 0 1px #000, 0 0 0 3px var(--g); } .pk-c { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 12px 0; font: 600 12.5px Archivo; color: #fff; } .pk-c .on { color: var(--g); } .pk-c .on::before { content: "● "; font-size: 9px; vertical-align: 1px; }
.pk2 .pf-name { margin-top: 12px; } .peek:has(.pk2) .pk-b { height: 150px; } .pk2 { padding-bottom: 24px; }
.pk-w { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-top: 8px; font: 700 15px Archivo; color: #fff; } .pk-w b { font-weight: 700; } .pk-w u { text-decoration: none; color: var(--g); font-variant-numeric: tabular-nums; }
.pk2 .pk-c { margin: 6px 0 0; }
.pk-pl { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; margin-top: 16px; padding: 0; border: 0; background: none; color: #c5c5cc; font: 500 12px/1.35 Archivo; text-align: left; cursor: pointer; } .pk-pl img { flex: none; width: 64px; height: 64px; border-radius: 10px; object-fit: cover; } .pk-pl i { position: absolute; left: 16px; top: 50%; margin-top: -16px; width: 32px; height: 32px; border-radius: 50%; background: var(--g); color: #000; display: grid; place-items: center; font-style: normal; font-size: 12px; } .pk-pl > span { min-width: 0; } .pk-pl span b { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; color: #fff; font: 700 14.5px/1.3 Archivo; } .pk-pl em { font-style: normal; color: #85858e; }
.pk2 h5 { margin: 16px 0 7px; font-size: 20px; } .pk2 .pk-i small { display: block; margin-top: 4px; font: 500 11px/1.2 Archivo; color: #c5c5cc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pk-n { display: flex; flex-wrap: wrap; gap: 4px 16px; } .pk-n button { padding: 4px 0; border: 0; background: none; color: #fff; font: 600 13px Archivo; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; } .pk-n button:hover { color: var(--g); }
.pk-go2 { display: block; margin: 12px auto 0; border: 0; background: none; color: #9a9aa3; font: 600 12.5px Archivo; cursor: pointer; } .pk-go2:hover { color: #fff; }

/* les têtes qui défilent */
#dfl { margin: 4px -24px 0; } #dfl[hidden], #flux[hidden] { display: none; } #dfl p { display: flex; gap: 10px; align-items: baseline; margin: 0 24px 7px; font: 700 13px Archivo; color: #fff; } #dfl p span { font-weight: 500; color: #85858e; }
.rsp { flex: none; display: block; }
.vr { display: flex; gap: 14px; overflow-x: auto; scrollbar-width: none; padding: 0 0 4px; } .vr::-webkit-scrollbar { display: none; }
.vc { position: relative; flex: none; width: 286px; height: 176px; padding: 0; border: 0; border-radius: 14px; overflow: hidden; background: #1a1a1f; color: #fff; text-align: left; cursor: pointer; } .vc .vb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .5s; } .vc:hover .vb { transform: scale(1.05); } .vc.mo .vb { object-fit: cover; opacity: .75; }
.vt { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: flex-end; gap: 10px; padding: 46px 12px 11px; background: linear-gradient(transparent, rgba(0,0,0,.72) 42%, rgba(0,0,0,.92)); } .rd .vt img { flex: none; width: 50px; height: 50px; border-radius: 9px !important; object-fit: cover; background: #1a1a1f; } .vt > span { min-width: 0; } .vt b, .vt i, .vt small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; } .vt b { font: 800 17px/1.2 Archivo; } .vt i { font: 600 13.5px/1.35 Archivo; } .vt small { font: 500 12.5px/1.35 Archivo; color: #c9c9d1; }
.vc em { position: absolute; right: 9px; top: 9px; padding: 4px 9px; border-radius: 99px; background: #fff; color: #000; font: 700 11.5px/1.2 Archivo; }
@media (max-height: 700px), (max-width: 900px) { .vc { width: 226px; height: 132px; } .rd .vt img { width: 40px; height: 40px; } .vt { padding: 34px 10px 8px; } .vt b { font-size: 15px; } .vt i { font-size: 12.5px; } .vt small { font-size: 12px; } }
@media (min-width: 1500px) and (min-height: 900px) { .vc { width: 340px; height: 212px; } }
@media (min-width: 621px) { .wrap.h-dfl > .mapbox { width: min(var(--rw, 100%), max(var(--vm, 480px), calc((var(--rh) - var(--vh, 372px)) * 1.953))); } }
.room.h-dfl { padding-bottom: 0; }
.pk2 .pk-w { display: block; } .pk2 .pk-w b { font-size: 19px; line-height: 1.25; } .pk2 .pk-s { margin: 5px 0 0; font: 600 16px/1.35 Archivo; color: #dcdce2; } .pk2 .pk-s u { text-decoration: none; } .pk2 .pk-s.now { color: #c6ff00; font-weight: 800; } .pk2 .pk-s.now i { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: #c6ff00; margin-right: 7px; }
.pk2 .pk-c { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; } .pk2 .pk-c .pk-s { margin: 0; } .cw small.s2 { color: #c6ff00; }
.soh3 { display: block !important; line-height: 1.3 !important; color: #cfcfd6 !important; } .soh3 i { display: block; font-style: normal; white-space: nowrap; } .soh3 u { text-decoration: none; }
/* la fiche qui se suffit */
.peek:has(.pk2) .pk-b { height: 120px; } .pk2 { padding-bottom: 0; } .pk2 .pf-name { margin-top: 8px; } .pk2 .pk-w { margin-top: 5px; } .pk2 .pk-s { margin-top: 3px; font-size: 15px; } .pk2 .pk-s.job { margin-top: 10px; } .pk2 .pk-s.job b { display: block; color: #fff; } .pk2 .pk-s.job span { display: block; color: var(--a); } .pk2 .pk-s.co { color: #fff; } .pk2 .pk-s.co::before { content: "● "; color: #c6ff00; font-size: 10px; vertical-align: 1px; }
.pk-q { margin-top: 8px; font: 500 13.5px/1.4 Archivo; color: #b9b9c2; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; } .pk2 h5 { margin: 13px 0 6px; font-size: 18px; }
.pk2 .pk-i small { margin-top: 3px; } .pk-so button { padding: 0; border: 0; background: none; text-align: left; cursor: pointer; min-width: 0; } .pk-so span { position: relative; display: block; } .pk-so i { position: absolute; left: 50%; top: 50%; margin: -13px 0 0 -13px; width: 26px; height: 26px; border-radius: 50%; background: var(--g); color: #000; display: grid; place-items: center; font: 10px Archivo; } .pk-so small.crd { color: #85858e; margin-top: 0; } .pk2 .pk-n { margin-top: 10px; }
.pk-ft { position: sticky; bottom: 0; z-index: 2; margin: 10px -4px 0; padding: 8px 4px 10px; background: #0f0f12; } .pk-ft .pk-a { margin: 0; } .pk-ft .pk-go2 { margin-top: 8px; }
.pk-so.li { display: flex; flex-direction: column; gap: 7px; } .pk-so.li button { display: grid; grid-template-columns: 46px minmax(0, 1fr); column-gap: 10px; align-content: center; } .pk-so.li button > span { grid-row: 1 / 3; } .pk-so.li button > small:not(.crd) { font: 700 13px/1.3 Archivo; color: #fff; align-self: end; } .pk-so.li button > small.crd { white-space: normal; font-size: 11.5px; line-height: 1.25; align-self: start; } .pk-so.li button > small:only-of-type { grid-row: 1 / 3; align-self: center; }
.pk-so:not(.li) .crd { display: none; }
.pk2 .pk-s.job { margin-top: 7px; } .pk2 .pk-w b { font-size: 17px; } .pk2 .pk-s { font-size: 14.5px; line-height: 1.3; } .pk-q { -webkit-line-clamp: 2; margin-top: 6px; font-size: 13px; } .pk2 h5 { margin: 10px 0 5px; font-size: 17px; }
.pk2 .pk-i { grid-template-columns: repeat(auto-fill, minmax(54px, 1fr)); } .pk2 .pk-i:not(.li) { grid-template-columns: repeat(4, 56px); justify-content: space-between; } .pk-so.li button { grid-template-columns: 40px minmax(0, 1fr); } .pk2 .pk-n { margin-top: 7px; } .pk-ft { margin-top: 6px; padding: 6px 4px 8px; } .pk-ft .pk-go2 { margin-top: 6px; }
.pk2 .pk-s.lp { display: flex; align-items: center; gap: 8px; margin-top: 6px; } .pk-s.lp img { width: 26px; height: 26px; border-radius: 7px; object-fit: cover; } .pk-so.li img { width: 40px; height: 40px; aspect-ratio: 1; }
/* le tri, posé en bas de la carte */
.mf { position: relative; z-index: 12; display: flex; justify-content: center; height: 0; } .mf[hidden] { display: none; } .mf-b { position: absolute; bottom: 10px; display: flex; gap: 7px; white-space: nowrap; }
.mf button { height: 36px; padding: 0 15px; border: 1px solid #5a5a64; border-radius: 999px; background: rgba(12,12,15,.94); color: #fff; font: 700 13px Archivo; cursor: pointer; } .mf button:hover, .mf button.op { border-color: #fff; } .mf button.on { background: var(--g); border-color: var(--g); color: #000; } .mf button i { font-style: normal; opacity: .7; margin-left: 3px; } .mf button.z { border-color: transparent; background: rgba(12,12,15,.7); color: #c5c5cc; font-weight: 600; }
.mf-p { position: absolute; bottom: 54px; width: min(640px, calc(100% - 24px)); box-sizing: border-box; max-height: 300px; overflow-y: auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; padding: 14px; background: #101013; border: 1px solid #45454e; border-radius: 18px; box-shadow: 0 14px 50px #000; } .mf-p sup { font-size: 10px; margin-left: 5px; opacity: .6; vertical-align: 3px; }
.dfw { display: flex; flex-wrap: wrap; gap: 8px; padding: 3px 24px 10px; } .dfw button { padding: 0; border: 0; background: none; cursor: pointer; } .dfw img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; display: block; background: #1a1a1f; } .dfw button:hover img { box-shadow: 0 0 0 2px #fff; }
@media (max-width: 760px) { .mf { height: auto; margin: 8px 0 0; } .mf-b { position: static; flex-wrap: wrap; justify-content: center; gap: 6px; } .mf button { height: 34px; padding: 0 12px; font-size: 12.5px; } .mf-p { bottom: auto; top: calc(100% + 8px); } }
/* deux couleurs sur la carte : vert = il prod en ce moment, blanc = ceux qu'on a triés */
.mapbox.many .cw.di img { box-shadow: 0 0 0 1px #000, 0 0 0 3px #fff; } .mapbox.many .cw.di:hover img { box-shadow: 0 0 0 1px #000, 0 0 0 4px var(--g); } .mapbox.many .cw.moi img { box-shadow: 0 0 0 1px #000, 0 0 0 2px #77777f; } .mapbox.many .cw.moi b { color: #b5b5bd; }
.mapbox.many .wm-lb { background: #fff; box-shadow: 0 0 0 2px #000; border-radius: 999px; } .mapbox.many .wm-lb b, .mapbox.many .wm-lb em, .mapbox.many[data-tone=on] .wm-lb em { color: #000; } .mapbox.many .wm-lb:hover, .mapbox.many .wm-lb.on { background: var(--g); }
.mapbox.many .wm-pt { opacity: .18; }
.mf-l { position: absolute; left: 20px; bottom: 14px; display: flex; flex-direction: column; gap: 5px; font: 700 12px Archivo; color: #fff; } .mf-l span::before { content: ""; display: inline-block; width: 9px; height: 9px; margin-right: 8px; border-radius: 50%; background: #fff; } .mf-l .g { color: var(--g); } .mf-l .g::before { background: var(--g); }
@media (max-width: 1000px) { .mf-l { left: 14px; max-width: 130px; } } @media (max-width: 760px) { .mf { flex-direction: column; align-items: center; gap: 8px; } .mf-l { position: static; flex-direction: row; gap: 16px; max-width: none; } }
.mapbox:has(.drawer.open) + .mf { visibility: hidden; }
/* zoom */
.zm { position: absolute; right: 12px; bottom: 12px; z-index: 10; display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; border: 1px solid #5a5a64; } .zm[hidden] { display: none; } .zm button { width: 38px; height: 38px; border: 0; background: rgba(12,12,15,.94); color: #fff; font: 700 20px/1 Archivo; cursor: pointer; } .zm button + button { border-top: 1px solid #33333a; } .zm button:hover:not(:disabled) { background: #fff; color: #000; } .zm button:disabled { color: #55555d; cursor: default; }
.mapbox:has(#zm:not([hidden])) { touch-action: pan-y; user-select: none; -webkit-user-select: none; } .mapbox.zoo.zoo { touch-action: none; cursor: grab; } .mapbox.drag, .mapbox.drag * { cursor: grabbing !important; } .mapbox.zoo > .clt, .mapbox.zoo > .live, .mapbox.zoo #leads { opacity: 0; } .mapbox.many .cw > b { font-size: 11px; }
/* la plongée dans un pays */
#cin { position: absolute; left: 0; top: 0; width: 100%; height: 100%; z-index: 0; background: var(--map) center / 100% 100% no-repeat; transform-origin: 0 0; } #cin[hidden], .mf-l[hidden] { display: none; }
.mapbox.cine { background-image: none !important; pointer-events: none; } .mapbox.cine #mlayer, .mapbox.cine #leads, .mapbox.cine .live, .mapbox.cine .clt, .mapbox.cine .zm { opacity: 0; transition: opacity .18s; } .mapbox.cine::after { opacity: 0; } .mapbox.cine + .mf { visibility: hidden; }
.mapbox.land .cw, .mapbox.land .wm-lb { animation: land .5s cubic-bezier(.2,1.5,.4,1) backwards; } .mapbox.land .cw:nth-of-type(3n) { animation-delay: .1s; } .mapbox.land .cw:nth-of-type(3n+1) { animation-delay: .22s; } @keyframes land { from { opacity: 0; transform: scale(.2); } }
.mf button.z { border-color: #fff; background: #000; color: #fff; font-weight: 700; } .mf button.z:hover { background: #fff; color: #000; }
@media (max-height: 700px), (max-width: 900px) { .rd { --vh: 326px; } } @media (min-width: 1500px) and (min-height: 900px) { .rd { --vh: 408px; } }
@media (max-width: 900px) and (max-height: 760px) { .rd { --vh: 392px; --vm: 390px; } .rd .vc { width: 200px; height: 112px; } .rd .vt { padding: 26px 9px 7px; } }

/* RETOURS DE MATT (26 déc) */
/* onglets à gauche, tri à droite, sur la même ligne */
.stu, .rd .stu, .stu.enl { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; height: auto; min-height: 58px; margin: 0; padding: 8px 0; text-align: left; }
.stu > .modes, .rd .stu > .modes { position: static; transform: none; margin: 0; width: auto; }
.stu > .mf { position: relative; display: block; height: auto; margin: 0; } .stu > .mf[hidden] { display: none; } .mf-b { position: static; flex-wrap: wrap; justify-content: flex-start; } .mf button { height: 42px; background: #000; } .mf-p button { height: 36px; background: #17171b; } .mf-p { bottom: calc(100% + 10px); top: auto; right: 0; width: min(560px, calc(100vw - 40px)); justify-content: flex-start; }
.mapbox:has(.drawer.open) + .mf, .mapbox.cine + .mf { visibility: visible; }
@media (max-width: 760px) { .stu { justify-content: center; } .mf-b { justify-content: center; } .mf button { height: 34px; } .mf-p { position: fixed; left: 20px; right: 20px; bottom: 20px; top: auto; width: auto; z-index: 40; max-height: 50vh; } }
/* la carte triée garde le style de la première : points rouges, étiquettes sombres, et les têtes */
.mapbox.many .wm-lb, .mapbox.many .wm-lb.on { background: rgba(0,0,0,.82); box-shadow: 0 0 0 1px rgba(255,30,45,.42); border-radius: 3px; } .mapbox.many .wm-lb b, .mapbox.many[data-tone=on] .wm-lb b { color: #fff; } .mapbox.many .wm-lb em, .mapbox.many[data-tone=on] .wm-lb em { color: #ffc2c6; } .mapbox.many .wm-lb:hover { background: #000; box-shadow: 0 0 0 1px #ff3b4a; } .mapbox.many .wm-lb.on { box-shadow: 0 0 0 1px var(--g); }
.mapbox.many.tri .wm-pt { opacity: 1; } .mapbox.many.tri .wm-pt.off { opacity: .15; }
/* ceux qui prodent, avec leur plugin */
.onl2[hidden], .rd .onl2[hidden] { display: none !important; } .onl2, .rd .onl2 { display: flex; justify-content: flex-start; gap: 14px; margin: 0 -24px; padding: 2px 24px 6px; overflow-x: auto; } .onl2.suite { -webkit-mask-image: none !important; }
.rd .so.vc { display: block; opacity: 1; width: 286px; height: 176px; } .so.vc > .vb { width: 100%; height: 100%; margin: 0; border-radius: 0 !important; object-fit: cover; object-position: 50% 0; box-shadow: none !important; } .so.vc .vt img { margin: 0; border-radius: 50% !important; } .so.vc .vt b { max-width: none !important; font: 800 17px/1.2 Archivo; } .so.vc .vt i { color: #fff; } .so.vc .vt u { text-decoration: none; } .so.vc .vt small { font: 700 12px/1.35 Archivo; letter-spacing: -.01em; color: #c6ff00; } .so.vc.lk { box-shadow: 0 0 0 2px var(--g); } .so.vc .vt { padding-top: 60px; }
.onl2 .ov { margin: 30px auto; font: 600 16px/1.4 Archivo; color: #cfcfd6; text-align: center; }
@media (max-height: 700px), (max-width: 900px) { .rd .so.vc { width: 226px; height: 132px; } .so.vc .vt b { font-size: 15px; } .so.vc .vt { padding-top: 40px; } } @media (min-width: 1500px) and (min-height: 900px) { .rd .so.vc { width: 340px; height: 212px; } } @media (max-width: 900px) and (max-height: 760px) { .rd .so.vc { width: 200px; height: 112px; } }
/* plus de gros titres ni de lignes rouges */
.ph { border-bottom: 0; padding-bottom: 0; } .ph h2 { font-size: 21px; } .t-pages #pgT, .t-sons #ecouter > .ph, .t-forums #parler > .ph h2 { display: none; }
.t-forums #parler > .ph { justify-content: flex-end; }
/* la carte prend toute la place, sauf dans le direct où les gens sont juste dessous */
@media (min-width: 621px) { .room:not([data-tab=live]) .wrap.h-dfl > .mapbox, .room.wrap:not([data-tab=live]).h-dfl > .mapbox { width: min(var(--rw, 100%), max(560px, calc((var(--rh) - 122px) * 1.953))); } .wrap.h-onl > .mapbox { width: min(var(--rw, 100%), max(var(--vm, 480px), calc((var(--rh) - var(--vh, 372px)) * 1.953))); } }
.room[data-tab=live] { padding-bottom: 0; } .rd { --vh: 344px; } @media (max-height: 700px), (max-width: 900px) { .rd { --vh: 300px; } } @media (min-width: 1500px) and (min-height: 900px) { .rd { --vh: 380px; } } .room.h-dfl[data-tab=pages] { padding-bottom: 40px; }
/* la fiche : sa tête à gauche, son heure et sa ville en face */
.pk-hd { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; } .pk-hr { min-width: 0; text-align: right; } .pk-hr em { display: block; margin-top: 3px; font: 600 14px/1.2 Archivo; color: #fff; } .pk-hr strong { display: inline-block; font: 400 34px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .02em; vertical-align: -5px; color: var(--a); } .pk-hr span { display: block; margin-top: 2px; font: 600 14px/1.3 Archivo; color: #dcdce2; }
.pk-np { position: relative; height: 104px; margin-top: 12px; border-radius: 14px; overflow: hidden; background: #1a1a1f; } .pk-np img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; display: block; } .pk-np p { position: absolute; left: 0; right: 0; bottom: 0; margin: 0; padding: 26px 12px 9px; background: linear-gradient(transparent, rgba(0,0,0,.9) 60%); font: 800 14px/1.25 Archivo; color: #c6ff00; } .pk-np p i { display: inline-block; width: 9px; height: 9px; margin-right: 7px; border-radius: 50%; background: #c6ff00; } .pk-np:not(:has(img)) { height: 46px; } 
.pk-2 { display: flex; justify-content: space-between; gap: 16px; margin-top: 14px; } .pk-2 p { margin: 0; min-width: 0; } .pk-2 b { display: block; font: 800 16px/1.3 Archivo; color: #fff; } .pk-2 span { display: block; font: 600 14px/1.4 Archivo; color: #b9b9c2; } .pk-2 .s { flex: 0 1 58%; display: flex; flex-wrap: wrap; justify-content: flex-end; align-content: flex-start; gap: 5px; } .pk-2 .s:first-child { flex: 1; justify-content: flex-start; } .pk-2 .s i { padding: 4px 9px; border: 1px solid var(--a); border-radius: 99px; font: 600 12.5px/1.2 Archivo; color: #fff; }
.pk2 .pk-s.co { margin-top: 12px; } .pk2 .pk-q { margin-top: 12px; font-size: 14px; -webkit-line-clamp: 3; } .pk2 h5 { margin-top: 16px; }
@media (max-width: 900px) { .so.vc .vt small { white-space: normal; line-height: 1.2; } }
#soTop > .soh:first-child { margin-top: 10px; }
.so.vc .vt i.lb { font-weight: 500; color: #dcdce2; } .ch-n small.lb { display: block; color: #a2a2ab; } .ch-n u { text-decoration: none; }
.pk-hr { text-shadow: 0 1px 4px #000, 0 0 12px #000; } [data-s] { font-variant-numeric: tabular-nums; white-space: nowrap; }
/* onglet Forums : les forums, puis le Général en fil, et rien d'autre (Matt 26 déc) */
#flux.t-forums > #murs, #flux.t-forums > #pages, #flux.t-forums > #ecouter { display: none; }
#foS { grid-template-columns: repeat(4, 1fr); } @media (max-width: 800px) { #foS { grid-template-columns: repeat(2, 1fr); } }
#fil { max-width: 720px; margin: 34px auto 0; } #fil h3 { margin: 0 0 12px; font: 400 26px/1 "Bebas Neue", Anton, sans-serif; letter-spacing: .03em; color: #fff; }
#fil .chat-in { align-items: center; gap: 8px; margin: 0; } #fil .chat-in > img { width: 44px; height: 44px; flex: none; border-radius: 50%; object-fit: cover; } #fil .chat-in input { height: 44px; box-sizing: border-box; background: #17171b; border: 1px solid #45454d; font: 500 15px Archivo; } #fil .chat-in input:focus { border-color: var(--g); outline: none; } #fil .chat-in button { height: 44px; min-width: 44px; } #fil .gfp { border-radius: 16px; }
#filL { margin-top: 18px; } #fil article { display: flex; gap: 13px; padding: 16px 0; border-top: 1px solid #232328; } #fil article > img { width: 48px; height: 48px; flex: none; border-radius: 50%; object-fit: cover; cursor: pointer; background: #222; } #fil article > div { position: relative; flex: 1; min-width: 0; }
#fil article p { margin: 3px 0 0; font: 500 15.5px/1.45 Archivo; color: #ececf0; overflow-wrap: anywhere; } #fil article .h { margin: 0; line-height: 1.3; } #fil .h b { font-weight: 800; color: #fff; cursor: pointer; } #fil .h b:hover { color: var(--g); } #fil .h small { margin-left: 8px; font: 500 12.5px Archivo; color: #8d8d96; } #fil .gif { display: block; max-width: min(260px, 100%); margin-top: 7px; border-radius: 12px; }
#fil nav { display: flex; align-items: center; gap: 14px; margin-top: 9px; } #fil .lm, #fil [data-lm]:hover > nav > .lm { position: static; opacity: 1; } #fil .rp { margin: 0 !important; padding: 4px 0; background: none; border: 0; color: #a2a2ab; font: 600 13px Archivo; cursor: pointer; } #fil .rp:hover { color: #fff; } #fil .dl { opacity: 0; } #fil article:hover .dl, #fil .dl:focus-visible, #fil .dl.sure { opacity: 1; } #filM { display: block; margin: 8px auto 0; } #filM[hidden] { display: none; }
/* les réseaux en logos ; les pochettes de la fiche bien alignées */
.pk-n { gap: 8px; } .pk2 .pk-n { margin-top: 14px; } .pf-soc { gap: 8px; } button.nt { display: grid; place-items: center; width: 42px; height: 42px; padding: 0 !important; border: 1px solid #3a3a42 !important; border-radius: 50% !important; background: #17171b !important; color: #fff !important; cursor: pointer; } button.nt:hover { border-color: #fff !important; } .nt svg { width: 21px; height: 21px; display: block; }
.peek .pk-so:not(.li) .crd { display: none !important; } .pk2 .pk-i:not(.li) { align-items: start; }
.pk-hr { padding: 8px 12px 7px; border-radius: 14px; background: rgba(8,8,10,.82); text-shadow: none; }
/* la page Clan : la carte, puis un seul mur */
#flux.t-pages > #ecouter, #flux.t-pages > #murs, #flux.t-pages > #parler, #clH, #clW, #tlT, .tgl, #tg, #pgs, #pgMore, #vyB { display: none !important; }
.t-pages #pages > .ph { margin: 6px 0 12px; } .t-pages .ph > small.cln { align-self: center; padding: 0; font: 500 14px Archivo; color: #a2a2ab; } .cln b { font-weight: 800; color: #fff; } .cln button { margin-left: 10px; padding: 5px 11px; border: 1px solid #5a5a64; border-radius: 99px; background: none; color: #fff; font: 700 12.5px Archivo; cursor: pointer; }
.cgs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-flow: dense; gap: 12px; } .cg { position: relative; aspect-ratio: 16 / 10.5; border-radius: 14px; overflow: hidden; background: #1a1a1f; color: #fff; cursor: pointer; } .cg.xl { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; }
.cg .vb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .5s; } .cg:hover .vb { transform: scale(1.04); } .cg.mo .vb { opacity: .7; } .cg:focus-visible { outline: 2px solid var(--g); outline-offset: 2px; } .rd .cg .vt img { border-radius: 50% !important; } .cg .vt { pointer-events: none; } .cg.xl .vt b { font-size: 26px; } .cg.xl .vt i { font-size: 16px; } .cg.xl .vt small { font-size: 14px; } .rd .cg.xl .vt img { width: 68px; height: 68px; }
.cg > u { position: absolute; left: 10px; top: 10px; padding: 4px 10px; border-radius: 99px; background: var(--g); color: #000; font: 800 11.5px/1.2 Archivo; text-decoration: none; } .cg .yo, .cg .rt { position: absolute; right: 10px; top: 10px; height: 32px; padding: 0 13px; border: 0; border-radius: 99px; background: rgba(8,8,10,.82); color: #fff; font: 700 12.5px Archivo; cursor: pointer; } .cg .yo:hover:not(:disabled) { background: #fff; color: #000; } .cg .yo.ok { color: var(--g); } .cg .rt { top: 48px; opacity: 0; } .cg:hover .rt, .cg .rt:focus-visible { opacity: 1; }
#clG .more { display: block; margin: 18px auto 0; } #clQ { margin-top: 26px; }
@media (max-width: 900px) { .cgs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 761px) { .stu > .mf .mf-p.dn { bottom: auto; top: calc(100% + 10px); } }
@media (max-width: 900px) { .cg.xl { grid-row: auto; aspect-ratio: 16 / 9; } }
#clN { margin: 0 0 18px; } .nw em { display: block; margin: 2px 0 7px; font: 700 12px Archivo; color: var(--g); } .nw { cursor: pointer; } #clT { display: flex; flex-wrap: wrap; gap: 7px; margin: 0 0 14px; } #clT[hidden] { display: none; } #clT button { height: 36px; padding: 0 14px; border: 1px solid #45454e; border-radius: 99px; background: #17171b; color: #fff; font: 700 13px Archivo; cursor: pointer; } #clT button:hover { background: var(--g); border-color: var(--g); color: #000; } #clT sup { margin-left: 5px; font-size: 10px; opacity: .7; } [data-tag] { cursor: pointer; } .pk-2 [data-tag]:hover { background: var(--a); color: #000; }
/* les barres de défilement : fines et sombres (avec une souris, le Mac met sinon sa grosse barre blanche ; Matt 26 déc : « très moche »).
   Pas de scrollbar-width/color ici : le WebKit des plugins ignorerait ces réglages et la remettrait en blanc. */
::-webkit-scrollbar { width: 9px; height: 9px; background: transparent; } ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; } ::-webkit-scrollbar-button { display: none; } ::-webkit-scrollbar-thumb { background: #34343b; border: 2px solid #0a0a0c; border-radius: 9px; min-height: 40px; } ::-webkit-scrollbar-thumb:hover { background: #5c5c66; } .scr::-webkit-scrollbar, .scr::-webkit-scrollbar-track { background: #0a0a0c; }
@supports not selector(::-webkit-scrollbar) { * { scrollbar-width: thin; scrollbar-color: #34343b transparent; } }
@media (min-width: 621px) { .wrap > .mapbox { max-width: calc(100% + 48px); } }
/* qui a aimé */
.lm .wn { margin: 0 -9px 0 0; padding: 0 9px 0 5px; } .lm .wn:hover { text-decoration: underline; text-underline-offset: 2px; } #fil .wl:empty { display: none; } #fil .wl button { display: flex; align-items: center; padding: 0; border: 0; background: none; color: #dcdce2; font: 600 13.5px/1.3 Archivo; text-align: left; cursor: pointer; } #fil .wl button:hover span { text-decoration: underline; text-underline-offset: 3px; } #fil .wl img { flex: none; width: 24px; height: 24px; margin: 0 0 0 -7px; border: 2px solid #0a0a0c; border-radius: 50% !important; object-fit: cover; box-sizing: content-box; } #fil .wl img:first-child { margin-left: 0; } #fil .wl span { margin-left: 7px; }
.whp { position: absolute; z-index: 95; width: 250px; padding: 12px 6px 6px; box-sizing: border-box; background: #141417; border: 1px solid #45454e; border-radius: 16px; box-shadow: 0 14px 50px #000; color: #fff; } .whp h5 { margin: 0 8px 8px; font: 800 14px Archivo; } .whp > div { max-height: 260px; overflow-y: auto; } .whp button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 8px; border: 0; border-radius: 10px; background: none; color: #fff; text-align: left; cursor: pointer; } .whp button:hover { background: #26262c; } .whp img { flex: none; width: 36px; height: 36px; border-radius: 50% !important; object-fit: cover; } .whp b, .whp small { display: block; font: 700 14px/1.3 Archivo; } .whp small { font: 500 12px/1.3 Archivo; color: #a2a2ab; } .whp p { margin: 6px 8px; font: 500 13px Archivo; color: #a2a2ab; }

/* Le clan : pas de zoom sur la carte (Matt 26 déc) */
.room[data-tab="pages"] #zm { display: none; }
.room[data-tab="pages"] #pages > .ph .pgbar, .room[data-tab="pages"] #pages.nol > .ph { display: none; }

/* LES LUMIÈRES : la carte du clan (Matt 26 déc, « la A avec une légère animation ») */
.mapbox.lum .wm-pt.off { display: none; } .mapbox.lum #leads line { stroke: rgba(255,80,90,.45); }
.mapbox.lum .wm-lb { background: none; box-shadow: none; text-shadow: 0 0 6px #000, 0 0 3px #000, 0 1px 2px #000; } .mapbox.lum .wm-lb:hover em, .mapbox.lum .wm-lb.on em { color: #fff; } .mapbox.lum .wm-lb:hover b, .mapbox.lum .wm-lb.on b { color: var(--g); }
.wm-pt .hz { border-radius: 50%; cursor: pointer; } .mapbox.lum .wm-pt .gl { animation-name: lum; pointer-events: none; will-change: transform, opacity; } .mapbox.lum .wm-pt .co { pointer-events: none; } .mapbox.lum .wm-pt:hover { z-index: 3; } .mapbox.lum .wm-pt:hover .co { box-shadow: 0 0 8px 4px #fff; }
@keyframes lum { 0%, 100% { transform: translate(-50%, -50%) scale(.86); opacity: .72; } 45% { transform: translate(-50%, -50%) scale(1.16); opacity: 1; } 62% { transform: translate(-50%, -50%) scale(1.04); opacity: .86; } }
@media (prefers-reduced-motion: reduce) { .mapbox.lum .wm-pt .gl { animation: none; } }
#mTip { position: absolute; z-index: 9; pointer-events: none; padding: 7px 12px; border: 1px solid #ff3b4a; border-radius: 7px; background: rgba(0,0,0,.9); color: #ffc2c6; font: 400 16px/1.1 "Bebas Neue"; letter-spacing: .02em; white-space: nowrap; } #mTip[hidden] { display: none; } #mTip b { font-weight: 400; font-size: 21px; color: #fff; margin: 0 3px 0 4px; }
/* une flamme sur chaque photo et chaque petite fiche */
.flz .flc { display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 9px; border-radius: 99px; background: rgba(8,8,10,.86); color: #fff; font: 400 14px/1 Archivo; border: 1px solid transparent; box-sizing: border-box; } .flz .flc[data-fl] { cursor: pointer; } .flz .flc b { font: 700 12px/1 Archivo !important; color: #fff !important; }
.flz .flc[data-fl]:hover, .flz .flc[data-fl]:focus-visible { border-color: #ff7a1a; } .flz .flc.on[data-fl] { border-color: #ff7a1a; } .flz .flc.on b { color: #ff9a4d !important; } .flz .flc.pop { animation: flpop .45s cubic-bezier(.2,1.8,.4,1); } @keyframes flpop { 0% { transform: scale(.7); } 50% { transform: scale(1.35); } 100% { transform: none; } }
.cg > .flz { position: absolute; right: 10px; bottom: 10px; z-index: 2; } .cg .vt { padding-right: 74px; }
.nwp { position: relative; display: block; width: min(92px, 82%); margin: 0 auto 10px; } .nwp > img { width: 100%; aspect-ratio: 1; border-radius: 50%; object-fit: cover; display: block; box-shadow: 0 0 0 2px #0a0a0c, 0 0 0 4px var(--g); } .nwp .flz { position: absolute; right: -8px; bottom: -6px; } .nwp .flc { height: 25px; padding: 0 7px; font-size: 13px; }
.pk2 .pf-av .flz { position: absolute; left: calc(100% - 26px); bottom: -4px; } .pk2 .pf-av .flc { height: 32px; padding: 0 11px; font-size: 16px; } .pk2 .pf-av .flc b { font-size: 14px !important; }
.dgrid .dfi { position: relative; display: block; } .dgrid .flz { position: absolute; right: 3px; bottom: 3px; margin: 0; overflow: visible; } .dgrid .flz .flc { margin: 0; height: 22px; padding: 0 6px; font-size: 11px; gap: 3px; } .dgrid .flz .flc b { font-size: 11px !important; } .dgrid .on .dfi { box-shadow: 0 0 0 2px var(--g); }
/* tous les membres, à choisir par pays, style… */
#clM { margin: 6px 0 30px; } .cmk { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 2px 0 12px; } .cmk button { padding: 4px 0; border: 0; border-bottom: 2px solid transparent; background: none; color: #a5a5ae; font: 700 15px/1.3 Archivo; cursor: pointer; } .cmk button:hover { color: #fff; } .cmk .on { color: #fff; border-color: var(--g); } .cmk b { margin-left: 7px; color: var(--g); }
.cmv { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; } .cmv button { height: 34px; padding: 0 13px; border: 1px solid #3a3a42; border-radius: 99px; background: #131316; color: #fff; font: 600 13px Archivo; cursor: pointer; white-space: nowrap; } .cmv button:hover { border-color: #fff; } .cmv .on { background: var(--g); border-color: var(--g); color: #000; } .cmv sup { margin-left: 6px; font: 700 11px Archivo; vertical-align: 0; opacity: .65; } .cmv .pl { border-style: dashed; color: #c5c5cc; }
.cmf { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 16px 12px; } .cmp { min-width: 0; cursor: pointer; } .cmp i { position: relative; display: block; font-style: normal; } .cmp i > img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; background: #1a1a1f; } .cmp:hover i > img, .cmp:focus-visible i > img { box-shadow: 0 0 0 2px var(--g); } .cmp:focus-visible { outline: 0; } .cmp .flz { position: absolute; right: 5px; bottom: 5px; } .cmp .flc { height: 24px; padding: 0 7px; font-size: 12px; } .cmp b, .cmp small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .cmp b { margin-top: 7px; font: 700 13px/1.3 Archivo; color: #fff; } .cmp small { font: 500 12px/1.35 Archivo; color: #a5a5ae; }
.gif.pho { max-width: min(420px, 100%); max-height: 420px; width: auto; border-radius: 12px; }
.mapbox.lum .wm-lb .fg { font: 400 calc(17px * var(--k, 1))/1 "Apple Color Emoji", "Segoe UI Emoji", sans-serif; font-style: normal; } .mapbox.lum .wm-lb.new { animation: lbin .7s ease-out backwards; } .mapbox.lum .wm-lb.bye, #leads line.bye { opacity: 0; transition: opacity .6s; pointer-events: none; } #leads line.new { animation: lbin .7s ease-out backwards; } @keyframes lbin { from { opacity: 0; } }
/* le mur en haut de chaque page : une bulle, une conversation de haut en bas */
#fil.mini { max-width: 820px; margin: 6px auto 34px; padding: 16px 20px 12px; box-sizing: border-box; border: 1px solid #2b2b31; border-radius: 22px; background: #111114; } #fil.mini h3 { display: none; } #fil.mini .chat-in > img { width: 56px; height: 56px; } #fil.mini .chat-in input { height: 52px; font-size: 16.5px; padding: 0 20px; } #fil.mini .chat-in button { height: 46px; min-width: 46px; } .room[data-tab=live] #fil.mini { margin-top: 22px; }
#fil .th { border-top: 1px solid #232328; padding: 12px 0; } #fil.mini #filL { margin-top: 14px; } #fil .th article { padding: 5px 0; border: 0; } #fil .th article.re { position: relative; margin-left: 23px; padding-left: 28px; } #fil .th article.re > img { width: 34px; height: 34px; } #fil .th article.re::before { content: ""; position: absolute; left: 0; top: -8px; bottom: 0; width: 2px; background: #3a3a42; } #fil .th article.re::after { content: ""; position: absolute; left: 0; top: 10px; width: 20px; height: 13px; border: solid #3a3a42; border-width: 0 0 2px 2px; border-radius: 0 0 0 11px; } #fil .th article.re:last-child::before { bottom: auto; height: 22px; }
#fil .h em { margin-left: 7px; font: 600 13px Archivo; color: var(--g); } #fil .thm { margin: 2px 0 2px 51px; padding: 4px 0; border: 0; background: none; color: #a2a2ab; font: 600 13px Archivo; cursor: pointer; } #fil .thm:hover { color: #fff; } #fil.few .gif { max-width: 170px; max-height: 110px; width: auto; }
#filA { display: block; margin: 0; padding: 10px 0 4px; width: 100%; border: 0; border-top: 1px solid #232328; background: none; color: var(--g); font: 700 13.5px Archivo; text-align: left; cursor: pointer; } #filA:hover { text-decoration: underline; text-underline-offset: 3px; } #filA[hidden] { display: none; }
@media (max-width: 620px) { #fil.mini { padding: 12px 13px 8px; } #fil.mini .chat-in > img { width: 44px; height: 44px; } #fil.mini .chat-in input { font-size: 14.5px; padding: 0 14px; min-width: 0; } }
/* « Qui prod » : la carte aussi grande que dans Le clan (Matt 26 déc : « bug carte petite ») */
@media (min-width: 621px) { .room .wrap.h-onl.h-onl > .mapbox, .room.wrap.h-onl.h-onl > .mapbox { width: min(var(--rw, 100%), max(560px, calc((var(--rh) - 122px) * 1.953))); } }
@media (min-width: 1380px) { .wrap > .mapbox.mapbox { max-width: calc(var(--rw, 100vw) - 10px); } } /* grands écrans : la carte prend toute la hauteur au lieu de s'arrêter à 1320 px */
.peek.inm, .peek.inm [data-tag] { cursor: pointer; }
`;export{e as default};