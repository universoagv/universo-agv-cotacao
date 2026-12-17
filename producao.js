const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Universo AGV | Proteção Veicular a partir de R$ 152,15/mês</title>
<meta name="description" content="Proteja seu veículo a partir de R$ 152,15 por mês. Cotação online em 2 minutos.">
<meta name="theme-color" content="#0A0A4A">
<style>
:root{
  --navy:#0A0A4A;--navy-2:#111163;--navy-3:#1B2CC0;
  --yellow:#FFB800;--yellow-2:#FFC533;
  --ink:#0B0B0B;--body:#4A4A63;--muted:#C9C9E6;
  --line:#E6E7F0;--bg:#F7F8FC;--white:#fff;
  --radius:16px;--radius-sm:12px;
  --shadow-sm:0 1px 3px rgba(10,10,74,.06),0 1px 2px rgba(10,10,74,.04);
  --shadow:0 8px 24px rgba(10,10,74,.08);
  --shadow-lg:0 24px 60px rgba(10,10,74,.16);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{
  font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;
  background:var(--bg);color:var(--ink);line-height:1.6;
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;
}
.wrap{width:100%;max-width:1140px;margin:0 auto;padding:0 24px}

/* topbar */
.topbar{background:var(--navy);border-bottom:1px solid rgba(255,255,255,.07)}
.topbar .wrap{display:flex;align-items:center;justify-content:space-between;height:72px}
.logo{display:flex;align-items:center;gap:12px;color:#fff;font-weight:800;letter-spacing:.3px;font-size:15px}
.logo-mark{width:36px;height:36px;border-radius:10px;background:var(--yellow);display:grid;place-items:center;color:var(--navy);font-weight:900;font-size:14px}
.logo small{display:block;font-weight:500;font-size:11px;color:var(--muted);letter-spacing:.2px}
.topbar-phone{color:var(--muted);font-size:13px;font-weight:600;letter-spacing:.2px}
@media(max-width:640px){.topbar-phone{display:none}}

/* hero */
.hero{
  background:radial-gradient(1000px 480px at 82% -20%,rgba(255,184,0,.18),transparent 62%),linear-gradient(180deg,var(--navy) 0%,var(--navy-2) 100%);
  color:#fff;padding:72px 0 80px;
}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr;gap:36px}.hero{padding:48px 0 56px}}
.eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(255,184,0,.12);border:1px solid rgba(255,184,0,.32);color:var(--yellow);font-size:11.5px;font-weight:800;letter-spacing:.9px;text-transform:uppercase;padding:8px 14px;border-radius:999px;margin-bottom:22px}
h1.hero-title{font-size:clamp(30px,4.4vw,50px);line-height:1.1;font-weight:900;color:var(--yellow);letter-spacing:-1px;margin-bottom:20px}
h1.hero-title .price{color:#fff;white-space:nowrap}
.hero-sub{font-size:clamp(15px,1.5vw,18px);color:var(--muted);max-width:520px;margin-bottom:30px;line-height:1.65}
.hero-note{font-size:12.5px;color:var(--muted);margin-top:16px;opacity:.85}

/* buttons */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  background:var(--yellow);color:#0B0B0B;font-weight:900;font-size:15px;
  padding:17px 32px;border:0;border-radius:var(--radius-sm);cursor:pointer;
  text-transform:uppercase;letter-spacing:.5px;text-decoration:none;
  box-shadow:0 8px 20px rgba(255,184,0,.28);
  transition:transform .16s ease,box-shadow .16s ease,background .16s ease;
  width:100%;max-width:420px;font-family:inherit;
}
.btn:hover{background:var(--yellow-2);transform:translateY(-2px);box-shadow:0 12px 26px rgba(255,184,0,.34)}
.btn:active{transform:translateY(0)}
.btn[disabled]{opacity:.55;cursor:not-allowed;transform:none;box-shadow:none}
.btn-ghost{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.26);box-shadow:none;font-size:13.5px;padding:14px 22px;text-transform:none;letter-spacing:.2px}
.btn-ghost:hover{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.4);transform:none;box-shadow:none}

/* proofs */
.proofs{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09);border-radius:var(--radius);padding:22px;display:grid;gap:16px;backdrop-filter:blur(6px)}
.proof{display:flex;align-items:center;gap:14px}
.proof-ico{width:42px;height:42px;flex:0 0 42px;border-radius:12px;background:rgba(255,184,0,.14);display:grid;place-items:center;font-size:18px}
.proof b{display:block;font-size:14.5px;color:#fff;font-weight:800;letter-spacing:-.1px}
.proof span{font-size:12.5px;color:var(--muted)}

/* sections */
section.block{padding:80px 0}
@media(max-width:640px){section.block{padding:56px 0}}
.section-head{text-align:center;max-width:660px;margin:0 auto 48px}
.section-head h2{font-size:clamp(23px,3vw,34px);font-weight:900;color:var(--navy);letter-spacing:-.6px;margin-bottom:12px;line-height:1.2}
.section-head p{color:var(--body);font-size:15.5px}

/* covers */
.covers{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:900px){.covers{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.covers{grid-template-columns:1fr}}
.cover{background:var(--white);border:1px solid var(--line);border-radius:var(--radius);padding:28px 24px;box-shadow:var(--shadow-sm);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}
.cover:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:#D8DAE8}
.cover-ico{width:48px;height:48px;border-radius:14px;background:#FFF6E0;display:grid;place-items:center;font-size:22px;margin-bottom:16px}
.cover h3{font-size:15.5px;font-weight:800;color:var(--navy);margin-bottom:8px;letter-spacing:-.2px}
.cover p{font-size:13.5px;color:var(--body);line-height:1.6}

/* cta band */
.cta-band{background:linear-gradient(180deg,var(--navy) 0%,var(--navy-2) 100%);color:#fff;padding:72px 0;text-align:center}
.cta-band h2{font-size:clamp(23px,3vw,32px);font-weight:900;color:var(--yellow);margin-bottom:14px;letter-spacing:-.6px}
.cta-band p{color:var(--muted);margin-bottom:30px;font-size:15.5px}
.cta-band .btn{margin:0 auto}

/* footer */
footer{background:#070730;color:#9A9AC0;padding:56px 0 40px;font-size:13px}
footer .wrap{display:grid;gap:18px}
footer .f-logo{color:#fff;font-weight:800;font-size:15px;letter-spacing:.2px}
footer .f-line{line-height:1.8;color:#9A9AC0}
footer .f-legal{border-top:1px solid rgba(255,255,255,.08);padding-top:20px;color:#6E6E96;font-size:11.5px;line-height:1.8;max-width:820px}

/* overlay + panel */
.overlay{position:fixed;inset:0;z-index:100;display:none;background:rgba(6,6,40,.72);backdrop-filter:blur(6px);padding:20px;overflow-y:auto}
.overlay.open{display:block}
.panel{background:#fff;border-radius:20px;max-width:520px;margin:24px auto;box-shadow:var(--shadow-lg);overflow:hidden;animation:pop .24s cubic-bezier(.2,.8,.3,1)}
@keyframes pop{from{opacity:0;transform:translateY(16px) scale(.99)}to{opacity:1;transform:none}}
.panel-head{background:var(--navy);color:#fff;padding:22px 24px;display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.panel-head h2{font-size:17px;font-weight:900;color:var(--yellow);letter-spacing:-.2px;line-height:1.3}
.panel-head p{font-size:12.5px;color:var(--muted);margin-top:5px}
.panel-close{background:rgba(255,255,255,.1);border:0;color:#fff;width:34px;height:34px;border-radius:10px;font-size:18px;cursor:pointer;flex:0 0 34px;line-height:1;transition:background .15s}
.panel-close:hover{background:rgba(255,255,255,.2)}
.panel-body{padding:24px}

/* forms */
.field{margin-bottom:16px}
.field label{display:block;font-size:12.5px;font-weight:800;color:var(--navy);margin-bottom:7px;letter-spacing:.1px}
.field input,.field select{width:100%;padding:14px 15px;border:1.5px solid #D9DAE6;border-radius:var(--radius-sm);font-size:16px;font-family:inherit;background:#FBFBFE;color:var(--ink);transition:border-color .15s,box-shadow .15s,background .15s}
.field input:focus,.field select:focus{outline:0;border-color:var(--yellow);box-shadow:0 0 0 3.5px rgba(255,184,0,.18);background:#fff}
.field input[type=file]{padding:11px;font-size:13px;background:#fff}
.field-row{display:grid;grid-template-columns:1.6fr 1fr;gap:14px}
@media(max-width:480px){.field-row{grid-template-columns:1fr}}
.form-msg{display:none;padding:13px 15px;border-radius:var(--radius-sm);font-size:13.5px;margin-bottom:16px;line-height:1.55}
.form-msg.show{display:block}
.form-msg.error{background:#FFF1F1;color:#A51B1B;border:1px solid #FFD4D4}
.form-msg.warn{background:#FFF8E6;color:#7A5600;border:1px solid #FFE4A3}
.aviso{background:var(--bg);border:1px solid var(--line);border-radius:var(--radius-sm);padding:14px 16px;font-size:11.5px;color:var(--body);line-height:1.65;margin-bottom:16px}
.aviso b{color:var(--navy)}
.secure{display:flex;align-items:center;gap:8px;font-size:11.5px;color:#8A8BA0;margin-top:16px;justify-content:center;text-align:center}

/* plans */
.plans{display:grid;gap:14px}
.plan{border:2px solid var(--line);border-radius:var(--radius);padding:20px;cursor:pointer;transition:border-color .16s,transform .16s,box-shadow .16s;background:#fff;display:flex;flex-direction:column}
.plan:hover{border-color:rgba(255,184,0,.65);transform:translateY(-2px);box-shadow:var(--shadow-sm)}
.plan.selected{border-color:var(--yellow);box-shadow:0 0 0 3.5px rgba(255,184,0,.16)}
.plan-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:10px}
.plan-name{font-size:14px;font-weight:900;color:var(--navy);letter-spacing:-.1px}
.plan-price{font-size:21px;font-weight:900;color:var(--navy);white-space:nowrap;letter-spacing:-.5px}
.plan-price small{font-size:11.5px;font-weight:700;color:#8A8BA0;letter-spacing:0}
.plan-adesao{font-size:11.5px;color:#4D4D66;margin-top:10px;padding:10px 12px;border-radius:10px;background:#FFF8E1;border:1px solid #F2D98B}
.plan-adesao-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:12px;font-weight:800;color:var(--navy)}
.plan-adesao-row b{font-size:14px;font-weight:900;white-space:nowrap}
.plan-adesao-note{font-size:10.5px;color:#7A6A2E;margin-top:4px;line-height:1.4}
.plan-covers{list-style:none;display:grid;gap:5px;margin-top:11px;margin-bottom:14px;padding-top:11px;border-top:1px dashed var(--line)}
.plan-covers li{font-size:11.5px;color:#4D4D66;display:flex;gap:7px;align-items:flex-start;line-height:1.45}
.plan-covers li::before{content:"✓";color:#0F9D58;font-weight:900;flex:0 0 auto}

/* summary */
.summary{background:var(--bg);border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin-bottom:20px}
.summary h3{font-size:12px;font-weight:900;color:var(--navy);text-transform:uppercase;letter-spacing:.9px;margin-bottom:14px}
.summary dl{display:grid;grid-template-columns:auto 1fr;gap:9px 16px;font-size:13.5px}
.summary dt{color:#8A8BA0;font-weight:600}
.summary dd{color:var(--ink);font-weight:800;text-align:right;word-break:break-word}
.summary .total{border-top:1px dashed #D9DAE6;margin-top:14px;padding-top:14px;display:flex;justify-content:space-between;align-items:baseline}
.summary .total span{font-size:12px;color:#8A8BA0;font-weight:800;text-transform:uppercase;letter-spacing:.6px}
.summary .total b{font-size:24px;color:var(--navy);font-weight:900;letter-spacing:-.6px}
.summary .obs{font-size:11.5px;color:#8A8BA0;margin-top:11px;line-height:1.55}

/* loading */
.spinner{width:18px;height:18px;border:2.5px solid rgba(0,0,0,.22);border-top-color:#000;border-radius:50%;animation:spin .7s linear infinite;display:inline-block}
@keyframes spin{to{transform:rotate(360deg)}}
.loading{padding:40px 12px;text-align:center}
.loading .big{width:38px;height:38px;border:3px solid rgba(10,10,74,.12);border-top-color:var(--navy);border-radius:50%;animation:spin .8s linear infinite;margin:0 auto 20px}
.loading h3{font-size:15.5px;font-weight:800;color:var(--navy);margin-bottom:9px}
.loading p{font-size:13px;color:var(--body);line-height:1.65}
.loading .passo{font-size:12px;color:#8A8BA0;margin-top:14px}

/* passos */
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
@media(max-width:900px){.steps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.steps{grid-template-columns:1fr}}
.step{background:var(--white);border:1px solid var(--line);border-radius:var(--radius);padding:26px 22px;box-shadow:var(--shadow-sm);transition:transform .18s ease,box-shadow .18s ease}
.step:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.step-num{width:38px;height:38px;border-radius:50%;background:var(--navy);color:var(--yellow);display:grid;place-items:center;font-weight:900;font-size:15px;margin-bottom:16px}
.step h3{font-size:14.5px;font-weight:800;color:var(--navy);margin-bottom:8px;letter-spacing:-.2px}
.step p{font-size:13px;color:var(--body);line-height:1.6}

/* faq */
.faq{max-width:820px;margin:0 auto;display:grid;gap:12px}
.faq details{background:var(--white);border:1px solid var(--line);border-radius:var(--radius-sm);box-shadow:var(--shadow-sm);overflow:hidden}
.faq details[open]{border-color:#D8DAE8;box-shadow:var(--shadow)}
.faq summary{list-style:none;cursor:pointer;padding:18px 22px;font-size:14.5px;font-weight:800;color:var(--navy);display:flex;align-items:center;justify-content:space-between;gap:16px;letter-spacing:-.1px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:20px;font-weight:400;color:var(--yellow);flex:0 0 auto;line-height:1}
.faq details[open] summary::after{content:"−"}
.faq .resp{padding:0 22px 20px;font-size:13.5px;color:var(--body);line-height:1.7}
.faq .resp b{color:var(--navy)}

/* numeros */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:900px){.stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.stats{grid-template-columns:1fr}}
.stat{background:var(--navy);border-radius:var(--radius);padding:28px 24px;text-align:center;color:#fff;box-shadow:var(--shadow)}
.stat b{display:block;font-size:clamp(26px,3.4vw,38px);font-weight:900;color:var(--yellow);letter-spacing:-1px;line-height:1.1;margin-bottom:8px}
.stat span{font-size:13px;color:var(--muted);line-height:1.5}

/* pulso suave nos botoes de acao */
@keyframes pulsoBtn{
  0%{transform:scale(1);box-shadow:0 8px 20px rgba(255,184,0,.30),0 0 0 0 rgba(255,184,0,.55)}
  45%{transform:scale(1.045);box-shadow:0 16px 38px rgba(255,184,0,.55),0 0 0 16px rgba(255,184,0,0)}
  70%{transform:scale(1.02);box-shadow:0 12px 28px rgba(255,184,0,.42),0 0 0 0 rgba(255,184,0,0)}
  100%{transform:scale(1);box-shadow:0 8px 20px rgba(255,184,0,.30),0 0 0 0 rgba(255,184,0,0)}
}
@keyframes brilhoBtn{
  0%,100%{filter:brightness(1)}
  45%{filter:brightness(1.12)}
}
@media (prefers-reduced-motion: no-preference){
  .btn[data-open-quote]{animation:pulsoBtn 2s ease-in-out infinite,brilhoBtn 2s ease-in-out infinite;will-change:transform}
}
.btn[data-open-quote]:hover,.btn[data-open-quote]:active{animation:none}

.wa-float{position:fixed;right:18px;bottom:18px;z-index:90;width:58px;height:58px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 10px 26px rgba(37,211,102,.42);transition:transform .16s ease,box-shadow .16s ease;text-decoration:none}
.wa-float:hover{transform:scale(1.08);box-shadow:0 14px 32px rgba(37,211,102,.5)}
.wa-float svg{width:30px;height:30px;fill:#fff}
@media(max-width:640px){.wa-float{bottom:88px;right:14px;width:54px;height:54px}}
.mobile-bar{position:fixed;left:0;right:0;bottom:0;z-index:95;background:#fff;border-top:1px solid var(--line);padding:10px 16px;display:none;box-shadow:0 -8px 24px rgba(10,10,74,.10);transform:translateY(115%);transition:transform .26s ease}
.mobile-bar.show{transform:none}
@media(max-width:640px){.mobile-bar{display:block}body{padding-bottom:78px}}
.mobile-bar .btn{max-width:none;padding:15px;font-size:14px}
.compare{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow-sm);-webkit-overflow-scrolling:touch}
.compare table{width:100%;border-collapse:collapse;min-width:620px}
.compare th,.compare td{padding:14px 16px;text-align:center;font-size:12.5px;border-bottom:1px solid var(--line);vertical-align:middle}
.compare th:first-child,.compare td:first-child{text-align:left;font-weight:700;color:var(--navy);font-size:12.5px}
.compare thead th{background:var(--navy);color:#fff;font-weight:800;font-size:11.5px;letter-spacing:.5px;text-transform:uppercase}
.compare thead th.destaque{background:var(--yellow);color:#0B0B0A}
.compare tbody tr.cat td{background:#F2F4FA;color:var(--navy);font-weight:900;font-size:11px;letter-spacing:.8px;text-transform:uppercase;text-align:left;padding:10px 16px}
.compare td.sim{color:#0F9D58;font-weight:900;font-size:15px}
.compare td.nao{color:#C4C6D4;font-weight:700}
.compare .nota{font-size:11.5px;color:#8A8BA0;margin-top:14px;text-align:center;line-height:1.6}
.moto-box{margin-top:28px;background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow-sm);padding:26px 24px}
.moto-box h3{font-size:16px;font-weight:900;color:var(--navy);margin-bottom:6px;letter-spacing:-.2px}
.moto-box p.sub{font-size:13px;color:var(--body);margin-bottom:18px}
.moto-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px 24px}
@media(max-width:560px){.moto-grid{grid-template-columns:1fr}}
.moto-item{display:flex;justify-content:space-between;gap:12px;font-size:12.5px;padding:8px 0;border-bottom:1px dashed var(--line)}
.moto-item span:first-child{color:var(--body)}
.moto-item span:last-child{color:var(--navy);font-weight:800;text-align:right}

.trust-strip{background:#fff;border-bottom:1px solid var(--line)}
.trust-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:24px 0}
@media(max-width:900px){.trust-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.trust-grid{grid-template-columns:repeat(2,1fr);gap:16px 12px;padding:20px 0}.trust-item{gap:9px;align-items:flex-start}.trust-item b{font-size:12px;line-height:1.3}.trust-item span{font-size:10.5px;line-height:1.3}.trust-ico{font-size:17px;margin-top:1px}}
.trust-item{display:flex;align-items:center;gap:12px}
.trust-ico{font-size:20px;line-height:1}
.trust-item b{display:block;font-size:13px;color:var(--navy);font-weight:800;letter-spacing:-.1px}
.trust-item span{font-size:11.5px;color:#8A8BA0}
.depo{background:linear-gradient(180deg,var(--navy) 0%,var(--navy-2) 100%);color:#fff;padding:80px 0}
.depo .section-head h2{color:var(--yellow)}
.depo .section-head p{color:var(--muted)}
.depo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
@media(max-width:900px){.depo-grid{grid-template-columns:1fr}}
.depo-card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:var(--radius);padding:26px 24px;display:flex;flex-direction:column;transition:transform .18s ease,border-color .18s ease}
.depo-card:hover{transform:translateY(-4px);border-color:rgba(255,184,0,.4)}
.depo-tag{color:var(--yellow);font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:10px}
.depo-valor{font-size:25px;font-weight:900;color:#fff;letter-spacing:-.8px;margin-bottom:14px;line-height:1.15}
.depo-txt{font-size:13.5px;color:var(--muted);line-height:1.7;flex:1}
.depo-autor{margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12);font-size:11.5px;color:#9A9AC0}

.proof-ico svg,.trust-ico svg,.cover-ico svg{width:20px;height:20px;display:block}
.cover-ico svg{width:24px;height:24px}
.proof-ico{color:var(--yellow)}
.trust-ico{color:var(--navy)}
.cover-ico{color:var(--navy)}
.hero-note svg,.secure svg{width:13px;height:13px;display:inline-block;vertical-align:-2px;margin-right:4px}

@media(max-width:640px){
  .compare{overflow-x:visible}
  .compare table{min-width:0;width:100%;table-layout:fixed}
  .compare th,.compare td{padding:11px 4px;font-size:11.5px;line-height:1.35;word-break:break-word}
  .compare th:first-child,.compare td:first-child{width:42%;text-align:left;padding-left:10px;font-size:11.5px;font-weight:700}
  .compare thead th{font-size:10.5px;letter-spacing:0;padding:11px 3px;line-height:1.2}
  .compare td.sim{font-size:14px}
  .compare tbody tr.cat td{font-size:10px;letter-spacing:.4px;padding:9px 10px}
  .compare .nota{font-size:11px}
}

.progress{height:9px;background:#E6E7F0;border-radius:999px;overflow:hidden;margin:0 0 24px}
.progress-bar{height:100%;width:0;background:linear-gradient(90deg,var(--yellow),#FFD966);border-radius:999px;transition:width .8s ease}
.etapas{list-style:none;display:grid;gap:11px;margin:24px auto 0;max-width:300px;text-align:left}
.etapas li{font-size:12.5px;color:#A8AABF;display:flex;align-items:center;gap:10px;line-height:1.35}
.etapas li .dot{width:17px;height:17px;border-radius:50%;border:2px solid #D9DAE6;flex:0 0 17px;display:grid;place-items:center;font-size:10px;color:#fff}
.etapas li.ativa{color:var(--navy);font-weight:800}
.etapas li.ativa .dot{border-color:var(--yellow);border-top-color:transparent;animation:spin .8s linear infinite}
.etapas li.feita{color:#0F9D58;font-weight:700}
.etapas li.feita .dot{background:#0F9D58;border-color:#0F9D58}

.plan-selo{display:inline-block;background:var(--yellow);color:#0B0B0A;font-size:10px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;padding:5px 11px;border-radius:999px;margin-bottom:10px;line-height:1.2;align-self:flex-start}
.plan-sub{font-size:12px;color:#6B6D85;margin-bottom:12px;line-height:1.45}
.plan-btn{margin-top:auto;width:100%;max-width:none;padding:14px;font-size:12.5px;animation:none}

.hero-price-note{font-size:11px;line-height:1.55;color:var(--muted);opacity:.82;max-width:520px;margin:0 0 22px}

/* carrossel dos planos - todos os tamanhos */
.plans-carousel{display:flex;flex-direction:row;flex-wrap:nowrap;gap:12px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scrollbar-width:none;-ms-overflow-style:none;padding-bottom:4px}
.plans-carousel::-webkit-scrollbar{display:none;width:0;height:0}
.plans-carousel>.plan{flex:0 0 86%;max-width:86%;scroll-snap-align:start;scroll-snap-stop:always}
.plans-carousel.plans-single>.plan{flex:0 0 100%;max-width:100%}
.plans-carousel>.plan:hover{transform:none;box-shadow:none}
.plans-dots{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px}
.plans-dot{width:8px;height:8px;border-radius:50%;background:#D5D6E4;transition:background .18s,width .18s;cursor:pointer}
.plans-dot.active{background:var(--yellow);width:22px;border-radius:999px}
@media(min-width:641px){
  .panel:has(.plans-carousel){max-width:1140px}
  .plans-carousel{overflow-x:visible;scroll-snap-type:none}
  .plans-carousel>.plan{flex:1 1 0;min-width:0;max-width:none}
  .plans-carousel.plans-single>.plan{flex:1 1 0;max-width:none}
  .plans-dots{display:none}
}

/* coberturas - resumo curto + modal */
.cob-resumo{list-style:none;display:grid;grid-template-columns:repeat(2,1fr);gap:12px 18px;max-width:720px;margin:0 auto 26px;padding:0}
@media(max-width:560px){.cob-resumo{grid-template-columns:1fr;gap:10px}}
.cob-resumo li{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:700;color:var(--navy);background:var(--white);border:1px solid var(--line);border-radius:var(--radius-sm);padding:14px 16px;box-shadow:var(--shadow-sm)}
.cob-check{width:22px;height:22px;flex:0 0 22px;border-radius:50%;background:var(--yellow);color:#0B0B0B;display:grid;place-items:center;font-size:12px;font-weight:900;line-height:1}
.cob-cta{text-align:center}
.cob-cta .btn{margin:0 auto}

.panel-covers{max-width:780px}
.panel-covers .panel-body{padding:24px}
.panel-covers .covers{grid-template-columns:repeat(2,1fr);gap:16px}
.panel-covers .cover{padding:20px 18px}
.panel-covers .cover:hover{transform:none;box-shadow:var(--shadow-sm);border-color:var(--line)}
.panel-covers-foot{padding:0 24px 24px;background:#fff}
.panel-covers-foot .btn{max-width:none;width:100%}
@media(max-width:640px){
  #coversOverlay{padding:10px}
  .panel-covers{max-width:100%;margin:0 auto;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);display:flex;flex-direction:column;overflow:hidden}
  .panel-covers .panel-head{padding:16px 18px;flex:0 0 auto}
  .panel-covers .panel-body{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1 1 auto;min-height:0;padding:16px}
  .panel-covers .covers{grid-template-columns:1fr;gap:12px}
  .panel-covers-foot{padding:12px 16px 16px;border-top:1px solid var(--line);flex:0 0 auto}
}

/* formulario de cotacao */
.form-cotacao .field{margin-bottom:18px}
.form-cotacao .field label{font-size:12px;font-weight:800;color:var(--navy);margin-bottom:8px;letter-spacing:.2px}
.field-wrap{position:relative}
.field-ico{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:20px;height:20px;color:#9A9BB2;display:grid;place-items:center;pointer-events:none}
.field-ico svg{width:20px;height:20px;display:block}
.form-cotacao .field input,.form-cotacao .field select{padding:18px 16px 18px 50px;border-radius:14px;font-size:16px;border:1.5px solid #D9DAE6;background:#FBFBFE}
.form-cotacao .field input::placeholder{color:#A9AABB;font-weight:500;opacity:1}
.form-cotacao .field select{padding-left:50px;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239A9BB2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;background-size:18px 18px}
.form-cotacao .field input:focus,.form-cotacao .field select:focus{border-color:var(--yellow);box-shadow:0 0 0 4px rgba(255,184,0,.18);background:#fff}
.form-cotacao .field-wrap:focus-within .field-ico{color:var(--navy)}
.form-cotacao .btn{height:60px;font-size:16px;border-radius:14px;margin-top:4px;letter-spacing:.6px}
@media(max-width:640px){
  .form-cotacao .field input,.form-cotacao .field select{padding:17px 14px 17px 48px;font-size:16px}
  .form-cotacao .btn{height:62px;font-size:16px}
}

/* comparativo de planos - resumo + modal */
.planos-resumo{grid-template-columns:1fr;max-width:640px}
.planos-resumo li{font-weight:600;color:var(--body)}
.planos-resumo b{font-weight:900;color:var(--navy)}

.panel-compare{max-width:900px}
.panel-compare .panel-body{padding:24px;min-height:0}
.panel-compare .compare{box-shadow:none}
.panel-compare .moto-box{margin-top:22px}

/* modal aberto: nenhum elemento flutuante por cima do conteudo */
body.modal-aberto .wa-float,
body.modal-aberto .mobile-bar{display:none !important}

/* comparativo por tipo de veiculo */
.cmp-veiculos{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;max-width:1140px;margin:0 auto 26px}
.cmp-veic{display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:100%;text-align:left;background:#fff;border:1px solid var(--line);border-radius:var(--radius-sm);padding:18px;font-family:inherit;font-size:14px;color:var(--body);cursor:pointer;box-shadow:var(--shadow-sm);transition:border-color .15s,box-shadow .15s,transform .15s}
.cmp-veic .cmp-ico{width:36px;height:36px;border-radius:10px;background:#F2F4FA;display:flex;align-items:center;justify-content:center;color:var(--navy);transition:background .15s,color .15s}
.cmp-veic .cmp-ico svg{width:20px;height:20px}
.cmp-veic b{color:var(--navy);font-weight:900;font-size:14.5px}
.cmp-veic span{font-size:12.5px;color:#6B6C82;line-height:1.5}
.cmp-veic:hover,.cmp-veic:active{border-color:var(--yellow);box-shadow:0 0 0 3px rgba(255,184,0,.18);transform:translateY(-2px)}
.cmp-veic:hover .cmp-ico,.cmp-veic:active .cmp-ico{background:var(--yellow);color:#0B0B0A}
@media(max-width:900px){.cmp-veiculos{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.cmp-veiculos{grid-template-columns:1fr;gap:10px}.cmp-veic{padding:14px;font-size:13.5px}.cmp-veic span{font-size:12px}}
.cmp-tipos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:20px}
.cmp-tipo{border:0;border-radius:10px;padding:13px 8px;font-family:inherit;font-size:11.5px;font-weight:900;letter-spacing:.4px;text-transform:uppercase;background:var(--navy);color:#fff;cursor:pointer;transition:background .15s,color .15s;line-height:1.2}
.cmp-tipo.ativo{background:var(--yellow);color:#0B0B0A}
.cmp-painel{display:none}
.cmp-painel.ativo{display:block}
.cmp-titulo{font-size:16px;font-weight:900;color:var(--navy);margin-bottom:14px;letter-spacing:-.2px}
.cmp-aviso{background:#FFF8E6;border:1px solid #FFE4A3;border-radius:12px;padding:14px 16px;font-size:12px;line-height:1.6;color:#7A5600;margin-bottom:16px}
.cmp-planos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.cmp-plano{border:0;border-radius:10px;padding:12px 6px;font-family:inherit;font-size:11.5px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;background:var(--navy);color:#fff;cursor:pointer;transition:background .15s,color .15s}
.cmp-plano.ativo{background:var(--yellow);color:#0B0B0A}
.cmp-lista{display:none}
.cmp-lista.ativo{display:block}
.cmp-grupo{margin-bottom:18px}
.cmp-grupo-tit{font-size:10.5px;font-weight:900;letter-spacing:.8px;text-transform:uppercase;color:var(--navy);background:#F2F4FA;border-radius:8px;padding:9px 12px;margin-bottom:6px}
.cmp-item{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 2px;border-bottom:1px solid var(--line);font-size:12.5px;line-height:1.45}
.cmp-item:last-child{border-bottom:0}
.cmp-nome{color:var(--body);flex:1 1 auto;min-width:0}
.cmp-val{color:var(--navy);font-weight:800;text-align:right;flex:0 1 auto;max-width:55%}
.cmp-val.sim{color:#0F9D58;font-weight:900;font-size:15px}
.cmp-val.nao{color:#C4C6D4;font-weight:700}
.cmp-painel .moto-box{margin-top:0;box-shadow:none}
.cmp-plano-unico{background:var(--navy);color:#fff;border-radius:10px;padding:13px 16px;font-size:12px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;text-align:center;margin-bottom:16px}
.panel-compare .nota{font-size:11.5px;color:#8A8BA0;margin-top:16px;text-align:center;line-height:1.6}

@media(max-width:640px){
  #compareOverlay{padding:10px}
  .panel-compare{max-width:100%;margin:0 auto;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);display:flex;flex-direction:column;overflow:hidden}
  .panel-compare .panel-head{padding:16px 18px;flex:0 0 auto}
  .panel-compare .panel-body{overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;flex:1 1 auto;min-height:0;padding:14px}
  .cmp-tipos{grid-template-columns:repeat(2,1fr);gap:7px;margin-bottom:16px}
  .cmp-tipo{padding:12px 6px;font-size:11px}
  .cmp-item{font-size:12px;padding:10px 2px;gap:10px}
  .cmp-val{max-width:52%}
}
</style>
</head>
<body>

<div class="topbar">
  <div class="wrap">
    <div class="logo">
      <img src="/logo" class="logo-img" alt="Universo AGV" style="height:44px;width:auto;display:block" onerror="this.style.display='none'">
    </div>
    <div class="topbar-phone">Assistência 24h · 0800 222 8000</div>
  </div>
</div>

<header class="hero">
  <div class="wrap hero-grid">
    <div>
      <div class="eyebrow">Cotação 100% online</div>
      <h1 class="hero-title">
        Proteja seu veículo a partir de <span class="price">R$ 152,15/mês*</span> e dirija sem medo de roubo.
      </h1>
      <p class="hero-price-note">*Valor varia conforme tabela FIPE, ano e modelo do veículo. Faça sua cotação e veja o valor exato pro seu carro.</p>
      <p class="hero-sub">Faça sua cotação online em 2 minutos, sem falar com vendedor.</p>
      <button class="btn" data-open-quote>Fazer cotação online agora</button>
      <div class="hero-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Seus dados estão seguros. Sem compromisso.</div>
    </div>
    <div class="proofs">
      <div class="proof"><div class="proof-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div><div><b>8,6/10 no Reclame Aqui</b><span>Selo Ótimo · reputação verificada</span></div></div>
      <div class="proof"><div class="proof-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M6.5 17 5 11.5A2 2 0 0 1 6.9 9h10.2a2 2 0 0 1 1.9 2.5L17.5 17"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg></div><div><b>+1 milhão de veículos protegidos</b><span>10 anos de mercado</span></div></div>
      <div class="proof"><div class="proof-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div><div><b>90% dos municípios do Brasil</b><span>466 regionais · cobertura nacional</span></div></div>
    </div>
  </div>
</header>

<div class="trust-strip">
  <div class="wrap trust-grid">
    <div class="trust-item"><span class="trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg></span><div><b>Cadastrada na Susep</b><span>CNPJ 14.777.297/0001-00</span></div></div>
    <div class="trust-item"><span class="trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span><div><b>Sem consulta SPC/Serasa</b><span>Contratação sem burocracia</span></div></div>
    <div class="trust-item"><span class="trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24m0-14.14-4.24 4.24m-5.66 5.66-4.24 4.24"/></svg></span><div><b>Assistência 24h</b><span>Guincho em todo o país</span></div></div>
    <div class="trust-item"><span class="trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg></span><div><b>Contratação 100% online</b><span>Do início ao contrato</span></div></div>
  </div>
</div>

<section class="block" id="coberturas">
  <div class="wrap">
    <div class="section-head">
      <h2>Cobertura completa pra você rodar tranquilo</h2>
      <p>Você escolhe o plano. A cobertura acompanha o seu dia a dia.</p>
    </div>
    <ul class="cob-resumo">
      <li><span class="cob-check">✓</span> Roubo e furto</li>
      <li><span class="cob-check">✓</span> Colisão</li>
      <li><span class="cob-check">✓</span> Terceiros</li>
      <li><span class="cob-check">✓</span> Guincho 24h ilimitado</li>
    </ul>
    <div class="cob-cta"><button class="btn" type="button" data-open-covers>Ver planos</button></div>
    <div class="covers" id="coversLista">
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg></div><h3>Roubo e Furto</h3><p>Indenização integral do veículo, com pagamento até 100% da tabela FIPE.</p></div>
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M6.5 17 5 11.5A2 2 0 0 1 6.9 9h10.2a2 2 0 0 1 1.9 2.5L17.5 17"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg></div><h3>Colisão</h3><p>Colisão integral e parcial, com reparo em rede referenciada.</p></div>
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><h3>Danos a Terceiros</h3><p>De R$ 50 mil a R$ 100 mil de cobertura, conforme o plano escolhido.</p></div>
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6H2v12h12Z"/><path d="M14 9h4l4 4v5h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg></div><h3>Guincho</h3><p>Reboque de 200 km a 1.000 km, conforme o plano.</p></div>
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M6.5 17 5 11.5A2 2 0 0 1 6.9 9h10.2a2 2 0 0 1 1.9 2.5L17.5 17"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg></div><h3>Carro Reserva</h3><p>De 5 a 30 dias em caso de sinistro, nos planos Flex e Pleno.</p></div>
      <div class="cover"><div class="cover-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg></div><h3>Assistência 24h</h3><p>Chaveiro, troca de pneu, carga de bateria e retorno a domicílio.</p></div>
    </div>
  </div>
</section>

<section class="block" id="numeros">
  <div class="wrap">
    <div class="section-head">
      <h2>Nossos números falam por si</h2>
      <p>Uma associação consolidada, com estrutura em todo o país.</p>
      <p style="margin-top:10px;font-size:13px;color:#8A8BA0">Associação Gestão Veicular Universo · cadastrada na Susep · CNPJ 14.777.297/0001-00</p>
    </div>
    <div class="stats">
      <div class="stat"><b>+1 milhão</b><span>de veículos protegidos</span></div>
      <div class="stat"><b>8,6/10</b><span>no Reclame Aqui, com selo Ótimo</span></div>
      <div class="stat"><b>466</b><span>regionais em operação</span></div>
      <div class="stat"><b>+16 mil</b><span>parceiros credenciados</span></div>
      <div class="stat"><b>90%</b><span>dos municípios brasileiros atendidos</span></div>
      <div class="stat"><b>15s</b><span>de tempo médio para iniciar o atendimento</span></div>
    </div>
  </div>
</section>

<section class="block" id="planos" style="background:#fff">
  <div class="wrap">
    <div class="section-head">
      <h2>Coberturas por tipo de veículo</h2>
      <p>Escolha o seu e veja o que cada plano cobre.</p>
    </div>
    <div class="cmp-veiculos">
      <button class="cmp-veic" type="button" data-cat="moto"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5h6l3-6h4"/><path d="M14.5 11.5 16 8h3"/></svg></span><b>Moto</b><span>Proteção completa pra quem roda todo dia, com assistência 24h</span></button>
      <button class="cmp-veic" type="button" data-cat="carro"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16"/><path d="M6 17v-3.5L8 8h8l2 5.5V17"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg></span><b>Carro</b><span>Para carro popular e sedan, com 3 níveis de proteção</span></button>
      <button class="cmp-veic" type="button" data-cat="suv"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16"/><path d="M5 17v-4l1.5-5h11L19 13v4"/><path d="M8 8V6h8v2"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg></span><b>SUV</b><span>Para SUV compacto, médio e grande, com reboque e assistência reforçados</span></button>
      <button class="cmp-veic" type="button" data-cat="eletrico"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg></span><b>Elétricos e Híbridos</b><span>Cobertura pensada pro sistema elétrico e bateria</span></button>
      <button class="cmp-veic" type="button" data-cat="caminhonete"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18"/><path d="M4 17v-4h6V9h5l3 4v4"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg></span><b>Camionete</b><span>Proteção reforçada pra quem usa pra trabalho e estrada</span></button>
      <button class="cmp-veic" type="button" data-cat="van"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18"/><path d="M3 17V8h9v9"/><path d="M12 11h4l3 3v3"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg></span><b>Vans</b><span>Proteção pra quem usa van no trabalho e no dia a dia</span></button>
      <button class="cmp-veic" type="button" data-cat="caminhao"><span class="cmp-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17h20"/><path d="M3 17V7h10v10"/><path d="M13 10h4l4 4v3"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg></span><b>Caminhão</b><span>Proteção pra quem vive na estrada e não pode parar</span></button>
    </div>
    <div class="cob-cta"><button class="btn" type="button" data-open-compare>Comparar coberturas completas</button></div>
    <div id="compareWrap">
    <div class="compare">
      <table>
        <thead>
          <tr><th>Cobertura</th><th>Básico</th><th class="destaque">Flex</th><th>Pleno</th></tr>
        </thead>
        <tbody>
          <tr class="cat"><td colspan="4">Assistência 24h</td></tr>
          <tr><td>Carga de bateria</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Chaveiro</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Troca de pneu</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Guarda de veículo</td><td>2 diárias</td><td>2 diárias</td><td>2 diárias</td></tr>
          <tr><td>Hospedagem emergencial</td><td>Até 2 dias</td><td>Até 2 dias</td><td>Até 2 dias</td></tr>
          <tr><td>Transporte alternativo</td><td>Até R$ 350</td><td>Até R$ 350</td><td>Até R$ 350</td></tr>
          <tr><td>Reboque por colisão</td><td>200 km</td><td>1.000 km</td><td>1.000 km</td></tr>
          <tr><td>Reboque por pane</td><td>200 km</td><td>400 km</td><td>500 km</td></tr>
          <tr><td>Reboque por pane seca</td><td>200 km</td><td>200 km</td><td>200 km</td></tr>
          <tr><td>Retorno a domicílio</td><td>Até 25 km</td><td>Até 25 km</td><td>Até 25 km</td></tr>
          <tr class="cat"><td colspan="4">Cobertura</td></tr>
          <tr><td>Colisão</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Roubo</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Furto qualificado</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Incêndio por colisão</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Perda total</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
          <tr><td>Ressarcimento a terceiros</td><td>Até R$ 50 mil</td><td>Até R$ 70 mil</td><td>Até R$ 100 mil</td></tr>
          <tr class="cat"><td colspan="4">Extras</td></tr>
          <tr><td>Assistência funerária</td><td class="nao">—</td><td>R$ 5.000</td><td>R$ 5.000</td></tr>
          <tr><td>Carro reserva</td><td class="nao">—</td><td>7 dias</td><td>30 dias</td></tr>
          <tr><td>Acidente pessoal (PAP)</td><td class="nao">—</td><td>R$ 10 mil</td><td>R$ 10 mil</td></tr>
          <tr><td>Proteção de vidros</td><td class="nao">—</td><td>Para-brisas</td><td>Vidros, faróis e retrovisores</td></tr>
          <tr><td>Clube YOU</td><td class="sim">✓</td><td class="sim">✓</td><td class="sim">✓</td></tr>
        </tbody>
      </table>
    </div>
    <p class="nota">Limites e condições conforme regulamento da associação. A cotação mostra as coberturas exatas do seu veículo.</p>
    <div class="moto-box">
      <h3>Proteção para moto</h3>
      <p class="sub">Coberturas do plano de moto, com assistência 24h em todo o país.</p>
      <div class="moto-grid">
        <div class="moto-item"><span>Colisão</span><span>✓</span></div>
        <div class="moto-item"><span>Roubo</span><span>✓</span></div>
        <div class="moto-item"><span>Furto qualificado</span><span>✓</span></div>
        <div class="moto-item"><span>Incêndio proveniente de colisão</span><span>✓</span></div>
        <div class="moto-item"><span>Perda total</span><span>✓</span></div>
        <div class="moto-item"><span>Ressarcimento a terceiros</span><span>Até R$ 30 mil</span></div>
        <div class="moto-item"><span>Guarda de veículo</span><span>2 diárias</span></div>
        <div class="moto-item"><span>Hospedagem emergencial</span><span>Até 2 dias</span></div>
        <div class="moto-item"><span>Meio de transporte alternativo</span><span>Até R$ 350</span></div>
        <div class="moto-item"><span>Reboque por colisão</span><span>400 km</span></div>
        <div class="moto-item"><span>Reboque por pane</span><span>200 km</span></div>
        <div class="moto-item"><span>Retorno a domicílio</span><span>Até 25 km</span></div>
        <div class="moto-item"><span>Clube YOU de relacionamento</span><span>✓</span></div>
      </div>
    </div>
    </div>
  </div>
</section>

<section class="block" id="como-contratar">
  <div class="wrap">
    <div class="section-head">
      <h2>Contrate sua proteção online em 4 passos</h2>
      <p>Do primeiro clique à assinatura, tudo pelo celular.</p>
    </div>
    <div class="steps">
      <div class="step">
        <div class="step-num">1</div>
        <h3>Informe a placa</h3>
        <p>Digite a placa do veículo e a cidade onde ele circula. Identificamos modelo e ano automaticamente.</p>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <h3>Escolha o plano</h3>
        <p>Você vê as opções de cobertura com valor mensal na hora, sem falar com vendedor.</p>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <h3>Envie os documentos</h3>
        <p>CNH e CRLV em foto ou PDF, mais os dados do titular e o endereço completo.</p>
      </div>
      <div class="step">
        <div class="step-num">4</div>
        <h3>Vistoria e assinatura</h3>
        <p>Você recebe o link da vistoria por SMS, faz pelo app e assina o contrato digitalmente.</p>
      </div>
    </div>
  </div>
</section>

<section class="depo" id="depoimentos">
  <div class="wrap">
    <div class="section-head">
      <h2>Quem já precisou, recebeu. Veja:</h2>
      <p>Histórias reais de associados que precisaram da Universo AGV e tiveram seus problemas resolvidos rapidamente.</p>
    </div>
    <div class="depo-grid">
      <div class="depo-card">
        <div class="depo-tag">Cliente indenizado</div>
        <div class="depo-valor">R$ 18.742,10</div>
        <p class="depo-txt">"Minha moto foi roubada com apenas 25 dias de uso e a Universo AGV não me deu nenhuma dor de cabeça. Sempre estavam prontos para me atender, tanto por telefone quanto pessoalmente. Fizeram o pagamento na data certa que marcaram comigo."</p>
        <div class="depo-autor">Associada · moto roubada com 25 dias de uso</div>
      </div>
      <div class="depo-card">
        <div class="depo-tag">Cliente indenizado</div>
        <div class="depo-valor">R$ 91.783,23</div>
        <p class="depo-txt">"Muito obrigado por ter me ajudado a solicitar a indenização da Universo AGV. Eles me pagaram a indenização do caminhão."</p>
        <div class="depo-autor">Associado · indenização de caminhão</div>
      </div>
      <div class="depo-card">
        <div class="depo-tag">Assistência rápida</div>
        <div class="depo-valor">Guincho em minutos</div>
        <p class="depo-txt">"Bom dia, tudo certo e muito rápido. Valeu demais! Quem já protegeu seu veículo sabe a diferença. Agora é a sua vez."</p>
        <div class="depo-autor">Associado · atendimento de guincho</div>
      </div>
    </div>
  </div>
</section>

<section class="block" id="faq" style="background:#fff">
  <div class="wrap">
    <div class="section-head">
      <h2>Perguntas frequentes</h2>
      <p>As dúvidas que mais recebemos antes da contratação.</p>
    </div>
    <div class="faq">
      <details>
        <summary>O que é proteção veicular?</summary>
        <div class="resp">Somos uma associação de proteção veicular com <b>10 anos de mercado</b>, mais de <b>1 milhão de veículos protegidos</b> e <b>466 regionais</b> em todo o Brasil. A Associação Gestão Veicular Universo é <b>cadastrada na Susep</b>, sob o CNPJ 14.777.297/0001-00. A proteção funciona por associação: os associados compartilham os custos de reparo e indenização.</div>
      </details>
      <details>
        <summary>Quanto tempo leva para fazer a cotação?</summary>
        <div class="resp">De <b>1 a 3 minutos</b>. Você preenche a placa, a cidade e seus dados, e as opções de cobertura aparecem na tela.</div>
      </details>
      <details>
        <summary>Quais documentos preciso para contratar?</summary>
        <div class="resp">CNH do titular, CRLV do veículo, CPF, Renavam e o endereço completo. A CNH e o CRLV você envia aqui pelo site, em foto ou PDF. A <b>declaração de residência</b> é enviada depois, pelo aplicativo, junto com a vistoria.</div>
      </details>
      <details>
        <summary>Como funciona a vistoria?</summary>
        <div class="resp">Depois da contratação você recebe um link por SMS. A vistoria é feita pelo aplicativo, com login usando <b>CPF e e-mail</b> — sem precisar levar o carro a nenhum lugar.</div>
      </details>
      <details>
        <summary>Quais veículos não são aceitos?</summary>
        <div class="resp">Modelos com mais de 25 anos de fabricação (moto: 20 anos) e as montadoras Bajaj, Haval, Ducati, Royal Enfield, SsangYong, GMC, Agrale, Effa, Changhe, Daihatsu, Holiday, Sundown e Navistar. <b>Veículos elétricos e híbridos são aceitos</b>, com plano específico para essa categoria.</div>
      </details>
      <details>
        <summary>Posso contratar para outra pessoa?</summary>
        <div class="resp">Sim, desde que os documentos enviados sejam do titular que vai constar no contrato — é ele quem assina. O nome do contrato vem sempre da CNH enviada.</div>
      </details>
      <details>
        <summary>Quais são as formas de pagamento?</summary>
        <div class="resp">A mensalidade é paga por boleto, com vencimento definido na assinatura do contrato. No ato da contratação é cobrada a <b>adesão do plano</b>, no mesmo valor da mensalidade, paga uma única vez.</div>
      </details>
      <details>
        <summary>Como aciono a proteção em caso de sinistro?</summary>
        <div class="resp">Pela <b>central de assistência 24h: 0800 222 8000</b>, ou pelo aplicativo Universo AGV. A assistência inclui guincho, chaveiro, troca de pneu, carga de bateria e retorno a domicílio, conforme o plano contratado. O evento deve ser comunicado em até <b>7 dias</b>.</div>
      </details>
      <details>
        <summary>Preciso instalar rastreador?</summary>
        <div class="resp">Depende do veículo. Veículos <b>acima de R$ 80 mil</b> da tabela FIPE (leves e vans) ou <b>acima de R$ 100 mil</b> (caminhonetes, SUV, auto premium e caminhões) exigem rastreador. Para <b>motos</b>, o rastreador é opcional até 350cc ou abaixo de R$ 40 mil. A instalação custa até R$ 250,00 e o monitoramento é opcional, por R$ 29,90. Se você já tem rastreador de terceiros, basta enviar os acessos.</div>
      </details>
      <details>
        <summary>Quando preciso pagar a participação?</summary>
        <div class="resp">A participação é cobrada quando há acionamento da proteção. Em <b>carros</b>, se o acionamento for apenas para o terceiro, <b>não há participação</b>. Em <b>motos</b>, a participação é cobrada mesmo quando o acionamento é para terceiros. Em <b>São Paulo</b> a participação é sempre cobrada, independente da regional, e em caso de <b>roubo ou furto nos primeiros 6 meses</b> da adesão o valor é <b>em dobro</b>.</div>
      </details>
      <details>
        <summary>Em quanto tempo recebo o ressarcimento?</summary>
        <div class="resp">O prazo é de até <b>90 dias</b> após a entrega de toda a documentação. Em contratos com menos de 12 meses, há abatimento das mensalidades restantes do período. Em caso de leilão, a depreciação é de 30%; para veículos de aluguel, 20%; e para veículos usados em atividade remunerada, 10% sobre a FIPE em caso de roubo.</div>
      </details>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap">
    <h2>Descubra quanto custa proteger o seu veículo</h2>
    <p>Cobertura ideal para o seu dia a dia, com preço justo. Sem ligação, sem vendedor.</p>
    <button class="btn" data-open-quote>Fazer cotação online agora</button>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="f-logo">UNIVERSO AGV · Proteção Veicular</div>
    <div class="f-line">ASSOCIAÇÃO GESTÃO VEICULAR UNIVERSO<br>CNPJ 14.777.297/0001-00<br>Assistência 24h: <b style="color:#fff">0800 222 8000</b> · Área do associado: www.universoagv.com.br</div>
    <div class="f-line"><a href="/privacidade" style="color:#9A9AC0;text-decoration:none">Política de Privacidade</a> &nbsp;·&nbsp; <a href="/termos" style="color:#9A9AC0;text-decoration:none">Termos de Uso</a></div>
    <div class="f-legal">
      Associação Gestão Veicular Universo · CNPJ 14.777.297/0001-00 · cadastrada na Susep.<br>
      Proteção veicular por associação. Modalidade distinta do seguro de automóvel. Os valores de mensalidade
      e adesão variam conforme modelo, ano, região de circulação e plano escolhido.
    </div>
  </div>
</footer>

<div class="overlay" id="overlay" role="dialog" aria-modal="true">
  <div class="panel">
    <div class="panel-head">
      <div>
        <h2 id="panelTitle">Cotação online em 2 minutos</h2>
        <p id="panelSub">Preencha e veja os planos na hora.</p>
      </div>
      <button class="panel-close" id="closeBtn" aria-label="Fechar">×</button>
    </div>
    <div class="panel-body" id="panelBody"></div>
  </div>
</div>

<div class="overlay" id="coversOverlay" role="dialog" aria-modal="true" aria-labelledby="coversTitle">
  <div class="panel panel-covers">
    <div class="panel-head">
      <div>
        <h2 id="coversTitle">Coberturas da sua proteção</h2>
        <p>Tudo o que está incluído, do jeito que você contrata.</p>
      </div>
      <button class="panel-close" id="coversClose" aria-label="Fechar">×</button>
    </div>
    <div class="panel-body" id="coversBody"></div>
    <div class="panel-covers-foot"><button class="btn" type="button" id="coversCta">Fazer minha cotação</button></div>
  </div>
</div>

<div class="overlay" id="compareOverlay" role="dialog" aria-modal="true" aria-labelledby="compareTitle">
  <div class="panel panel-compare">
    <div class="panel-head">
      <div>
        <h2 id="compareTitle">Compare as coberturas</h2>
      </div>
      <button class="panel-close" id="compareClose" aria-label="Fechar">×</button>
    </div>
    <div class="panel-body" id="compareBody"></div>
    <div class="panel-covers-foot"><button class="btn" type="button" id="compareCta">Fazer minha cotação</button></div>
  </div>
</div>

<div class="mobile-bar" id="mobileBar">
  <button class="btn" data-open-quote>Fazer cotação agora</button>
</div>

<script>
(function () {
  "use strict";

  var API_BASE = window.UNIVERSO_API_BASE || "https://universo-agv-cotacao-v3.paulocardoso2202.workers.dev";
  var MSG_ADESAO = "Adesão paga uma única vez, no ato da contratação.";

  var UFS = ["AC","AL","AM","AP","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"];

  var overlay = document.getElementById("overlay");
  var panelBody = document.getElementById("panelBody");
  var panelTitle = document.getElementById("panelTitle");
  var panelSub = document.getElementById("panelSub");
  var closeBtn = document.getElementById("closeBtn");

  var state = { lead: null, leadId: null, planos: [], planoEscolhido: null, modelos: [], modeloEscolhido: null };
  var CHAVE_ESTADO = "agv_cotacao_v1";
  function salvarEstado() {
    try {
      if (!state.lead || state.concluido) return;
      localStorage.setItem(CHAVE_ESTADO, JSON.stringify({
        v: 1, t: Date.now(),
        lead: state.lead, leadId: state.leadId,
        planos: state.planos, planoEscolhido: state.planoEscolhido,
        modelos: state.modelos, modeloEscolhido: state.modeloEscolhido,
        contrato: state.contrato || null
      }));
    } catch (e) {}
  }
  function limparEstado() { try { localStorage.removeItem(CHAVE_ESTADO); } catch (e) {} }
  function restaurarEstado() {
    try {
      var bruto = localStorage.getItem(CHAVE_ESTADO);
      if (!bruto) return false;
      var d = JSON.parse(bruto);
      if (!d || d.v !== 1) return false;
      if (Date.now() - d.t > 21600000) { limparEstado(); return false; }
      state.lead = d.lead || null;
      state.leadId = d.leadId || null;
      state.planos = d.planos || [];
      state.planoEscolhido = d.planoEscolhido || null;
      state.modelos = d.modelos || [];
      state.modeloEscolhido = d.modeloEscolhido || null;
      if (d.contrato) state.contrato = d.contrato;
      return !!(state.lead && state.planos && state.planos.length);
    } catch (e) { return false; }
  }
  

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function brl(v) {
    var n = Number(v);
    if (!isFinite(n)) return "—";
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function onlyDigits(s) { return String(s || "").replace(/[^0-9]+/g, ""); }

  function maskPlaca(v) {
    return String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  }

   function maskPhone(v) {
    var d = String(v || "").replace(/[^0-9]/g, "");
    if (d.length > 11 && d.slice(0, 2) === "55") d = d.slice(2);
    d = d.slice(0, 11);
    if (d.length === 0) return "";
    if (d.length <= 2) return "(" + d;
    if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  }


  function sincronizarModais() {
    var co = document.getElementById("coversOverlay");
    var cp = document.getElementById("compareOverlay");
    var algum = (overlay && overlay.classList.contains("open")) ||
      (co && co.classList.contains("open")) ||
      (cp && cp.classList.contains("open"));
    if (algum) document.body.classList.add("modal-aberto");
    else document.body.classList.remove("modal-aberto");
    document.body.style.overflow = algum ? "hidden" : "";
  }
  function openOverlay() { overlay.classList.add("open"); sincronizarModais(); }
  function closeOverlay() { overlay.classList.remove("open"); sincronizarModais(); }

  function setTitle(t, sub) {
    panelTitle.textContent = t;
    panelSub.textContent = sub || "";
  }

  function showMsg(kind, text) {
    var box = panelBody.querySelector(".form-msg");
    if (!box) { box = el("div", "form-msg"); panelBody.insertBefore(box, panelBody.firstChild); }
    box.className = "form-msg show " + kind;
    box.textContent = text;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function renderForm() {
    setTitle("Cotação online em 2 minutos", "Preencha e veja os planos na hora.");
    panelBody.innerHTML = "";

    var form = el("form");
    form.className = "form-cotacao";
    form.noValidate = true;
    form.appendChild(el("div", "form-msg"));

    var opcoesUf = '<option value="">UF</option>' + UFS.map(function (u) {
      return '<option value="' + u + '">' + u + '</option>';
    }).join("");

    form.insertAdjacentHTML("beforeend",
      '<div class="field"><label for="f-nome">Seu nome</label>' +
      '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>' +
      '<input id="f-nome" type="text" autocomplete="name" placeholder="Digite seu nome" required></div></div>' +
      '<div class="field"><label for="f-placa">Placa do veículo</label>' +
      '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 10h2"/><path d="M10 10h2"/><path d="M14 10h2"/><path d="M6 14h12"/></svg></span>' +
      '<input id="f-placa" type="text" inputmode="text" autocomplete="off" placeholder="Digite sua placa" maxlength="7" required></div></div>' +
      '<div class="field-row">' +
        '<div class="field"><label for="f-cidade">Cidade de circulação</label>' +
        '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>' +
        '<input id="f-cidade" type="text" autocomplete="address-level2" placeholder="Digite sua cidade" required></div></div>' +
        '<div class="field"><label for="f-uf">Estado</label>' +
        '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15"/><path d="M15 6v15"/></svg></span>' +
        '<select id="f-uf" required>' + opcoesUf + '</select></div></div>' +
      '</div>' +
      '<div class="field"><label for="f-email">E-mail</label>' +
      '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 7 9 6 9-6"/></svg></span>' +
      '<input id="f-email" type="email" inputmode="email" autocomplete="email" placeholder="Digite seu e-mail" required></div></div>' +
      '<div class="field"><label for="f-whats">WhatsApp com DDD</label>' +
      '<div class="field-wrap"><span class="field-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg></span>' +
      '<input id="f-whats" type="text" inputmode="numeric" autocomplete="off" placeholder="Digite seu WhatsApp" maxlength="15" required></div></div>' +
      '<div class="aviso"><b>Não aceitamos:</b> veículos 100% elétricos, modelos com mais de 25 anos (moto: 20 anos) e as montadoras Bajaj, BYD, GWM, Haval, Ducati, Royal Enfield, SsangYong, GMC, Agrale, Effa, Changhe, Daihatsu, Holiday, Sundown e Navistar.</div>' +
      '<button class="btn" type="submit" id="submitBtn">Ver minha cotação</button>' +
      '<div class="secure"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Login e senha do sistema ficam no servidor. Nunca no site.</div>'
    );

    var placa = form.querySelector("#f-placa");
    var whats = form.querySelector("#f-whats");

    placa.addEventListener("input", function () { placa.value = maskPlaca(placa.value); });
    whats.addEventListener("input", function () { whats.value = maskPhone(whats.value); });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();

      var lead = {
        nome: form.querySelector("#f-nome").value.trim(),
        placa: maskPlaca(placa.value),
        cidade: form.querySelector("#f-cidade").value.trim(),
        uf: form.querySelector("#f-uf").value,
        email: form.querySelector("#f-email").value.trim(),
        whatsapp: onlyDigits(whats.value)
      };

      var em = lead.email;
      if (em.indexOf("@") < 1 || em.lastIndexOf(".") < em.indexOf("@") + 2) return showMsg("error", "Digite um e-mail válido.");
      if (lead.placa.length !== 7) return showMsg("error", "Digite a placa completa, com 7 caracteres (ex.: ABC1D23).");
      if (lead.cidade.length < 2) return showMsg("error", "Informe a cidade onde o veículo circula.");
      if (!lead.uf) return showMsg("error", "Selecione o estado.");
      if (em.indexOf("@") < 1 || em.lastIndexOf(".") < em.indexOf("@") + 2) return showMsg("error", "Digite um e-mail válido.");
      if (lead.whatsapp.length < 10 || lead.whatsapp.length > 11) return showMsg("error", "Digite o WhatsApp com DDD (10 ou 11 dígitos).");

      state.lead = lead;
      iniciarCotacao(lead);
    });

    panelBody.appendChild(form);
    setTimeout(function () { form.querySelector("#f-nome").focus(); }, 120);
  }

  function renderCarregando() {
    setTitle("Calculando sua cotação", "Isso leva de 1 a 3 minutos.");
    panelBody.innerHTML =
      '<div class="loading">' +
        '<div class="progress"><div class="progress-bar" id="barra"></div></div>' +
        '<h3 id="loadTitulo">Consultando a placa</h3>' +
        '<p id="loadTexto">Estamos identificando o veículo no sistema.</p>' +
        '<ul class="etapas">' +
          '<li id="et1" class="ativa"><span class="dot"></span>Identificando o veículo</li>' +
          '<li id="et2"><span class="dot"></span>Consultando as coberturas</li>' +
          '<li id="et3"><span class="dot"></span>Calculando os planos</li>' +
          '<li id="et4"><span class="dot"></span>Finalizando</li>' +
        '</ul>' +
        '<div class="passo" id="passo">0s</div>' +
      '</div>';
  }

  function atualizarPasso(txt) {
    var p = document.getElementById("passo");
    if (p) p.textContent = txt;
  }

  function iniciarCotacao(lead) {
    renderCarregando();

    var retomada = !!(lead && lead.veiculo);
    var seg = retomada ? 51 : 0;
    var lim1 = 50;
    var lim2 = retomada ? 85 : 55;
    var lim3 = retomada ? 125 : 80;
    var div = retomada ? 135 : 90;
    var timer = setInterval(function () {
      seg += 1;
      var barra = document.getElementById("barra");
      if (barra) barra.style.width = Math.min(95, Math.round((seg / div) * 100)) + "%";
      var t = document.getElementById("loadTitulo");
      var x = document.getElementById("loadTexto");
      function marcar(id, cls) { var e = document.getElementById(id); if (e) e.className = cls; }
      if (seg <= lim1) {
        if (t) t.textContent = "Identificando o veículo";
        if (x) x.textContent = "Consultando a placa e localizando o modelo.";
        marcar("et1", "ativa"); marcar("et2", ""); marcar("et3", ""); marcar("et4", "");
      } else if (seg <= lim2) {
        if (t) t.textContent = "Verificando as coberturas";
        if (x) x.textContent = "Consultando os planos disponíveis para o seu veículo.";
        marcar("et1", "feita"); marcar("et2", "ativa"); marcar("et3", ""); marcar("et4", "");
      } else if (seg <= lim3) {
        if (t) t.textContent = "Calculando os valores";
        if (x) x.textContent = "Buscando o melhor preço para o seu perfil.";
        marcar("et1", "feita"); marcar("et2", "feita"); marcar("et3", "ativa"); marcar("et4", "");
      } else {
        if (t) t.textContent = "Falta pouco!";
        if (x) x.textContent = "Estamos finalizando o cálculo. Não feche esta janela.";
        marcar("et1", "feita"); marcar("et2", "feita"); marcar("et3", "feita"); marcar("et4", "ativa");
      }
      atualizarPasso(seg + "s");
    }, 1000);

    state.timerCotacao = timer;
  var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var prazo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 240000);
    fetch(API_BASE + "/api/cotacao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { clearTimeout(prazo); return r.json(); })
      .then(function (data) {
        if (!data.jobId) clearInterval(timer);
        if (data.veiculo) { state.lead.modelo = data.veiculo; }
                var pedeModelo = (data.erro === "selecionar_modelo") || data.precisaSelecao === true;
      try { console.log("COTACAO_RESP " + JSON.stringify(data).slice(0, 900)); } catch (e) {}
        if (pedeModelo && data.modelos && data.modelos.length) {
          clearInterval(timer);
          if (state.timerCotacao) { clearInterval(state.timerCotacao); state.timerCotacao = null; }
          state.modelos = normalizarModelos(data.modelos);
          state.leadId = data.leadId || null;
          try {
            renderSelecaoModelo();
          } catch (e) {
            console.error("[cotacao] renderSelecaoModelo falhou:", e);
            renderIndisponivel("Encontramos mais de uma versao para essa placa. Fale com um especialista no WhatsApp.");
          }
          return;
        }
        if (data.naoEncontrado) { renderManual(data.mensagem); return; }
        if (data.planos && data.planos.length) {
          state.planos = data.planos;
          state.leadId = data.leadId || null;
          try { somSucesso(); animar(["#FFB800", "#0A0A4A"], 2000, 90, false); } catch (e) {} renderPlanos();
          return;
        }
        renderIndisponivel(data.mensagem);
      })
      .catch(function (err) {
        clearInterval(timer);
        var motivo = (err && err.message) ? err.message : String(err);
        console.error("[cotacao] falhou:", motivo, API_BASE);
        try {
          fetch("/api/diag-erro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              onde: "iniciarCotacao",
              url: API_BASE + "/api/cotacao",
              motivo: motivo,
              origem: location.origin
            })
          });
        } catch (e) {}
        renderIndisponivel();
      });
  }

  function normalizarModelos(lista) {
    function limpar(t) {
      var s = String(t == null ? "" : t);
      while (s.indexOf("  ") >= 0) s = s.split("  ").join(" ");
      return s.trim();
    }
    function acharFipe(s) {
      var i, j, n, c, d;
      for (i = 0; i + 8 <= s.length; i++) {
        n = 0;
        for (j = i; j < i + 6; j++) { c = s.charCodeAt(j); if (c >= 48 && c <= 57) n++; }
        if (n === 6 && s.charAt(i + 6) === "-") {
          d = s.charCodeAt(i + 7);
          if (d >= 48 && d <= 57) return s.substr(i, 8);
        }
      }
      return "";
    }
    return (lista || []).map(function (m) {
      if (m && typeof m === "object") {
        return {
          id: m.id || "",
          modelo: limpar(m.modelo || m.label || ""),
          label: limpar(m.label || m.modelo || ""),
          fipe: m.fipe || "",
          valorFipe: m.valorFipe || ""
        };
      }
      var txt = limpar(m);
      return { id: "", modelo: txt, label: txt, fipe: acharFipe(txt), valorFipe: "" };
    }).filter(function (m) { return !!m.modelo; });
  }

  function corrigirTexto(s) { try { return decodeURIComponent(escape(String(s))); } catch (e) { return String(s); } }
  function renderSelecaoModelo() {
    setTitle("Encontramos mais de uma versão", "Qual é o seu veículo?");
    panelBody.innerHTML = "";
    panelBody.appendChild(el("div", "form-msg show warn", "Encontramos mais de uma versão para essa placa. Qual é o seu veículo?"));

    var list = el("div", "plans"); list.style.cssText = "display:flex;flex-direction:column;gap:12px;overflow:visible;scroll-snap-type:none;";

    state.modelos.forEach(function (m) {
      var card = el("div", "plan");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      var tituloCard = (typeof m === "string") ? m : (m.modelo || m.label || "");
      var sub = m.fipe ? ("Código FIPE " + m.fipe + (m.valorFipe ? " · R$ " + m.valorFipe : "")) : "";

      var top = el("div", "plan-top");
      top.appendChild(el("div", "plan-name", escapeHtml(tituloCard)));
      card.appendChild(top);
      if (sub) card.appendChild(el("div", "plan-adesao", escapeHtml(sub)));

      function choose() {
        Array.prototype.forEach.call(list.children, function (c) { c.classList.remove("selected"); });
        card.classList.add("selected");
        state.modeloEscolhido = m;
        renderConfirmarModelo();
      }

      card.addEventListener("click", choose);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); }
      });

      list.appendChild(card);
    });

    panelBody.appendChild(list);

    var back = el("button", "btn btn-ghost", "Não é meu veículo");
    back.type = "button";
    back.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    back.addEventListener("click", function () { renderManual(); });
    panelBody.appendChild(back);
  }

  function renderConfirmarModelo() {
    var m = state.modeloEscolhido;
    if (!m) return;

    setTitle("Confirme seu veículo", "Vamos cotar com a versão escolhida.");
    panelBody.innerHTML = "";

    var box = el("div", "summary");
    box.appendChild(el("h3", "", "Veículo selecionado"));

    var dl = el("dl");
    dl.appendChild(el("dt", "", "Veículo"));
    dl.appendChild(el("dd", "", escapeHtml(m.modelo || m.label || "")));
    if (m.fipe) {
      dl.appendChild(el("dt", "", "Código FIPE"));
      dl.appendChild(el("dd", "", escapeHtml(m.fipe)));
    }
    if (m.valorFipe) {
      dl.appendChild(el("dt", "", "Valor FIPE"));
      dl.appendChild(el("dd", "", escapeHtml(m.valorFipe)));
    }
    box.appendChild(dl);
    panelBody.appendChild(box);

    var btn = el("button", "btn", "Continuar Cotação");
    btn.type = "button";
    btn.addEventListener("click", function () {
      state.lead.modelo = m.modelo || m.label || "";
      state.lead.fipe = m.fipe || "";
      state.lead.valorFipe = m.valorFipe || "";
      var dados = Object.assign({}, state.lead, { veiculo: { id: m.id, label: m.label } });
      iniciarCotacao(dados);
    });
    panelBody.appendChild(btn);

    var back = el("button", "btn btn-ghost", "Escolher outro modelo");
    back.type = "button";
    back.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    back.addEventListener("click", renderSelecaoModelo);
    panelBody.appendChild(back);
  }

  function renderManual(mensagem) {
    setTitle("Não encontramos seu veículo", "Informe marca, modelo e ano.");
    panelBody.innerHTML = "";
    panelBody.appendChild(el("div", "form-msg show warn", escapeHtml(mensagem || "Não encontramos seu veículo pela placa. Informe marca, modelo e ano para continuar. Lembrando: veículos com mais de 25 anos de fabricação (moto: 20 anos) e as montadoras Bajaj, Haval, Ducati, Royal Enfield, SsangYong, GMC, Agrale, Effa, Changhe, Daihatsu, Holiday, Sundown e Navistar não são aceitos.")));

    var form = el("form");
    form.noValidate = true;

    function campo(id, rotulo, placeholder) {
      var d = el("div", "field");
      var l = el("label", "", rotulo);
      l.setAttribute("for", id);
      var i = el("input");
      i.id = id;
      i.type = "text";
      i.placeholder = placeholder;
      d.appendChild(l);
      d.appendChild(i);
      return { wrap: d, input: i };
    }

    var marca = campo("m-marca", "Marca", "Chevrolet");
    var modelo = campo("m-modelo", "Modelo", "Cruze LT 1.8");
    var ano = campo("m-ano", "Ano", "2019");

    form.appendChild(marca.wrap);
    form.appendChild(modelo.wrap);
    form.appendChild(ano.wrap);

    var btn = el("button", "btn", "Continuar");
    btn.type = "submit";
    form.appendChild(btn);

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var mv = marca.input.value.trim();
      var md = modelo.input.value.trim();
      var an = ano.input.value.trim();

      if (mv.length < 2 || md.length < 2 || an.length !== 4) {
        var box = panelBody.querySelector(".form-msg");
        if (box) box.textContent = "Preencha marca, modelo e ano.";
        return;
      }

      var dados = Object.assign({}, state.lead, { manual: true, modelo: mv + " " + md + " " + an, marca: mv, ano: an });
      renderCarregando();

      fetch(API_BASE + "/api/cotacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          renderIndisponivel(data.mensagem || "Recebemos seus dados. Um especialista vai continuar sua cotação no WhatsApp.");
        })
        .catch(function () { renderIndisponivel(); });
    });

    panelBody.appendChild(form);
  }

  function registrarNoEvex(planos, leadId) {
    try {
      var l = state.lead || {};
      var m = state.modeloEscolhido;
      fetch(API_BASE + "/api/registrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: leadId || state.leadId || "",
          nome: l.nome,
          email: l.email,
          whatsapp: l.whatsapp,
          cidade: l.cidade,
          uf: l.uf,
          placa: l.placa,
          veiculo: m ? { id: m.id, label: m.label } : null,
          planos: planos.map(function (p) { return p.nome; })
        })
      }).catch(function () {});
    } catch (e) {
    }
  }

  function lerArquivo(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve({ base64: String(reader.result).split(",")[1], name: file.name, type: file.type || "application/octet-stream" });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function prepararArquivo(file) {
    return new Promise(function (resolve, reject) {
      if (!file) { reject(new Error("Arquivo nao selecionado")); return; }
      var tipo = file.type || "";
      if (tipo.indexOf("image/") !== 0) { lerArquivo(file).then(resolve, reject); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var max = 1600;
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var escala = Math.min(1, max / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * escala));
          var ch = Math.max(1, Math.round(h * escala));
          var canvas = document.createElement("canvas");
          canvas.width = cw;
          canvas.height = ch;
          canvas.getContext("2d").drawImage(img, 0, 0, cw, ch);
          var dataUrl = canvas.toDataURL("image/jpeg", 0.8);
          URL.revokeObjectURL(url);
          resolve({ base64: dataUrl.split(",")[1], name: (file.name || "foto").replace(/[.][^.]+$/, "") + ".jpg", type: "image/jpeg" });
        } catch (e) {
          URL.revokeObjectURL(url);
          lerArquivo(file).then(resolve, reject);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        lerArquivo(file).then(resolve, reject);
      };
      img.src = url;
    });
  }
  function renderContratacao(passo) {
    var p = state.planoEscolhido;
    var l = state.lead;
    if (!p || !l) return;
    var etapa = passo === 2 ? 2 : 1;
    if (!state.contrato) state.contrato = { cpf: "", renavam: "", telefone: l.whatsapp || "", cep: "", endereco: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "" };

    setTitle(etapa === 1 ? "Contratação · dados do titular" : "Contratação · endereço e documentos", etapa === 1 ? "Etapa 1 de 2" : "Etapa 2 de 2");
    panelBody.innerHTML = "";

    var form = el("form");
    form.noValidate = true;
    form.appendChild(el("div", "form-msg"));

    function campo(id, rotulo, placeholder, tipo, extra) {
      var d = el("div", "field");
      var lb = el("label", "", rotulo);
      lb.setAttribute("for", id);
      var i = el("input");
      i.id = id;
      i.type = tipo || "text";
      if (placeholder) i.placeholder = placeholder;
      if (extra) extra(i);
      d.appendChild(lb);
      d.appendChild(i);
      return { wrap: d, input: i };
    }

    if (etapa === 1) {
      var cpf = campo("c-cpf", "CPF do titular", "000.000.000-00", "text", function (i) { i.inputMode = "numeric"; i.maxLength = 14; });
      cpf.input.value = state.contrato.cpf;
      cpf.input.addEventListener("input", function () {
        var d = cpf.input.value.replace(/\D/g, "").slice(0, 11);
        cpf.input.value = d.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      });

      var renavam = campo("c-renavam", "Renavam", "Somente números", "text", function (i) { i.inputMode = "numeric"; i.maxLength = 11; });
      renavam.input.value = state.contrato.renavam;
      renavam.input.addEventListener("input", function () { renavam.input.value = renavam.input.value.replace(/\D/g, "").slice(0, 11); });

      var telefone = campo("c-telefone", "Telefone", "(31) 99999-9999", "tel", function (i) { i.inputMode = "numeric"; i.maxLength = 15; });
      telefone.input.value = state.contrato.telefone;
      telefone.input.addEventListener("input", function () {
        var d = telefone.input.value.replace(/\D/g, "").slice(0, 11);
        if (d.length <= 2) telefone.input.value = d;
        else if (d.length <= 6) telefone.input.value = "(" + d.slice(0, 2) + ") " + d.slice(2);
        else if (d.length <= 10) telefone.input.value = "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
        else telefone.input.value = "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
      });

      [cpf, renavam, telefone].forEach(function (c) { form.appendChild(c.wrap); });

      var btn = el("button", "btn", "Continuar");
      btn.type = "submit";
      form.appendChild(btn);

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var c = cpf.input.value.replace(/\D/g, "");
        var r = renavam.input.value.replace(/\D/g, "");
        var t = telefone.input.value.replace(/\D/g, "");
        if (c.length !== 11) return showMsg("error", "Digite o CPF completo, com 11 dígitos.");
        if (r.length < 9) return showMsg("error", "Digite o Renavam completo.");
        if (t.length < 10) return showMsg("error", "Digite o telefone com DDD.");
        state.contrato.cpf = cpf.input.value;
        state.contrato.renavam = r;
        state.contrato.telefone = telefone.input.value;
        renderContratacao(2);
      });

      panelBody.appendChild(form);
      setTimeout(function () { cpf.input.focus(); }, 120);
      return;
    }

    var cep = campo("c-cep", "CEP", "00000000", "text", function (i) { i.inputMode = "numeric"; i.maxLength = 8; });
    cep.input.value = state.contrato.cep;
    var endereco = campo("c-endereco", "Endereço", "Rua ...");
    endereco.input.value = state.contrato.endereco;
    var numero = campo("c-numero", "Número", "1000");
    numero.input.value = state.contrato.numero;
    var complemento = campo("c-complemento", "Complemento (opcional)", "Apto 101");
    complemento.input.value = state.contrato.complemento;
    var bairro = campo("c-bairro", "Bairro", "Centro");
    bairro.input.value = state.contrato.bairro;
    var cidade = campo("c-cidade", "Cidade", "Belo Horizonte");
    cidade.input.value = state.contrato.cidade;
    var uf = campo("c-uf", "UF", "MG", "text", function (i) { i.maxLength = 2; });
    uf.input.value = state.contrato.uf;
    var cnh = campo("c-cnh", "CNH (PDF ou foto)", "", "file", function (i) { i.accept = ".pdf,image/*"; });
    var crlv = campo("c-crlv", "CRLV ou NF (veículo 0km)", "", "file", function (i) { i.accept = ".pdf,image/*"; });

    cep.input.addEventListener("input", function () {
    var d = cep.input.value.replace(/[^0-9]/g, "").slice(0, 8);
    if (cep.input.value !== d) cep.input.value = d;
    state.contrato.cep = d;
    if (d.length === 8) {
      fetch("/api/cep?cep=" + d)
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.ok) {
            if (data.logradouro) endereco.input.value = data.logradouro;
            if (data.bairro) bairro.input.value = data.bairro;
            if (data.cidade) cidade.input.value = data.cidade;
            if (data.uf) uf.input.value = data.uf;
            state.contrato.endereco = endereco.input.value;
            state.contrato.bairro = bairro.input.value;
            state.contrato.cidade = cidade.input.value;
            state.contrato.uf = uf.input.value;
            numero.input.focus();
          } else {
            showMsg("error", "CEP não encontrado. Confira o número ou preencha o endereço manualmente.");
          }
        })
        .catch(function () {
          showMsg("error", "Não conseguimos buscar o CEP agora. Preencha o endereço manualmente.");
        });
    }
  });
  [endereco, numero, complemento, bairro, cidade, uf].forEach(function (c) {
    c.input.addEventListener("input", function () { state.contrato[c.input.id.replace("c-", "")] = c.input.value; });
  });
  [cep, endereco, numero, complemento, bairro, cidade, uf, cnh, crlv].forEach(function (c) { form.appendChild(c.wrap); });

    var btn2 = el("button", "btn", "Finalizar contratação");
    btn2.type = "submit";
    form.appendChild(btn2);

    var voltar = el("button", "btn btn-ghost", "Voltar");
    voltar.type = "button";
    voltar.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    voltar.addEventListener("click", function () { renderContratacao(1); });
    form.appendChild(voltar);

    form.appendChild(el("div", "secure", "Documentos enviados direto ao sistema."));

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var dados = {
        placa: l.placa,
        cpf: state.contrato.cpf.replace(/\D/g, ""),
        renavam: state.contrato.renavam,
        cep: cep.input.value.replace(/\D/g, ""),
        endereco: endereco.input.value.trim(),
        numero: numero.input.value.trim(),
        complemento: complemento.input.value.trim(),
        bairro: bairro.input.value.trim(),
        cidade: cidade.input.value.trim(),
        uf: uf.input.value.trim().toUpperCase(),
        telefone: state.contrato.telefone.replace(/\D/g, ""),
        anoCrlv: "2025"
      };
      if (dados.cep.length !== 8) return showMsg("error", "Digite o CEP com 8 dígitos.");
      if (!dados.endereco || !dados.numero || !dados.bairro || !dados.cidade || dados.uf.length !== 2) return showMsg("error", "Preencha o endereço completo.");
      if (!cnh.input.files[0] || !crlv.input.files[0]) return showMsg("error", "Anexe a CNH e o CRLV (ou a nota fiscal, se o veículo for 0km).");

      renderCarregandoAdesao();

      Promise.all([prepararArquivo(cnh.input.files[0]), prepararArquivo(crlv.input.files[0])]).then(function (arqs) {
        dados.cnh = arqs[0];
        dados.crlv = arqs[1];
        return fetch("/api/contratar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (data && data.ok) { renderContratado(data); }
        else { renderIndisponivel((data && (data.erro || data.mensagem)) || "Não foi possível concluir a contratação agora."); }
      }).catch(function (err) { var m = (err && err.message) ? err.message : "erro desconhecido"; try { var f1 = cnh.input.files[0]; var f2 = crlv.input.files[0]; fetch("/api/diag-erro", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ m: m, stack: String(err && err.stack || "").slice(0, 400), cnh: f1 ? f1.type + "|" + f1.size : "vazio", crlv: f2 ? f2.type + "|" + f2.size : "vazio" }) }); } catch (e2) {} renderIndisponivel("Falha ao enviar os documentos (" + m + "). Tente novamente com fotos menores ou em PDF."); });
    });

    panelBody.appendChild(form);
  }

  function renderCarregandoAdesao() {
    setTitle("Registrando sua adesão", "Isso leva de 2 a 3 minutos.");
    panelBody.innerHTML =
      '<div class="loading">' +
        '<div class="progress"><div class="progress-bar" id="barra2"></div></div>' +
        '<h3 id="adesTitulo">Enviando seus documentos</h3>' +
        '<p id="adesTexto">Estamos enviando a CNH e o CRLV para o sistema.</p>' +
        '<ul class="etapas">' +
          '<li id="ad1" class="ativa"><span class="dot"></span>Enviando documentos</li>' +
          '<li id="ad2"><span class="dot"></span>Verificando o CPF</li>' +
          '<li id="ad3"><span class="dot"></span>Preenchendo os dados</li>' +
          '<li id="ad4"><span class="dot"></span>Finalizando a adesão</li>' +
        '</ul>' +
        '<div class="passo" id="passo">0s</div>' +
      '</div>';

    var seg = 0;
    var timer = setInterval(function () {
      seg += 1;
      var barra = document.getElementById("barra2");
      if (barra) barra.style.width = Math.min(95, Math.round((seg / 300) * 100)) + "%";
      var t = document.getElementById("adesTitulo");
      var x = document.getElementById("adesTexto");
      function marcar(id, cls) { var e = document.getElementById(id); if (e) e.className = cls; }
      if (seg <= 15) {
        if (t) t.textContent = "Enviando seus documentos";
        if (x) x.textContent = "Estamos enviando a CNH e o CRLV para o sistema.";
        marcar("ad1", "ativa"); marcar("ad2", ""); marcar("ad3", ""); marcar("ad4", "");
      } else if (seg <= 45) {
        if (t) t.textContent = "Verificando o CPF";
        if (x) x.textContent = "Conferindo os dados do titular.";
        marcar("ad1", "feita"); marcar("ad2", "ativa"); marcar("ad3", ""); marcar("ad4", "");
      } else if (seg <= 120) {
        if (t) t.textContent = "Preenchendo os dados";
        if (x) x.textContent = "Registrando endereço e informações do veículo.";
        marcar("ad1", "feita"); marcar("ad2", "feita"); marcar("ad3", "ativa"); marcar("ad4", "");
      } else {
        if (t) t.textContent = "Falta pouco!";
        if (x) x.textContent = "Estamos finalizando sua adesão. Não feche esta janela.";
        marcar("ad1", "feita"); marcar("ad2", "feita"); marcar("ad3", "feita"); marcar("ad4", "ativa");
      }
      var p = document.getElementById("passo");
      if (p) p.textContent = seg + "s";
    }, 1000);
    return timer;
  }

  function renderContratado(data) { state.concluido = true; limparEstado(); try { somComemoracao(); animar(["#FFB800", "#0A0A4A"], 3000, 120, true); } catch (e) {}
    setTitle("Adesão registrada", "Confira os próximos passos.");
    panelBody.innerHTML = "";
    panelBody.appendChild(el("div", "form-msg show", "Sua adesão foi registrada. Você vai receber o link da vistoria por SMS."));
    var box = el("div", "summary");
    box.appendChild(el("h3", "", "Próximos passos"));
    var dl = el("dl");
    dl.appendChild(el("dt", "", "Vistoria"));
    dl.appendChild(el("dd", "", "Pelo app, com CPF e e-mail"));
    dl.appendChild(el("dt", "", "Contrato"));
    dl.appendChild(el("dd", "", "Assinatura digital"));
    box.appendChild(dl);
    panelBody.appendChild(box);
    var suc = (data && data.sucesso) || {}; var addLink = function (href, rotulo) { if (!href) return; var a = el("a", "btn", rotulo); a.href = href; a.target = "_blank"; a.rel = "noopener"; panelBody.appendChild(a); }; addLink(suc.vistoria, "Agendar vistoria"); addLink(suc.contrato, "Baixar contrato"); addLink(suc.assinatura, "Assinar digitalmente"); var wa = el("a", "btn", "Falar com um especialista");
    wa.href = whatsappLink(state.planoEscolhido);
    wa.target = "_blank";
    wa.rel = "noopener";
    panelBody.appendChild(wa);
  }

  function renderPlanos() {
    var primeiroNome = (function () {
      var bruto = String((state.lead && state.lead.nome) || "").trim().split(/\s+/)[0] || "";
      if (!bruto) return "";
      return bruto.charAt(0).toUpperCase() + bruto.slice(1).toLowerCase();
    })();
    var qtdPlanos = state.planos.length;
    var tituloPlanos = primeiroNome
      ? primeiroNome + ", encontramos " + qtdPlanos + (qtdPlanos === 1 ? " plano" : " planos") + " para seu veículo"
      : "Escolha o seu plano";
    setTitle(tituloPlanos, "Escolha e contrate online agora mesmo.");
    panelBody.innerHTML = "";

    var list = el("div", "plans plans-carousel");
    if (state.planos.length === 1) list.className = "plans plans-carousel plans-single";

    state.planos.forEach(function (p) {
      var card = el("div", "plan");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      var cob = "";
      if (p.coberturas && p.coberturas.length) {
        cob = '<ul class="plan-covers">' +
          p.coberturas.slice(0, 14).map(function (c) {
            return "<li>" + escapeHtml(c) + "</li>";
          }).join("") +
          "</ul>";
      }

      var nomeUp = String(p.nome || "").toUpperCase();
      var selo = "";
      var sub = "";
      if (nomeUp.indexOf("MOTO") >= 0) {
        selo = "⭐ MAIS CONTRATADO";
        sub = "Proteção completa pra tua moto pelo menor preço";
      } else if (nomeUp.indexOf("BÁSICO") >= 0 || nomeUp.indexOf("BASICO") >= 0) {
        selo = "⭐ MAIS CONTRATADO";
        sub = "Proteção essencial pelo menor preço";
      } else if (nomeUp.indexOf("FLEX") >= 0) {
        selo = "🔥 MELHOR CUSTO-BENEFÍCIO";
        sub = "O equilíbrio perfeito entre preço e cobertura";
      } else if (nomeUp.indexOf("PLENO") >= 0) {
        selo = "🛡️ PROTEÇÃO COMPLETA";
        sub = "Pra quem não quer se preocupar com nada";
      }
      var topo = "";
      if (selo) topo += '<div class="plan-selo">' + selo + '</div>';
      if (sub) topo += '<div class="plan-sub">' + escapeHtml(sub) + '</div>';

      card.innerHTML =
        topo +
        '<div class="plan-top">' +
          '<div class="plan-name">' + escapeHtml(p.nome) + '</div>' +
          '<div class="plan-price">' + brl(p.valorMensal) + '<small>/mês</small></div>' +
        '</div>' +
        '<div class="plan-adesao">' +
          '<div class="plan-adesao-row"><span>Adesão do plano</span><b>' + brl(p.valorMensal) + '</b></div>' +
          '<div class="plan-adesao-note">' + MSG_ADESAO + '</div>' +
          (p.participacaoEvento ? '<div class="plan-adesao-note">Participação em caso de evento: <b>' + brl(p.participacaoEvento) + '</b></div>' : '') +
        '</div>' +
        cob;

      function choose() {
        Array.prototype.forEach.call(list.children, function (c) { c.classList.remove("selected"); });
        card.classList.add("selected");
        state.planoEscolhido = p;
        setTimeout(renderResumo, 180);
      }

      card.addEventListener("click", choose);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); }
      });

      var btnPlano = el("button", "btn plan-btn", "CONTRATAR ESTE PLANO →");
      btnPlano.type = "button";
      btnPlano.addEventListener("click", function (ev) {
        ev.stopPropagation();
        Array.prototype.forEach.call(list.children, function (c) { c.classList.remove("selected"); });
        card.classList.add("selected");
        state.planoEscolhido = p;
        renderResumo();
      });
      card.appendChild(btnPlano);

      list.appendChild(card);
    });

    panelBody.appendChild(list);

    var dots = null;
    if (state.planos.length > 1) {
      dots = el("div", "plans-dots");
      state.planos.forEach(function (_, di) {
        var dot = el("span", "plans-dot" + (di === 0 ? " active" : ""));
        dot.setAttribute("role", "button");
        dot.setAttribute("aria-label", "Ir para o plano " + (di + 1));
        dot.addEventListener("click", function () {
          var alvo = list.children[di];
          if (!alvo) return;
          var lr = list.getBoundingClientRect();
          var ar = alvo.getBoundingClientRect();
          list.scrollTo({ left: list.scrollLeft + (ar.left - lr.left), behavior: "smooth" });
        });
        dots.appendChild(dot);
      });
      panelBody.appendChild(dots);
    }

    if (dots) {
      var sincronizarDots = function () {
        var lr = list.getBoundingClientRect();
        var melhor = 0, menorDist = Infinity;
        Array.prototype.forEach.call(list.children, function (c, ci) {
          var d = Math.abs(c.getBoundingClientRect().left - lr.left);
          if (d < menorDist) { menorDist = d; melhor = ci; }
        });
        Array.prototype.forEach.call(dots.children, function (d, di) {
          d.className = "plans-dot" + (di === melhor ? " active" : "");
        });
      };
      list.addEventListener("scroll", function () {
        if (list._dotTimer) clearTimeout(list._dotTimer);
        list._dotTimer = setTimeout(sincronizarDots, 70);
      }, { passive: true });
    }

    list.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var max = list.scrollWidth - list.clientWidth;
      if (max <= 0) return;
      var alvo = list.scrollLeft + e.deltaY;
      if (alvo < 0 || alvo > max) return;
      e.preventDefault();
      list.scrollLeft = alvo;
    }, { passive: false });

    panelBody.appendChild(el("div", "secure", "Sem compromisso. Você só assina se quiser."));
  }

  function renderResumo() {
    var p = state.planoEscolhido;
    var l = state.lead;
    if (!p || !l) return;

    setTitle("Confirme seu plano", "Revise os dados antes de assinar.");
    try {
      fetch(API_BASE + "/api/lead-plano", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: state.leadId || "",
          nome: l.nome,
          whatsapp: l.whatsapp,
          email: l.email,
          cidade: l.cidade,
          uf: l.uf,
          placa: l.placa,
          modelo: l.modelo || "",
          fipe: l.fipe || "",
          plano: p.nome,
          valor: p.valorMensal
        })
      }).catch(function () {});
    } catch (e) {
    }
    if (p.nome !== "VEÍCULO LEVE BÁSICO") {
      registrarNoEvex([p], state.leadId);
    }

    var tipoVeic = "";
    var nomePlano = String(p.nome || "").toUpperCase();
    if (nomePlano.indexOf("MOTO") >= 0) tipoVeic = "Moto";
    else if (nomePlano.indexOf("PESADO") >= 0 || nomePlano.indexOf("CAMINHAO") >= 0 || nomePlano.indexOf("CAMINHÃO") >= 0) tipoVeic = "Caminhão";
    else if (nomePlano.indexOf("CAMINHONETE") >= 0 || nomePlano.indexOf("UTILITARIO") >= 0 || nomePlano.indexOf("UTILITÁRIO") >= 0) tipoVeic = "Caminhonete";
    else if (nomePlano.indexOf("LEVE") >= 0) tipoVeic = "Carro";
    var veiculoTxt = l.modelo || tipoVeic || "Consultar no EVEX";

    var box = el("div", "summary");
    box.innerHTML =
      '<h3>Resumo da contratação</h3>' +
      '<dl>' +
        '<dt>Nome</dt><dd>' + escapeHtml(l.nome) + '</dd>' +
        '<dt>Plano</dt><dd>' + escapeHtml(p.nome) + '</dd>' +
        '<dt>Veículo</dt><dd>' + escapeHtml(veiculoTxt) + '</dd>' +
        (l.fipe ? '<dt>Código FIPE</dt><dd>' + escapeHtml(l.fipe) + '</dd>' : '') +
        (l.valorFipe ? '<dt>Valor FIPE</dt><dd>R$ ' + escapeHtml(l.valorFipe) + '</dd>' : '') +
        '<dt>Placa</dt><dd>' + escapeHtml(l.placa) + '</dd>' +
        '<dt>Cidade</dt><dd>' + escapeHtml(l.cidade) + ' - ' + escapeHtml(l.uf) + '</dd>' +
      '</dl>' +
      '<div class="total"><span>Mensalidade</span><b>' + brl(p.valorMensal) + '</b></div>' +
      '<div class="total"><span>Adesão do plano</span><b>' + brl(p.valorMensal) + '</b></div>' +
      '<div class="obs">' + MSG_ADESAO + '</div>';

    panelBody.innerHTML = "";
    panelBody.appendChild(box);
    try {
      var nomeP = String(p.nome || "").toUpperCase();
      if (nomeP.indexOf("MOTO") < 0) {
        var sVf = String(l.valorFipe || "");
        var nVf = parseFloat(sVf.replace(/[^0-9]/g, "")) || 0;
        if (sVf.indexOf(",") >= 0) nVf = nVf / 100;
        if (nVf >= 80000) {
          var av = el("div", "obs", "Atenção: veículos acima de R$ 80 mil (leves e vans) ou R$ 100 mil (caminhonetes, SUV, premium e caminhões) exigem rastreador.");
          av.style.cssText = "margin-top:10px;max-width:420px";
          panelBody.appendChild(av);
        }
      }
    } catch (e) {}

    var online = el("button", "btn", "Contratar online agora");
    online.type = "button";
    online.addEventListener("click", function () { renderContratacao(1); });
    panelBody.appendChild(online);

    var wa = el("a", "btn btn-ghost", "Prefiro pelo WhatsApp");
    wa.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    wa.href = whatsappLink(p);
    wa.target = "_blank";
    wa.rel = "noopener";
    panelBody.appendChild(wa);

    var back = el("button", "btn btn-ghost", "Voltar aos planos");
    back.type = "button";
    back.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    back.addEventListener("click", renderPlanos);
    panelBody.appendChild(back);
  }

  function renderIndisponivel(mensagem) {
    setTitle("Quase lá", "Seu cadastro foi recebido.");
    panelBody.innerHTML = "";

    var txt = mensagem || "Sistema de cotação fora do ar, um especialista vai te chamar no WhatsApp em 5 minutos.";
    panelBody.appendChild(el("div", "form-msg show warn", escapeHtml(txt)));

    var wa = el("a", "btn", "Chamar no WhatsApp agora");
    wa.href = whatsappLink(null);
    wa.target = "_blank";
    wa.rel = "noopener";
    panelBody.appendChild(wa);

    var back = el("button", "btn btn-ghost", "Tentar novamente");
    back.type = "button";
    back.style.cssText = "width:100%;max-width:420px;margin-top:10px;color:#0A0A4A;border-color:#d9dae6";
    back.addEventListener("click", renderForm);
    panelBody.appendChild(back);
  }

  function whatsappLink(plano) {
    var l = state.lead || {};
    var msg = "Olá! Fiz uma cotação no site da Universo AGV." +
      (l.nome ? " Nome: " + l.nome + "." : "") +
      (l.modelo ? " Veículo: " + l.modelo + "." : "") +
      (l.placa ? " Placa: " + l.placa + "." : "") +
      (l.cidade ? " Cidade: " + l.cidade + (l.uf ? " - " + l.uf : "") + "." : "") +
      (plano ? " Plano: " + plano.nome + " (" + brl(plano.valorMensal) + "/mês)." : "");
    return "https://wa.me/5531981020786?text=" + encodeURIComponent(msg);
  }

  var coversOverlay = document.getElementById("coversOverlay");
  var coversClose = document.getElementById("coversClose");
  var coversCta = document.getElementById("coversCta");
  var coversBody = document.getElementById("coversBody");
  var coversLista = document.getElementById("coversLista");

  if (coversBody && coversLista) coversBody.appendChild(coversLista);

  function openCovers() {
    if (!coversOverlay) return;
    coversOverlay.classList.add("open");
    sincronizarModais();
  }
  function closeCovers() {
    if (!coversOverlay) return;
    coversOverlay.classList.remove("open");
    sincronizarModais();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-covers]"), function (b) {
    b.addEventListener("click", openCovers);
  });
  if (coversClose) coversClose.addEventListener("click", closeCovers);
  if (coversOverlay) coversOverlay.addEventListener("click", function (e) { if (e.target === coversOverlay) closeCovers(); });
  if (coversCta) coversCta.addEventListener("click", function () {
    closeCovers();
    openOverlay();
    renderForm();
    try { overlay.scrollTop = 0; } catch (e) {}
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && coversOverlay && coversOverlay.classList.contains("open")) closeCovers();
  });

  var compareOverlay = document.getElementById("compareOverlay");
  var compareClose = document.getElementById("compareClose");
  var compareCta = document.getElementById("compareCta");
  var compareBody = document.getElementById("compareBody");
  var compareWrap = document.getElementById("compareWrap");
  var ultimoTipo = "carro";

  function selecionarTipo(tipo) {
    var paineis = compareBody.querySelector(".cmp-paineis");
    if (!paineis) return;
    Array.prototype.forEach.call(paineis.children, function (p) {
      p.classList.toggle("ativo", p.getAttribute("data-painel") === tipo);
    });
    compareBody.scrollTop = 0;
  }

  function alvoCom(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  function montarComparativo() {
    if (!compareWrap || !compareBody) return;
    if (compareBody.getAttribute("data-montado") === "1") return;
    compareBody.setAttribute("data-montado", "1");

    var grupos = [];
    var atual = null;
    var tabela = compareWrap.querySelector("table");
    if (tabela) {
      Array.prototype.forEach.call(tabela.querySelectorAll("tbody tr"), function (tr) {
        if ((tr.className || "").indexOf("cat") >= 0) {
          atual = { titulo: (tr.textContent || "").trim(), linhas: [] };
          grupos.push(atual);
          return;
        }
        var tds = tr.querySelectorAll("td");
        if (tds.length < 4) return;
        if (!atual) { atual = { titulo: "", linhas: [] }; grupos.push(atual); }
        atual.linhas.push({
          nome: (tds[0].textContent || "").trim(),
          basico: (tds[1].textContent || "").trim(),
          flex: (tds[2].textContent || "").trim(),
          pleno: (tds[3].textContent || "").trim()
        });
      });
    }

    var AVISO_ELETRICO = "Veículos híbridos e elétricos têm cobertura para o sistema elétrico e bateria conforme condições do plano. Consulte as condições na cotação.";
    var EXTRAS_ELETRICO = [
      { nome: "Bateria do sistema híbrido / elétrico", basico: "Incluso conforme plano", flex: "Incluso conforme plano", pleno: "Incluso conforme plano" },
      { nome: "Cabo de recarga", basico: "Consulte condições", flex: "Consulte condições", pleno: "Consulte condições" }
    ];

    function gruposDoTipo(tipo) {
      if (tipo !== "eletrico") return grupos;
      return grupos.map(function (g) {
        if (String(g.titulo).toUpperCase().indexOf("COBERTURA") < 0) return g;
        return { titulo: g.titulo, linhas: g.linhas.concat(EXTRAS_ELETRICO) };
      });
    }

    var TIPOS = [
      { id: "moto", rotulo: "MOTO", titulo: "Proteção para moto" },
      { id: "carro", rotulo: "CARRO", titulo: "Proteção para carro" },
      { id: "suv", rotulo: "SUV", titulo: "Proteção para SUV" },
      { id: "eletrico", rotulo: "Híbrido / Elétrico", titulo: "Proteção para Híbrido / Elétrico" },
      { id: "caminhonete", rotulo: "Caminhonete", titulo: "Proteção para caminhonete" },
      { id: "caminhao", rotulo: "Caminhão", titulo: "Proteção para caminhão" },
      { id: "van", rotulo: "Van", titulo: "Proteção para Van" }
    ];
    var CAMINHAO_PLANOS = [
      { id: "m1", rotulo: "1M" },
      { id: "k500", rotulo: "500K" },
      { id: "k300", rotulo: "300K" }
    ];

    var CAMINHAO_GRUPOS = [
      { titulo: "Coberturas", linhas: [
        { nome: "Assistência funeral individual para o associado - valor limitado a R$ 5.000,00", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Colisão integral", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Colisão parcial", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Destombamento - R$ 5.000", m1: "✓", k500: "✓", k300: "—" },
        { nome: "Danos materiais a terceiros", m1: "1M", k500: "500K", k300: "300K" },
        { nome: "Fenômenos da natureza", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Hospedagem emergencial - diária de hotel em caso de emergência R$ 500,00", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Incêndio proveniente de colisão", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Incêndio qualquer natureza", m1: "✓", k500: "—", k300: "—" },
        { nome: "Meio de transporte alternativo", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "PAP - acidente pessoal por passageiro - R$ 10.000,00 (até 5 passageiros)", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Proteção para-brisa", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Proteção vidro/farol/lanterna/retrovisor", m1: "✓", k500: "✓", k300: "—" },
        { nome: "Reboque - 1000 km - colisão", m1: "✓", k500: "✓", k300: "✓" },
        { nome: "Reboque - 200 km pane seca", m1: "—", k500: "✓", k300: "✓" },
        { nome: "Reboque - 400 km - pane", m1: "—", k500: "—", k300: "✓" },
        { nome: "Retorno a domicílio", m1: "—", k500: "—", k300: "✓" }
      ]}
    ];

    var PLANOS = [
      { id: "basico", rotulo: "BÁSICO" },
      { id: "flex", rotulo: "FLEX" },
      { id: "pleno", rotulo: "PLENO" }
    ];

    var SUV_PLANO = "SUV SEDAN FLEX";
    var SUV_GRUPOS = [
      { titulo: "1 Assistência 24h", linhas: [
        { nome: "Carga de bateria", valor: "✓" },
        { nome: "Chaveiro", valor: "✓" },
        { nome: "Guarda de veículo", valor: "Limitado a 2 (duas) diárias (ver regras)" },
        { nome: "Hospedagem emergencial", valor: "Até 2 dias e o limite de R$ 500,00 totais (ver regras)" },
        { nome: "Meio de transporte alternativo", valor: "Até R$ 350,00 em caso de colisão, roubo ou furto" },
        { nome: "Reboque em caso de colisão", valor: "1000 KM (500 KM IDA E 500 KM VOLTA)" },
        { nome: "Reboque em caso de pane elétrica/mecânica", valor: "400 KM (200 KM IDA E 200 KM VOLTA)" },
        { nome: "Reboque em caso de pane seca", valor: "Posto de combustível mais próximo (ver regras)" },
        { nome: "Retorno a domicílio", valor: "Até 25 KM's totais" },
        { nome: "Troca de pneu", valor: "✓" }
      ] },
      { titulo: "2 Cobertura", linhas: [
        { nome: "Colisão", valor: "✓" },
        { nome: "Furto qualificado", valor: "✓" },
        { nome: "Incêndio proveniente de colisão", valor: "✓" },
        { nome: "Perda total", valor: "✓" },
        { nome: "Ressarcimento ao terceiro", valor: "Até R$ 70.000,00 (Danos Materiais)." },
        { nome: "Roubo", valor: "✓" }
      ] },
      { titulo: "3 Extras", linhas: [
        { nome: "Assistência funerária individual", valor: "R$ 5.000,00" },
        { nome: "Carro reserva", valor: "7 DIAS" },
        { nome: "PAP (proteção de acidente a passageiros)", valor: "R$ 10.000,00 (até 5 passageiros)" },
        { nome: "Proteção de vidros", valor: "Para-brisas" },
        { nome: "YOU - Clube de Relacionamento", valor: "✓" }
      ] }
    ];

    var CAMINHONETE_PLANO = "CAMINHONETE FLEX";
    var CAMINHONETE_GRUPOS = [
      { titulo: "1 Assistência 24h", linhas: [
        { nome: "Carga de bateria", valor: "✓" },
        { nome: "Chaveiro", valor: "✓" },
        { nome: "Guarda de veículo", valor: "Limitado a 2 (duas) diárias (ver regras)" },
        { nome: "Hospedagem emergencial", valor: "Até 2 dias e o limite de R$ 500,00 totais (ver regras)" },
        { nome: "Meio de transporte alternativo", valor: "Até R$ 350,00 em caso de colisão, roubo ou furto" },
        { nome: "Reboque em caso de colisão", valor: "1000 KM (500 KM IDA E 500 KM VOLTA)." },
        { nome: "Reboque em caso de pane elétrica/mecânica", valor: "400 KM (200 KM IDA E 200 KM VOLTA)." },
        { nome: "Reboque em caso de pane seca", valor: "Posto de combustível mais próximo (ver regras)" },
        { nome: "Retorno a domicílio", valor: "Até 25 KM's totais" },
        { nome: "Troca de pneu", valor: "✓" }
      ] },
      { titulo: "2 Cobertura", linhas: [
        { nome: "Colisão", valor: "✓" },
        { nome: "Furto qualificado", valor: "✓" },
        { nome: "Incêndio proveniente de colisão", valor: "✓" },
        { nome: "Perda total", valor: "✓" },
        { nome: "Ressarcimento ao terceiro", valor: "Até R$ 70.000,00 (Danos Materiais)." },
        { nome: "Roubo", valor: "✓" }
      ] },
      { titulo: "3 Extras", linhas: [
        { nome: "Assistência funerária individual", valor: "R$ 5.000,00" },
        { nome: "Carro reserva", valor: "7 DIAS" },
        { nome: "PAP (proteção de acidente a passageiros)", valor: "R$ 10.000,00 (até 5 passageiros)." },
        { nome: "Proteção de vidros", valor: "Para-brisas" },
        { nome: "YOU - Clube de Relacionamento", valor: "✓" }
      ] }
    ];

    var VAN_PLANO = "VAN FLEX";
    var VAN_GRUPOS = [
      { titulo: "1 Assistência 24h", linhas: [
        { nome: "Carga de bateria", valor: "✓" },
        { nome: "Chaveiro", valor: "✓" },
        { nome: "Guarda de veículo", valor: "Limitado a 2 (duas) diárias (ver regras)" },
        { nome: "Hospedagem emergencial", valor: "Até 2 dias e o limite de R$ 500,00 totais (ver regras)" },
        { nome: "Meio de transporte alternativo", valor: "Até R$ 350,00 em caso de colisão, roubo ou furto" },
        { nome: "Reboque em caso de colisão", valor: "1000 KM (500 KM IDA E 500 KM VOLTA)." },
        { nome: "Reboque em caso de pane elétrica/mecânica", valor: "400 KM (200 KM IDA E 200 KM VOLTA)." },
        { nome: "Reboque em caso de pane seca", valor: "Posto de combustível mais próximo (ver regras)" },
        { nome: "Retorno a domicílio", valor: "Até 25 KM's totais" },
        { nome: "Troca de pneu", valor: "✓" }
      ] },
      { titulo: "2 Cobertura", linhas: [
        { nome: "Colisão", valor: "✓" },
        { nome: "Furto qualificado", valor: "✓" },
        { nome: "Incêndio proveniente de colisão", valor: "✓" },
        { nome: "Perda total", valor: "✓" },
        { nome: "Ressarcimento ao terceiro", valor: "Até R$ 70.000,00 (Danos Materiais)." },
        { nome: "Roubo", valor: "✓" }
      ] },
      { titulo: "3 Extras", linhas: [
        { nome: "Assistência funerária individual", valor: "Até R$ 5.000,00" },
        { nome: "Carro reserva", valor: "7 DIAS" },
        { nome: "PAP (proteção de acidente a passageiros)", valor: "R$ 10.000,00 (até 5 passageiros)" },
        { nome: "Proteção de vidros", valor: "Para-brisas" },
        { nome: "YOU - Clube de Relacionamento", valor: "✓" }
      ] }
    ];

    function div(cls, txt) {
      var d = document.createElement("div");
      if (cls) d.className = cls;
      if (txt != null) d.textContent = txt;
      return d;
    }

    function listaUnica(painel, titulo, selo, grupos) {
      painel.appendChild(div("cmp-titulo", titulo));
      painel.appendChild(div("cmp-plano-unico", selo));
      var lista = div("cmp-lista ativo");
      grupos.forEach(function (g) {
        var grp = div("cmp-grupo");
        if (g.titulo) grp.appendChild(div("cmp-grupo-tit", g.titulo));
        g.linhas.forEach(function (l) {
          var item = div("cmp-item");
          item.appendChild(div("cmp-nome", l.nome));
          var v = div("cmp-val", l.valor);
          if (l.valor === "✓") v.className += " sim";
          item.appendChild(v);
          grp.appendChild(item);
        });
        lista.appendChild(grp);
      });
      painel.appendChild(lista);
    }

    var abasTipos = div("cmp-tipos");
    var paineis = div("cmp-paineis");

    TIPOS.forEach(function (t) {
      var bt = document.createElement("button");
      bt.type = "button";
      bt.className = "cmp-tipo" + (t.id === "carro" ? " ativo" : "");
      bt.textContent = t.rotulo;
      bt.setAttribute("data-tipo", t.id);
      abasTipos.appendChild(bt);

      var painel = div("cmp-painel" + (t.id === "carro" ? " ativo" : ""));
      painel.setAttribute("data-painel", t.id);

      if (t.id === "moto") {
        var motoBox = compareWrap.querySelector(".moto-box");
        if (motoBox) painel.appendChild(motoBox);
      } else if (t.id === "suv") {
        listaUnica(painel, t.titulo, SUV_PLANO, SUV_GRUPOS);
      } else if (t.id === "caminhonete") {
        listaUnica(painel, t.titulo, CAMINHONETE_PLANO, CAMINHONETE_GRUPOS);
      } else if (t.id === "van") {
        listaUnica(painel, t.titulo, VAN_PLANO, VAN_GRUPOS);
      } else if (t.id === "eletrico") {
        var gruposEletrico = grupos.map(function (g) {
          return {
            titulo: g.titulo,
            linhas: g.linhas.map(function (l) { return { nome: l.nome, valor: l.flex }; })
          };
        }).map(function (g) {
          if (String(g.titulo).toUpperCase().indexOf("COBERTURA") < 0) return g;
          return {
            titulo: g.titulo,
            linhas: g.linhas.concat([
              { nome: "Bateria do sistema híbrido / elétrico", valor: "Incluso conforme plano" },
              { nome: "Cabo de recarga", valor: "Consulte condições" }
            ])
          };
        });
        listaUnica(painel, t.titulo, "HÍBRIDO / ELÉTRICO", gruposEletrico);
      } else {
        painel.appendChild(div("cmp-titulo", t.titulo));

        var abasPlanos = div("cmp-planos");
        var corpo = div("cmp-corpo");

        (t.id === "caminhao" ? CAMINHAO_PLANOS : PLANOS).forEach(function (p, pi) {
          var bp = document.createElement("button");
          bp.type = "button";
          bp.className = "cmp-plano" + (pi === 0 ? " ativo" : "");
          bp.textContent = p.rotulo;
          bp.setAttribute("data-plano", p.id);
          abasPlanos.appendChild(bp);

          var lista = div("cmp-lista" + (pi === 0 ? " ativo" : ""));
          lista.setAttribute("data-lista", p.id);

          (t.id === "caminhao" ? CAMINHAO_GRUPOS : gruposDoTipo(t.id)).forEach(function (g) {
            var grp = div("cmp-grupo");
            if (g.titulo) grp.appendChild(div("cmp-grupo-tit", g.titulo));
            g.linhas.forEach(function (l) {
              var item = div("cmp-item");
              item.appendChild(div("cmp-nome", l.nome));
              var valor = String(l[p.id] == null ? "" : l[p.id]);
              var v = div("cmp-val", valor);
              if (valor === "✓") v.className += " sim";
              else if (valor === "—") v.className += " nao";
              item.appendChild(v);
              grp.appendChild(item);
            });
            lista.appendChild(grp);
          });

          corpo.appendChild(lista);
        });

        painel.appendChild(abasPlanos);
        painel.appendChild(corpo);
      }

      paineis.appendChild(painel);
    });

    compareBody.innerHTML = "";
    compareBody.appendChild(paineis);

    var nota = compareWrap.querySelector(".nota");
    if (nota) compareBody.appendChild(nota);

    compareWrap.style.display = "none";

    Array.prototype.forEach.call(document.querySelectorAll("[data-cat]"), function (linha) {
      linha.addEventListener("click", function () {
        var tipo = linha.getAttribute("data-cat");
        ultimoTipo = tipo;
        openCompare();
        selecionarTipo(tipo);
      });
    });



    paineis.addEventListener("click", function (e) {
      var b = alvoCom(e.target, ".cmp-plano");
      if (!b) return;
      var painel = b.parentNode.parentNode;
      var plano = b.getAttribute("data-plano");
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle("ativo", x === b); });
      Array.prototype.forEach.call(painel.querySelectorAll(".cmp-lista"), function (l) {
        l.classList.toggle("ativo", l.getAttribute("data-lista") === plano);
      });
    });
  }

  try { montarComparativo(); } catch (e) {}

  function openCompare() {
    if (!compareOverlay) return;
    compareOverlay.classList.add("open");
    sincronizarModais();
  }
  function closeCompare() {
    if (!compareOverlay) return;
    compareOverlay.classList.remove("open");
    sincronizarModais();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-compare]"), function (b) {
    b.addEventListener("click", function () {
      openCompare();
      selecionarTipo(ultimoTipo);
    });
  });
  if (compareClose) compareClose.addEventListener("click", closeCompare);
  if (compareOverlay) compareOverlay.addEventListener("click", function (e) { if (e.target === compareOverlay) closeCompare(); });
  if (compareCta) compareCta.addEventListener("click", function () {
    closeCompare();
    openOverlay();
    renderForm();
    try { overlay.scrollTop = 0; } catch (e) {}
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && compareOverlay && compareOverlay.classList.contains("open")) closeCompare();
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-quote]"), function (b) {
    b.addEventListener("click", function () { openOverlay(); renderForm(); });
  });

  closeBtn.addEventListener("click", closeOverlay);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeOverlay(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeOverlay();
  });

  try {
    if (location.pathname === "/" && restaurarEstado()) { openOverlay(); renderPlanos(); }
  } catch (e) {}
  
  var AC = null;
  var interagiu = false;
  function ctxAudio() {
    try {
      if (!AC) {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        AC = new C();
      }
      if (AC.state === "suspended") AC.resume();
      return AC;
    } catch (e) { return null; }
  }
  function tom(freq, dur, tipo, vol, atraso) {
    if (!interagiu) return;
    var c = ctxAudio();
    if (!c) return;
    try {
      var t0 = c.currentTime + (atraso || 0);
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = tipo || "sine";
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    } catch (e) {}
  }
  function somClique() {
    tom(900, 0.05, "square", 0.045, 0);
    tom(1350, 0.035, "square", 0.025, 0.018);
  }
  function somSucesso() {
    tom(784, 0.14, "sine", 0.09, 0);
    tom(1047, 0.16, "sine", 0.09, 0.12);
    tom(1319, 0.30, "sine", 0.09, 0.26);
  }
  function somComemoracao() {
    var notas = [523, 659, 784, 1047, 1319, 1568];
    for (var i = 0; i < notas.length; i++) tom(notas[i], 0.22, "triangle", 0.085, i * 0.12);
    tom(2093, 0.55, "sine", 0.06, 0.78);
  }
  function animar(cores, duracao, qtd, fogos) {
    if (!interagiu) return;
    try {
      var cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99999";
      document.body.appendChild(cv);
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var W = window.innerWidth, H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      var ctx = cv.getContext("2d");
      ctx.scale(dpr, dpr);
      var ps = [];
      function solta(cx, cy, n) {
        for (var i = 0; i < n; i++) {
          var ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
          var vel = 2 + Math.random() * 5;
          ps.push({ x: cx, y: cy, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel,
            c: cores[i % cores.length], s: 3 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35 });
        }
      }
      if (fogos) {
        solta(W * 0.5, H * 0.35, Math.round(qtd * 0.4));
      } else {
        for (var i = 0; i < qtd; i++) {
          ps.push({ x: W * 0.5 + (Math.random() - 0.5) * W * 0.6, y: H * 0.3 + (Math.random() - 0.5) * H * 0.2,
            vx: (Math.random() - 0.5) * 5, vy: -Math.random() * 6 - 1.5,
            c: cores[i % cores.length], s: 3 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3 });
        }
      }
      var inicio = Date.now();
      var proximo = 0;
      function frame() {
        var passou = Date.now() - inicio;
        if (passou > duracao) { try { cv.remove(); } catch (e) {} return; }
        if (fogos && passou > proximo && passou < duracao - 700) {
          proximo = passou + 420;
          solta(W * (0.2 + Math.random() * 0.6), H * (0.2 + Math.random() * 0.35), Math.round(qtd * 0.22));
        }
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < ps.length; i++) {
          var p = ps[i];
          p.vy += fogos ? 0.14 : 0.22;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.r += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.globalAlpha = Math.min(1, (duracao - passou) / 600);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
          ctx.restore();
        }
        requestAnimationFrame(frame);
      }
      frame();
    } catch (e) {}
  }
  document.addEventListener("click", function (ev) {
    interagiu = true;
    try {
      var t = ev.target;
      var alvo = t && t.closest ? t.closest("button, a.btn, .btn, [role=button]") : null;
      if (alvo) somClique();
    } catch (e) {}
  }, true);
  
  setInterval(salvarEstado, 2000);
  window.addEventListener("pagehide", salvarEstado);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") salvarEstado(); });
  })();
</script>
<a class="wa-float" href="https://wa.me/5531981020786?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20a%20prote%C3%A7%C3%A3o%20veicular%20da%20Universo%20AGV." target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.56 4.19 1.62 6.01L4 29l8.13-1.58a12 12 0 0 0 3.9.65h.01C22.68 28.07 28.08 22.67 28.08 16.03 28.08 8.4 22.68 3 16.04 3zm0 22.2h-.01a9.9 9.9 0 0 1-3.6-.68l-.26-.1-4.82.94.96-4.7-.17-.27a9.9 9.9 0 0 1-1.52-5.35c0-5.5 4.48-9.98 9.99-9.98 2.67 0 5.17 1.04 7.06 2.93a9.9 9.9 0 0 1 2.92 7.06c0 5.5-4.48 9.99-9.98 9.99zm5.48-7.48c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>
</a>



<script>
(function(){
  var bar = document.getElementById("mobileBar");
  if (!bar) return;
  function ver(){
    if (window.scrollY > 380) bar.classList.add("show");
    else bar.classList.remove("show");
  }
  window.addEventListener("scroll", ver, { passive: true });
  ver();
})();
</script>
</body>
</html>
`;

const LOGO_URL = "https://drive.usercontent.google.com/download?id=1_qN48rbjmTbe4bqbEO1f4OC_hivO7IuY&export=download&authuser=0";



const PAGINA_POLITICA = "<!DOCTYPE html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Política de Privacidade · Universo AGV</title><style>body{font-family:Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;background:#F7F8FC;color:#0B0B0B;line-height:1.7;margin:0}.topbar{background:#0A0A4A;padding:18px 0}.topbar a{color:#FFB800;text-decoration:none;font-weight:800;font-size:14px}.wrap{max-width:820px;margin:0 auto;padding:0 22px}main{padding:48px 0 64px}h1{font-size:28px;color:#0A0A4A;font-weight:900;letter-spacing:-.6px;margin:0 0 8px}.data{font-size:12.5px;color:#8A8BA0;margin-bottom:32px}h2{font-size:16px;color:#0A0A4A;font-weight:800;margin:32px 0 10px}p,li{font-size:14px;color:#4A4A63;margin:0 0 12px}ul{padding-left:20px}a{color:#1B2CC0}footer{background:#070730;color:#6E6E96;padding:28px 0;font-size:12px;text-align:center}</style></head><body><header class=\"topbar\"><div class=\"wrap\"><a href=\"/\">← Voltar ao site</a></div></header><main class=\"wrap\"><h1>Política de Privacidade</h1><div class=\"data\">Associação Gestão Veicular Universo · CNPJ 14.777.297/0001-00 · atualizado em 13/12/2026</div><p>Esta política explica como a Associação Gestão Veicular Universo trata os dados pessoais coletados neste site, em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p><h2>1. Quem somos</h2><p>Associação Gestão Veicular Universo, CNPJ 14.777.297/0001-00, cadastrada na Susep, com atuação em proteção veicular por associação.</p><h2>2. Quais dados coletamos</h2><ul><li><b>Identificação:</b> nome, CPF, data de nascimento, RG e CNH</li><li><b>Contato:</b> e-mail, telefone e WhatsApp</li><li><b>Endereço:</b> CEP, logradouro, número, complemento, bairro, cidade e estado</li><li><b>Veículo:</b> placa, Renavam, modelo, ano, chassi e CRLV</li><li><b>Navegação:</b> dados de uso do site, quando você aceita cookies de medição</li></ul><h2>3. Para que usamos</h2><ul><li>Realizar a cotação e apresentar os planos disponíveis para o seu veículo</li><li>Registrar a simulação e concluir a contratação junto ao sistema de gestão</li><li>Enviar o link da vistoria, o contrato e comunicações sobre a sua adesão</li><li>Cumprir obrigações legais e regulatórias</li><li>Medir resultados de campanhas publicitárias</li></ul><h2>4. Com quem compartilhamos</h2><p>Seus dados são compartilhados apenas com quem é necessário para prestar o serviço: o sistema de gestão da associação (EVEX), a plataforma de CRM usada no atendimento, o provedor de envio de mensagens e as plataformas de anúncio, para medição de conversão. Não vendemos dados pessoais.</p><h2>5. Por quanto tempo guardamos</h2><p>Os dados de cotação são mantidos enquanto houver interesse comercial e, após a contratação, pelo prazo necessário ao cumprimento de obrigações legais, contratuais e regulatórias.</p><h2>6. Seus direitos</h2><p>Você pode solicitar a confirmação, o acesso, a correção, a portabilidade, a anonimização ou a exclusão dos seus dados, além de revogar consentimentos. Basta entrar em contato pelos canais abaixo.</p><h2>7. Segurança</h2><p>Os dados trafegam por conexão criptografada. As credenciais de acesso ao sistema ficam armazenadas no servidor, nunca no navegador. O acesso é restrito a quem precisa dele para executar o atendimento.</p><h2>8. Contato</h2><p>Para exercer seus direitos ou tirar dúvidas sobre esta política, fale com a gente pelo WhatsApp <a href=\"https://wa.me/5531981020786\">(31) 98102-0786</a>.</p></main><footer>Associação Gestão Veicular Universo · CNPJ 14.777.297/0001-00 · cadastrada na Susep</footer></body></html>";
const PAGINA_TERMOS = "<!DOCTYPE html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Termos de Uso · Universo AGV</title><style>body{font-family:Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;background:#F7F8FC;color:#0B0B0B;line-height:1.7;margin:0}.topbar{background:#0A0A4A;padding:18px 0}.topbar a{color:#FFB800;text-decoration:none;font-weight:800;font-size:14px}.wrap{max-width:820px;margin:0 auto;padding:0 22px}main{padding:48px 0 64px}h1{font-size:28px;color:#0A0A4A;font-weight:900;letter-spacing:-.6px;margin:0 0 8px}.data{font-size:12.5px;color:#8A8BA0;margin-bottom:32px}h2{font-size:16px;color:#0A0A4A;font-weight:800;margin:32px 0 10px}p,li{font-size:14px;color:#4A4A63;margin:0 0 12px}ul{padding-left:20px}a{color:#1B2CC0}footer{background:#070730;color:#6E6E96;padding:28px 0;font-size:12px;text-align:center}</style></head><body><header class=\"topbar\"><div class=\"wrap\"><a href=\"/\">← Voltar ao site</a></div></header><main class=\"wrap\"><h1>Termos de Uso</h1><div class=\"data\">Associação Gestão Veicular Universo · CNPJ 14.777.297/0001-00 · atualizado em 13/12/2026</div><p>Ao utilizar este site e solicitar uma cotação, você concorda com os termos abaixo.</p><h2>1. Objeto</h2><p>Este site permite simular e contratar a proteção veicular oferecida pela Associação Gestão Veicular Universo.</p><h2>2. Natureza do serviço</h2><p>A proteção veicular é oferecida por associação, na modalidade de compartilhamento de custos entre associados. <b>Não é seguro</b> e não se confunde com o seguro de danos a veículos. A Associação Gestão Veicular Universo é cadastrada na Susep sob o CNPJ 14.777.297/0001-00.</p><h2>3. Cotação</h2><p>Os valores apresentados são estimativas calculadas a partir da placa, do município de circulação e do plano escolhido. O valor final é confirmado na contratação e pode variar conforme análise cadastral e vistoria.</p><h2>4. Cadastro e documentos</h2><p>O associado é responsável pela veracidade das informações e dos documentos enviados. O contrato é emitido sempre no nome do titular da CNH enviada. Documentos de terceiros só podem ser usados com autorização do titular.</p><h2>5. Contratação</h2><p>A adesão só se completa após o envio dos documentos, a vistoria do veículo e a assinatura do contrato. A vistoria é feita pelo aplicativo, com login por CPF e e-mail.</p><h2>6. Pagamento</h2><p>A mensalidade é paga por boleto, com o dia de vencimento definido na assinatura do contrato. No ato da contratação é cobrada a adesão do plano, no mesmo valor da mensalidade, paga uma única vez.</p><h2>7. Cancelamento</h2><p>O cancelamento pode ser solicitado a qualquer momento pelos canais de atendimento, observadas as condições do regulamento da associação e eventuais débitos em aberto.</p><h2>8. Veículos não aceitos</h2><p>Não são aceitos veículos 100% elétricos, modelos com mais de 25 anos (moto: 20 anos) e as montadoras Bajaj, BYD, GWM, Haval, Ducati, Royal Enfield, SsangYong, GMC, Agrale, Effa, Changhe, Daihatsu, Holiday, Sundown e Navistar.</p><h2>9. Responsabilidades</h2><p>A associação não se responsabiliza por informações incorretas prestadas pelo usuário, nem por indisponibilidades temporárias do site decorrentes de fatores externos.</p><h2>10. Contato</h2><p>Dúvidas sobre estes termos: WhatsApp <a href=\"https://wa.me/5531981020786\">(31) 98102-0786</a>.</p></main><footer>Associação Gestão Veicular Universo · CNPJ 14.777.297/0001-00 · cadastrada na Susep</footer></body></html>";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/logo") {
      try {
        const r = await fetch(LOGO_URL, { cf: { cacheTtl: 86400, cacheEverything: true } });
        if (!r.ok) return new Response("", { status: 404 });
        return new Response(r.body, {
          headers: {
            "Content-Type": r.headers.get("Content-Type") || "image/png",
            "Cache-Control": "public, max-age=86400"
          }
        });
      } catch (e) {
        return new Response("", { status: 502 });
      }
    }
    if (url.pathname === "/api/diag-erro" && request.method === "POST") {
      try {
        const t = await request.text();
        const limpar = function (v, max) {
          if (v === null || v === undefined) return "";
          let s = String(v);
          s = s.replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[cpf]");
          s = s.replace(/\b[A-Z]{3}[0-9][A-Z0-9][0-9]{2}\b/gi, "[placa]");
          s = s.replace(/\b[A-Z]{3}[0-9]{4}\b/gi, "[placa]");
          s = s.replace(/\b\d{11}\b/g, "[num11]");
          return s.slice(0, 600);
        };
        console.log("DIAG_ERRO " + limpar(t, 600));
      } catch (e) {}
      return new Response(null, { status: 204 });
    }
    if (url.pathname === "/api/cep") {
      const cep = (url.searchParams.get("cep") || "").replace(/[^0-9]/g, "");
      const jh = { "Content-Type": "application/json" };
      if (cep.length !== 8) return new Response(JSON.stringify({ ok: false, erro: "CEP invalido" }), { status: 400, headers: jh });
      let dados = null;
      try {
        const r1 = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
        if (r1.ok) {
          const j = await r1.json();
          if (j && !j.erro) dados = { logradouro: j.logradouro || "", bairro: j.bairro || "", cidade: j.localidade || "", uf: j.uf || "" };
        }
      } catch (e) {}
      if (!dados) {
        try {
          const r2 = await fetch("https://brasilapi.com.br/api/cep/v1/" + cep);
          if (r2.ok) {
            const j2 = await r2.json();
            if (j2 && j2.city) dados = { logradouro: j2.street || "", bairro: j2.neighborhood || "", cidade: j2.city || "", uf: j2.state || "" };
          }
        } catch (e) {}
      }
      if (!dados) return new Response(JSON.stringify({ ok: false, erro: "CEP nao encontrado" }), { status: 404, headers: jh });
      return new Response(JSON.stringify({ ok: true, cep: cep, logradouro: dados.logradouro, bairro: dados.bairro, cidade: dados.cidade, uf: dados.uf }), { headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=86400" } });
    }
    if (url.pathname === "/api/contratar" && request.method === "POST") {
      try {
        const corpo = await request.text();
        const r = await env.COTACAO.fetch("https://cotacao/api/contratar?key=" + encodeURIComponent(env.SITE_TOKEN || ""), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: corpo
        });
        const textoUp = await r.text();
      let finalUp = textoUp;
      try { JSON.parse(textoUp); } catch (e) { finalUp = JSON.stringify({ ok: false, erro: "Falha na contratação (HTTP " + r.status + "): " + String(textoUp).slice(0, 200) }); }
      return new Response(finalUp, { status: r.status, headers: { "Content-Type": "application/json; charset=utf-8" } });
      } catch (e) {
        return new Response(JSON.stringify({ ok: false, erro: e.message }), { status: 502, headers: { "Content-Type": "application/json" } });
      }
    }
    if (url.pathname === "/privacidade") {
      return new Response(PAGINA_POLITICA, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    }
    if (url.pathname === "/termos") {
      return new Response(PAGINA_TERMOS, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    }
    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\n", { headers: { "Content-Type": "text/plain" } });
    }
    return new Response(HTML, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache, must-revalidate",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }
};
