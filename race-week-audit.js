/* November 30 audit: let models use the screen; size controls to their contents. */
(() => {
 'use strict';
 const css=`
 html[data-race-week] body{font-size:clamp(16px,1.55vw,20px)}
 html[data-race-week] .race-app{padding:clamp(8px,1.1vw,14px);gap:8px}
 html[data-race-week] h1{font-size:clamp(22px,2.5vw,34px);line-height:1.12}
 html[data-race-week] :is(.race-prompt,.activity>.prompt){font-size:clamp(16px,1.7vw,22px);line-height:1.25}
 html[data-race-week] .workspace{grid-template-columns:minmax(0,1fr) minmax(185px,.24fr);gap:12px}
 html[data-race-week] .answers{padding:12px;gap:12px;font-size:18px}
 html[data-race-week] .answers h2{font-size:20px}
 html[data-race-week] .answer-field select{width:max-content;max-width:100%;min-width:7ch;min-height:44px;height:44px;padding:5px 10px;font-size:18px;align-self:start}
 html[data-race-week] .answer-field>span{font-size:17px}
 html[data-race-week] .summary strong{font-size:1.25em}
 html[data-race-week] .race-footer button{height:44px;min-height:44px;padding:5px 11px;font-size:16px;width:max-content}
 html[data-race-week] .race-footer p{font-size:clamp(14px,1.35vw,17px)}
 html[data-race-week] body .race-app :is(.garage,.team,.number-pad,.machine-pad){box-shadow:none!important;translate:none!important}
 html[data-race-week] .number-tile{height:44px;min-height:44px;min-width:44px;font-size:24px;line-height:1.05;padding:4px 10px;flex:0 0 auto}
 html[data-race-week] .number-bank{gap:8px;padding:7px;min-height:60px;align-content:center}
 html[data-race-week] .number-pad{height:54px;min-height:54px;font-size:30px}
 html[data-race-week] .number-pad .number-tile{height:44px;width:max-content;max-width:calc(100% - 8px);min-height:44px;font-size:26px;padding:3px 10px}
 html[data-race-week] .pattern-stop{padding:7px;gap:6px}
 html[data-race-week] .stop-picture{height:100%;min-height:0;grid-template-rows:minmax(0,1fr) auto}
 html[data-race-week] .stop-picture img{width:100%;height:100%;min-height:35px;max-height:170px;object-fit:contain}
 html[data-race-week] .stop-picture b{font-size:24px;line-height:1.1}
 html[data-race-week] .order-pad{grid-template-rows:auto 48px;gap:5px}
 html[data-race-week] .order-pad button{height:48px;min-height:48px;width:72px;max-width:100%;justify-self:center;font-size:26px}
 html[data-race-week] .share-bank{grid-template-rows:auto minmax(0,100px) auto;align-content:center;justify-items:center;gap:10px}
 html[data-race-week] .share-bank .supply-piece{width:min(100%,112px);height:100%;min-height:44px;max-height:100px;padding:6px;display:grid;place-items:center}
 html[data-race-week] .supply-piece img{width:100%;height:100%;max-height:84px;min-height:0;object-fit:contain}
 html[data-race-week] .supply-piece .tyre-picture{width:min(84px,100%);height:100%;max-height:84px;object-fit:contain}
 html[data-race-week] .garage-grid .group-card{height:min(100%,170px);max-height:170px;align-self:start}
 html[data-race-week] .garage-grid .cars img{max-height:none}
 html[data-race-week] .team-pieces .share-piece{height:min(100%,68px);max-height:68px;align-self:start}
 html[data-race-week] .team-pieces .share-piece:has(.tyre-picture){width:min(100%,76px);justify-self:center}
 html[data-race-week] .share-piece .tyre-picture{width:100%;height:100%;max-height:62px;object-fit:contain;pointer-events:none}
 html[data-race-week] .team-slot{display:grid;grid-template-rows:minmax(0,1fr) 44px;gap:6px;min-height:0;min-width:0}
 html[data-race-week] .team-slot>.team{grid-template-rows:auto minmax(0,1fr)}
 html[data-race-week] .team-quantity{display:flex;justify-content:center;position:relative;min-width:0;min-height:0}
 html[data-race-week] .team-quantity select{width:max-content;max-width:100%;min-width:0;min-height:44px;height:44px;font-size:16px;line-height:1.1;padding:3px 7px}
 html[data-race-week] .quantity-label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 html[data-race-week] .circuit-model{grid-template-rows:auto minmax(0,1fr) auto;gap:8px}
 html[data-race-week] .circuit-labels{display:flex;justify-content:center;gap:16px;font-size:20px;line-height:1.2;flex-wrap:wrap}
 html[data-race-week] .circuit-labels span{border:1px solid #b2c7d2;background:#fffef4;border-radius:10px;padding:5px 12px}
 html[data-race-week] .circuit-picture{min-width:0;min-height:0;display:grid;place-items:center;position:relative}
 html[data-race-week] .circuit-art{display:block;width:100%;height:100%;min-height:0;overflow:visible}
 html[data-race-week] body .circuit-art .circuit-side{fill:none!important;stroke:transparent!important;stroke-width:44px;vector-effect:non-scaling-stroke;pointer-events:stroke;filter:none!important;touch-action:manipulation}
 html[data-race-week] body .circuit-art .circuit-side:focus-visible{stroke:#8050af55!important}
 html[data-race-week] .circuit-progress{fill:none;stroke:transparent;stroke-width:6px;vector-effect:non-scaling-stroke;pointer-events:none}
 html[data-race-week] .circuit-progress[data-traced=true]{stroke:#52c58b}
 html[data-race-week] .circuit-trace-controls{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap}
 html[data-race-week] .circuit-trace-controls button{height:44px;min-height:44px;padding:4px 9px;font-size:16px;white-space:nowrap}
 html[data-race-week] .circuit-trace-controls button[aria-pressed=true]{background:#d8f1df!important;border-color:#529a72!important}
 html[data-race-week] .circuit-trace-count{font-size:16px;padding:5px 10px;white-space:nowrap;position:relative}
 html[data-race-week] .machine-pad{min-height:84px;padding:8px}
 html[data-race-week] .machine-pad button{height:48px;min-height:48px;min-width:64px;font-size:24px}
 html[data-race-week] .unit-machine b{font-size:clamp(26px,3.1vw,42px)}
 html[data-race-week] .unit-tools button{height:44px;min-height:44px;width:44px;padding:0;font-size:24px}
 html[data-race-week] body .race-app .ruler .tick{box-shadow:none!important;translate:none!important}
 html[data-race-week] .race-heading img{height:38px;width:62px}
 html[data-race-week] .race-app :is(.cars img,.array-car img,.share-piece img){object-fit:contain;min-height:0}
 html[data-race-week] .strategy{grid-template-columns:minmax(0,5fr) minmax(100px,1fr)}
 html[data-race-week] .strategy.two-ways{grid-template-columns:repeat(2,minmax(0,1fr))}
 html[data-race-week] .strategy-row{font-size:clamp(20px,2.35vw,30px);gap:7px}
 html[data-race-week] .strategy-row .phrase{font-size:clamp(16px,1.65vw,22px)}
 html[data-race-week] :is(.strategy-field select,.strategy-slot,.strategy-bank button){font-size:clamp(18px,1.9vw,25px);min-height:44px;height:44px;padding:3px 8px;min-width:2.8em;max-width:100%;line-height:1.1}
 html[data-race-week] .strategy-help{font-size:18px;gap:5px}
 html[data-race-week] .strategy-help select{width:100%;min-height:44px;font-size:17px}
 html[data-race-week] .strategy-bank{gap:9px;padding:3px}
 html[data-race-week] .strategy-tokens{height:min(100%,180px);width:100%}
 html[data-race-week] .strategy-art img{padding:8px}
 html[data-race-week] .vertical-result select{min-height:44px;max-height:62px;font-size:clamp(26px,3vw,40px)}
 html[data-race-week] :is(.vertical-place>button,.vertical-trade,.borrow-trade){font-size:16px;min-height:44px;padding:4px 8px}
 html[data-race-week] .simple-subtraction-grid select{min-height:44px;max-height:62px}
 html[data-race-week] .simple-subtraction-art{max-width:210px}
 @media(max-width:850px) and (orientation:portrait){
  html[data-race-week] .workspace{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}
  html[data-race-week] .answers{padding:9px;gap:9px;grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}
  html[data-race-week] .answer-field select{width:100%;height:44px;font-size:18px}
  html[data-race-week] .pattern-stop .stop-picture{grid-template-rows:1fr;grid-template-columns:minmax(0,1fr) auto;height:100%}
  html[data-race-week] .stop-picture img{max-height:145px;min-height:35px}
  html[data-race-week] .strategy{grid-template-columns:minmax(0,5fr) minmax(78px,1fr)}
  html[data-race-week] .strategy-row{font-size:24px;gap:6px}
  html[data-race-week] .strategy-row .phrase{font-size:18px}
  html[data-race-week] :is(.strategy-field select,.strategy-slot,.strategy-bank button){font-size:21px}
 }
 @media(max-width:600px){
  html[data-race-week] .answers{grid-template-columns:repeat(2,minmax(0,1fr));font-size:16px}
  html[data-race-week] .answer-field>span{font-size:14px}
  html[data-race-week] .answer-field select{font-size:16px;padding-inline:6px}
  html[data-race-week] .strategy-row{font-size:19px}
  html[data-race-week] .strategy-row .phrase{font-size:16px}
  html[data-race-week] :is(.strategy-field select,.strategy-slot,.strategy-bank button){font-size:18px;padding:3px 5px;min-width:2.5em}
  html[data-race-week] .number-pad{font-size:26px}
  html[data-race-week] .race-footer p{font-size:13px}
  html[data-race-week] .race-footer button{font-size:14px;padding-inline:8px}
 }
 @media(max-height:470px){
  html[data-race-week] .race-app{gap:5px;padding:7px}
  html[data-race-week] .race-heading img{height:30px}
  html[data-race-week] h1{font-size:25px}
  html[data-race-week] .race-prompt{font-size:18px}
  html[data-race-week] .race-footer p{font-size:14px}
  html[data-race-week] .answers{padding:9px;gap:9px}
  html[data-race-week] .share-bank{grid-template-rows:auto minmax(0,80px) auto}
 }
 @media print{html[data-race-week] :is(.number-tile,.strategy-slot,.strategy-bank button){box-shadow:none!important}}
 `;
 for(const name of ['race-week','november-addition']){
  let html=window.ML_ENGINES[name];
  html=html.replace('</head>','<style id="raceWeekAudit">'+css+'</style></head>');
  html=html.replace(/<body([^>]*)>/i,'<body$1><script>if(window.ML_CONFIG?.raceWeek)document.documentElement.dataset.raceWeek="true";</'+'script>');
  window.ML_ENGINES[name]=html;
 }
 const style=document.createElement('style');
 style.textContent=`
 html[data-race-homework] #homeworkClassPicker>button{min-height:52px!important;padding:5px 12px!important;max-width:210px!important}
 html[data-race-homework] #homeworkClassPicker>button strong{font-size:clamp(20px,2.1vw,28px)!important}
 html[data-race-homework] #homeworkClassPicker>button img{height:40px!important;width:40px!important}
 html[data-race-homework] #homeworkDayDropdown{width:max-content!important;flex:0 1 auto!important;min-width:210px!important;max-width:100%!important;min-height:44px!important;padding:5px 10px!important}
 html[data-race-homework] .lesson-tools{gap:8px!important}
 html[data-race-homework] .lesson-tools>.group-picker{justify-content:flex-start!important}
 html[data-race-homework] .lesson-footer>button{min-height:44px!important;padding:5px 11px!important;font-size:16px!important}
 html[data-race-homework] .lesson-footer #check{min-width:138px!important}
 @media(max-width:600px){html[data-race-homework] #homeworkDayDropdown{min-width:0!important;width:100%!important}html[data-race-homework] .lesson-footer>button{font-size:14px!important}}
 `;
 document.head.append(style);
 function sync(){document.documentElement.toggleAttribute('data-race-homework',Boolean(window.ML_RACE_WEEK?.schoolWeeks?.includes(window.ML_APP?.homeworkWeek())));}
 document.addEventListener('DOMContentLoaded',()=>{sync();new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-view','data-grade']});},{once:true});
})();
