(()=>{document.title="熵与克劳修斯不等式 · 物理化学 § 3.3";const An=document.createElement("style");An.textContent=`/*Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

Digitized data copyright (c) 2010 Google Corporation.
Copyright (c) 2012 Red Hat, Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
*/
@font-face{font-family:JTText;src:url(assets/JTText-100-normal.960768cf1a10e84b.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:JTMono;src:url(assets/JTMono-400-normal.72f4d400fe32b390.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:JTMono;src:url(assets/JTMono-500-normal.99b42777ec55b62b.woff2) format("woff2");font-weight:500 900;font-style:normal;font-display:swap}
@font-face{font-family:JTMath;src:url(assets/JTMath-400-normal.985009a3c77fd21a.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:JTMath;src:url(assets/JTMath-400-italic.ad52df8535e59310.woff2) format("woff2");font-weight:400;font-style:italic;font-display:swap}
*{box-sizing:border-box}
:root{--paper:#f7f7f5;--ink:#101010;--soft:#51514c;--line:#cdcdc8;--fill:#eaeae5;--white:#fff;--dim:#f5f5f2;--dot:#deded8;--mono:JTMono,"SFMono-Regular",Consolas,monospace;--math:JTMath,"Times New Roman",serif;--sans:JTText,"PingFang SC","Microsoft YaHei",sans-serif}
body.dark{--paper:#151615;--ink:#f5f5ef;--soft:#c6c6be;--line:#53554f;--fill:#30322f;--white:#1d1e1d;--dim:#252624;--dot:#353632;color-scheme:dark}
html,body{height:100%;margin:0;overflow:hidden;overscroll-behavior:none}body{font:17px/1.5 var(--sans);color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased;user-select:none;touch-action:manipulation}
button,input{font:inherit;color:inherit;border-radius:0}button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 14px;font-size:15px;font-weight:500;background:var(--dim);border:1px solid var(--line);cursor:pointer;white-space:nowrap}
button:hover{border-color:var(--ink);background:var(--fill)}button.sel{border-color:var(--ink);background:var(--fill);box-shadow:inset 0 -3px var(--ink);font-weight:700}
button.major,.inverse{background:var(--ink);color:var(--white);border-color:var(--ink)}button.major:hover{opacity:.82}button:active{translate:0 1px}
button:disabled{opacity:.28;cursor:default}button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline:2px dashed var(--ink);outline-offset:3px}
figure,h1,h2,h3,h4,p{margin:0}small,.small{font-size:14px;color:var(--soft)}.mono,output{font-family:var(--mono);font-variant-numeric:tabular-nums}
sub,sup{font-size:.63em;line-height:0}sub{vertical-align:-.28em}i,.math{font-family:var(--math);font-weight:400}.math{white-space:nowrap}.math sub{font-style:normal}
svg{display:block;overflow:visible;color:var(--ink)}svg text{font:16px var(--sans);fill:currentColor}svg .tick{font:15px var(--mono);fill:var(--soft)}svg .var{font:italic 24px var(--math)}svg .lab{font:600 17px var(--sans)}svg .tag{font:600 15px var(--mono);fill:var(--white)}svg .outline{paint-order:stroke;stroke:var(--white);stroke-width:6px;stroke-linejoin:round}
[data-drag],input[type=range],.digit{touch-action:none;cursor:ew-resize}svg[data-drag=air]{cursor:crosshair}
input[type=range]{appearance:none;width:100%;height:26px;background:linear-gradient(var(--line),var(--line)) center/100% 4px no-repeat;margin:2px 0;display:block}
input[type=range]::-webkit-slider-thumb{appearance:none;width:18px;height:18px;background:var(--ink);border:2px solid var(--white);outline:1px solid var(--ink)}
input[type=range]::-moz-range-thumb{width:16px;height:16px;background:var(--ink);border-radius:0;border:2px solid var(--white);outline:1px solid var(--ink)}
#stage,.mini{position:absolute;width:1280px;height:720px;transform-origin:0 0;background:radial-gradient(var(--dot) .85px,transparent 1.1px) 0 0/24px 24px,var(--paper);overflow:hidden}
#page,.surface{position:absolute;inset:0 58px 54px}header{height:133px;padding-top:40px}
h1,.eyebrow{display:flex;align-items:center;gap:14px;font-size:32px;line-height:1.26;letter-spacing:.012em;font-weight:700}
h1:before,.eyebrow:before{content:'';display:block;width:21px;height:28px;transform:skew(-11deg);background:linear-gradient(90deg,var(--ink) 0 47%,transparent 47% 65%,var(--soft) 65%)}
header p{font-size:17px;color:var(--soft);margin-top:11px}
header .corner{float:right;font-size:14px;letter-spacing:.05em;color:var(--soft);font-weight:500;padding-top:8px}
.content{height:533px;position:relative}.panel{background:var(--white);border:1px solid var(--line);min-width:0;position:relative}
.padded{padding:22px 25px}.two{display:grid;grid-template-columns:1.65fr 1fr;gap:24px;height:100%}
.row,.between,.group,.center,.opening{display:flex;align-items:center;gap:10px}.between{justify-content:space-between}.center,.opening{justify-content:center}.group{gap:6px}.spread{display:flex;flex-direction:column;justify-content:space-between}
.vbox{display:flex;flex-direction:column;gap:16px}.rule{height:1px;background:var(--line)}.fill{background:var(--fill)}.thin{font-weight:400}
.hint{border-left:3px solid var(--ink);padding:10px 15px;font-size:15px;line-height:1.5;background:var(--fill)}
.label{font-size:15px;font-weight:600}.big{font-size:29px}.readout{font:600 30px/1.25 var(--mono);letter-spacing:-.03em}
.window{border:1px solid var(--ink);padding:14px 16px;background:var(--dim);border-left-width:4px}.window[data-double]{cursor:pointer}
.window .readout{margin-top:6px}.obscure{border:1px dashed var(--soft);letter-spacing:.12em;padding:3px 15px;display:inline-block;font:20px var(--mono);color:var(--soft)}.chip{border:1px solid var(--ink);font:600 13px var(--mono);padding:4px 8px;background:var(--fill);display:inline-block}
.plot{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:14px 12px}.plot svg{width:100%;max-height:100%;min-height:0}.plot figcaption{align-self:stretch;font-size:14px;color:var(--soft);border-top:1px solid var(--line);padding:10px 9px 1px;margin-top:8px}
.drum{display:flex;gap:4px;align-items:center;font:600 27px var(--mono);height:51px}
.digit{height:46px;min-width:34px;position:relative;font:inherit;padding:0 7px;border-color:var(--ink);cursor:ns-resize;overflow:hidden}
.digit:before,.digit:after{content:'';position:absolute;left:3px;right:3px;height:1px;background:var(--line);top:4px}.digit:after{top:auto;bottom:4px}.digit:hover{background:var(--ink);color:var(--white)}
.drum small{margin:0 9px 0 6px;font-size:16px}.drum .edit{margin-left:auto;font:14px var(--sans);min-height:31px;padding:4px 9px}.drum input{font:inherit;width:175px;background:var(--white);border:1px solid;padding:3px 8px}
.opening{height:100%;justify-content:space-between;position:relative}.intro{width:47%;flex:none;position:relative;z-index:1}.eyebrow{font-size:16px;letter-spacing:.085em}.hero{font-size:74px;line-height:1.28;letter-spacing:.038em;margin:35px 0 9px;font-weight:700}.en{font-size:18px;letter-spacing:.093em;font-weight:500;color:var(--soft);white-space:nowrap}.subtitle{border-left:4px solid var(--ink);padding-left:15px;margin-top:52px;font-size:20px;letter-spacing:.04em}
.plate{width:55%;position:absolute;right:-18px;top:50%;transform:translateY(-50%)}.plate svg{width:100%}.intro .chapterNo{font:700 108px/1 var(--mono);color:var(--line);margin:32px 0 20px}.intro h2{font-size:44px;line-height:1.32;letter-spacing:.015em;white-space:nowrap}
.intro p{font-size:19px;color:var(--soft);line-height:1.85;margin-top:22px}.keywords{margin-top:37px;white-space:pre;font-size:15px;letter-spacing:.07em;font-weight:600}
footer{position:absolute;bottom:4px;left:58px;right:58px;border-top:1px solid var(--line);height:40px;font-size:13px;display:flex;align-items:center;gap:16px;font-weight:500;color:var(--soft)}
footer .credit:before{content:'';display:inline-block;width:7px;height:7px;background:var(--ink);margin:0 9px 1px 0}footer .credit{margin-right:auto}footer button{min-height:29px;font-size:13px;padding:3px 10px}
#progress{position:absolute;bottom:0;left:0;height:3px;background:var(--ink);transition:width .21s}
#hud{display:flex;position:absolute;left:50%;bottom:42px;transform:translate(-50%,8px);padding:6px;opacity:0;pointer-events:none;white-space:nowrap;z-index:6;box-shadow:0 6px 24px #0002;background:var(--white);border:1px solid var(--line);transition:.2s}
#hud.up,#hud:focus-within{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
#hud button{background:none;border:none;border-right:1px solid var(--line);font-size:14px;min-height:34px;padding:4px 12px}
#hud button:hover{background:var(--fill)}
#layer:not(:empty){position:absolute;inset:0;background:#0006;z-index:10;display:flex;justify-content:flex-end;animation:appear .19s}
.drawer{position:relative;height:100%;width:518px;background:var(--white);border-left:1px solid var(--ink);padding:28px 30px;overflow:auto;user-select:text;overscroll-behavior:contain}
.drawer h2{font-size:22px}.drawer h3{font-size:15px;border-top:1px solid var(--line);margin:22px 0 7px;padding-top:15px}.drawer p{font-size:16px;line-height:1.85}.drawer a{color:inherit;display:block;margin-top:10px;text-underline-offset:4px}
.drawer .filters{flex-wrap:wrap;margin:16px 0}.filters button{font-size:14px;padding:5px 9px}.drawer details{padding:14px 3px;border-top:1px solid var(--line)}summary{font-weight:600;cursor:pointer;font-size:16px}.drawer details p{padding:9px 0}.index{width:100%;background:var(--paper);padding:18px 30px}.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:9px 13px;margin-top:14px}.thumb{height:145px;display:block;text-align:left;white-space:normal;position:relative;overflow:hidden;padding:0;background:var(--white)}.mini{transform:scale(.18);top:0;left:0;pointer-events:none}.thumb>span{position:absolute;left:0;bottom:0;right:0;padding:5px 7px;background:var(--white);font-size:12px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;border-top:1px solid var(--line)}.thumb.now>span{background:var(--ink);color:var(--white)}
.thumb.now{outline:2px solid var(--ink)}.index .grid{grid-template-columns:repeat(6,1fr)}.thumb{height:138px}.mini{transform:scale(.15)}
@keyframes appear{from{opacity:.08}to{opacity:1}}.arrive{animation:appear .22s}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.station{height:390px;display:flex;flex-direction:column;padding:10px 22px 14px}
.station>.rig{height:280px;width:100%;flex:1;min-height:0}.piston:hover rect:last-child{stroke-width:3;stroke-dasharray:7 4}.labtop{height:36px}.labtop button{font-size:14px}
.timeline{gap:13px;margin-top:5px}.timeline output{width:64px;text-align:right;flex-shrink:0}.timeline svg{width:65px}.timeline button{font-size:14px;padding:5px 10px}.timeline button:first-child{width:100px;flex:none}
.shares,.works{height:129px;margin-top:14px;padding:14px 26px;background:var(--white);border:1px solid var(--line)}.shares>div{flex:1}.shares .big{font-size:26px;margin-top:4px}.shares .mono{font-size:23px}
.works{padding:11px 26px}.works .math{font-size:24px}.works>.between:first-child>div{min-width:42%}.bars{margin:8px 0 2px;font:16px var(--mono)}.bars>span{width:136px;flex-shrink:0;text-align:center}.baraxis{position:relative;flex:1;height:34px;background:linear-gradient(transparent 48%,var(--line) 48% 53%,transparent 53%)}
.baraxis:before{content:'';position:absolute;left:50%;height:100%;width:1px;background:var(--ink)}.baraxis b{position:absolute;background:var(--ink);height:18px;top:8px}.baraxis b:first-child{background:repeating-linear-gradient(45deg,var(--soft) 0 1px,var(--white) 1px 4px);outline:1px solid var(--ink)}
.blueprint{animation:dissolve 1.45s both}.jacket{animation:uncover 4s both}.plate .rig{isolation:isolate}
@keyframes dissolve{0%,36%{opacity:1}100%{opacity:0}}@keyframes uncover{0%,31%{transform:none}50%{opacity:1}90%,100%{transform:translateY(-290px);opacity:0}}
.macro{margin:auto;width:1140px;padding:26px 36px}.microbody{display:flex;justify-content:space-between;align-items:center;height:520px}.origin{width:550px;text-align:center;position:relative}.origin p{margin-top:22px}.callout{position:absolute;top:-14px;width:100%}.lens{width:476px;overflow:hidden;border-radius:50%;border:2px solid var(--ink);animation:lens .55s both;transform-origin:left center}
.lens .zoom{transform-origin:50% 50%;animation:zoom 4s both}.tracer{animation:drift 3.8s linear infinite}
@keyframes zoom{from{transform:scale(1)}to{transform:scale(1.43)}}@keyframes lens{from{opacity:0;transform:scale(.35)}}@keyframes drift{from{transform:translateX(50px)}to{transform:translateX(550px)}}
@media(prefers-reduced-motion:reduce){.jacket,.blueprint{display:none}.tracer{transform:translateX(300px)}}
.paused *{animation-play-state:paused!important}
.frac,.partial{display:inline-flex;align-items:center;vertical-align:middle;line-height:1.16}.frac{flex-direction:column;justify-content:center;gap:.06em}.frac>span{padding:0 .14em;min-width:100%;text-align:center}.frac>span:first-child{border-bottom:.046em solid currentColor;padding-bottom:.1em}.partial>span:not(.frac){font:1.38em var(--math);transform:scaleY(1.64);font-weight:300}.partial>sub{align-self:flex-end;line-height:.95}.partial[data-tip]{cursor:help;touch-action:none}.partial[data-tip]:hover,.partial[data-tip]:focus{background:var(--fill)}
.board{height:481px;padding:0 25px;display:flex;flex-direction:column;margin-bottom:12px}.boardhead{height:60px;margin-bottom:14px;border-bottom:1px solid var(--line)}.segments button{height:30px;min-height:0;width:37px;border:none;padding:0;background:linear-gradient(var(--line),var(--line)) center/31px 5px no-repeat;box-shadow:none}
.segments button.sel{background:linear-gradient(var(--ink),var(--ink)) center/31px 7px no-repeat}
.segments button.past{background:linear-gradient(var(--soft),var(--soft)) center/31px 5px no-repeat}
.expression{display:flex;justify-content:center;align-items:center;gap:.28em;font:46px/1.36 var(--math);white-space:nowrap;min-height:146px;flex:1}
.expression [data-id]{display:inline-block;position:relative}.expression [data-id].hot{background:var(--fill);box-shadow:0 3px var(--ink)}
.expression .partial{font-size:.84em}.expression .frac .partial{font-size:.78em}
.proof{margin:0 auto 23px;display:flex;justify-content:center;gap:30px;align-items:center;color:var(--soft);font-size:16px;height:92px}.proof .rig{width:265px}.exprnote{font-size:17px;font-weight:500}.proof .math{font-size:25px}
.auxbox{padding:14px 24px;background:var(--dim);border-top:1px solid var(--line);margin:0 -25px;min-height:127px;display:flex;align-items:center;gap:25px;justify-content:space-between}
.auxbox .readout{min-width:177px;text-align:right}.auxbox .math{font-size:25px}.auxbox .formula{font-size:27px}
#tip{position:absolute;bottom:20px;left:0;right:0;text-align:center;background:var(--ink);color:var(--white);padding:11px;z-index:3}
.formula{font:28px var(--math);display:flex;justify-content:center;align-items:center;gap:10px}
.integral{font-size:1.8em;display:inline-block;position:relative;line-height:1;margin-right:.5em}.integral>span{font-size:.32em;position:absolute;left:1.5em;top:0}.integral>span:last-child{top:auto;bottom:0;left:1em}
.overview{height:100%;display:flex;flex-direction:column;justify-content:center}.samples{border-collapse:collapse;width:100%;background:var(--white);table-layout:fixed}.samples th,.samples td{border:1px solid var(--line);padding:6px 8px;text-align:center}.samples th{font-size:15px;font-weight:600;background:var(--fill);height:41px}.samples td{height:62px}.sample{font-size:19px}.samples .delta{border-left:3px solid var(--ink);background:var(--dim)}.delta output{font-size:20px;font-weight:bold}
.conditions{display:flex;flex-direction:column;gap:5px;font:500 18px/1.4 var(--mono)}.conditions b{margin-bottom:6px}.samples .group button{min-width:78px}.samples button:disabled{opacity:.62}.samples button.sel:disabled{opacity:1;color:var(--white);background:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.chapter{position:relative;padding:12px 19px;height:174px;cursor:pointer}.chapter:hover,.chapter.done{border-color:var(--ink)}
.chapter h3{font-size:20px;margin:1px 0 6px}.chapter p{font-size:15px}.circle{padding:0;background:none;border:0;font:23px/1 var(--sans);height:26px;min-height:0}.circle:disabled{opacity:.75;pointer-events:none}.chapter>div:last-child{position:absolute;bottom:10px;left:19px;right:19px;color:var(--soft);font-size:13px;border-top:1px dashed var(--line);padding-top:7px}
.overviewline{height:61px}.endrow{height:85px}.final section{padding:22px 19px;height:123px}.final h3{font-size:18px;margin-top:14px}.chapterAir{width:49%}
.compare7{display:grid;grid-template-columns:1fr 1fr;gap:20px;height:387px}.miniExp{height:162px;display:flex;align-items:center;justify-content:center}.miniExp svg{width:100%;max-height:100%}.below7{height:126px;justify-content:space-between;margin-top:20px;padding:15px 27px;gap:24px}.below7 p{font-size:16px;margin-top:5px}
.tri{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}.tri>div{text-align:center;background:var(--dim);border-right:1px solid var(--line);padding:8px}.tri>div:last-child{background:var(--ink);color:var(--white);border:0}.tri .math{font-size:22px}.tri output{font-size:22px;display:block;font-weight:bold}.tri small,.inverse small{color:inherit}.tri+div .group button{flex:1}
.gasrow{display:grid;grid-template-columns:65px 105px 1fr 144px;gap:10px;align-items:center;padding:0 10px;font-size:17px;width:100%;height:57px;background:none;border:none;border-bottom:1px solid var(--line);text-align:right}
.gasrow>*:first-child{text-align:left}.gasrow.chosen{background:var(--fill);box-shadow:inset 4px 0 var(--ink)}.gasrow.locked{outline:1px dashed var(--ink);outline-offset:-4px}
.headrow{background:var(--dim);font-size:14px;height:42px;font-weight:600}.signed{height:100%;display:flex;position:relative;align-items:center}.signed:before{content:'';position:absolute;left:50%;width:1px;background:var(--ink);height:100%}.signed b{position:absolute;background:var(--ink);height:19px;min-width:0}.locked .signed b{background:repeating-linear-gradient(45deg,var(--soft) 0 1.5px,var(--white) 1.5px 4px);outline:1px solid var(--ink)}.thermo{padding:20px}.thermo>div+div{margin-top:8px;font-size:15px}.tinyRig{width:100%;height:115px}.tinyRig svg{height:100%;width:100%}.preset button{flex:1;flex-direction:column;min-height:51px;gap:0}.preset small{font-size:12px}.p18 .window .readout,.p19 .window .readout{font:600 24px var(--sans)}.p18 .plot>.original{height:430px}
.exercises{display:flex;flex-direction:column;gap:16px}.exercise{height:161px;display:grid;grid-template-columns:95px 1fr auto;padding:27px 28px;align-items:center}.exercise .spread{height:92px}.exercise h3{font-size:21px}.qno{font:600 54px var(--mono);color:var(--line)}.explain{color:var(--soft);font-size:16px}.explain b{color:var(--ink)}
.original{display:block;filter:grayscale(1);margin:auto;max-width:100%;max-height:100%;object-fit:contain}.origBox,.confirm{padding:26px 28px;margin:auto}.origBox{max-width:90%;max-height:96%}.origBox img{max-height:536px;margin:12px auto}.origBox h2{font-size:20px}.confirm p{margin:18px 0}.keyline{font-size:14px;margin-top:13px}.focus footer,.focus #progress{visibility:hidden}.mini *{animation:none!important}.mini .jacket,.mini .blueprint{display:none}
.narrow #page{inset:0 26px 80px}.narrow #page header{height:195px}.narrow #page header .corner{float:none;display:block;font-size:17px;margin-bottom:5px}.narrow #page header p{font-size:18px}.narrow #page .content{height:1018px}.narrow #page .two{grid-template-columns:1fr;grid-template-rows:510px 1fr;gap:16px}
.narrow #page .opening{flex-direction:column;justify-content:center;gap:60px}.narrow #page .intro{width:100%}.narrow #page .plate{position:relative;top:auto;right:auto;width:100%;transform:none}.narrow .eyebrow{font-size:20px}.narrow #page .intro p{font-size:23px}
.narrow #page .cards{grid-template-columns:1fr;gap:10px}.narrow #page .chapter{height:159px}.narrow #page .chapter p{font-size:17px}.narrow #page .samples th,.narrow #page .samples td{padding:5px 2px;height:74px}.narrow #page .samples .sample,.narrow #page .conditions{font-size:16px}
.narrow #page .samples button{min-width:0;padding:8px 6px;font-size:16px}.narrow #page .endrow{height:136px;flex-direction:column;justify-content:center}.narrow #page .delta output{font-size:18px;display:block}.narrow #page .delta .obscure{font-size:13px}.narrow .drawer{width:100%;font-size:24px}.narrow .drawer p,.narrow .drawer summary{font-size:22px}
.narrow #hud{width:710px;flex-wrap:wrap;justify-content:center;bottom:66px}.narrow #hud button{font-size:21px;min-height:50px}.narrow footer{left:24px;right:24px;height:58px;gap:7px}.narrow footer .credit{font-size:13px;max-width:300px}.narrow footer button{padding:8px 6px;font-size:16px}
.narrow #page .station{height:657px;justify-content:space-around}.narrow #page .timeline{flex-wrap:wrap;justify-content:center;gap:18px}.narrow #page .timeline input{width:438px}.narrow #page .timeline button{font-size:17px}.narrow #page .shares,.narrow #page .works{height:290px;display:flex;flex-direction:column;align-items:stretch;gap:15px;justify-content:center}.narrow #page .works>.between:first-child{flex-wrap:wrap;gap:20px}.narrow #page .shares>div{text-align:center!important}.narrow #page .works .small{font-size:12px}
.narrow #page .compare7{grid-template-columns:1fr;height:820px}.narrow #page .below7{height:180px;padding:12px;gap:12px}.narrow #page .board{margin-top:0;height:825px}.narrow #page .proof{height:auto;flex-wrap:wrap}.narrow #page .auxbox{flex-wrap:wrap;min-height:220px}.narrow #page .auxbox>div:has(input){flex-basis:250px!important}.narrow #page .expression{margin:0 auto;width:max-content;max-width:100%}.narrow #page .exercise{height:310px;grid-template-columns:73px 1fr;row-gap:20px}.narrow #page .exercise>div:last-child{grid-column:2;flex-direction:row;height:65px;align-items:center}.narrow .grid{grid-template-columns:repeat(3,1fr);gap:21px}.narrow .index .thumb{height:146px}.narrow .index .mini{transform:scale(.172)}.narrow .macro{width:730px}.narrow .microbody{flex-direction:column;height:875px;justify-content:space-evenly}.narrow .callout{display:none}
.narrow #page button,.narrow .drawer button{min-height:42px;font-size:17px}.narrow #page .digit{width:43px;height:51px;font-size:27px}.narrow #page .gasrow{height:55px}.narrow #page .headrow{height:34px}
@media(pointer:coarse){input[type=range]::-webkit-slider-thumb{height:24px;width:24px}}
#stage{position:fixed}html,body{width:100%;-webkit-text-size-adjust:100%;text-size-adjust:100%}.narrow #page header{padding-top:20px}.narrow #page .board{height:870px}.narrow #page .content{display:flow-root}.narrow #page .intro{width:100%}
.p19 .padded>.between:first-child{flex-wrap:wrap;gap:4px;font-size:15px}.p19 .padded>.between:first-child button{font-size:14px;padding:6px 10px}
.p17 .plot svg,.p14 .plot svg{max-height:91%}.p21 .samples .group{gap:5px}

#page{touch-action:none}#layer .drawer{touch-action:pan-y}.p1.arrive{animation:none}.narrow #page .chapter{height:157px}.narrow #page .chapter .circle{min-height:20px}.narrow #page .overviewline{height:68px}.narrow #page .timeline button{min-height:54px}.narrow #page .digit{min-width:40px;min-height:55px}.narrow .baraxis+.mono{white-space:nowrap}.narrow #page .window .readout{font-size:26px}

.conditions{justify-content:center;align-items:center;gap:2px}.conditions b{margin-bottom:0}.conditions svg{width:150px;max-width:100%}.conditions span{font-size:15px}.angleIntro{justify-content:space-between}.miniFlow{width:168px}.miniFlow svg{width:100%}.miniFlow .small{font-size:12px;line-height:1.2}.angleIntro .formula{padding:0 15px;border-left:1px solid var(--line)}
.narrow .conditions svg{width:93px}.narrow #page .samples .group{gap:2px}.narrow #page .samples button{font-size:15px;padding:8px 4px}
.expression .frac [data-id=plus]{margin:0 .16em}.narrow #page .chapterNo{font-size:96px}

/* Full viewport, independent of the existing 1280 × 720 / 760 × 1320 artboards. */
#jt-room{position:fixed;inset:0;z-index:30;overflow:hidden;touch-action:none;cursor:pointer;outline:0;user-select:none;background:#0d0d0d;--r:#ff4f1f;--w:#eeede8;--b:#0d0d0d;color:var(--w)}
#jt-room .jt-space{position:absolute;inset:0;perspective:var(--f);perspective-origin:var(--ox,50%) var(--oy,50%);pointer-events:none}
.jt-wall,.jt-rear{position:absolute;backface-visibility:hidden;background:var(--b)}
.jt-wall{outline:1px solid var(--b);will-change:transform}
.jt-wall svg,.jt-ring svg{width:100%;height:100%;overflow:hidden}
.jt-top,.jt-bottom{left:0;width:100%;height:var(--d)}
.jt-l,.jt-r{top:0;width:var(--d);height:100%}
.jt-top{top:0;transform-origin:50% 0;transform:translateZ(var(--z)) rotateX(-90deg)}
.jt-bottom{bottom:0;transform-origin:50% 100%;transform:translateZ(var(--z)) rotateX(90deg)}
.jt-l{left:0;transform-origin:0 50%;transform:translateZ(var(--z)) rotateY(90deg)}
.jt-r{right:0;transform-origin:100% 50%;transform:translateZ(var(--z)) rotateY(-90deg)}
.jt-rear{inset:0;transform:translateZ(calc(var(--z) - var(--d)));overflow:hidden;will-change:transform;box-shadow:inset 0 0 0 2px #090909}
.jt-instrument{position:absolute;inset:0;overflow:hidden;background:radial-gradient(circle,#60605c77 1px,transparent 1.5px) center/17px 17px,radial-gradient(ellipse at 50% 60%,#292927,transparent 67%)}
.jt-ring{position:absolute;left:50%;top:60%;height:calc(672 * var(--unit));width:calc(672 * var(--unit));transform:translate(-50%,-50%);opacity:.78}
.jt-ring svg{animation:jt-align 2.1s cubic-bezier(.22,.66,.21,1) both}
.jt-bar{position:absolute;left:3.2%;right:3.2%;top:0;display:flex;justify-content:space-between;align-items:center;height:10.2%;border-bottom:calc(2 * var(--unit)) solid #67665f;font:600 calc(29 * var(--unit))/1.15 var(--sans);letter-spacing:.05em}
.jt-bar span:first-child{font:600 calc(31 * var(--unit))/1 var(--mono);display:flex;align-items:center;gap:.6em}
.jt-bar b{display:inline-block;width:.92em;height:.85em;transform:skew(-12deg);background:linear-gradient(to right,var(--r) 0 42%,transparent 42% 58%,var(--r) 58% 100%)}
.jt-headline,.jt-engine,.jt-enter{position:absolute;left:50%;translate:-50% -50%;text-align:center}
.jt-headline{top:22.6%;font:900 calc(120 * var(--unit))/1.16 var(--sans);letter-spacing:.06em;text-indent:.06em;white-space:nowrap;color:var(--w)}
.jt-engine{top:59%;width:calc(756 * var(--u));height:calc(378 * var(--u));isolation:isolate}
.jt-engine>svg{width:100%;height:100%;--white:#121211;--soft:#c6c4bc;--fill:#272724;--ink:#eeede8;--paper:#0d0d0d;--signal:#ff6840}
.jt-enter{top:90.2%;font:700 calc(38 * var(--unit))/1.1 var(--sans);display:flex;align-items:center;justify-content:center;gap:.64em;white-space:nowrap;letter-spacing:.09em;padding:.32em .22em .46em;border-bottom:calc(3 * var(--unit)) solid var(--r);background:var(--b)}
.jt-enter span{color:var(--r);font:700 1.35em/1 var(--sans);animation:jt-cue 2.4s ease-in-out infinite}
#jt-room:focus-visible .jt-enter{outline:2px dashed var(--w);outline-offset:7px}
.jt-v-value{display:none}
#jt-room.is-portrait .jt-v-value{display:block}
#jt-room.is-portrait .jt-h-value{display:none}
#jt-room.is-portrait .jt-meter{transform:translateY(52px) scaleY(.51);transform-origin:415px 270px}
#jt-room.is-portrait .jt-bar{height:12%;font-size:4.6vw}
#jt-room.is-portrait .jt-bar span:first-child{font-size:4.8vw}
#jt-room.is-portrait .jt-headline{top:28%;font-size:19.5vw;letter-spacing:.025em}
#jt-room.is-portrait .jt-ring{width:128vw;height:128vw;top:55%}
#jt-room.is-portrait .jt-engine{width:min(98vw,78vh);height:min(49vw,39vh);top:56%}
#jt-room.is-portrait .jt-enter{top:80.8%;font-size:6.6vw}
#jt-room .jt-shutter{position:absolute;inset:0;background:var(--b);animation:jt-curtain .58s .54s cubic-bezier(.78,0,.19,1) both;display:grid;place-items:center}
.jt-mark{display:grid;width:clamp(45px,7vmin,72px);aspect-ratio:1;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:6%}
.jt-mark b{background:var(--w);animation:jt-pixel .15s calc(var(--k)*47ms) cubic-bezier(.19,.69,.32,1) both}
.jt-mark b:nth-child(5){background:var(--r)}
#jt-room.in-flight .jt-shutter,#jt-room.docked .jt-shutter,#jt-room.docked .jt-wall{display:none}
#jt-room.docked{background:transparent}
#jt-room.docked .jt-rear{box-shadow:none}
#stage.jt-waiting #page.p1 .blueprint,#stage.jt-waiting #page.p1 .jacket{animation-play-state:paused}
#stage.jt-landing #page.p1 .intro,#stage.jt-landing #page.p1 .jt-actions,#stage.jt-landing footer,#stage.jt-landing #progress{animation:jt-unfold .31s .51s ease-out both}
#stage.jt-landing #page.p1 .plate{animation:jt-unfold .18s .65s ease-out both}
#page.p1 .hero{width:max-content;white-space:nowrap}
#page.p1 .jt-actions{display:flex;align-items:center;gap:22px;position:absolute;left:0;bottom:46px}
#page.p1 .jt-actions button{padding:6px 0 8px;min-height:34px;background:none;border:0;border-bottom:1px solid var(--line);font-size:15px;letter-spacing:.04em;color:var(--soft)}
#page.p1 .jt-actions button:first-child{color:var(--ink);font-weight:700;border-bottom-color:var(--ink)}
#page.p1 .jt-actions button:hover{color:var(--ink);border-bottom-color:#ff4f1f}
.narrow #page.p1 .jt-actions{bottom:25px;gap:38px}
.narrow #page.p1 .jt-actions button{font-size:23px;min-height:57px}
@keyframes jt-pixel{from{transform:scale(0)}to{transform:scale(1)}}
@keyframes jt-curtain{0%{transform:none}100%{transform:translateY(-102%);visibility:hidden}}
@keyframes jt-unfold{from{opacity:0}to{opacity:1}}
@keyframes jt-align{from{transform:rotate(-50deg)}to{transform:none}}
@keyframes jt-cue{0%,68%,100%{transform:none}83%{transform:translateX(.17em)}}
@media(prefers-reduced-motion:reduce){#jt-room .jt-shutter,.jt-flow{display:none}}
@media print{#jt-room,.jt-actions{display:none!important}}

/* The nine tiles carry through the initial HTTP fetch. Retain the static
   poster if JavaScript is disabled or the bundle cannot be loaded. */
@media (scripting:enabled){
 body:has(#first-frame)::before,body:has(#first-frame)::after{content:"";position:fixed;z-index:32;inset:0;background:#0d0d0d;animation:boot-fallback 0s 8s forwards!important}
 body:has(#first-frame)::after{--pitch:clamp(16px,2.5vmin,25px);width:calc(var(--pitch)*.84);aspect-ratio:1;height:auto;inset:50% auto auto 50%;transform:translate(-50%,-50%);background:#ff4f1f;--d:var(--pitch);--n:calc(-1 * var(--pitch));color:#eeede8;box-shadow:var(--n) var(--n),0 var(--n),var(--d) var(--n),var(--n) 0,var(--d) 0,var(--n) var(--d),0 var(--d),var(--d) var(--d)}
}
@keyframes boot-fallback{to{visibility:hidden}}
#jt-room.preparing .jt-shutter{animation-play-state:paused}
.draftRig,.waitingRig .readyRig{display:none}
.waitingRig .draftRig{display:inline}
@media(prefers-reduced-motion:reduce){#jt-room.preparing:not(.in-flight) .jt-shutter{display:grid}}

.jt-headline{font-size:calc(108 * var(--unit));letter-spacing:.016em;text-indent:0}
#jt-room.is-portrait .jt-headline{font-size:12.45vw;letter-spacing:.006em}
#jt-room.is-portrait .jt-bar{font-size:4vw}

/* Instrument panels. The stage and its index miniatures share one print grid. */
:root,body.dark {
 --accent:#ff4f1f;--stock:#eeede8;--carbon:#0d0d0d;--paper:#0d0d0d;--ink:#eeede8;--white:#121211;
 --soft:#c6c4bc;--line:#42423f;--fill:#272724;--dim:#1c1c1b;--dot:#2e2e2b;--signal:#ff6840;--rule:#76756e;
 --highlight:#392319;--warm:#e2e0d8;--plate:#161615;--edge:var(--accent);color-scheme:dark
}
body:not(.dark){--paper:#eeede8;--ink:#0d0d0d;--white:#f7f6ef;--soft:#42423f;--line:#bbb9b0;--fill:#dfddd5;--dim:#e9e7df;--dot:#c5c2ba;--signal:#b52f08;--rule:#67655e;--highlight:#ffd2bd;--warm:#242421;--plate:#e5e3da;color-scheme:light}
body{background:var(--paper)}
#stage,.mini{background:linear-gradient(90deg,transparent 49.94%,var(--dim) 50%,transparent 50.06%) top/100% 20px no-repeat,var(--paper)}
#stage:before,.mini:before{content:'';position:absolute;top:0;left:0;right:0;height:8px;background:linear-gradient(90deg,var(--accent) 0 17%,transparent 17%),repeating-linear-gradient(90deg,var(--rule) 0 1px,transparent 1px 10px)}
header{padding-top:32px;position:relative}
header h1{font-size:40px;font-weight:900;letter-spacing:-.025em;line-height:1.28;gap:17px}
header h1:before,.eyebrow:before{width:28px;height:33px;background:linear-gradient(90deg,var(--accent) 0 41%,transparent 41% 58%,var(--accent) 58%);transform:skew(-14deg)}
header p{font-size:17px;margin:9px 0 0 2px;letter-spacing:.015em;max-width:924px}
header .corner{display:flex;align-items:flex-end;flex-direction:column;gap:9px;font-size:14px;line-height:1.35;padding:0;color:var(--ink)}
.corner>span{font:600 14px/1.2 var(--mono);letter-spacing:.025em;color:var(--soft)}
.corner strong{background:var(--accent);color:var(--carbon);padding:6px 18px 6px 25px;font-weight:800;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
footer{font:500 13px/1.1 var(--sans);border-top:1px solid var(--line);bottom:2px;height:43px;letter-spacing:.045em}
footer .credit:before{background:var(--accent);width:9px;height:9px;margin-right:11px}
footer .mono{color:var(--ink);font-size:15px;letter-spacing:-.025em}#progress{background:var(--accent);height:4px}
button,input{font-family:var(--sans)}
button{border:1px solid var(--rule);font-weight:600;background:transparent;letter-spacing:.01em;transition:background .12s,color .12s,border-color .12s}
button:enabled:hover{background:var(--fill);color:var(--ink);border-color:var(--accent)}
button.sel,.samples button.sel:disabled,.samples button.sel:hover,button.major,.inverse{color:var(--carbon);background:var(--accent);border-color:var(--accent);box-shadow:none;font-weight:800}
button.major:hover,button.major:focus-visible{background:var(--ink);color:var(--white);opacity:1;border-color:var(--ink)}
button:disabled{opacity:.45}
button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline-color:var(--signal)}
input[type=range]{background:linear-gradient(var(--rule),var(--rule)) center / 100% 2px no-repeat}
input[type=range]::-webkit-slider-thumb{background:var(--accent);border:2px solid var(--carbon);outline:1px solid var(--accent);height:20px;width:16px}
input[type=range]::-moz-range-thumb{background:var(--accent);outline:1px solid var(--carbon)}
.panel{background:var(--white);border:1px solid var(--line)}
.two{gap:18px}
.two>.padded,.below7,.auxbox{background:var(--plate)}
.plot,.station,.miniExp,.proofPage .board,.macro{background:radial-gradient(var(--dot) .84px,transparent 1px) 50% 50%/16px 16px,var(--white)}
.plot,.station,.board,.barsbox{border-top:2px solid var(--edge)}
.plot figcaption{font-size:14px;color:var(--soft)}
.panel strong,.panel b{font-weight:750}
.label{font-weight:700;letter-spacing:.015em}
.readout{font-size:32px;letter-spacing:-.05em}
output{color:var(--signal);font-weight:600}
.window{border:1px solid var(--rule);border-left:5px solid var(--accent);background:var(--paper)}
.window .readout{color:var(--signal)}.obscure{font-weight:400;border-color:var(--line)}
.hint{border:0;border-left:5px solid var(--accent);background:var(--fill);font-size:15px}
.chip{background:var(--accent);border:1px solid var(--accent);color:#0d0d0d;padding:5px 9px;white-space:nowrap;letter-spacing:.02em}
.digit{background:var(--paper);border-color:var(--line);color:var(--ink)}
.digit:hover{background:var(--fill);color:var(--signal)}
.digit:before,.digit:after{left:6px;right:6px;background:var(--rule)}
.thermo{background:var(--accent);color:#0d0d0d}.thermo small{color:inherit}
#hud{padding:7px;background:var(--ink);color:var(--paper);border:0;box-shadow:0 9px 32px #0006}
#hud button{border-color:var(--rule);font-weight:700}
#hud button:hover{background:var(--accent);color:#0d0d0d}
#layer:not(:empty){background:#000a}
.drawer{border-left:6px solid var(--accent);background:var(--paper)}
.drawer h2,.index h2,.origBox h2,.confirm h2{font-size:25px;letter-spacing:-.02em;font-weight:900}
.drawer h3{color:var(--signal);border-color:var(--line);letter-spacing:.05em}
.drawer summary::marker{color:var(--signal)}.drawer details p{color:var(--soft)}
.drawer .chip{color:#0d0d0d}.drawer a{color:var(--signal)}
.index .thumb{border:1px solid var(--line)}.index .thumb:hover,.thumb.now{outline:2px solid var(--accent);outline-offset:0}
.thumb.now>span{background:var(--accent);color:#0d0d0d;font-weight:800}.thumb>span{font-size:12px}
.index .keyline{font:500 14px/1.4 var(--mono);color:var(--soft);border-top:1px solid var(--line);padding-top:10px}
.index .grid{gap:10px 12px}.index .thumb{height:134px}
.macro,.origBox,.confirm{border-top:5px solid var(--accent)}.lens{border-color:var(--accent)}
/* Chapter plates. The orange stock bends away toward the instrument window. */
.poster{isolation:isolate}
.posterFrame{position:absolute;inset:20px -33px 7px;overflow:hidden;z-index:-1;pointer-events:none;border:1px solid var(--line);background:radial-gradient(var(--dot) 1px,transparent 1.15px) center/17px 17px,var(--paper)}
.posterFrame:before{content:'';position:absolute;inset:0;background:var(--stock);clip-path:polygon(0 0,48% 0,43% 92%,0 92%)}
.posterFrame .fin{position:absolute;inset:0;background:var(--accent);clip-path:polygon(46.8% 0,48.2% 0,43.2% 92%,41.8% 92%)}
.posterMain .posterFrame:before{background:var(--accent)}
.posterMain .posterFrame .fin{background:var(--stock)}
.posterFrame .horizon{position:absolute;bottom:0;width:100%;height:8.5%;background:var(--accent);border-top:4px solid var(--paper)}
.posterMain .horizon{background:var(--stock)}
.posterFrame:after{content:'';position:absolute;bottom:0;left:45%;width:28%;height:7.8%;background:repeating-linear-gradient(114deg,#0d0d0d 0 10px,transparent 10px 19px);transform:skew(-22deg)}
.poster .intro{width:45%;align-self:stretch;display:flex;flex-direction:column;justify-content:center;padding:4px 0 40px 7px;color:var(--carbon)}
.poster .eyebrow{font-size:16px;letter-spacing:.07em;gap:12px;font-weight:800}
.poster .eyebrow:before{width:22px;height:24px}
.posterMain .eyebrow:before{background:linear-gradient(90deg,#0d0d0d 0 42%,transparent 42% 58%,#0d0d0d 58%)}
.posterMain .hero{font:900 97px/1.14 var(--sans);letter-spacing:-.05em;margin:43px 0 14px -5px}
.posterMain .subtitle{margin:0;border:none;font-size:28px;line-height:1.3;font-weight:800;padding:0;letter-spacing:0}
.posterMain .en{font:900 42px/.99 var(--sans);letter-spacing:-.038em;color:#0d0d0d;margin-top:28px}
.posterPart .chapterNo{display:flex;align-items:end;gap:14px;margin:32px 0 21px;color:var(--carbon)}
.posterPart .chapterNo b{font:900 138px/.95 var(--sans);letter-spacing:-.088em;margin-left:-6px}
.posterPart .chapterNo span{font:800 17px/1.2 var(--sans);letter-spacing:-.04em;border-bottom:6px solid var(--accent);padding:0 0 8px;margin:0 0 5px 5px}
.posterPart .intro h2{white-space:normal;max-width:456px;font:900 46px/1.22 var(--sans);letter-spacing:-.025em}
.posterPart .intro p{font-size:18px;line-height:1.65;font-weight:500;color:#252521;margin-top:20px}
.posterBottom{position:absolute;left:0;right:0;bottom:7px;height:51px;display:flex;align-items:center;justify-content:space-between;font:700 16px var(--sans);color:var(--carbon)}
.posterBottom b{font:700 20px/1 var(--mono);letter-spacing:.04em}
.posterArt{width:54%;height:89%;position:absolute;top:3%;right:-17px}
.posterArt:before,.posterArt:after{position:absolute;top:2%;color:var(--signal);font:22px/1 var(--mono);content:'+'}
.posterArt:before{left:3%}.posterArt:after{right:1%}
.posterArt .dialImprint{height:95%;width:97%;position:absolute;inset:0 0 0 auto;opacity:.9}
.posterArt .plate{width:100%;top:47%;right:0}
.posterAir .plate{width:96%;right:2.5%}
.plateLabel{position:absolute;bottom:3%;left:4%;right:2%;display:flex;justify-content:space-between;align-items:center;line-height:1;font-size:14px}
.plateLabel span{font:500 13px var(--mono);color:var(--signal)}
#page.p1 .jt-actions{left:7px;bottom:100px}
#page.p1 .jt-actions button{color:#0d0d0d;background:none;border-color:#712d17;font-weight:600}
#page.p1 .jt-actions button:first-child{color:var(--stock);background:var(--carbon);padding:10px 18px;border:0}
#page.p1 .jt-actions button:hover{background:var(--stock);color:#0d0d0d}
#page.p1 .jt-actions button:focus-visible{outline-color:#0d0d0d}
#page.p1 .intro{padding-bottom:96px}
.arrive .posterFrame:before,.arrive .posterFrame .fin{animation:press-plate .56s cubic-bezier(.2,.76,.25,1) both}
.jt-landing .posterFrame{animation:jt-unfold .48s .25s both}
@keyframes press-plate{from{translate:-43% 0}to{translate:none}}
/* Laboratory ledger, experimental stations, signs and outcomes. */
.overview{justify-content:flex-start;padding-top:9px}
.samples th{background:var(--stock);color:var(--carbon);border-color:#aaa9a0;font-weight:800}
.samples td{height:67px}.samples .delta{border-left:3px solid var(--accent)}
.samples th.delta{background:var(--accent);color:var(--carbon)}
.sample b{font-size:23px;letter-spacing:-.04em}.samples .group{gap:4px}
.samples td button:not(.sel){border-color:var(--line)}
.samples td .group button.sel{border-color:var(--accent)}
.conditions svg line:last-of-type{stroke:var(--accent)}
.overviewline{height:72px}
.cards{gap:0;border-block:1px solid var(--rule)}
.cards .chapter,.cards.final section{border:none;border-right:1px solid var(--rule);background:var(--paper)}
.cards .chapter:last-child,.cards.final section:last-child{border-right:none}
.cards .chapter{height:187px;padding:15px 20px 0}
.chapter .mono{color:var(--signal);font-size:15px}.chapter:hover,.chapter.done{background:var(--dim)}
.cards .chapter h3{font-size:25px;font-weight:900;letter-spacing:-.015em;margin:7px 0}
.cards .chapter .circle{color:var(--signal)}
.chapter>div:last-child{border-top:1px solid var(--line)}
.chapter>div:last-child .mono{font-size:13px}
.cards.final h3{font-weight:800;font-size:19px;line-height:1.4}
.final small{color:var(--signal)}.p21 .delta b{font-size:17px}
.p21 .samples .group{gap:4px}.p21 .samples .group button{min-width:73px}
.endrow b{color:var(--signal)}
.labtop{border-bottom:1px solid var(--line);padding-bottom:6px;height:43px}
.station>.rig{margin:6px 0}
.station .piston:hover rect:last-child{stroke:var(--accent)}
.timeline{border-top:1px solid var(--line);padding-top:8px}
.timeline button{min-height:36px}.timeline button.sel svg{--ink:#0d0d0d;--white:#eeede8;--fill:#b7b5ae}
.shares,.works{background:var(--plate);border-top:1px solid var(--line)}
.shares .big b{color:var(--signal)}
.shares>div:nth-child(2){border:solid var(--rule);border-width:0 1px;padding-inline:26px}
.works .baraxis b:last-child{background:var(--accent)}
.boardhead{margin-bottom:10px}
.segments .sel,.segments button.past,.segments button{color:var(--signal);border:0;height:32px;width:37px;background:linear-gradient(var(--line),var(--line)) center/32px 6px no-repeat}
.segments button.sel,.segments button.sel:hover{background:linear-gradient(var(--accent),var(--accent)) center/32px 12px no-repeat}
.segments button.past{background:linear-gradient(var(--soft),var(--soft)) center/32px 6px no-repeat}
.segments button:enabled:hover{background:linear-gradient(var(--accent),var(--accent)) center/32px 8px no-repeat}
.expression [data-id].hot{background:var(--highlight);box-shadow:0 3px var(--signal);color:var(--signal)}
.proofPage .proof{border-top:1px solid var(--line);align-self:stretch;margin:0 0 15px;padding:14px 0 0;height:108px}
.partial[data-tip]:hover,.partial[data-tip]:focus{background:var(--highlight);color:var(--signal)}
#tip{background:var(--stock);border-block:2px solid var(--accent);color:var(--carbon)}
.compare7 .padded{border-top:4px solid var(--accent)}.compare7 .padded:first-child{border-color:var(--rule)}
.compare7 .padded>.between:first-child b{font-size:22px;font-weight:900}
.compare7 .padded strong{color:var(--signal)}
.miniExp{border-block:1px solid var(--line)}
.angleIntro .formula,.tri .math,.formula{font-variant-numeric:lining-nums}
.tri>div:last-child{color:#0d0d0d;background:var(--accent)}
.tri>div:last-child output{color:inherit}
.tri output{color:var(--ink)}
.gasrow{letter-spacing:0}
.gasrow.chosen{background:var(--highlight);box-shadow:inset 5px 0 var(--accent)}
.gasrow:not(.chosen) output{color:var(--ink)}
.gasrow.locked{outline-color:var(--signal)}
.gasrow.chosen:not(.locked) .signed b{background:var(--accent)}
.p20 .exercises{gap:0;border-bottom:1px solid var(--line)}
.p20 .exercise{height:174px;border:0;border-top:1px solid var(--rule);background:var(--paper);grid-template-columns:116px 1fr auto;padding:20px 12px}
.p20 .qno{color:var(--signal);font:900 73px/.98 var(--sans);letter-spacing:-.07em}
.p20 .exercise h3{font-size:23px;font-weight:800;line-height:1.35}
.explain b{color:var(--signal)}
/* The portrait board retains the keyboard and touch targets. */
.narrow #page header{padding-top:25px}
.narrow #page header .corner{display:flex;align-items:center;justify-content:space-between;flex-direction:row;margin-bottom:14px}
.narrow #page header .corner span{font-size:17px}
.narrow #page header h1{font-size:35px;gap:11px}
.narrow #page header p{line-height:1.45;font-size:19px}
.narrow #page .poster{display:block}
.narrow #page .posterFrame{inset:18px -10px 8px}
.narrow #page .posterFrame:before{clip-path:polygon(0 0,100% 0,100% 40%,0 44%)}
.narrow #page .posterFrame .fin{clip-path:polygon(0 42.6%,100% 38.6%,100% 40.2%,0 44.2%)}
.narrow #page .posterFrame .horizon{height:7%}
.narrow #page .posterFrame:after{height:6.6%;width:16%;left:61%}
.narrow #page .posterMain .posterFrame:after{left:52%}
footer .speaker::before{content:'　·　'}
.narrow footer .credit{font-size:16px;line-height:1.36;max-width:324px;letter-spacing:0}
.narrow footer .speaker{display:block;padding-left:20px}
.narrow footer .speaker::before{content:none}
.narrow #page .intro,.narrow #page.p1 .intro{padding:26px 16px 0;height:458px;display:flex;width:100%;align-items:flex-start;justify-content:flex-start}
.narrow #page .intro .eyebrow{margin-top:14px;font-size:21px}
.narrow #page .intro .chapterNo{margin:30px 0 19px}
.narrow #page .chapterNo b{font-size:108px}.narrow #page .intro h2{font-size:44px}
.narrow #page .intro p{font-size:22px;margin-top:15px;line-height:1.5}
.narrow #page.p1 .hero{margin:24px 0 6px;font-size:87px}
.narrow #page.p1 .subtitle{font-size:27px}
.narrow #page.p1 .en{display:flex;font-size:25px;gap:6px;margin-top:19px}
.narrow #page .en br{display:none}
.narrow #page.p1 .jt-actions{left:16px;top:379px;bottom:auto;gap:22px}
.narrow #page.p1 .jt-actions button{font-size:21px}
.narrow #page .posterArt{width:100%;top:44%;height:48%;right:0}
.narrow #page .posterArt .plate{position:absolute;top:47%;right:0;transform:translateY(-50%)}
.narrow #page .posterBottom{height:80px;bottom:8px;font-size:17px}
.narrow #page .posterArt .plateLabel{font-size:18px}
.narrow #page .overview{padding-top:0}
.narrow #page .cards{gap:0}
.narrow #page .chapter{border-right:0;border-bottom:1px solid var(--line);height:182px}
.narrow #page .final section{border-right:0;border-bottom:1px solid var(--line);height:150px}
.narrow #page .cards .chapter h3{margin:0}
.narrow #page .chapter>div:last-child{bottom:8px}
.narrow #page .labtop{height:66px}
.narrow #page .shares>div:nth-child(2){border:none}
.narrow #page .proof{height:204px}
.narrow #page .exercise{height:320px;grid-template-columns:97px 1fr;padding:26px 12px;row-gap:17px}
.narrow #page .exercise .qno{font-size:62px}
.narrow #page .exercise>.spread:last-child{grid-column:2}
.narrow #page .segments button{min-height:34px}
.narrow #page.p21 .samples .group{gap:1px}
.narrow #page.p21 .samples .group button{min-width:0}
.narrow #page.p21 .sample b,.narrow #page.p2 .sample b{font-size:17px}

/* Maintain contrast on the black and orange press, including selected states. */
.poster .intro h2{max-width:440px}
.poster .intro p{max-width:452px}
.narrow #page .poster .intro h2,.narrow #page .poster .intro p{max-width:none}
.narrow #page.p15 .intro .chapterNo{margin:21px 0 14px}
.narrow #page.p15 .intro h2{font-size:42px;line-height:1.15}
.narrow #page.p1 .en{display:block;word-spacing:3px}
.narrow #page .poster .plateLabel span{font-size:15px}
.preset button.sel small,.preset button.sel:hover small,.preset button.sel:hover{background:var(--accent);color:var(--carbon)}
.preset button.sel small{font-weight:700}
.p20 .exercise{height:171px}
.p20 .exercise>div:first-of-type{height:auto;gap:10px;min-height:80px}
.p20 .exercise .explain{min-height:24px}
#page .board .row .chip{flex:none}
.narrow #page .chapter .between:first-child .circle{height:28px;min-height:28px}
.narrow #page .chapter p{line-height:1.35}
.narrow #page .chapter>div:last-child{padding-top:4px}
.narrow #page.p20 .exercise>div:first-of-type{min-height:110px;gap:17px}
.narrow #page.p20 .exercise .explain{font-size:20px}
.narrow .index .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.narrow .index .keyline{font-size:16px}
.narrow #page.p18 .c3-result .readout,.narrow #page.p19 .c3-result .readout{letter-spacing:0}

/* Diagram enlargements stay in the lesson, with the controls outside the scrollport. */
.enlargeable{cursor:zoom-in}
#layer .origBox{width:914px;max-width:94%;padding:20px 24px}
#layer .figure-window{height:506px;overflow:auto;overscroll-behavior:contain;touch-action:pan-x pan-y pinch-zoom;margin:12px auto;display:flex;align-items:safe center}
#layer .figure-window .original{width:100%;max-width:100%;height:100%;max-height:none;margin:0 auto;object-fit:contain;flex:none}
#layer .magnified{cursor:grab;display:block}
#layer .magnified:active{cursor:grabbing}
#layer .magnified .original{width:180%;height:auto;max-width:none}
#layer .origBox [aria-pressed=true]{background:var(--accent);color:var(--carbon)}
#stage.narrow #layer .origBox{padding:24px 18px}
#stage.narrow .origBox h2{font-size:23px}
#stage.narrow .origBox button{font-size:23px;min-height:64px;padding:10px 17px}
#stage.narrow .origBox small{font-size:21px}
#stage.narrow .figure-window{height:445px}
#stage.narrow .figure-window.magnified{height:948px}
#stage.narrow .magnified .original{width:270%}

/* Balance of the two terms. The zero remains in the same place across cases. */
.p16 .expression{min-height:119px;flex:1;font-size:37px!important}
.p16 .boardhead{height:54px;flex-shrink:0}
.coach-invite{background:var(--stock);color:var(--carbon);border-color:var(--stock)}
.bal-quick.auxbox{display:grid;grid-template-columns:1fr 1fr;gap:0;background:var(--plate);padding:0;flex:none;height:230px}
.bal-quick>div{height:100%;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:12px 28px}
.bal-quick>div+div{border-left:1px solid var(--line)}
.bal-split{display:grid;grid-template-columns:1fr 1fr 42px;align-items:center;font-size:18px}
.bal-split .partial{font:22px var(--math);justify-self:center}
.bal-split strong{font:italic 37px var(--math);color:var(--signal)}
.bal-split+.bal-split{border-top:1px solid var(--line);padding-top:12px}
.bal-caption{font:700 16px/1.4 var(--sans);color:var(--signal);letter-spacing:.025em}
.bal-equation{font:29px/1.5 var(--math)}
.bal-quick p,.bal-quick p .math{font-size:16px;line-height:1.65;color:var(--soft)}
.bal-quick p .math{font-size:20px;color:var(--ink)}
.bal-row{display:grid;grid-template-columns:90px 1fr 128px;align-items:center;gap:12px;line-height:1.1;width:100%;font-size:16px}
.bal-row output{text-align:right;font:600 18px var(--mono);letter-spacing:-.04em;color:var(--ink)}
.bal-row output small{font-size:14px;letter-spacing:-.03em}
.bal-track{height:26px;position:relative;background:linear-gradient(var(--rule),var(--rule)) center/100% 1px no-repeat,repeating-linear-gradient(to right,var(--line) 0 1px,transparent 1px 10%) center/100% 6px no-repeat}
.bal-track:before{content:'';position:absolute;top:-3px;bottom:-3px;left:50%;width:2px;background:var(--ink);transform:translateX(-1px);z-index:1}
.bal-track i{position:absolute;top:5px;bottom:5px;background:var(--ink)}
.bal-hot i{background:var(--accent)}.bal-hot output{color:var(--signal)}
.bal-out{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid var(--rule);font-size:21px}
.bal-out output{font:600 27px/1.25 var(--mono)}
.coach{margin:auto;width:1188px;height:651px;background:var(--paper);border:1px solid var(--rule);border-top:6px solid var(--accent);padding:0 30px;display:flex;flex-direction:column}
.coach-head{height:82px;flex-shrink:0}
.coach-head h2{font-size:31px;font-weight:900;letter-spacing:-.025em}
.coach-head h2:before{content:'∑';font:600 25px var(--math);margin-right:15px;color:var(--signal)}
.coach-tabs{display:flex;padding:0 0 18px;gap:0}
.coach-tabs button{flex:1;font-size:16px;min-height:43px;border-color:var(--line);border-right-width:0}
.coach-tabs button:last-child{border-right-width:1px}
.coach-body{display:grid;grid-template-columns:1fr 1.05fr;flex:1;min-height:0;gap:25px}
.coach-text,.coach-visual{max-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:17px}
.coach-text{padding-right:12px}
.coach-text p,.coach-visual p{font-weight:500;font-size:17px;line-height:1.6}
.coach-visual{background:radial-gradient(var(--dot) .8px,transparent .95px) center/15px 15px,var(--white);border:1px solid var(--line);padding:18px 29px}
.coach-visual .bal-caption{font-size:17px}
.coach-visual small{font-size:15px;line-height:1.45}
.coach-visual .bal-row small{font-size:14px}
.coach-sub{font:500 21px/1.24 var(--mono);letter-spacing:-.035em}
.coach-value{font:600 43px/1.25 var(--mono);letter-spacing:-.062em;color:var(--signal);white-space:nowrap}
.coach-value small{font:500 19px/1.25 var(--mono);color:var(--ink);letter-spacing:-.05em}
.coach-eq{font:30px/1.4 var(--math);color:var(--ink);border-left:5px solid var(--accent);padding-left:16px}
.coach-eq .partial{font-size:24px}
.coach-eq [data-tip]{cursor:default}
.coach-point{color:var(--signal)}
.coach-dial{width:100%;height:148px}.coach-dial text.lab{font-size:30px}
.coach-feedback{border-top:1px solid var(--rule);padding-top:13px}
.coach-switch{display:flex;gap:7px}.coach-switch button{flex:1;font-size:16px}
.coach-slide{display:flex;flex-direction:column;gap:10px;font-weight:700}
.coach-slide>span{display:flex;justify-content:space-between;align-items:center}
.coach-slide output{font:600 26px var(--mono)}
.coach-table>div{display:grid;grid-template-columns:1fr 1.38fr 1fr;padding:6px 12px;border-top:1px solid var(--line);font:500 16px var(--mono)}
.coach-table b{text-align:right;font-family:var(--sans)}
.coach-table .active{background:var(--accent);color:var(--carbon)}
.coach-foot{height:66px;flex-shrink:0;border-top:1px solid var(--line);margin-top:14px}
.narrow .coach{width:736px;height:1272px;padding:0 19px}
.narrow .coach-head{height:92px}.narrow .coach-tabs button{font-size:18px;height:52px}
.narrow .coach-body{grid-template-columns:1fr;grid-template-rows:auto 1fr;gap:22px}
.narrow .coach-text{padding:0;min-height:418px;gap:17px}
.narrow .coach-visual{padding:17px 24px;gap:18px}
.narrow .coach-text p,.narrow .coach-visual p,.narrow .coach-visual .bal-caption,.narrow .coach-table>div,.narrow .coach-slide{font-size:21px}
.narrow .coach-visual small,.narrow .coach .bal-row,.narrow .coach .bal-row output,.narrow .coach button{font-size:19px}
.narrow .coach .bal-row{grid-template-columns:106px 1fr 146px}
.narrow .coach button{height:56px}.narrow .coach-foot{height:108px}
.narrow .coach-foot small{font-size:17px;max-width:392px}
.narrow .coach-dial{height:211px}
.narrow #page.p16 .board{height:932px;padding:0 18px}
.narrow #page.p16 .boardhead{height:84px}.narrow #page.p16 .expression{min-height:144px}
.narrow #page.p16 .bal-quick{grid-template-columns:1fr;height:578px;margin-inline:-18px;gap:0;grid-template-rows:1fr 1fr;min-height:0}
.narrow #page.p16 .bal-quick>div{border-left:none;padding:17px 24px}
.narrow #page.p16 .bal-quick>div+div{border-top:1px solid var(--rule)}
.narrow #page.p16 .bal-quick p,.narrow .bal-caption,.narrow #page.p16 .bal-row{font-size:20px}
.narrow .bal-split .partial{font-size:26px}
.narrow #page.p16 .board .exprnote{font-size:20px}
.narrow #page.p16 .bal-quick button{font-size:21px}
.narrow #page.p16 .hint{font-size:16px}

/* Reading a derivative from a tangent, then using the same pressure difference. */
.bal-split{grid-template-columns:1fr 1fr 74px}
.bal-split strong{font-size:30px;white-space:nowrap;justify-self:end}
.bal-split .partial{justify-self:start}
.bal-quick .bal-equation{white-space:nowrap}
.bal-quick .bal-equation .partial{font-size:22px}
.bal-quick .bal-caption+.group{gap:12px}
.coach-body{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-rows:minmax(0,1fr)}
.coach-text,.coach-visual{min-width:0;min-height:0}
.coach-text{gap:14px}.coach-visual{gap:10px;padding:13px 25px}
.coach[data-part="0"] .coach-visual{gap:8px}
.coach[data-part="3"] .coach-visual{gap:9px}
.coach-table>div{padding-block:5px}
.coach-dial,.coach-slopes,.coach-arrow,.coach-rig{flex-shrink:1;min-height:56px;width:100%}
.coach-slopes{height:89px}.coach-arrow{height:89px}
.coach-rig{display:grid;grid-template-columns:110px 1fr 110px;align-items:center;text-align:center;height:92px;color:var(--soft);font-size:15px}
.coach-rig>svg{width:100%;height:100%;min-width:0;min-height:0}
.coach-rig b{display:block;font:600 21px var(--mono);color:var(--ink)}
.coach-rig>div:last-child b,.coach-sub strong{color:var(--signal)}
.coach:focus{outline:none}
.coach-sub{font-size:20px}
.coach-slide input{height:36px}
.coach-slide input::-webkit-slider-thumb{height:26px;width:20px}
.coach .coach-switch button.sel:hover,.coach .coach-tabs button.sel:hover{background:var(--accent);color:var(--carbon)}
.narrow .coach-body{grid-template-columns:100%;grid-template-rows:auto minmax(0,1fr)}
.narrow .coach-visual,.narrow .coach[data-part="0"] .coach-visual,.narrow .coach[data-part="3"] .coach-visual{gap:13px;padding:15px 23px}
.narrow .coach-arrow,.narrow .coach-slopes,.narrow .coach-rig{height:115px}
.narrow .coach-rig{grid-template-columns:125px 1fr 125px;font-size:19px}
.narrow .coach-slide input{height:48px}
.narrow .coach-slide input::-webkit-slider-thumb{height:39px;width:28px}
.narrow .coach-sub{font-size:24px}
.narrow .coach .coach-switch button{font-size:21px}
.narrow .coach-body .coach-text{gap:13px}
.narrow .coach .coach-tabs button{padding-inline:9px}
.narrow .coach-foot .group button{padding:5px 10px}
.narrow #page .boardhead .group button{padding-inline:9px}
.narrow #page .boardhead .segments button{padding:0;width:32px}

/* A single visual convention: current values and moving construction lines in signal ink. */
.c3-cursor{color:var(--signal)}
.c3-b b{color:var(--signal);font-size:1.18em;font-weight:700}
.c3-sum{display:grid;grid-template-columns:1fr .16fr 1fr .16fr 1.28fr;align-items:center;padding:11px 0 10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);text-align:center}
.c3-sum small{font-size:14px;white-space:nowrap}
.c3-sum i{font:24px var(--math)}
.c3-sum b{display:block;font-size:22px;line-height:1.4}
.c3-sum>div:nth-child(3) b{color:var(--signal)}
.p17 .padded>.group>button{flex:1}
.c3-pair{display:grid;grid-template-columns:1.17fr 1fr;gap:10px;align-items:center;text-align:center;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:5px 0}
.c3-pair>div+div{border-left:1px solid var(--line)}
.c3-pair small{display:block;font-size:14px}
.c3-pair .tinyRig,.c3-pair>div>svg{width:100%;height:90px}
.p19 svg[data-drag="temp"]{cursor:ns-resize}
:is(.p18,.p19) .c3-result.window{padding:10px 12px}
:is(.p18,.p19) .c3-result.window .readout{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;white-space:nowrap}
.c3-result .readout>div{display:flex;align-items:baseline;gap:7px;font:20px/1.2 var(--math)}
.c3-result .readout b{font-size:20px;letter-spacing:-.018em}
.narrow #page .c3-result .readout b{font-size:23px}
.narrow #page .c3-result .readout>div{font-size:24px}
.narrow #page:is(.p17,.p18,.p19) .two>.padded{padding:14px 20px}
.narrow #page .c3-pair .tinyRig,.narrow #page .c3-pair>div>svg{height:80px}
.narrow #page .c3-sum{padding:7px 0}
.narrow #page .c3-sum small,.narrow #page .c3-pair small{font-size:17px}

.c3-result .readout>div{letter-spacing:0;gap:5px;font-size:19px}
.c3-result .readout b{font-family:var(--sans);font-size:19px}

/* Long-press controls live outside the scaled 1280/760px teaching stage. */
#page,#foot,#jt-room,#jt-wheel-mask{-webkit-touch-callout:none;-webkit-user-select:none}
#foot{touch-action:none}
#jt-wheel-mask{
 position:fixed;inset:0;z-index:60;overflow:hidden;touch-action:none;user-select:none;
 background:rgba(0,0,0,.215);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);
 animation:jt-soften .14s ease-out
}
body.dark #jt-wheel-mask{background:rgba(0,0,0,.38)}
.jt-wheel-area{
 position:absolute;
 top:calc(env(safe-area-inset-top,0px) + 10px);bottom:calc(env(safe-area-inset-bottom,0px) + 10px);
 left:calc(env(safe-area-inset-left,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);
 container-type:size
}
#jt-wheel{
 --disk:#fff;--cut:#dededc;--hub:#f6f6f5;--fg:#101010;--num:#484848;
 position:absolute;width:min(244px,62vmin);width:min(244px,62vmin,100cqw,100cqh);aspect-ratio:1;
 border-radius:50%;color:var(--fg);background:var(--disk);isolation:isolate;
 box-shadow:0 0 0 1px #0001,0 4px 12px #0001,0 14px 42px #0002;animation:jt-wheel-in .17s cubic-bezier(.18,.75,.34,1)
}
.dark #jt-wheel{--disk:#1c1d1c;--cut:#464745;--hub:#282927;--fg:#fafaf7;--num:#ebebe4;box-shadow:0 0 0 1px #fff3,0 12px 36px #0007}
#jt-wheel::before,#jt-wheel::after{content:"";position:absolute;background:var(--cut);height:1px;left:0;top:calc(50% - .5px);width:100%;transform:rotate(45deg);pointer-events:none}
#jt-wheel::after{transform:rotate(-45deg)}
#jt-wheel button{
 position:absolute;inset:0;min-height:0;min-width:0;padding:0;margin:0;display:flex;align-items:center;justify-content:center;
 color:inherit;font:600 clamp(12px,3.7vmin,15px)/1.1 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
 border:0;background:none;outline:none;translate:none;border-radius:50%;touch-action:none;-webkit-tap-highlight-color:transparent;
}
#jt-wheel [data-wheel=g]{clip-path:polygon(0 0,100% 0,50% 50%)}
#jt-wheel [data-wheel=q]{clip-path:polygon(100% 0,100% 100%,50% 50%)}
#jt-wheel [data-wheel=d]{clip-path:polygon(100% 100%,0 100%,50% 50%)}
#jt-wheel [data-wheel=n]{clip-path:polygon(0 100%,0 0,50% 50%)}
#jt-wheel [data-wheel] span{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;pointer-events:none;transform:translate(-50%,-50%)}
#jt-wheel [data-wheel=g] span{left:50%;top:18%}
#jt-wheel [data-wheel=q] span{left:82%;top:50%}
#jt-wheel [data-wheel=d] span{left:50%;top:82%}
#jt-wheel [data-wheel=n] span{left:18%;top:50%}
#jt-wheel svg{width:1.55em;height:1.55em;stroke:currentColor;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round;fill:none;color:inherit}
#jt-wheel button.jt-wheel-center{inset:35.75%;background:var(--hub);color:var(--num);border:1px solid var(--cut);font:500 clamp(10px,3vmin,12px)/1 var(--mono);z-index:2}
#jt-wheel button:is(.aim,:active,:focus-visible):not(.jt-wheel-center){background:var(--fg);color:var(--disk)}
#jt-wheel button.jt-wheel-center:active{background:var(--cut)}
@keyframes jt-wheel-in{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}
@keyframes jt-soften{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#jt-wheel-mask,#jt-wheel{animation:none}}

/* Keep the back-wall model and P01 in the same 2:1 projection. Marks
   intentionally extend into the empty space inside the degree ring. */
.posterArt .plate>.sf-machine,.posterArt .plate>.sf-marks{width:100%;aspect-ratio:2;display:block}
.posterArt .plate>.sf-marks{position:absolute;inset:0;overflow:visible;pointer-events:none}
.sf-machine{overflow:hidden;isolation:isolate}
.sf-marks text{fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:7;stroke-linejoin:round}
.sf-marks .sf-label{font:650 30px/1 var(--sans);letter-spacing:.025em}
.sf-marks .sf-symbol{font:italic 48px/1 var(--math)}
.sf-marks .sf-index{font:normal 28px/1 var(--math),var(--sans)}
.sf-wheel{transform-box:view-box;transform-origin:820px 430px;animation:sf-rotate 5.6s linear infinite}
.sf-machine .sf-trace{animation:sf-pulse 1.14s linear infinite;opacity:.96}
.sf-machine .sf-casing{opacity:.38}
.sf-machine .jacket{animation:sf-reveal 4s both}
.sf-machine .blueprint{animation:sf-drawing 1.45s both}
.p3 .sf-trace{animation-delay:-.3s}
.p8 .sf-trace{animation-delay:-.7s}
#stage.jt-waiting #page.p1 .sf-wheel{animation-play-state:running}
.posterReactor .plate>svg{width:100%;height:auto;max-height:476px}
.narrow #page .posterReactor .plate>svg{max-height:480px}
.narrow #page.p15 .posterBottom{font-size:16px}
#first-frame p{margin-top:12px;font-size:20px}
@keyframes sf-rotate{to{transform:rotate(1turn)}}
@keyframes sf-pulse{to{stroke-dashoffset:-200}}
@keyframes sf-reveal{0%{opacity:.38}30%,47%{opacity:1}90%,100%{opacity:0}}
@keyframes sf-drawing{0%{opacity:0}24%,42%{opacity:.87}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.sf-machine .sf-trace,.sf-machine .sf-casing{display:none}}
@media print{.sf-machine .sf-trace,.sf-machine .jacket,.sf-machine .blueprint{display:none}}

.flowArt text{font-size:26px}.flowArt .lab{font:700 25px var(--sans)}.flowArt .var{font-size:36px}
.flowArt [data-a]{cursor:pointer}.flowArt [data-drag]{cursor:grab}.flowArt [data-drag]:active{cursor:grabbing}
.flowArt [data-a]:hover{color:var(--signal)}
.flowSamples{justify-content:center}.flowSamples output{color:var(--ink);min-width:72px;text-align:center;font-size:21px}.flowSamples output+output{border-left:1px solid var(--rule)}
.flowData{min-height:32px;border-bottom:1px solid var(--line);font-size:17px}.flowData output{font-size:20px}
.flowCtrl .drum{gap:4px}.flowCtrl .digit{height:44px;font-size:25px;width:28px}
.flowCtrl .drum small{font-size:13px}.flowCtrl .edit{padding:2px 7px}
.flowCtrl .label{font-size:16px}
.flow-macro{height:355px;padding:20px}.flow-macro svg{height:100%;width:100%}
.flow-macro .micro-dot{animation:microFlow 1.6s linear infinite}
@keyframes microFlow{0%{transform:translateX(0);opacity:0}15%,85%{opacity:1}100%{transform:translateX(60px);opacity:0}}
.explain18{display:flex;flex-direction:column;justify-content:space-around;height:100%;padding:45px 90px;font-size:22px;line-height:1.7}
.explain18 button{align-self:flex-start}.explain18 .formula{font:42px var(--math);color:var(--signal)}
.p17 .plot svg{height:430px}.sfFig{width:890px}.sfFig .original{filter:none}.sfFig .original svg{height:100%;width:100%}
.sfFig .magnified .original svg{height:auto}
#layer .sfFig .figure-window{background:var(--paper)}
#layer .sfFig .magnified .original:has(.reactorArt){width:130%}
#layer .coach-foot{min-height:78px;display:flex;align-items:center}
[data-drag=area],[data-drag=temp]{cursor:ns-resize}
.narrow #page .flowSamples{gap:0}.narrow #page .flowSamples output{font-size:17px;min-width:53px}
.narrow #page .flowData output{font-size:21px}.narrow #page .flowCtrl .digit{height:40px}
.narrow #page .flowCtrl .label{font-size:19px}
.narrow #page .flowCtrl input[type=range]{height:24px}
.narrow #page .explain18{padding:35px;font-size:26px}.narrow #page .padded .hint{font-size:18px}
.narrow #page .flowCtrl #num{max-width:160px}
.narrow #page .plot figcaption{font-size:16px}.flowCtrl #num{width:100px}
#layer .origBox:has(.flow-macro){width:920px}#layer .flow-macro+p{margin:17px 0}
.p20 .exercise .explain{font-size:16px}
@media(prefers-reduced-motion:reduce){.micro-dot{animation:none!important}}
.two>.panel{min-height:0}.two{grid-template-rows:minmax(0,1fr)}.p18 .plot svg{max-height:436px}
#stage.narrow .credit .backTopic{padding:0 2px;font-size:17px;line-height:1.2}
#stage.narrow .credit .speaker{line-height:1.12;font-size:14px}
#stage.narrow #page.p18 .plot svg{height:426px}
#page .flowArt [data-a]{touch-action:manipulation}
#page .padded .group{max-width:100%}

@media(prefers-reduced-motion:no-preference){
 .reactorArt line[stroke-dasharray="16 8"]{animation:gasTravel .58s linear infinite}
 .reactorArt line[stroke-dasharray="10 6"]{animation:jacketTravel .6s linear infinite}
}
@keyframes gasTravel{to{stroke-dashoffset:-24}}
@keyframes jacketTravel{to{stroke-dashoffset:-16}}

.posterMain .hero{font-size:67px;letter-spacing:-.035em;white-space:nowrap}
#stage.narrow #page.p1 .hero{font-size:82px;letter-spacing:-.04em}
.p3 .heat-blocks{background:var(--paper)}
.heat-blocks text{paint-order:stroke}
.heat-blocks .flow-marker{cursor:grab}
.samples td:nth-child(2),.samples .delta span{font:500 17px/1.3 var(--sans);white-space:normal}
.narrow #page .samples td:nth-child(2),.narrow #page .samples .delta span{font-size:16px;padding-inline:4px}
.narrow #page .samples td .sample{font-size:16px;white-space:normal}
.narrow #page .samples .group{gap:1px}
.narrow #page .samples button{padding-inline:5px}
.p5 .window p{min-height:45px;line-height:1.44;font-size:17px}
#page.p9 .digit{width:26px;font-size:24px}
#page.p9 .edit{padding-inline:7px}
#page .plot .flowArt[data-drag], [data-drag=fly],[data-drag=split],[data-drag=eff],[data-drag=thermal]{cursor:grab}
#page .plot [data-drag]:active{cursor:grabbing}
#page .plot svg text{pointer-events:none}
#page .plot svg [data-a]:focus-visible{outline:3px solid var(--signal)}
.narrow #page.p4 .between button,.narrow #page.p9 .between button{padding-inline:9px}
#page .plot figcaption{min-height:26px}
@media (prefers-reduced-motion:no-preference){.heatMotion{animation:heatMotion 1.1s linear infinite}}
@keyframes heatMotion{to{stroke-dashoffset:-40}}


/* The term keys and line breaks are shared by portrait and landscape. */
.steady-proof+.hint{padding-block:7px}
.steady-proof .proof-equation{gap:.15em;font-size:var(--proof-size)!important}
.steady-proof .proof-equation[data-proof="12.2"]{gap:1.1em}
.proof-run,.proof-pair{display:inline-flex;align-items:center;flex:none;white-space:nowrap}
.proof-pair{position:relative}
.proof-pair::after{content:'';position:absolute;inset:auto .1em -.4em;height:.18em;border:solid var(--signal);border-width:0 1.5px 1.5px}
.proof-token{transform-origin:50% 50%;font-variant-numeric:lining-nums}
.proof-token:is([data-id^="s-"],[data-id^="eq"],[data-id="times"]){margin-inline:.2em}
.proof-token:has(>.proof-sign:empty){margin:0}
.proof-token:is([data-id^="p"],[data-id="area"]){margin-right:.045em}
.proof-token:is([data-id="K"],[data-id="Z"])>.frac,.proof-ref .frac{margin-right:.07em}
.proof-sign[data-ghost]{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
.proof-token[data-tip]{cursor:help;touch-action:none}
.proof-token[data-tip]:is(:hover,:focus-visible,:active){background:var(--highlight);color:var(--signal)}
.proof-indices{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.62em;transform:translateY(-.11em)}
.proof-indices :is(sup,sub){font-size:1em;line-height:.92}
.proof-discard{position:absolute;pointer-events:none;white-space:nowrap;font:1em/1.36 var(--math)}
.proof-cancel::after{content:'';position:absolute;top:50%;left:-6%;width:112%;height:2.5px;background:var(--signal);transform:rotate(-28deg);animation:proof-stroke .22s ease-out backwards}
@keyframes proof-stroke{from{transform:rotate(-28deg) scaleX(0)}}
.proofPage .steady-proof .proof-explain{gap:0;height:118px;margin:0 0 14px;padding:10px 0 0;line-height:1.6}
.proof-ref{width:37%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;flex:none}
.proof-ref strong{font-size:15px;letter-spacing:.035em;color:var(--signal)}
.proof-ref .math{font-size:27px;color:var(--ink);line-height:1.35}
.proof-qualifier{font:14px var(--sans);color:var(--soft);margin-left:1em}
.proof-explain p{text-wrap:balance;flex:1;border-left:1px solid var(--line);padding:6px 26px 6px 32px;font-size:17px}
.steady-proof .coach-invite{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.steady-proof #tip{pointer-events:none}
.narrow #page .board.steady-proof{height:885px;padding:0 21px}
.narrow #page .steady-proof .boardhead{height:90px;margin-bottom:22px}
.narrow #page .steady-proof .boardhead button{min-height:54px;font-size:20px;padding-inline:12px}
.narrow #page .steady-proof .segments{gap:3px}
.narrow #page .steady-proof .segments button{width:41px;padding:0}
.narrow #page .steady-proof .exprnote{font-size:22px;line-height:1.55}
.narrow #page .steady-proof .row{min-height:69px}
.narrow #page .steady-proof .proof-equation{flex-direction:column;gap:.7em;font-size:max(45px,var(--proof-size))!important}
.narrow #page .steady-proof .proof-equation[data-proof="13.3"]{font-size:41px!important}
.narrow #page .steady-proof .proof-explain{flex:none;height:253px;flex-flow:column nowrap;gap:16px;justify-content:center;margin-bottom:16px}
.narrow #page .proof-ref{width:100%;flex-direction:row;gap:22px}
.narrow #page .proof-ref strong{font-size:20px}
.narrow #page .proof-ref .math{font-size:33px}
.narrow #page .proof-qualifier{font-size:18px}
.narrow #page .proof-explain p{flex:none;width:100%;border:0;font-size:23px;padding:0 18px}
.narrow #page .steady-proof #tip{font-size:23px;padding:22px;bottom:25px}
.narrow #page .steady-proof+.hint{font-size:21px;line-height:1.54}
/* Keep both sides on a common baseline while the two flow-work terms
   cross above and below the equals sign, even on a portrait screen. */
.narrow #page .steady-proof .proof-equation:is([data-proof="13.1"],[data-proof="13.2"]){flex-direction:row;font-size:32px!important;gap:.15em}
.steady-proof+.hint{text-wrap:balance}
#stage:not(.narrow) .proof-equation[data-proof^="16."] .proof-run + .proof-run{margin-left:1.5em}
#stage:not(.narrow) #page.p15 .intro h2{font-size:39px;white-space:nowrap}

/* § 3.3 — match the original teaching plates and their 1280 × 720 geometry. */
.cn .content{display:block;height:533px}
.cn .cn-split{display:grid;grid-template-columns:1.34fr 1fr;height:100%;gap:20px}
.cn .cn-left,.cn .cn-side{display:flex;flex-direction:column;justify-content:space-between;min-width:0;min-height:0;padding:24px 28px;gap:10px}
.cn .cn-left{padding:24px}
.cn .cn-head{display:flex;justify-content:space-between;align-items:center;min-height:34px;font-weight:800;font-size:18px;letter-spacing:.03em;border-bottom:1px solid var(--line);padding-bottom:14px}
.cn .cn-head>span:before{content:'';background:var(--signal);display:inline-block;width:9px;height:9px;margin:0 10px 2px 0}
.cn .cn-left>svg{width:100%;height:360px}
.cn .cn-lab>.cn-left{padding:0 12px 12px;gap:0}
.cn .cn-machine,.cn .cn-plot,.cn .cn-flow{width:100%;position:relative;min-height:0;user-select:none;touch-action:none}
.cn .cn-machine{height:245px;border-bottom:1px solid var(--line);cursor:ew-resize}
.cn .cn-machine>svg,.cn .cn-plot>svg,.cn .cn-flow>svg{width:100%;height:100%;display:block}
.cn .cn-plot,.cn .cn-flow{height:425px}
.cn .cn-lab .cn-plot{height:264px}
.cn .cn-lab .cn-machine .v-trigger{right:6px;top:8px}
.cn .cn-theory .cn-plot .v-trigger{right:0;top:0}
.cn .cn-theory .cn-plot{padding-top:25px}
.cn .cn-state,.cn .cn-legend{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cn .cn-state b{font-size:26px;font-weight:900;letter-spacing:-.02em}
.cn .cn-state small,.cn .cn-value{font:600 17px var(--mono),var(--sans);color:var(--signal)}
.cn .cn-legend{align-items:center;border-top:1px solid var(--line);padding-top:10px;font-size:16px}
.cn .cn-legend input{width:58%}
.cn .cn-side>small,.cn .cn-left small,.cn .cn-choices small{font-size:15px;color:var(--soft)}
.cn .cn-metrics{display:flex;border-block:1px solid var(--line)}
.cn .cn-metrics+.cn-metrics{border-top:none}
.cn .cn-metrics>div{flex:1;padding:10px 0 10px 13px;border-left:1px solid var(--line);display:grid;gap:3px}
.cn .cn-metrics>div:first-child{padding-left:0;border:none}
.cn .cn-metrics small{font:600 14px/1.5 var(--sans);letter-spacing:.02em;color:var(--soft)}
.cn .cn-metrics strong{font:600 23px/1.3 var(--mono);letter-spacing:-.04em}
.cn .cn-read>.hint{margin-top:13px;min-height:59px;display:flex;align-items:center}
.cn .cn-read>.cn-state{margin-bottom:10px}
.cn .cn-phase>div,.cn .cn-steps,.cn .cn-steps>div{display:flex;gap:6px;align-items:center;justify-content:space-between}
.cn .cn-phase button{flex:1}
.cn .cn-phase input{width:100%;margin:6px 0 0;height:24px}
.cn .cn-eq{display:flex;align-items:center;justify-content:center;position:relative;min-height:78px;flex-direction:column;gap:6px;font:400 33px/1.4 var(--math);color:var(--ink);white-space:nowrap}
.cn .cn-eq .frac{font-size:.88em}
.cn .cn-eq sup,.cn .cn-eq sub{font-size:.63em}
.cn .cn-eq small{font:500 14px/1.2 var(--mono);color:var(--soft);align-self:end}
.cn .cn-eq.cn-result{color:var(--signal)}
.cn .cn-eq.cn-wide{font-size:38px;min-height:162px}
.cn .cn-key{display:inline-block}
.cn .cn-eq.cn-wide .cn-key:not([data-term=b]):not([data-term=e]){color:var(--signal)}
.cn .cn-side .hint{font-size:17px;line-height:1.57;padding:14px 17px}
.cn .cn-lab .cn-side .hint{font-size:16px;padding:9px 14px}
.cn .cn-steps{border-top:1px solid var(--line);padding-top:16px}
.cn .cn-steps>div button{padding:4px 10px;font-family:var(--mono)}
.cn .cn-steps>button{min-width:72px}
.cn .cn-steps>div{gap:3px}
.cn .cn-steps button,.cn .cn-choices button{min-height:38px}
.cn .cn-review{display:flex;flex-direction:column;justify-content:space-between;height:100%;gap:18px}
.cn .cn-questions{flex:1;display:grid;grid-template-rows:repeat(3,minmax(0,1fr));padding:0 28px}
.cn .cn-question{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:24px}
.cn .cn-question+.cn-question{border-top:1px solid var(--line)}
.cn .cn-question>strong{font:800 43px/1 var(--mono);letter-spacing:-.06em;color:var(--signal)}
.cn .cn-question h3{font-size:22px;line-height:1.45;max-width:755px;letter-spacing:-.01em}
.cn .cn-question p{font-size:17px;color:var(--soft);margin-top:8px;line-height:1.52;max-width:730px}
.cn .cn-question p b{color:var(--signal)}
.cn .cn-choices{display:flex;align-items:center;gap:16px}
.cn .cn-routes{display:flex;gap:14px}
.cn .cn-routes button{flex:1;justify-content:space-between;padding:10px 23px;font-size:18px}
.cn .cn-routes button span{font:600 18px var(--mono)}
.cn .cn-review>.between>.cn-steps{padding:0;border:none;gap:15px}
.cn .cn-algebra .cn-left,.cn .cn-quality .cn-left{padding:32px 36px}
.cn .cn-bars{display:grid;gap:32px}
.cn .cn-bar{font-size:20px;display:grid;gap:10px}
.cn .cn-bar output,.cn .cn-heat strong{font:600 21px var(--mono)}
.cn .cn-bar>div+div{height:32px;background:var(--fill);position:relative}
.cn .cn-bar>div+div:after{content:'';position:absolute;left:50%;top:-5px;bottom:-5px;width:1px;background:var(--ink)}
.cn .cn-bar i{height:100%;position:absolute;transform-origin:0 50%}
.cn .cn-note{font-size:18px;color:var(--soft);border-top:1px solid var(--line);padding-top:18px}
.cn .cn-param{display:grid;gap:10px}
.cn .cn-param .label{font-size:17px;font-weight:700}
.cn .cn-param input[type=range]{width:100%}
.cn .cn-param .digit{touch-action:none}
.cn .cn-heat,.cn .cn-heat-key{font-size:18px}
.cn .cn-heat-key,.cn .cn-stack{display:flex;justify-content:space-between;position:relative}
.cn .cn-stack{background:var(--ink);height:42px;margin:11px 0}
.cn .cn-stack i{background:var(--signal);transform-origin:left center}
.cn .cn-stack b{position:absolute;width:1px;top:0;bottom:0;background:var(--white);opacity:.76}
.cn .cn-heat strong,.cn .cn-heat-key b{color:var(--signal)}
.cn .cn-quality .cn-side .hint{font-size:15px}
.cn .cn-quality .cn-result{font-size:34px}
.cn .cn-theorem .cn-left>button{align-self:flex-end}
#layer .cn-hit{pointer-events:none!important;cursor:default!important}
#stage.narrow #page.cn:not(.isPoster) header{height:194px;padding-top:22px}
#stage.narrow #page.cn header .corner{margin-bottom:9px}
#stage.narrow #page.cn header h1{font-size:34px}
#stage.narrow #page.cn header p{font-size:19px;margin-top:6px;line-height:1.42}
#stage.narrow #page.cn .content{display:block;height:1035px}
.narrow #page.cn .cn-split{grid-template-columns:1fr;grid-template-rows:492px 1fr;gap:16px}
.narrow #page.cn .cn-lab{grid-template-rows:487px 1fr}
.narrow #page.cn .cn-left,.narrow #page.cn .cn-side{padding:16px 25px;gap:8px}
.narrow #page.cn .cn-lab .cn-left{padding:0 14px 7px}
.narrow #page.cn .cn-machine{height:223px}
.narrow #page.cn .cn-plot,.narrow #page.cn .cn-flow{height:406px}
.narrow #page.cn .cn-lab .cn-plot{height:248px}
.narrow #page.cn .cn-head{font-size:21px;padding-bottom:10px;min-height:37px}
.narrow #page.cn .cn-side .hint{font-size:21px;line-height:1.44}
.narrow #page.cn .cn-lab .cn-side .hint{font-size:20px;min-height:53px}
.narrow #page.cn .cn-split button:not(.digit):not(.v-trigger),.narrow #page.cn .cn-review button{font-size:20px;min-height:48px}
.narrow #page.cn .cn-lab .cn-phase input{margin:3px 0 0;height:33px}
.narrow #page.cn .cn-metrics>div{padding-block:7px}
.narrow #page.cn .cn-metrics small,.narrow #page.cn .cn-side>small,.narrow #page.cn .cn-left small{font-size:18px}
.narrow #page.cn .cn-metrics strong{font-size:27px}
.narrow #page.cn .cn-read>.cn-state{margin-bottom:7px}
.narrow #page.cn .cn-state b{font-size:29px}
.narrow #page.cn .cn-state small,.narrow #page.cn .cn-legend,.narrow #page.cn .cn-value,.narrow #page.cn .cn-param .label{font-size:21px}
.narrow #page.cn .cn-eq{font-size:42px}
.narrow #page.cn .cn-param{gap:4px}
.narrow #page.cn .cn-questions{padding-inline:25px}
.narrow #page.cn .cn-question{grid-template-columns:62px 1fr;grid-template-rows:auto auto;gap:17px;align-content:center}
.narrow #page.cn .cn-choices{grid-column:2;gap:18px}
.narrow #page.cn .cn-choices small{font-size:21px}
.narrow #page.cn .cn-question h3{font-size:26px}
.narrow #page.cn .cn-question p{font-size:21px}
.narrow #page.cn .cn-routes{gap:6px}
.narrow #page.cn .cn-routes button{padding-inline:12px}
.narrow #page.cn .cn-review>.between{font-size:18px;gap:8px}
.narrow #page.cn .cn-review>.between .cn-steps{gap:5px}
.narrow #page.cn .cn-review>.between .cn-steps button{padding-inline:9px}
.narrow #page.cn .cn-heat,.narrow #page.cn .cn-heat-key,.narrow #page.cn .cn-note{font-size:22px}
.narrow #page.cn .cn-algebra .cn-left,.narrow #page.cn .cn-quality .cn-left{padding:25px 32px}
.narrow #page.cn .cn-quality .cn-side .hint{font-size:19px}
.narrow #page.cn .cn-steps{padding-top:11px}
@media(prefers-reduced-motion:reduce){.cn *{animation:none!important;transition:none!important}}

/* Entropy diagrams, restored at full resolution in the reference drawer. */
:root{--en-tint:#ff4f1f24}
body.dark{--en-tint:#ff684030}
.cn.entropy .en-plate,.cn.entropy .en-transfer{display:grid;place-items:center;min-height:0;flex:1}
.en-fig{display:block;width:100%;height:100%;max-height:100%;user-select:none}
.en-fig .en-label{font:600 19px var(--sans)}
.en-fig .en-number{font:600 22px var(--mono),var(--sans)}
.en-fig .en-accent{font:700 20px var(--sans);fill:var(--signal)}
.en-fig .en-math{font:italic 23px var(--math)}
.en-fig .en-tick{font:500 17px var(--mono),var(--sans);fill:var(--soft)}
.en-fig .en-id{font:700 18px var(--mono);fill:var(--paper)}
.entropy .cn-legend{min-height:47px;font-size:17px;color:var(--soft)}
.entropy .cn-legend input{max-width:62%;flex:1}
.entropy .cn-legend .group{width:100%;justify-content:center}
.entropy .cn-legend b,.entropy .cn-head .en-step{font-weight:600;font-variant-numeric:tabular-nums}
.entropy .en-strip{display:flex;justify-content:space-between;align-items:center;font-size:17px;gap:10px;line-height:1.5;padding:8px 0}
.entropy .en-strip b{font:600 18px var(--mono),var(--sans);color:var(--signal)}
.entropy .cn-head .en-step{font:500 17px var(--mono);color:var(--soft)}
.entropy .en-lab .cn-machine{height:261px}
.entropy .en-lab .cn-legend{padding-top:6px}
.entropy .cn-side .group button{flex:1}
.entropy .en-balance .cn-plot{flex:1;min-height:0;height:auto;padding-top:25px}
.entropy .en-balance .cn-plot .v-trigger{top:0;right:0}
.entropy .en-balance .cn-side{padding-block:15px;gap:5px}
.entropy .en-balance .cn-param{gap:1px}
.entropy .en-balance .cn-param .digit{font-size:23px;width:25px;height:33px}
.entropy .en-balance .cn-metrics>div{padding-block:6px}
.entropy .en-balance .hint{padding:10px 13px}
.entropy .en-balance .cn-eq{min-height:50px;flex-direction:row;justify-content:space-between;padding-left:20%}
.entropy .en-balance .en-strip{padding:3px 0}
.entropy .en-balance .cn-metrics strong{font-size:22px}
.entropy .en-int{display:inline-block;font-size:1.35em;line-height:1;vertical-align:-.06em}
.entropy .en-int sup,.entropy .en-int sub{font-size:.42em;position:relative;vertical-align:middle;top:.57em}
.entropy .en-int sup{top:-.96em;left:-.14em}
.entropy .cn-steps>div button{padding-inline:9px}
.entropy .cn-metrics strong{font-family:var(--mono),var(--sans)}
#stage #page.entropy.p1 .hero{font-size:150px;line-height:1.06;margin-block:25px 12px}
#stage.narrow #page.entropy.p1 .hero{font-size:107px;margin-block:20px 9px}
#stage.narrow #page.entropy .en-lab .cn-machine{height:260px}
#stage.narrow #page.entropy .cn-legend{font-size:20px}
#stage.narrow #page.entropy .cn-steps>div button{padding-inline:15px}
#stage.narrow #page.entropy .en-strip,#stage.narrow #page.entropy .en-strip b{font-size:20px}
#stage.narrow #page.entropy .en-balance .cn-plot{height:auto}
#stage.narrow #page.entropy .en-balance .cn-side{gap:4px;padding-block:10px}
#stage.narrow #page.entropy .en-balance .cn-metrics>div{padding-block:3px}
#stage.narrow #page.entropy .en-balance .cn-param{gap:0}
#stage.narrow #page.entropy .en-balance .cn-param input[type=range]{height:24px}
#stage.narrow #page.entropy .en-balance .cn-param .digit{font-size:26px;width:30px;height:36px}
#stage.narrow #page.entropy .en-balance .cn-eq{min-height:46px;font-size:33px}
#stage.narrow #page.entropy .en-balance .en-strip{padding-block:2px}
@media(prefers-reduced-motion:no-preference){
 .en-molecule{animation:en-motion .76s ease-in-out alternate infinite}
 .en-molecule.m0{animation-duration:.28s}.en-molecule.m2{animation-duration:.63s}
 .en-atom{animation:en-diffusion .88s cubic-bezier(.18,.58,.19,1) backwards}
 .paused .en-molecule,.paused .en-atom{animation-play-state:paused}
}
@keyframes en-motion{0%{transform:translate(calc(-1 * var(--dx)),calc(-1 * var(--dy)))}100%{transform:translate(var(--dx),var(--dy))}}
@keyframes en-diffusion{from{transform:translateX(var(--start))}}

.cn.entropy .en-plate,.cn.entropy .en-transfer{display:block;position:relative;min-width:0}
.cn.entropy :is(.en-plate,.en-transfer)>.en-fig{position:absolute;inset:0}
#stage:not(.narrow) #page.entropy.p1 .en{font-size:37px}
#stage.narrow #page.entropy .en-lab .cn-machine{height:238px}
#stage.narrow #page.entropy .en-plate{min-height:0}
.cn.entropy.p11 .cn-eq:not(.cn-result){font-size:30px}

/* Compact screens fit all nine observation stops. */
@media(min-height:551px) and (max-height:850px) and (min-width:741px){
 body .v-lab aside:has(nav button:nth-child(9)){gap:8px;padding-block:14px 10px}
 body .v-lab aside:has(nav button:nth-child(9)) .v-info{min-height:3.4em}
 body .v-lab aside:has(nav button:nth-child(9)) .v-counter strong{font-size:8.2vh}
 body .v-lab nav:has(button:nth-child(9)) button{padding:6px 9px}
}
@media(max-height:550px) and (orientation:landscape){
 body .v-lab aside:has(nav button:nth-child(9)){padding:5px 0 5px 10px;gap:5px}
 body .v-lab nav:has(button:nth-child(9)){grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
 body .v-lab nav:has(button:nth-child(9)) button{font-size:12px;min-height:29px;padding:6px 2px}
 body .v-lab aside:has(nav button:nth-child(9)) .v-guide{font-size:11px;line-height:1.36}
}
`,document.head.append(An),document.body.insertAdjacentHTML("beforeend",`
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<marker id="end" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 4 0 8Z" fill="var(--ink)"/></marker>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V8" stroke="var(--soft)" stroke-width="1.2" opacity=".55"/></pattern>
</defs></svg>
<main id="stage">
<section id="page" aria-label="熵与克劳修斯不等式"></section>
<footer id="foot"></footer><div id="progress"></div><nav id="hud"></nav><aside id="layer"></aside></main>
`),(()=>{"use strict";const ln={edition:"public"},ue=[{id:"E01",title:"熵与克劳修斯不等式",body:"热量从一块金属传到另一块，总能量保持不变。为什么我们只看到它朝一个方向流动？",source:"98–102",en:"ENTROPY",note:"把整只绝热箱作为系统。先让学生说出热从左到右与从右到左各自对应的能量收支，暂不公布方向。",q:"有了能量守恒，为什么还需要第二定律？",a:"能量的得失相抵只限制数量。一个过程能否自发进行，还要检查系统与环境合起来的熵变。"},{id:"E02",title:"先猜猜，哪条路能走通？",body:"先记下你的判断。等观察完热流、循环和两块金属的温度变化，再回来核对理由。",source:"98–102",en:"PREDICTION",note:"让学生独立作答，允许暂时存疑。可以顺着三段主线学习，也可以先去实验核对一个猜想。",q:"怎样判断自己选的系统够不够大？",a:"把与它交换热、功或物质的部分也收进来。只有整体与外界隔绝时，才能直接用整体熵增作判断。"},{id:"E03",title:"同样守恒，热会往哪边流？",body:"接通绝热箱里的两块金属。拖动传热进度，观察一边失去的能量去了哪里。",source:"102",en:"CONTACT",note:"先停在中点。两块金属各有恒定热容 100 J/K，忽略导热桥蓄热、热胀功和外界交换。默认初温下 A 放出 3750 J，B 正好吸收 3750 J。刻度表示走向热平衡的传热份额，不代表时间。",q:"若把传热方向倒过来，第一定律会反对吗？",a:"不会。只要减少的内能与增加的内能相等，两个方向的账都能对上。需要再找一个有方向的判据。",route:"熵的导出",review:"E16"},{id:"E04",title:"卡诺循环留下了什么？",body:"把热机吸收和放出的热量，分别除以对应的热源温度。对比热量的和与热温商的和。",source:"98–99",en:"CARNOT",note:"回忆 §3.2 末尾的可逆循环。先代入一组带符号的热量，再用卡诺效率消去做功项。最后把每次吸、放热都缩小。",q:"为什么不把放热量取绝对值再相加？",a:"我们以工质吸热为正。放热使热温商为负，这个符号恰好记录交换方向。",route:"熵的导出"},{id:"E05",title:"把一圈拆成许多小圈",body:"沿着可逆绝热线切分循环。不断加密分割，留意相邻小循环的公共边和外轮廓。",source:"99",en:"PARTITION",note:"图 3.3.1 用一摩尔单原子理想气体重构。实线段是等温线，虚线段是可逆绝热线。每一条窄带的两个等温段对应相同的熵差大小。相邻循环沿公共绝热线反向通过，未重合的短段构成阶梯边界。",q:"为什么极限能代替原曲线？",a:"对光滑的循环，分割越细，阶梯越贴近原边界。绝热段不传热，缩短的等温段给出可逆热温商积分的极限。",route:"熵的导出",review:"E04"},{id:"E06",title:"换一条路，积分会变吗？",body:"沿甲路从初态走到末态，再沿乙路返回。把回程反向，比较这两条去程。",source:"99–100",en:"PATHS",note:"把可逆微元热温商记作 ω。绕闭合曲线积分为零，故任意两条连接相同端点的可逆路径，其积分相同。由此可给每个平衡态赋一个数值，选定参考态后只差一个常数。",q:"能把任意路径上的热量也写成某个状态量之差吗？",a:"不能。路径无关的是可逆热温商的积分。热量随路径变化，微元写作 δQ。",route:"熵的导出",review:"E05"},{id:"E07",title:"给这个状态量取名",body:"选一条可逆路径来计算熵变。改变吸热时的温度，观察热量和熵变会怎样变化。",source:"100",en:"STATE FUNCTION",note:"用热力学温度作纵坐标。两条路径从同一状态出发，又到达同一状态。竖线是可逆绝热段，横线下的面积是可逆热量。沿水平段升高温度会增大面积，横向跨度不变。",q:"为什么熵的微分用 d？",a:"可逆热量乘积分因子 1/T 后成为全微分。熵是状态函数、广度量，单位 J/K，摩尔熵的单位是 J/(mol·K)。",route:"熵的导出",review:"E06"},{id:"E08",title:"同样的粒子，有几种排法？",body:"打开分隔板后，每个粒子都能进入左右两边。逐个增加粒子，数一数可能的分配方式。",source:"100",en:"BOLTZMANN",note:"把可区分粒子的位置粗分成左、右两种，暂且只数位置标签。每个粒子独立选择，等概率时共有 2ⁿ 种。这个简化模型只计算开放另一半空间带来的计数倍数。",q:"所有粒子都回到左侧的概率是多少？",a:"只有一种标签组合全为左。在等概率模型中概率为 2⁻ⁿ，粒子越多越难观察到。完整微观状态还包含位置、动量等信息。",route:"熵的导出",review:"E07"},{id:"E09",title:"从晶格到蒸气，熵怎么变？",body:"让同一份纯物质依次发生熔化和汽化。先观察粒子的活动范围，再从可逆吸热判断熵变的符号。",source:"100",en:"PHASES",note:"同一物质、同一物质的量，在合适的恒压下沿可逆升温路径比较。熔点和沸点分别取各自的相变温度。粒子图只表现活动范围，各阶段不用同一个热温比。",q:"熔化时温度不变，为什么熵还会增加？",a:"熔化吸收潜热。可逆相变的熵变为相变焓除以相变温度，温度不变并不意味着熵不变。",route:"熵的导出",review:"E07"},{id:"E10",title:"从效率上限推出不等式",body:"从卡诺定理出发，保留放热的负号。一步步移项推导，找出可逆与不可逆的分界。",source:"100–101",en:"CARNOT LIMIT",note:"在相同的两个热源间比较热机。把 η 写成净吸热与高温吸热的比值，消去两边的 1，再同乘 Q₁/T₂。每一步都检查不等号方向。",q:"这里的温度是谁的？",a:"T₁、T₂ 是两个热源的热力学温度。可逆换热时工质接触处与相应热源温差趋于零，不可逆时不能这样替换。",route:"克劳修斯不等式",review:"E04"},{id:"E11",title:"少做的功去了哪里？",body:"固定两个热源的温度和吸热量。逐步调低热机效率，追踪输出功、放热量和热温商的变化。",source:"101",en:"HEAT ENGINE",note:"固定 600 J 吸热。先试 50%，再降到 40%。输出功少 60 J，冷源多收到 60 J。最后试探超过上限的假设值，指出是哪一条定律排除了它。",q:"热温商的和为负，能量丢了吗？",a:"没有。工质循环一周的内能变化为零。热温商的负和对应两个热源合计的熵增，单位是 J/K。",route:"克劳修斯不等式",review:"E10"},{id:"E12",title:"一圈中遇到多个热源",body:"沿着回路依次接通各个热源。把每次换热都计入，观察局部的正负怎样汇成整圈的结果。",source:"101",en:"RESERVOIRS",note:"问题推广到任意循环。可以设想把每份热交换用辅助可逆机与同一参考热源配对，使其余热源净交换为零。若热温商之和为正，组合循环就能从单一热源吸热全变成功。",q:"为什么走到第二站时可以出现正值？",a:"克劳修斯循环不等式约束完整的一周。未闭合路径上的积分还要和该过程的熵变比较。",route:"克劳修斯不等式",review:"E11"},{id:"E13",title:"给实际过程补一条回程",body:"沿不可逆路径到达末态，再接上一条可逆回程。把整个循环拆开，留下去程的判断依据。",source:"101–102",en:"RETURN PATH",note:"图 3.3.2 中，去程 a 不可逆，虚线仅表示连接关系，不能读出中间的平衡压强。回程 b 可逆，所以回程积分等于 S₁−S₂。将它移到右边，再把可逆去程的等号合进来。",q:"能直接倒放不可逆过程来计算熵变吗？",a:"不能。可以另选一条可逆路计算端态差。用实际途径算热温商时，分母必须是发生相应热交换的热源温度。",route:"克劳修斯不等式",review:"E06"},{id:"E14",title:"没有吸热，熵也会变吗？",body:"抽开隔板，让理想气体向真空膨胀。再用可逆路径连接相同的初末态，比较两条路的热量。",source:"100、101–102",en:"FREE EXPANSION",note:"自拟例。刚性绝热容器内，一摩尔理想气体向真空扩散，外压为零，Q 和 W 都为零。内能只随温度改变，故末温仍为 300 K。另设一条可逆等温膨胀路径，用 p=RT/V 积分。",q:"为什么图上只有可逆路径下方的面积？",a:"自由膨胀中间没有统一的平衡压强，实际功为零。可逆替代路径的输出功等于 RT ln(V₂/V₁)，还需从恒温热源吸收等量热。",route:"克劳修斯不等式",review:"E13"},{id:"E15",title:"绝热与等熵差在哪？",body:"把绝热条件代入克劳修斯不等式。切换不同过程，检查什么情况下才能写等号。",source:"102",en:"ADIABATIC",note:"本节考察封闭系统，先令实际过程不交换热，再辨别有没有不可逆因素。最后给出一个非绝热的等熵例子，辨清充分条件与必要条件。",q:"绝热系统和孤立系统有何区别？",a:"绝热只排除传热，仍可以做功。孤立系统连功和物质也不与外界交换。",route:"熵增原理",review:"E14"},{id:"E16",title:"两块金属何时停止换热？",body:"回到绝热箱。改变两块金属的初温，沿曲线拖动传热量，找出总熵最大的状态。",source:"102",en:"EQUILIBRIUM",note:"每块金属内部温度近似均匀。用同端态的可逆替代路径积分 C dT/T，得到 C ln(T末/T初)。对传热量求导得到 1/Tᴮ−1/Tᴬ，两块同温时为零，二阶导数严格为负。改变初温再试一次。",q:"最大值是对哪些状态而言的？",a:"在固定总内能、体积、物质的量且允许两块间换热的条件下比较。撤去或加入新的约束，平衡条件也可能改变。",route:"熵增原理",review:"E03"},{id:"E17",title:"只看一个热源，够吗？",body:"让两个恒温热源直接交换热量。移动系统边界，分清谁的熵在减少，谁的熵在增加。",source:"102",en:"BOUNDARY",note:"改用两个恒温大热源。这一次允许单独观察放热一侧。把它的环境也纳入后，用整体的熵变再判断。反向试算假定没有外界补偿。",q:"为什么上一幕不能直接用初温来除全部热量？",a:"有限金属会变温，需要积分。这里的环境足够大且温度不变，才可写 ΔS环=−Q系统/T环，前提是其余环境没有额外熵变。",route:"熵增原理",review:"E16"},{id:"E18",title:"换个情境，再判断一次",body:"先做出判断，再逐项核对。遇到疑问时，带着作答记录回到对应的实验或推导。",source:"99–102",en:"REVIEW",note:"先让学生独立选择，再要求说出所用的等式或不等式。答错时沿证据链接回到实验，保留作答，核对后可改选。",q:"最值得复查的三个词是什么？",a:"闭合、可逆、孤立。分别核对积分路径、等号条件和熵增判据适用的边界。",review:"E13"},{id:"E19",title:"回头检验最初的判断",body:"依次揭晓最初的猜测。每次判断都要说清系统边界、换热条件，以及等号成立的理由。",source:"98–102",en:"REVISIT",note:"依次核对最初判断，让学生解释为什么同一装置既服从能量守恒又有方向。再问恒温、恒容或恒压下怎样避免每次都算环境熵变，为后续亥姆霍兹函数和吉布斯函数留下问题。",q:"下一节计算熵变时，第一步做什么？",a:"先确定系统与平衡初末态，再设计连接它们的可逆途径。实际过程即使不可逆，熵变仍完全由两端决定。",review:"E02"}],R={topic:"3.3",total:19,pages:[{id:"E01",title:"熵与克劳修斯不等式",page:1,review:null},{id:"E02",title:"先猜猜，哪条路能走通？",page:2,review:null},{id:"E03",title:"同样守恒，热会往哪边流？",page:3,review:16},{id:"E04",title:"卡诺循环留下了什么？",page:4,review:null},{id:"E05",title:"把一圈拆成许多小圈",page:5,review:4},{id:"E06",title:"换一条路，积分会变吗？",page:6,review:5},{id:"E07",title:"给这个状态量取名",page:7,review:6},{id:"E08",title:"同样的粒子，有几种排法？",page:8,review:7},{id:"E09",title:"从晶格到蒸气，熵怎么变？",page:9,review:7},{id:"E10",title:"从效率上限推出不等式",page:10,review:4},{id:"E11",title:"少做的功去了哪里？",page:11,review:10},{id:"E12",title:"一圈中遇到多个热源",page:12,review:11},{id:"E13",title:"给实际过程补一条回程",page:13,review:6},{id:"E14",title:"没有吸热，熵也会变吗？",page:14,review:13},{id:"E15",title:"绝热与等熵差在哪？",page:15,review:14},{id:"E16",title:"两块金属何时停止换热？",page:16,review:3},{id:"E17",title:"只看一个热源，够吗？",page:17,review:16},{id:"E18",title:"换个情境，再判断一次",page:18,review:13},{id:"E19",title:"回头检验最初的判断",page:19,review:2}],routes:[{id:"熵的导出",pages:[3,4,5,6,7,8,9]},{id:"克劳修斯不等式",pages:[10,11,12,13,14]},{id:"熵增原理",pages:[15,16,17]}]},se="assets/entropy.b0482ed2aba64ad4.webp",S=(()=>{const n=8.31446261815324;function t(p,l,d){const w=100*(p-l)/2,m=d*w,c=p-m/100,k=l+m/100,f=100*Math.log1p(-m/(100*p)),T=100*Math.log1p(m/(100*l)),$=100*Math.log1p(m/100*(p-l-m/100)/(p*l));return{q:m,max:w,A:c,B:k,a:f,b:T,total:$,slope:1/k-1/c}}function o(p){const l=6*p,d=l-600;return{out:l,release:d,sum:(p-50)/50}}function a(p){const l=[600,180,p?-480:-420],d=[600,450,300];return{Q:l,T:d,sum:m=>+l.slice(0,m).reduce((c,k,f)=>c+k/d[f],0).toFixed(6),out:l.reduce((m,c)=>m+c)}}function r(p){const l=n*Math.log(p);return{delta:l,heat:300*l}}function s(p,l){const d=10*Math.exp(.78*p)*(390/l)**1.5;return[d,n*l/d]}return{C:100,R:n,pair:t,engine:o,bank:a,vacuum:r,ideal:s,branch:(p,l)=>320+158*p+(l?100:-70)*Math.sin(Math.PI*p)}})(),y=(e,n=document)=>n.querySelector(e),ae=(e,n=document)=>[...n.querySelectorAll(e)],j=y("#page"),N=y("#stage"),ke=y("#layer"),pe=y("#hud"),cn=y("#foot"),xe=matchMedia("(prefers-reduced-motion:reduce)"),D=e=>String(e).padStart(2,"0"),_=(e,n,t)=>Math.max(n,Math.min(t,e)),Rt=!0,Ee=e=>Number(R.pages[e-1].id.slice(1)),me=e=>R.pages.find(n=>n.id==="E"+D(e)).page,le=()=>Ee(i.p),Ie=R.routes.map(e=>e.id),nt=R.routes.map(e=>e.pages.at(-1)),Ke=e=>Math.max(0,R.routes.findIndex(n=>n.pages.includes(e))),dn=()=>({p:1,get scene(){return R.pages[this.p-1].id},done:Object.fromEntries(Ie.map(e=>[e,!1])),guess:{},frozen:!1,step:{},phase:0,contact:0,vector:!1,hot:450,sink:300,eta:40,cells:8,strip:46,isot:450,count:3,pattern:0,opened:0,loss:1,ratio:2,flip:0,boundary:0,lock:null,quiz:{},revealed:{},back:0,most:0});let i=dn(),ze=1,Be=!1,F="",gn="当前内容",hn=0,ce=!1,fn=0,J=null,ee="",In=0,de=[];const ne=(e=le())=>i.step[e]||0,K=(e,n=1,t=!0)=>{let o=Number(Math.abs(e).toFixed(n));return o===0?"0":(e<0?"−":t?"+":"")+o.toFixed(n)},v=(e,n,t=!1,o="",a="")=>`<button type="button" data-a="${n}" class="${t?"sel ":""}${o}" ${a}>${e}</button>`,Qe=(e,n,t)=>`<div class="group">${e.map(([o,a])=>v(a,`set:${n}:${o}`,o===t)).join("")}</div>`,je=(e,n,t,o=1,a="")=>`<input type="range" aria-label="${a||e}" data-slider="${e}" min="${n}" max="${t}" step="${o}" value="${i[e]}">`,Ne=e=>`<div class="hint">${e}</div>`,Ft=e=>`<span class="math">${e}</span>`,M=(e,n)=>`<span class="frac"><span>${e}</span><span>${n}</span></span>`,Ot=(e,n,t,o="")=>`<span class="partial" ${o?'tabindex="0" data-tip="'+o+'" title="'+o+'"':""}><span>(</span>${M("∂"+e,"∂<i>"+n+"</i>")}<span>)</span><sub>${t}</sub></span>`,Ct='<span class="obscure"> — — — </span>',_e=(e,n,t,o="")=>`<svg viewBox="0 0 ${e} ${n}" xmlns="http://www.w3.org/2000/svg" ${o}>${t}</svg>`,q=(e,n,t,o,a=1,r="",s="currentColor",h="")=>`<line x1="${e}" y1="${n}" x2="${t}" y2="${o}" stroke="${s}" stroke-width="${a}" stroke-dasharray="${r||"none"}" ${h}/>`,oe=(e,n,t,o,a=2,r="")=>q(e,n,t,o,a,r,"currentColor",'marker-end="url(#end)"'),un=(e,n,t,o="",a="middle",r="")=>`<text x="${e}" y="${n}" text-anchor="${a}" class="${o}" ${r}>${t}</text>`,W=(e,n,t=6,o="currentColor",a=1.8,r="")=>`<circle cx="${e}" cy="${n}" r="${t}" stroke="currentColor" stroke-width="${a}" stroke-dasharray="${r||"none"}" fill="${o}"/>`,I=(e,n,t,o,a="none",r=1,s="currentColor")=>`<rect x="${e}" y="${n}" width="${t}" height="${o}" fill="${a}" stroke="${s}" stroke-width="${r}"/>`,xn=(e,n=2,t="currentColor",o="none",a="")=>`<path d="${e}" fill="${o}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-dasharray="${a||"none"}"/>`,Ht=(e,n,t,o=74)=>I(e-o/2,n-16,o,26,"var(--ink)",0)+un(e,n+2,t,"tag"),mn=(e,n)=>`<g style="color:var(--signal)">${W(e,n,14,"none",1.8,"3 3")+W(e,n,8,"var(--signal)")+W(e,n,3,"var(--white)",0)}</g>`,en=(e,n)=>Array.from({length:e},(t,o)=>n(o)).join(""),Pt=(e,n="")=>`<figure class="panel plot">${e}${n?"<figcaption>"+n+"</figcaption>":""}</figure>`,Jt=(e,n)=>`<div class="two">${e}<section class="panel padded spread">${n}</section></div>`,tt=(e,n)=>`<div class="between"><span class="label">${e}</span>${n}</div>`,Ye={hot:[350,550,0,"K",3],sink:[250,350,0,"K",3],eta:[0,70,0],cells:[4,40,0],strip:[0,99,0],isot:[300,600,0],count:[1,8,0],opened:[0,1,0],loss:[0,1,0],ratio:[1.2,4,1],flip:[0,1,0],boundary:[0,2,0]};function at(e){let[n,t,o,a,r]=Ye[e],s=i[e].toFixed(o).padStart(r+(o?1+o:0),"0");return ee===e?`<div class="drum"><input type="number" min="${n}" max="${t}" step="${10**-o}" aria-label="输入${a}" value="${i[e]}" id="num">${a}${v("确定","commit",!1,"edit")}</div>`:`<div class="drum">${[...s].map((h,p)=>h==="."?".":`<button class="digit" data-digit="${e}" data-inc="${10**(r-p-1+(p>r?1:0))}" aria-label="${a} 第${p+1}位" title="滚轮或上下拖动这一位，单击可输入">${h}</button>`).join("")}<small>${a}</small>${v("输入","edit:"+e,!1,"edit")}</div>`}function Nn(){return window.self===window.top||document.fullscreenElement?0:Math.min(Math.round(innerHeight*.25),innerWidth<700?166:84)}function ot(){const e="#ff4f1f",n="#0d0d0d",t="#eeede8",o=(c,k,f)=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c} ${k}" preserveAspectRatio="none">${f}</svg>`,a=(c,k,f,T,$,Z,u="")=>`<text x="${k}" y="${f}" textLength="${T}" lengthAdjust="spacingAndGlyphs" style="font:900 ${$}px var(--sans);fill:${Z};${u}">${c}</text>`,r=(c,k,f,T,$)=>a(c,k,f,T,23,$,"font-family:var(--mono);font-weight:700"),s=(c,k,f,T,$)=>`<rect x="${c}" y="${k}" width="${f}" height="${T}" fill="${$}"/>`,h=(c,k)=>Array.from({length:c},(f,T)=>k(T)).join(""),p=(c,k,f)=>s(c-12,k-2,24,4,f)+s(c-2,k-12,4,24,f),l=o(1600,900,s(0,0,1600,900,n)+r("PHYSICAL CHEMISTRY",44,52,298,t)+r("THERMODYNAMICS",1314,52,242,t)+p(800,43,e)+a("ENTROPY",40,286,1520,268,t)+s(0,319,1600,581,e)+r("§ 3.3",44,390,116,n)+r("CLAUSIUS  /  03",1270,390,288,n)+a("SECOND",48,614,1504,273,n)+a("LAW",48,840,1504,273,n)),d=o(1600,900,s(0,0,1600,900,n)+s(0,0,1600,302,e)+a("Q",117,213,221,223,n,"font-family:var(--math);font-style:italic")+a("T",657,226,220,247,n,"font-family:var(--math);font-style:italic")+a("S",1171,227,312,238,n,"font-family:var(--math);font-style:italic")+[515,1062].map(c=>`<path fill="${n}" d="M${c} 70h22l-62 162h-22z"/>`).join("")+s(0,311,1600,260,t)+a("ΔS",278,517,198,211,n,"font-family:var(--math);font-style:italic")+a("1",520,540,67,106,n)+s(647,433,132,19,n)+s(703,380,19,126,n)+a("ΔS",793,517,198,211,n,"font-family:var(--math);font-style:italic")+a("2",1005,540,66,106,n)+s(1114,401,109,17,n)+s(1114,453,109,17,n)+a("?",1288,523,111,218,n)+[100,1450].map(c=>h(5,k=>s(c+k*20,360,8,163,n))).join("")+a("热往哪边流",116,827,1248,208,t)+a("？",1378,830,181,213,e));function w(c){const k=c?t:n,f=c?n:t,T=c?"02":"01",$=415,Z=408;let u=h(81,z=>{const L=(z-40)*3.375,Y=z%10===0?47:z%5===0?30:16;return`<path transform="rotate(${L} ${$} ${Z})" stroke="${f}" stroke-width="${z%10===0?8:3}" d="M${$} 133v${Y}"/>`}),E=`<g transform="rotate(${c?-31:31} ${$} ${Z})"><path fill="${e}" d="M394 197L415 112 436 197Z"/></g>`;return o(830,900,s(0,0,830,900,k)+r(c?"(02)  COLD":"(01)  HOT",41,58,224,f)+a(c?"低温端":"高温端",651,60,133,36,f,"font-weight:700")+s(40,87,746,3,f)+'<g class="jt-meter">'+u+E+`<circle cx="415" cy="408" r="292" stroke="${f}" stroke-width="2" fill="none"/>`+a("T",274,487,209,350,f,"font-family:var(--math);font-style:italic;font-weight:700")+a(c?"2":"1",484,524,86,148,f)+s(56,643,718,223,k)+'</g><g class="jt-h-value">'+a("金属",77,821,274,119,f,"font-weight:800")+a(T,401,830,348,212,f)+'</g><g class="jt-v-value">'+a("金属",225,672,380,86,f,"font-weight:700")+a(T,154,828,522,155,f)+"</g>"+s(44,863,742,4,f)+[56,772].map(z=>p(z,405,f)).join(""))}const m=o(720,720,h(120,c=>`<path transform="rotate(${c*3} 360 360)" d="M360 18v${c%10===0?24:c%5===0?15:7}" stroke="${c%30===0?e:"#777774"}" stroke-width="${c%10?1.4:2.8}"/>`)+'<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>');return`<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${l}</div><div class="jt-wall jt-bottom">${d}</div>
  <div class="jt-wall jt-l">${w(!1)}</div><div class="jt-wall jt-r">${w(!0)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${m}</div></div>
   <div class="jt-bar"><span><b></b> § 3.3</span><span>克劳修斯不等式</span></div>
   <div class="jt-headline">熵</div>
   <div class="jt-engine">${Fn(1,!0)}</div>
   <div class="jt-enter">进入实验 <span>→</span></div>
  </div>
 </div>
 <div class="jt-shutter" aria-hidden="true"><div class="jt-mark">${h(9,c=>`<b style="--k:${[0,1,2,7,8,3,6,5,4][c]}"></b>`)}</div></div>`}let re=null;function bn(){if(i.p!==1||F||re)return;const e=document.createElement("section");e.id="jt-room",e.setAttribute("role","button"),e.setAttribute("aria-label","熵，克劳修斯不等式。按空格或回车进入实验，Esc 跳过开场。"),e.tabIndex=0,e.innerHTML=ot();const n=y(".jt-space",e),t=y(".jt-rear",e),o=y(".jt-engine",e),a=y(".jt-headline",e),r=new AbortController,s=(x,A,P,ye={})=>x.addEventListener(A,P,{...ye,signal:r.signal}),h=(x,A)=>n.style.setProperty("--"+x,A);let p=0,l=0,d=0,w=0,m=0,c=0,k=0,f="wait",T=0,$=0,Z=null,u=0,E=!1,z=0,L=0;const Y=x=>_(x,0,1),Ce=x=>x*x*(3-2*x);function Ge(){h("z",(m*c).toFixed(3)+"px"),h("ox",(50+p*7*(1-c)).toFixed(3)+"%"),h("oy",(50+l*7*(1-c)).toFixed(3)+"%")}function et(){if(f==="match")return fe();const x=Nn();e.style.bottom=x+"px",e.style.boxShadow=x?"0 "+x+"px 0 var(--b)":"none";const A=e.clientWidth,P=e.clientHeight,ye=A/P,ie=ye<.84,Ze=ie?.565:ye<1.32?.49:.43,pn=.95*P;m=pn*(1/Ze-1),h("f",pn+"px"),h("d",m+"px"),h("u",Math.min(P/720,A/1280)+"px"),h("unit",Math.min(P/720,A/860)+"px"),e.classList.toggle("is-portrait",ie),Ge()}function $e(){!k&&!E&&(k=requestAnimationFrame(St))}function St(x){k=0;const A=_(x-L,1,40);if(L=x,f==="scrub"){c+=(z-c)*(1-Math.exp(-A/110)),Ge(),Math.abs(z-c)>5e-4&&$e();return}if(f==="move"||f==="home"){const P=Y((x-$)/(f==="move"?1060*Math.max(.46,1-T):360));let ye=Ce(P),ie=1/(1+(1-T)*m/(.95*e.clientHeight)),Ze=ie+ye*((f==="move"?1:1/(1+m/(.95*e.clientHeight)))-ie);if(c=Y(1-(1/Ze-1)*(.95*e.clientHeight)/m),Ge(),P===1){if(f==="move")return At();f="wait"}else return $e()}if(f==="wait"){const P=1-Math.exp(-A/164);p+=(d-p)*P,l+=(w-l)*P,Ge(),Math.abs(d-p)+Math.abs(w-l)>.001&&$e()}}function At(){if(E)return;c=1,Ge(),f="match",e.classList.add("docked");const x=y("#page.p1 .plate .rig"),A=y("#page.p1 .hero");if(!x||!A||xe.matches||!a.animate)return fe();const P={duration:760,easing:"cubic-bezier(.65,0,.19,1)",fill:"both"},ye=(ie,Ze,pn)=>{const Pe=ie.getBoundingClientRect(),Je=Ze.getBoundingClientRect(),Nt=Je.x+Je.width/2-Pe.x-Pe.width/2,qt=Je.y+Je.height/2-Pe.y-Pe.height/2,Lt=`translate(${Nt}px,${qt}px) scale(${Je.width/Pe.width},${Je.height/Pe.height})`;ie.animate([{transform:"none"},{transform:Lt}],P),pn&&ie.animate([{opacity:1},{opacity:0}],{duration:150,delay:550,fill:"both"})};ye(a,A,!0),ye(o,x,!1),t.animate([{backgroundColor:"#0d0d0d"},{backgroundColor:"transparent"}],P),a.animate([{color:"#eeede8"},{color:getComputedStyle(A).color}],P);for(const ie of ae(".jt-instrument,.jt-bar,.jt-enter,.jt-flow",e))ie.animate([{opacity:1},{opacity:0}],{duration:255,fill:"both"});N.classList.add("jt-landing"),e.animate([{opacity:1},{opacity:0}],{duration:170,delay:665,fill:"both"}).finished.then(fe,fe)}function fe(){E||(E=!0,r.abort(),cancelAnimationFrame(k),clearTimeout(u),e.remove(),re=null,N.inert=!1,N.classList.remove("jt-waiting","jt-landing"),pe.classList.remove("up"),i.p===1&&(j.setAttribute("tabindex","-1"),j.focus({preventScroll:!0}),j.removeAttribute("tabindex")))}function He(){if(!(E||f==="match"||f==="move")){if(xe.matches)return fe();clearTimeout(u),e.classList.add("in-flight"),T=c,$=performance.now(),f="move",$e()}}function It(x){if(xe.matches){x>0&&fe();return}if(clearTimeout(u),f!=="scrub"&&(z=c,L=performance.now()),z=Y(z+x),z>=.33)return He();f="scrub",$e(),u=setTimeout(()=>{if(x>0&&z>.018)return He();f="home",T=c,$=performance.now(),$e()},138)}s(window,"keydown",x=>{if(x.altKey||x.metaKey||x.ctrlKey)return;let A=x.key.toLowerCase();if(["g","n","q","r","end","home"].includes(A)){fe();return}if(!["f","d"].includes(A)&&[" ","enter","arrowright","arrowleft","arrowdown","arrowup","pagedown","pageup","escape"].includes(A)&&(x.preventDefault(),x.stopImmediatePropagation(),!x.repeat)){if(A==="escape")return fe();["arrowleft","arrowup","pageup"].includes(A)||x.shiftKey||He()}},{capture:!0}),s(e,"pointermove",x=>{xe.matches||f!=="wait"||x.pointerType==="touch"||(d=_(2*x.clientX/e.clientWidth-1,-1,1),w=_(2*x.clientY/e.clientHeight-1,-1,1),$e())}),s(e,"pointerleave",()=>{d=w=0,f==="wait"&&$e()}),s(e,"pointerdown",x=>{x.isPrimary&&(Z=[x.clientX,x.clientY])}),s(e,"pointerup",x=>{!Z||!x.isPrimary||(Math.max(Z[0]-x.clientX,Z[1]-x.clientY)>32&&He(),Z=null)}),s(e,"click",He),s(e,"wheel",x=>{if(x.ctrlKey||x.metaKey||(x.preventDefault(),f==="match"||!x.deltaY)||f==="move"&&(c>.82||x.deltaY>=-6))return;const A=x.deltaY*(x.deltaMode===1?18:x.deltaMode===2?e.clientHeight:1);Math.abs(A)<1.2||It(A/Math.max(360,e.clientHeight*.78))},{passive:!1}),s(window,"resize",et),s(xe,"change",()=>{xe.matches&&fe()}),re={close:fe,enter:He},N.inert=!0,N.classList.add("jt-waiting"),pe.classList.remove("up"),document.body.appendChild(e),et(),e.focus({preventScroll:!0})}function rt(){return _e(640,640,'<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>'+en(144,e=>`<path transform="rotate(${e*2.5} 320 320)" stroke="${e%12?"var(--soft)":"var(--signal)"}" opacity="${e%12?.47:1}" stroke-width="${e%12?1.1:3}" d="M320 22v${e%12?e%3?6:12:22}"/>`)+xn("M0 320H640M320 0V640",.8,"var(--line)","none","10 7")+W(320,320,240,"none",.65,"1 8"),'class="dialImprint" aria-hidden="true"')}function it(){const t={g:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',n:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 7h8M8 11.5h8M8 16h4"/>',q:'<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9.4 8.1a2.6 2.6 0 1 1 4.3 2c-1 .8-1.7.9-1.7 2"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/>',d:'<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" stroke="none" fill="currentColor"/>'},o='.v-lab,button,a,input,textarea,select,summary,[contenteditable],[data-a],[data-digit],[data-tip],[data-drag],[data-slider],#hud,#layer,[role="slider"]';let a=null,r=null,s=null,h=null,p=0;const l=(u,E)=>window.addEventListener(u,E,!0),d=u=>{u.cancelable&&u.preventDefault(),u.stopImmediatePropagation()};function w(){a&&clearTimeout(a.timer),a=null}function m(u){w(),r&&(r.remove(),r=s=null,re?y("#jt-room").inert=!1:N.inert=!1,h?.focus?.({preventScroll:!0}),h=null,u&&(re?.close(),G(u)))}function c(){if(!a||F||ee||a.p!==i.p||a.room!==re||J&&J.type!=="swipe"||y("#jt-room.in-flight"))return w();J?.id===a.id&&(J=null),clearTimeout(hn),pe.classList.remove("up");const u=[["g","总览"],["q","问答"],["d",document.body.classList.contains("dark")?"浅色":"深色"],["n","备注"]];r=document.createElement("div"),r.id="jt-wheel-mask",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","快捷菜单");const E=([Y,Ce])=>'<button type="button" data-wheel="'+Y+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+t[Y]+"</svg>"+Ce+"</span></button>";r.innerHTML='<div class="jt-wheel-area"><div id="jt-wheel">'+u.map(E).join("")+'<button type="button" class="jt-wheel-center" aria-label="关闭快捷菜单，第 '+i.p+" 幕，共 "+R.total+' 幕">'+i.p+" / "+R.total+"</button></div></div>",h=document.activeElement,document.body.appendChild(r),s=y("#jt-wheel",r);const z=s.parentElement.getBoundingClientRect(),L=s.offsetWidth/2;s.style.left=_(a.x-z.left-L,0,z.width-2*L)+"px",s.style.top=_(a.y-z.top-L,0,z.height-2*L)+"px",a.open=!0,(re?y("#jt-room"):N).inert=!0,y(".jt-wheel-center",r).focus({preventScroll:!0}),r.addEventListener("click",Y=>{d(Y),m(Y.target.closest("[data-wheel]")?.dataset.wheel)})}function k(u){const E=s.getBoundingClientRect(),z=E.width/2,L=u.clientX-E.left-z,Y=u.clientY-E.top-z,Ce=Math.hypot(L,Y);return Ce<=z*.285||Ce>z+10?"":Math.abs(L)>Math.abs(Y)?L>0?"q":"n":Y>0?"d":"g"}function f(u){if(p=0,!u.isPrimary||a){a&&J?.type==="swipe"&&(J=null),m();return}r||u.button!==0||!["touch","pen"].includes(u.pointerType)||F||ee||J||u.target.closest(o)||u.target.closest("#jt-room.in-flight,#jt-room.preparing")||(a={id:u.pointerId,x:u.clientX,y:u.clientY,room:re,p:i.p,timer:setTimeout(c,440)})}function T(u){if(!a||u.pointerId!==a.id)return;const E=Math.hypot(u.clientX-a.x,u.clientY-a.y)>11;if(!a.open){E&&w();return}if(d(u),E&&(a.dragged=!0),a.dragged){const z=k(u);if(z===a.over)return;a.over=z;for(const L of ae("[data-wheel]",s))L.classList.toggle("aim",L.dataset.wheel===z)}}function $(u){if(!(!a||u.pointerId!==a.id)){if(!a.open){w();return}if(d(u),p=performance.now()+650,u.type==="pointercancel")return m();if(a.dragged||Math.hypot(u.clientX-a.x,u.clientY-a.y)>11)return m(k(u));w()}}l("pointerdown",f),l("pointermove",T),l("pointerup",$),l("pointercancel",$),l("click",u=>{u.detail&&performance.now()<p&&d(u)}),l("contextmenu",u=>{(a||r||u.pointerType==="touch"&&performance.now()<p)&&d(u)}),l("keydown",u=>{if(!r){w();return}const E=u.key.toLowerCase();if(E==="tab"){const z=ae("button",s),L=z.indexOf(document.activeElement);d(u),z[(L+(u.shiftKey?-1:1)+z.length)%z.length].focus({preventScroll:!0});return}if(E==="enter"||E===" "){d(u),m(document.activeElement?.dataset.wheel);return}d(u),E==="escape"?m():t[E]&&m(E)});const Z=()=>{a?.open&&(p=performance.now()+650),m()};for(const u of["blur","resize","orientationchange","pagehide"])window.addEventListener(u,Z);document.addEventListener("visibilitychange",()=>{document.hidden&&Z()})}function vn(){const e=document.documentElement.clientWidth,n=document.documentElement.clientHeight;Be=e/n<.84;let t=Nn(),o=Be?760:1280,a=Be?1320:720;ze=Math.min(e/o,(n-t)/a),N.classList.toggle("narrow",Be),N.style.cssText=`width:${o}px;height:${a}px;top:${(n-t-ze*a)/2}px;left:${(e-ze*o)/2}px;transform:scale(${ze})`}function Kt(){let e=y(".expression",j);e&&(e.style.transform="",e.scrollWidth>e.clientWidth&&(e.style.transform="scale("+Math.min(1,(e.clientWidth-8)/(2*e.scrollWidth-e.clientWidth))+")"))}function qe(){let e=!!document.fullscreenElement;pe.innerHTML=[["←","prev"],[D(i.p)+" / "+R.total,"g"],["→","next"],["G 索引","g"],["N 讲稿","n"],["Q 问答","q"],["R 依据","r"],["D "+(document.body.classList.contains("dark")?"浅色":"深色"),"d"],["F "+(e?"退出全屏":N.classList.contains("focus")?"退出专注":document.fullscreenEnabled?"全屏":"专注"),"f"],["复原本页","reset"],["重新演示","restart"]].map(([n,t])=>v(n,t)).join("")}function wn(){F||(pe.classList.add("up"),clearTimeout(hn),hn=setTimeout(()=>pe.classList.remove("up"),2100))}function qn(){ke.innerHTML="",F="",j.inert=cn.inert=pe.inert=!1}ke.addEventListener("pointerdown",e=>{const n=e.target.closest(".figure-window.magnified");if(!n||e.pointerType!=="mouse"||e.button!==0)return;const t=e.clientX,o=e.clientY,a=n.scrollLeft,r=n.scrollTop;n.setPointerCapture(e.pointerId),n.onpointermove=s=>n.scrollTo(a-(s.clientX-t)/ze,r-(s.clientY-o)/ze),n.onlostpointercapture=()=>{n.onpointermove=null,n.onlostpointercapture=null}});const X=R.total,st=ue.map(e=>e.en),Ln=e=>"cn entropy p"+e+(e===1?" isPoster":""),Me=(e,n,t="")=>`<div class="cn-head"><span>${e}　/　${n}</span>${t}</div>`,B=(e,n,t="")=>`<div class="cn-split ${t}"><div class="cn-left panel">${e}</div><div class="cn-side panel">${n}</div></div>`,pt=(e,n)=>`<div><small>${e}</small><strong>${n}</strong></div>`,Rn=(e,n,t=1)=>`<div class="cn-param">${tt(n,at(e))}${je(e,Ye[e][0],Ye[e][1],t,n)}</div>`,b=(e,n=0,t=1)=>`<span class="cn-key" data-term="${e}">${n||e}</span>`,Le=(e,n="",t="")=>`<div class="cn-eq ${t}"><div class="cn-expression">${e}</div>${n?`<small>（3.3.${n}）</small>`:""}</div>`,Fn=()=>_e(1e3,485,`<image href="${se}" width="1000" height="485" preserveAspectRatio="xMidYMid meet"/>`,'class="rig" role="img" aria-label="两块金属、双温度表和导热桥"');function lt(){return`<div class="opening poster posterMain"><div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">物理化学　/　第三章</div><div class="hero">熵</div><div class="subtitle">克劳修斯不等式</div><div class="en">ENTROPY<br> &amp; CLAUSIUS INEQUALITY</div></div>
 <div class="posterArt">${rt()}<div class="plate">${Fn()}</div><div class="plateLabel"><span>§ 3.3　 /　 ENTROPY</span><b>双量热体</b></div></div>
 <div class="posterBottom"><span>物理化学　 /　 第七版 · 上册</span><b>Q　 /　 T　 /　 S</b></div></div>`}const O="currentColor",C="var(--signal)",te="var(--paper)",nn="var(--line)",Se="var(--soft)",Q=(e,n,t=360)=>_e(620,t,n,`class="en-fig" role="img" aria-label="${e}"`),g=(e,n,t,o="",a="middle")=>un(e,n,t,"en-"+(o||"label"),a),De=(e,n,t,o=C)=>W(e,n,16,o,0)+un(e,n+6,t,"en-id"),Ve=(e,n,t,o,a,r)=>oe(e,n,t,n,1.7)+oe(e,n,e,o,1.7)+g(t,n+28,a,"math")+g(e-16,o+7,r,"math","end"),be=(e,n=48)=>Array.from({length:n+1},(t,o)=>e(o/n)),On=e=>e.map(([n,t])=>n.toFixed(2)+" "+t.toFixed(2)).join("L"),Ae=(e,n=2,t=O,o="")=>xn("M"+On(e),n,t,"none",o),Cn=(e,n="url(#hatch)")=>xn("M"+On(e)+"Z",0,O,n);function yn(e,n,t=C,o=7){const a=Math.atan2(n[1]-e[1],n[0]-e[0]);return`<path d="M -${o} -${o*.64} L ${o} 0 -${o} ${o*.64} Z" transform="translate(${n.join(" ")}) rotate(${180*a/Math.PI})" fill="${t}"/>`}const Re=(e,n=1,t=C,o=3,a="",r=.5)=>{const s=Math.round(r*(e.length-1));return Ae(e,o,t,a)+yn(e[s-n],e[s],t,10)};function Hn(){const e=i.cells,n=Math.min(e-1,Math.floor(i.strip*e/100)),t=(p,l)=>{const[d,w]=S.ideal(p,l);return[90+(d-9)*38,292-(w-126)*.82]},o=p=>be(l=>t(l,S.branch(l,p)),140),a=o(!0),r=o(!1);let s=Ve(57,315,580,27,"V","p");const h=[];for(let p=0;p<e;p++){const l=p/e,d=(p+1)/e,w=S.branch((l+d)/2,!0),m=S.branch((l+d)/2,!1),c=T=>be($=>t(l+(d-l)*$,T),8),k=T=>be($=>t(T,w+(m-w)*$),30),f=[c(w),k(d),c(m).reverse(),k(l).reverse()];h.push(f),p===n&&(s+=Cn(f.flat(),"var(--en-tint)"))}for(const p of[...[...h.keys()].filter(l=>l!==n),n]){const l=p===n;for(const[d,w]of h[p].entries()){const m=l?C:Se;s+=Ae(w,l?2.6:d%2?1:1.7,m,d%2?"6 5":""),l&&(d%2||e<=8)&&(s+=yn(w[3],w[4],m,e>16?4:6))}}return s+=Re(a,1,O,2.6,"",.52)+Re(r,-1,O,2.6,"",.48),s+=q(403,41,446,41,2)+g(459,48,"原循环","","start")+q(403,78,446,78,2,"6 5",Se)+g(459,85,"绝热线","","start"),Q("由等温线与可逆绝热线围成的 "+e+" 个小卡诺循环",s)}function kn(e,n){const t=be(s=>[116+390*s,76+184*(1-Math.cos(s*Math.PI/2))]),o=be(s=>[116+390*s,76+184*Math.sin(s*Math.PI/2)]),a=e?n>=2:n===2;let r=Ve(57,310,578,30,"V","p");return r+=Re(t,1,C,3,e?"10 8":"")+g(356,108,e?"a　不可逆":"甲　可逆","accent"),n>0?r+=Re(o,a?1:-1,O)+g(225,262,e?"b　可逆":"乙　可逆","label"):r+=Ae(o,1.5,nn,"3 6"),r+=De(116,76,"1",O)+De(506,260,"2",O),Q(e?"不可逆去程与可逆回程组成的循环":"连接相同端态的两条可逆路径",r)}function ct(){let t=Ve(91,302,569,26,"S","T / K");const o=s=>302-.418*s,a=o(300),r=o(i.isot);for(let s=0;s<=600;s+=150)t+=q(91,o(s),550,o(s),1,"5 5",nn)+g(75,o(s)+6,s,"tick","end");return t+=I(188,r,297,302-r,"var(--en-tint)",0)+I(188,a,297,302-a,"url(#hatch)",0),i.isot>300&&(t+=oe(188,a-12,188,r+4,2,"6 5")+oe(485,r+5,485,a-11,2,"6 5")+q(188,a,485,a,2,"5 5")),t+=Re(be(s=>[188+s*297,r]),1,C)+g(673/2,r-16,i.isot+" K","accent"),t+=De(188,a,1,O)+De(485,a,2,O)+g(673/2,275,"ΔS = 2 J/K","number"),t+=g(188,332,"S₁","math")+g(485,332,"S₂","math"),Q("可逆热量是 T–S 图上曲线下的面积",t)}function dt(){const e=i.count,n=i.opened?i.pattern%2**e:0;let t=I(49,58,522,242,"none",2.4)+q(310,58,310,300,2,i.opened?"8 7":"",i.opened?nn:O);t+=g(181,38,"左室","label")+g(439,38,"右室","label");for(let o=0;o<e;o++){const a=n>>o&1,r=125+110*(o%2)+258*a,s=97+Math.floor(o/2)*55;t+=De(r,s,o+1,a?C:O)}return t+=g(310,337,"分配　"+Array.from({length:e},(o,a)=>n>>a&1?"右":"左").join("  "),"label"),Q("区分每个粒子所在的半室",t)}function gt(){const e=ne(9);let n=I(75,30,470,269,"none",2.3);for(let t=0;t<40;t++){const o=t%8,a=Math.floor(t/8),r=t*2.4,s=e===0?191+o*34:e===1?112+o*53+Math.sin(r)*11:112+o*55+17*Math.sin(r),h=e===0?133+a*36:e===1?173+25*a+9*Math.cos(r):62+51*a+9*Math.cos(r),p=e===0?9:8;n+=`<g transform="translate(${s} ${h})"><g class="en-molecule m${e}" style="animation-delay:${-t*.187}s;--dx:${(t%2?1:-1)*[1.6,7,16][e]}px;--dy:${(Math.sin(t)<0?1:-1)*[1.8,6,17][e]}px">${W(0,0,p,t%7?te:C,2)}</g></g>`}return n+=g(310,335,["固态　围绕格点振动","液态　近邻不断更替","气态　遍及整个容器"][e],"label"),Q("相同粒子数的三种聚集状态，运动范围示意",n)}function Pn(e,n=!1){const{out:t,release:o,sum:a}=S.engine(e),r=212;let s=I(68,19,288,53,"url(#hatch)",1.5)+I(68,284,288,53,te,1.5);return s+=I(100,27,224,37,te,0)+g(r,53,"T₁  =  600 K","number")+g(r,318,"T₂  =  300 K","number"),s+=oe(r,72,r,126,2.8)+oe(r,227,r,283,2.8)+oe(r+50,177,526,177,2.6),s+=W(r,177,50,te,2.1)+g(r,185,e+"%","number"),s+=g(239,105,"Q₁  =  +600 J","number","start")+g(239,263,"Q₂  =  "+K(o,0)+" J","number","start"),s+=g(402,161,"输出  "+t+" J","accent")+g(403,212,n?"Q₁ + Q₂":"−W","math"),e>50&&(s+=g(478,55,"假设值","accent")),Q("在两个热源之间工作的循环热机",s)}function ht(){const{out:e,release:n,sum:t}=S.engine(i.eta),o=s=>83+6.67*s,a=s=>167-s*120;let r=g(71,29,"Σ Qᵢ / Tᵢ　·　J/K","label","start");r+=I(o(50),a(.4),o(70)-o(50),a(-1)-a(.4),"url(#hatch)",0);for(let s of[-1,-.5,0,.4])r+=q(o(0),a(s),o(70),a(s),s===0?2:1,"",s===0?O:nn)+g(68,a(s)+7,s,"tick","end");r+=q(83,66,83,287,1.4)+q(83,287,o(70),287,1.4)+q(o(50),65,o(50),287,1.6,"7 5");for(let s of[0,20,40,50,70])r+=g(o(s),315,s,"tick");return r+=q(83,a(-1),o(50),a(0),3.2)+q(o(50),a(0),o(70),a(.4),3,"7 5",C)+g(310,347,"效率 η / %","label"),r+=g(o(50),86,"可逆上限","accent")+g(o(60),264,"排除","label")+mn(o(i.eta),a(t)),Q("热温商之和对热机效率，超过百分之五十的部分不可实现",r)}function ft(){const e=ne(12),{Q:n,T:t,sum:o}=S.bank(i.loss);let a="";for(let r=0;r<3;r++){const s=112+r*198,h=e===r+1?C:O;a+=I(s-86,25,172,80,r<e?"var(--en-tint)":te,2,h)+g(s,56,t[r]+" K","number")+g(s,88,K(n[r],0)+" J","label"),a+=Ae([[s,105],[s,145],[310+(r-1)*113,197]],2,h,r>=e?"6 5":""),a+=yn([s,r===2?148:100],[s,124],h,7)}return a+=I(110,197,400,72,te,2)+g(310,242,"工质　/　"+(e===3?"回到初态":"已计入 "+e+" 个热源"),"label"),a+=g(310,327,n.map((r,s)=>s<e?K(r/t[s],1):"···").join("　　")+"　 J/K","number"),Q("逐项累加三个恒温热源的热温商",a)}function ut(){const e=ne(14),n=i.ratio,t=528/n;let o=I(46,36,528,138,"none",2.4);const a=e>0;if(a?o+=q(46+t,36,46+t,174,1.6,"5 6",Se):o+=I(46+t,36,528-t,138,"url(#hatch)",0)+q(46+t,36,46+t,174,3,"",C)+g(46+(528+t)/2,112,n>1.3?"真空":"","label"),o+=en(48,r=>{const s=56+(r%12+.33*Math.sin(3*r))/11.42*(t-20),h=56+32*Math.floor(r/12)+5*Math.sin(r*1.7),p=56+r*31%48/48*506;return`<g transform="translate(${a?p:s} ${h})"><g class="${e===1?"en-atom":""}" style="--start:${a?s-p:0}px;animation-delay:${r%5*.036}s">${W(0,0,4.3,r%8?O:C,0)}</g></g>`}),o+=g(310,205,a?"末态　T₂ = 300 K":"初态　T₁ = 300 K","label"),e>1){const r=be(s=>[92+394*s,318-79/(1+(n-1)*s)]);o+=Ve(67,318,550,237,"V","p")+Cn([[92,318],...r,[486,318]])+Re(r),o+=g(373,241,"可逆等温　p = RT / V","accent")+g(92,346,"V₁","math")+g(486,346,"V₂","math")}else o+=g(310,280,a?"Q = 0　　 W = 0　　 ΔU = 0":"刚性绝热容器　/　1 mol 理想气体","number");return Q("抽去隔板，对比可逆等温替代路径",o)}function xt(){const e=ne(15),n=e===1;let t=I(161,73,298,215,e<2?"url(#hatch)":te,2)+I(177,89,266,183,te,1.8);return t+=g(310,159,e===0?"可逆膨胀":n?"自由膨胀":"等温搅拌","label")+g(310,210,e===0?"ΔS = 0":n?"ΔS > 0":"ΔS = 0","math"),e===0&&(t+=oe(310,89,310,20,2.3)+g(331,47,"输出功","accent","start")),e===2&&(t+=oe(312,21,312,90,2.3)+g(335,47,"输入功","accent","start")+oe(442,174,571,174,2.3)+g(513,150,"放热","accent")),t+=g(310,331,e===2?"有摩擦的搅拌与放热相抵，状态不变":"绝热边界　/　Q = 0","label"),Q("绝热和等熵的区别",t)}function Jn(e){const n=(1-i.contact)*38;let t=I(33,65,554,172,"none",2.5);for(const[o,a]of[e.A,e.B].entries()){const r=168+o*284;t+=I(r-109,91,218,119,"url(#hatch)",1.6)+W(r,151,64,te,2)+W(r,151,59,te,1),t+=en(33,s=>`<path d="M${r} 96v${s%4?5:10}" transform="rotate(${-128+s*8} ${r} 151)" stroke="currentColor" stroke-width="1.3"/>`),t+=`<g transform="rotate(${(a-400)*.8} ${r} 151)">${q(r,162,r,106,3,"",C)}</g>`+W(r,151,4)+g(r,185,o?"B":"A","label")}return t+I(238,80-n,144,10,C,0)+I(304,18-n/3,12,62-n*2/3,te,1.8)+I(279,13-n/3,62,11,O,0)}function Kn(e){const n=a=>100+420*a,t=a=>129-97*(a-i.sink)/Math.max(1,i.hot-i.sink);let o="";if(i.hot===i.sink)return Q("初温相等，净传热量为零",q(100,75,520,75,2)+g(310,55,"A 与 B 温度相同","label"),157);for(const[a,r]of[[i.hot,"A"],[i.sink,"B"]])o+=g(75,t(a)+7,r,"label")+q(n(0),t(a),n(1),t((i.hot+i.sink)/2),1.5,"6 6",Se);for(const[a,r]of[e.A,e.B].entries()){const s=a?C:O;o+=q(n(0),t(a?i.sink:i.hot),n(i.phase),t(r),3,"",s)+W(n(i.phase),t(r),6,s,0)}return o+=g(547,t((i.hot+i.sink)/2)+7,"平衡","tick"),Q("两块金属随传热份额变化的温度",o,157)}function Bn(){const e=i.hot,n=i.sink,t=i.phase,o=S.pair(e,n,t),a=S.pair(e,n,1),r=d=>91+375*d,s=d=>287-194*(d/Math.max(a.total,1e-12));let h=Ve(91,287,571,42,"Q / J","ΔS");if(h+=g(101,44,"J/K","tick","start"),a.q===0)return Q("两块金属初温相等",h+g(322,163,"初温相等　/　净传热量为零","label")+mn(91,287));h+=q(91,93,466,93,1,"5 4",Se)+q(466,93,466,287,1,"5 4",Se),h+=g(84,100,a.total.toFixed(a.total<.01?5:2),"tick","end")+g(466,316,a.q,"tick")+g(88,315,0,"tick"),h+=g(460,68,"同温","accent")+g(504,213,"试算","tick")+g(306,36,"斜率 = 1 / Tᴮ − 1 / Tᴬ","tick");const p=d=>[r(d),s(S.pair(e,n,d).total)];h+=Ae(be(p),2.6)+Ae(be(d=>p(1+.23*d)),2,Se,"7 6"),i.lock&&i.lock.hot===e&&i.lock.sink===n&&(h+=W(...p(i.lock.phase),9,te,2,"3 3"));const l=d=>[r(d),s(o.total+(d-t)*o.slope*a.q)];return h+=Ae([l(Math.max(0,t-.14)),l(Math.min(1.23,t+.14))],2.6,C)+mn(...p(t)),Q("拖动橙色点观察熵随传热量增加，在同温处达到最大值",h,338)}function mt(){let e="",n=i.boundary,t=i.flip?-1:1;for(let o=0;o<2;o++){const a=156+308*o;e+=I(a-93,79,186,175,"none",1.8)+I(a-93,79,186,45,"url(#hatch)",1.4),e+=g(a,165,o?"300 K":"600 K","number")+g(a,212,K(t*(o?2:-1),0)+" J/K","accent")}return e+=oe(t===1?251:369,161,t===1?369:251,161,2.5)+g(310,144,"600 J","tick"),e+=`<rect x="${n===1?350:42}" y="58" width="${n===2?536:228}" height="216" fill="none" stroke="var(--signal)" stroke-width="2.2" stroke-dasharray="9 6"/>`,e+=g(310,317,["系统只含高温热源","系统只含低温热源","两个热源构成孤立整体"][n],"label"),Q("系统边界与恒温热源的熵变",e)}const ve={4:3,5:2,6:2,7:2,9:2,10:3,12:3,13:4,14:3,15:2,19:3},Qn=[["两块金属只彼此换热，能从低温向高温自发传热吗？","不能","逆向传热虽守恒，却会让孤立整体的熵下降。",16],["一个封闭系统不吸热也不放热，熵能增加吗？","能","理想气体向真空自由膨胀，Q = 0，熵变为正。",14],["一个过程自发进行时，系统自身的熵能减少吗？","能","放热的一侧可以熵减。把环境也计入，合计熵增。",17]],bt=[["循环回到原态，工质的熵变为零，所以热温商之和一定为零。",!1,"只有可逆循环取等号。不可逆循环中工质熵变仍为零，热温商之和却小于零。",12],["不可逆过程的熵变，可以沿连接相同端态的可逆路径来算。",!0,"熵只取决于状态。可以更换计算路径，实际途径的热量却不能照搬。",13],["一块金属降温时熵减少，所以它一定不可能自发冷却。",!1,"还要算环境的熵变。较冷的一侧接受同样的热，增加的熵更多。",17]],ge=(...e)=>'<div class="cn-metrics">'+e.map(n=>pt(...n)).join("")+"</div>",tn=(e,n)=>`<div class="en-strip"><span>${e}</span><b>${n}</b></div>`,We=(e,n)=>Le(e,n,"cn-result"),vt=()=>b("q1",M("Q₁","T₁")),wt=()=>b("q2",M("Q₂","T₂")),an=()=>M("δQᵣ","T"),zn=()=>M("δQ","T"),Fe=(e=!1,n=!1)=>`<span class="en-int">∫<sub>${n?2:1}</sub><sup>${n?1:2}</sup></span> ${e?an():zn()}`,jn=e=>"∮ "+(e?an():zn()),yt=(e,n)=>`<b class="en-step">${D(e+1)}　/　${D(n+1)}</b>`,he=(e,n,t="",o="")=>{const[a,r,s]=n[ne(e)];return Me("推导","逐步核对",yt(ne(e),ve[e]))+o+We(a,s)+t+Ne(r)+Wn(e)},U=(e,n,t,o="",a="")=>Me(e,n,a)+`<div class="en-plate">${t}</div><div class="cn-legend">${o}</div>`,on=e=>e&&Math.abs(e)<.001?K(e,Math.abs(e)<1e-5?8:6):K(e,3),kt=e=>(e.q/1e3).toFixed(3)+" kJ",rn=e=>e.toFixed(1)+" K";function Yn(e){return ge(["A　/　左表",rn(e.A)],["B　/　右表",rn(e.B)],["已传递",kt(e)])+ge(["ΔUᴬ / J",K(-e.q,1)],["ΔUᴮ / J",K(e.q,1)],["ΔU合 / J","0"])}function Dn(e){return tn(i.contact===1?e.A===e.B?"同温　/　净热流为零":"接通　/　A → B":i.contact>0?"导热桥下移":"导热桥断开","ΔT = "+(e.A-e.B).toFixed(1)+" K")}function zt(){const e=S.pair(i.hot,i.sink,i.phase);return B(Me("01","绝热箱　·　双温度表",v(i.vector?"三维装置":"切换线稿","vector",i.vector))+`<div class="cn-machine" data-drag="cylinder">${_e(620,263,Jn(e),'class="rig en-fig" aria-label="导热桥与两只温度表"')}</div><div class="en-transfer">${Kn(e)}</div>`,Me("实验","热容各为 100 J/K")+`<div class="en-info">${Dn(e)+Yn(e)}</div><div class="cn-phase"><div>${["初态","一半","平衡"].map((n,t)=>v(n,"phase:"+t/2,t/2===i.phase)).join("")}</div>${je("phase",0,1,.001,"传热进度")}</div><div class="between">${v(ce?"暂停":i.phase===1?"重新演示 ▷":i.contact===0?"接通并运行 ▷":"继续传热 ▷","play",!1,"major")}${v("断开并复原","origin")}</div>`+Ne("系统与外界没有热和功的交换。把同样多的能量反向传递，守恒关系会改变吗？"),"en-lab")}function Vn(e){const n=i.lock,t=n&&S.pair(n.hot,n.sink,n.phase);return ge(["ΔSᴬ",on(e.a)],["ΔSᴮ",on(e.b)],["合计　J/K",on(e.total)])+tn("A "+rn(e.A)+"　B "+rn(e.B),"Q = "+e.q.toFixed(1)+" J")+(t?tn("锁定值　"+n.hot+" / "+n.sink+" K",on(t.total)+" J/K"):"")}function jt(){const e=S.pair(i.hot,i.sink,i.phase);return B(Me("03","孤立系统　/　总熵变")+`<div class="cn-plot" data-drag="curve">${Bn()}</div><div class="cn-legend"><b>传热进度</b>${je("phase",0,1,.001,"传热进度")}${v("至同温","phase:1")}</div>`,Rn("hot","初温 A")+Rn("sink","初温 B")+`<div class="en-info">${Vn(e)}</div><div class="between">${v(i.lock?"取消锁定":"锁定比较","lock",!!i.lock)}${v("撤销","undo",!1,"",de.length?"":"disabled")}${v("初态","phase:0")}</div>`+We("ΔS<sub>孤</sub> ≥ 0","6")+Ne("每块 ΔS = C ln(T末 / T初)。同温时总熵最大。若再传热，沿虚线试算的总熵会下降。"),"en-balance")}function Tt(e){const n=ne(e);switch(e){case 3:return zt();case 4:return B(U("01","可逆热机",Pn(50,!0),"热量以工质吸热为正，温度以 K 为单位。"),he(e,[[b("q1","Q₁")+" + "+b("q2","Q₂")+" = 300 J","工质回到初态，内能变化为零。两份热量的和恰好等于输出功。"],[b("q1",M("600","600"))+" + "+b("q2",M("−300","300"))+" = 0","分别除以换热时的温度，得到 +1 J/K 和 −1 J/K。两项恰好抵消。"],[vt()+" + "+wt()+" = 0","把 ηᵣ = 1 + Q₂/Q₁ 与 1 − T₂/T₁ 相等，整理就得到上式。它适用于任意可逆卡诺循环。"],[b("q1",M("δQᵣ₁","T₁"))+" + "+b("q2",M("δQᵣ₂","T₂"))+" = 0","把循环做得很小，热量写成微元。下标 r 表示可逆，δ 提醒我们热量与路径有关。"]],ge(["吸热段","+1 J/K"],["放热段","−1 J/K"])));case 5:return B(U("图 3.3.1","可逆循环的分割",Hn(),"<b>选中窄带</b>"+je("strip",0,99,1,"选中窄带"),v("放大 ↗","scan:1")),he(e,[[b("sum","δQᵣ₁ / T₁ + δQᵣ₂ / T₂")+" = 0","橙色窄带有两条等温线和两条可逆绝热线。绝热段上 δQᵣ = 0，只剩两段换热。"],[b("sum","∑ "+an())+" = 0","把小循环相加。相邻绝热线的重合部分方向相反，互相抵消。加密分割，看外沿怎样贴近原曲线。","1"],[b("sum",jn(!0))+" = 0","分割趋于无限细，求和就变成环路积分。可逆换热时的 T 也是系统的热力学温度。","2"]],"",Qe([4,8,16,40].map(t=>[t,t+" 条"]),"cells",i.cells)));case 6:return B(U("02","相同端态的两条可逆路",kn(!1,n),"记 ω = δQᵣ / T，甲、乙两路都可逆。"),he(e,[[b("a","∫₁² ω")+" = A","从状态 1 走到状态 2，先把甲路的积分记成 A。假如换一条路，结果会怎样？"],[b("a","A")+" + "+b("b","∫₂¹ ω")+" = 0","沿乙路返回。甲去乙回构成可逆循环，闭合积分为零。"],[b("a","A")+" = −∫₂¹ ω = "+b("b","∫₁² ω"),"乙路可逆，调换积分限只变符号。任意两条可逆去程的积分相等，ω 因而是某个状态函数的全微分。"]],Le(jn(!0)+" = 0","2")));case 7:return B(U("03","两条可逆路径",ct(),"<b>等温段</b>"+je("isot",300,600,10,"等温段温度")+"<b>"+i.isot+" K</b>"),he(e,[[b("ds","dS")+" = "+b("w",an()),"把这个状态函数叫做熵，用 S 表示，单位是 J/K。可逆绝热段上 δQᵣ = 0，所以竖直段等熵。","3a"],[b("ds","ΔS = S₂ − S₁")+" = "+b("w",Fe(!0)),"用任何可逆路径连接初末态。橙色等温段的温度升高，曲线下的面积增大，所需的热也变多。","3b"],[b("ds","ΔS")+" = "+b("w",M(2*i.isot+" J",i.isot+" K"))+" = 2 J/K","两条路的熵变相同。热量可以改变，熵变仍等于横向跨度。对不可逆过程也能用这条可逆替代路径。"]],ge(["300 K 直达","600 J"],["选定路径",2*i.isot+" J"],["熵变","2 J/K"])));case 8:{const t=i.count,o=i.opened?2**t:1;return B(U("04","等概率位置模型",dt(),"<b>粒子数</b>"+je("count",1,8,1,"粒子数")+"<b>"+t+" 个</b>"),Me("玻尔兹曼","微观状态数")+We("S = k ln Ω")+'<div class="between">'+Qe([[0,"隔开"],[1,"开放"]],"opened",i.opened)+v("下一种分配","shuffle",!1,"",i.opened?"":"disabled")+"</div>"+ge(["Ω　/　位置分配",o+" 种"],["ΔS / k",Math.log(o).toFixed(3)])+Ne("k 是玻尔兹曼常数。只数带编号粒子所在的半室，开放后共有 2ⁿ 种分配。切换其中一种不会改变可能的总数。"))}case 9:return B(U("05","恒压可逆加热",gt(),"同一份纯物质　/　粒子活动范围示意"),he(e,[["T > 0，　"+b("q","δQᵣ > 0")+" ⇒ dS > 0","可逆吸热使熵增加。固体中粒子通常局限在格点附近，先让温度升到熔点。"],[b("q","ΔS<sub>熔</sub>")+" = "+M("ΔH<sub>熔</sub>","T<sub>熔</sub>")+" > 0","在熔点可逆熔化。虽然温度不变，吸收的潜热仍让熵增加，粒子能在液体中移动。"],[b("q","ΔS<sub>汽</sub>")+" = "+M("ΔH<sub>汽</sub>","T<sub>沸</sub>")+" > 0","继续加热至沸点再可逆汽化。沿这条路径，气态的熵大于液态，液态又大于固态。"]],Le(["S<sub>固</sub>","S<sub>液</sub> > S<sub>固</sub>","S<sub>气</sub> > S<sub>液</sub> > S<sub>固</sub>"][n])));case 10:return B(U("01","两热源间的一般热机",Pn(40),"T₁ > T₂ > 0　　Q₁ > 0　　Q₂ < 0"),he(e,[[b("e","η")+" ≤ "+b("r","ηᵣ"),"同一对热源间任意热机的效率都不超过可逆机。用卡诺定理确定不等号的方向。"],[b("e",M("Q₁ + Q₂","Q₁"))+" ≤ "+b("r",M("T₁ − T₂","T₁")),"左边是净输出功与吸热量之比。右边是可逆效率。Q₂ 保留负号，不再额外减一次。"],[b("e",M("Q₂","Q₁"))+" ≤ −"+b("r",M("T₂","T₁")),"两边各减 1。接下来同乘正数 Q₁/T₂，不等号方向保持不变。"],[b("r",M("Q₁","T₁"))+" + "+b("e",M("Q₂","T₂"))+" ≤ 0","把右边移到左边。可逆循环等于零，不可逆循环严格小于零。这里的 T₁、T₂ 是热源温度。"]],ge(["热机效率","40%"],["可逆上限","50%"])));case 11:{const t=S.engine(i.eta),o=i.eta===50?"=":i.eta>50?">":"<";return B(U("02","效率与热温商",ht(),"<b>效率 η</b>"+je("eta",0,70,1,"热机效率")+'<b class="en-eta">'+i.eta+"%</b>"),Me("试算",o===">"?"违反第二定律":o==="="?"可逆极限":"不可逆",v("回到上限","set:eta:50"))+ge(["Q₁","+600 J"],["Q₂",K(t.release,0)+" J"],["输出功",t.out+" J"])+Le(M("600","600")+" + "+M(K(t.release,0),"300")+" = "+K(t.sum,2)+" J/K")+We("∑ Qᵢ / Tᵢ　"+o+" 0")+Ne(o===">"?"能量仍然守恒，热温商之和却为正。这只是假设，不能制成这样的热机。":o==="="?"每吸收 600 J 热量，可逆机输出 300 J 功。再增加输出就会越过上限。":"比可逆机少输出 "+(300-t.out)+" J 功，冷源便多收到 "+(300-t.out)+" J 热量。两个热源合计增加 "+(-t.sum).toFixed(2)+" J/K 的熵。"))}case 12:{const t=S.bank(i.loss);return B(U("03","同一循环的三次换热",ft(),"温度取各次换热对应的热源温度。"),he(e,[["∑ᵢ "+M("Qᵢ","Tᵢ")+" ≤ 0","用可逆辅助机抵消各热源的换热，只留参考热源 T₀。组合循环从它吸热 T₀Σ(Qᵢ/Tᵢ)。按开尔文说法，这个量不能为正。"],[b("sum","600 / 600 = +1"),"第一站吸热。此时尚未完成一周，部分和可以为正。"],[b("sum","1 + 180 / 450 = +1.4"),"第二站仍然吸热。不同温度下的热量要先各自除以热源温度，再相加。"],[b("sum",jn(!1))+" ≤ 0","末站放热，全周净输出功为 "+t.out+" J。热源足够多、每份热量趋于无穷小时，求和变成循环积分。"]],tn(n===3?"全周合计":"已计入",K(t.sum(n),2)+" J/K"),Qe([[0,"可逆"],[1,"不可逆"]],"loss",i.loss)))}case 13:return B(U("图 3.3.2","补足可逆回程",kn(!0,n),"虚线只连接端态，不能读取中间平衡压强。",v("放大 ↗","scan:2")),he(e,[[b("a","Iₐ = "+Fe()),"先算实际不可逆去程 a 的热温商积分。每一项的分母是对应热源的温度。"],[b("a","Iₐ")+" + "+b("b",Fe(!0,!0))+" < 0","接上可逆回程 b。只要去程不可逆，整个循环就不可逆，循环积分严格小于零。"],[b("a","Iₐ")+" < "+b("b",Fe(!0))+" = ΔS","只将可逆回程调换积分上下限。右边变成沿 b 从 1 到 2 的熵变，端态和 a 相同。"],[b("b","ΔS")+" ≥ "+b("a",Fe()),"再把可逆去程的等号包括进来。这就是克劳修斯不等式的积分形式。","4a"],[b("b","dS")+" ≥ "+b("a",zn()),"微小过程也服从这个关系。等号对应可逆，严格大于号对应不可逆。","4b"]]));case 14:{const t=S.vacuum(i.ratio);return B(U("04","向真空自由膨胀",ut(),"<b>V₂ / V₁</b>"+je("ratio",1.2,4,.1,"体积比")+"<b>"+i.ratio.toFixed(1)+"</b>"),he(e,[["V₂ = "+i.ratio.toFixed(1)+" V₁","左侧有 1 mol 理想气体，右侧是真空。抽开隔板后，气体不必克服外压，也没有热量穿过外壁。"],["Q = W = 0　⇒　T₂ = T₁","理想气体的内能只由温度决定。末态仍为 300 K，气体占据的体积却更大。"],["Qᵣ = ∫₁² p dV = RT ln "+M("V₂","V₁"),"另走一条可逆等温路径。代入 p = RT/V，积分得到输出功和为保持等温所需的吸热量。"],["ΔS = "+M("Qᵣ","T")+" = R ln "+M("V₂","V₁")+" > 0","两条路径的熵变相同。实际路径没有吸热，熵却增加了。这正是严格不等号的例子。"]],ge(["实际 Q","0 J"],["可逆 Qᵣ",n>=2?t.heat.toFixed(1)+" J":"—"],["ΔS",n===3?t.delta.toFixed(2)+" J/K":"—"])))}case 15:return B(U("01","三种过程",xt(),"对封闭系统检查热交换与熵产生。"),he(e,[["δQ = 0　⇒　ΔS ≥ 0","先代入绝热条件。若同时可逆，熵变恰好为零。气体仍能做功并降温。","5"],["ΔS > 0","绝热不保证等熵。向真空自由膨胀时没有热交换，却产生了熵。","5"],["ΔS = 0，　Q < 0","搅拌密闭刚性容器中的液体，同时放热使液体回到初态。放热带走了搅拌产生的熵。等熵未必绝热。"]],Le("ΔS ≥ "+Fe(),"4a")));case 16:return jt();case 17:{const t=i.flip?-1:1,o=t*[-1,2,1][i.boundary];return B(U("04","移动系统边界",mt(),Qe([[0,"高温端"],[1,"低温端"],[2,"全部"]],"boundary",i.boundary)),Qe([[0,"高温 → 低温"],[1,"反向试算"]],"flip",i.flip)+ge(["ΔS系",K(o,0)+" J/K"],["ΔS环",K(t-o,0)+" J/K"],["合计",K(t,0)+" J/K"])+We("ΔS<sub>系</sub> + ΔS<sub>环</sub> ≥ 0","7a")+Le("dS<sub>系</sub> + dS<sub>环</sub> ≥ 0","7b")+Ne(i.flip?"在没有外界补偿的条件下，总熵变为负。这样的逆向传热不能自发发生。":"若只选一端，另一端是恒温环境，ΔS环 = −Q系 / T环。合计熵增为正，与边界的选择无关。"))}}}function $t(e){const n=e===2,t=e===18,o=ne(e),a=(t?bt:Qn).map(([s,h,p,l],d)=>{const w=t?i.revealed[d]:d<o,m=t?i.quiz[d]:i.guess[d],c=t?m===+h:m===h,k=(t?["不成立","成立"]:["能","不能","存疑"]).map((f,T)=>v(f,(t?"quiz:":"guess:")+d+":"+T,t?m===T:m===f,"",n&&i.frozen?"disabled":"")).join("");return`<div class="cn-question"><strong>${D(d+1)}</strong><div><h3>${s}</h3>${w?`<p><b>${t?c?"正确":"再想一想":h}</b>　${p}</p>`:""}</div><div class="cn-choices">${n||t?`<div class="group">${k}</div>`:`<small>初猜　${m??"未作答"}</small>`}
  ${t?w?v("回到证据 ↗","review:"+l):v("核对","reveal:"+d,!1,"major",m==null?"disabled":""):n?"":v(w?"回看证据 ↗":"揭晓 →",w?"review:"+l:"jump:"+(d+1))}</div></div>`}).join(""),r=n?`<div class="cn-routes">${R.routes.map((s,h)=>v(`<span>${i.done[s.id]?"✓":D(h+1)}</span>${s.id}　→`,"go:"+s.pages[0],i.done[s.id])).join("")}</div><div class="between">${v(i.frozen?"重做初猜":"标记存疑项","unlock")}${Ie.every(s=>i.done[s])?v("核对初猜 →","go:"+X,!1,"major"):v("按顺序开始 →","go:"+R.routes[0].pages[0],!1,"major")}</div>`:t?`<div class="between"><strong>已核对　${Object.keys(i.revealed).length} / 3</strong>${v("回看初猜 →","go:"+X,!1,"major")}</div>`:`<div class="between"><b>${o===3?"能量守恒。自发方向看孤立整体的熵变。":"先说出理由，再揭晓下一项。"}</b>${Wn(e)}</div>`;return`<div class="cn-review"><div class="panel cn-questions">${a}</div>${r}</div>`}function Wn(e){const n=ne(e);return`<div class="cn-steps">${v("←","step:-1",!1,"",'aria-label="上一步" '+(n?"":"disabled"))}<div>${en(ve[e]+1,t=>v(D(t+1),"jump:"+t,t===n,"",'aria-label="第'+(t+1)+'步"'))}</div>${n===ve[e]&&e===Ee(X)?v("返回主线","go:"+me(2),!1,"major"):v(n===ve[e]?"下一幕 →":"下一步 →",n===ve[e]?"next":"step:1",!1,"major")}</div>`}function Tn(e){const n=Ee(e);if(n===1)return lt();const t=[2,18,Ee(X)].includes(n)?$t(n):Tt(n);return`<header><div class="corner"><span>§ 3.3　/　${D(e)} — ${st[n-1]}</span><strong>${n===2?"主线总览":e>=me(18)?"课堂小结":"第"+"一二三"[Ke(e)]+"段　/　"+Ie[Ke(e)]}</strong></div><h1><span>${ue[e-1].title}</span></h1><p>${ue[e-1].body}</p></header><div class="content">${t}</div>`}function H(e=!1,n=""){const t=i.p,o=t!==In,a=new Map;!o&&!xe.matches&&e&&ae("[data-term],.cn-eq,.cn-question",j).forEach((p,l)=>a.set(p.dataset.term||p.className+l,p.getBoundingClientRect()));const r=document.activeElement?.dataset?.slider,s=ae(".digit",j).map(p=>p.textContent);if(j.className=Ln(t),n){const p=document.createElement("div");p.innerHTML=Tn(t);const l=y(".cn-split",j),d=y(".cn-split",p);for(const w of ae(".cn-left,.cn-side",l)){const m=y("."+w.classList[0],d);w.querySelector('[data-slider="'+n+'"]')?[...w.children].forEach((c,k)=>{const f=m.children[k];if(c.matches('[data-slider="'+n+'"]')||c.querySelector('[data-slider="'+n+'"]')){const T=y('[data-slider="'+n+'"]',c);if(T)for(const $ of[...c.children])$!==T&&!$.contains(T)&&($.innerHTML=f.children[[...c.children].indexOf($)].innerHTML)}else c.innerHTML=f.innerHTML}):w.replaceChildren(...m.childNodes)}return}j.innerHTML=Tn(t),t===1&&j.insertAdjacentHTML("beforeend",'<div class="jt-actions">'+v("先做判断 →","go:"+me(2))+v("↻  重播开场","room")+"</div>"),e&&!xe.matches&&(ae("[data-term],.cn-eq,.cn-question",j).forEach((p,l)=>{const d=a.get(p.dataset.term||p.className+l),w=p.getBoundingClientRect(),m=d?"translate("+(d.x-w.x)/ze+"px,"+(d.y-w.y)/ze+"px)":"translateY(12px)";p.animate([{transform:m,opacity:p.dataset.term?.length&&d?1:.17},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.2,.72,.28,1)"})}),ae(".cn-stack i,.cn-bar i",j).forEach(p=>p.animate([{transform:"scaleX(.3)"},{transform:"none"}],{duration:360})),ae(".digit",j).forEach((p,l)=>{s[l]!==p.textContent&&p.animate([{transform:"translateY(9px)",opacity:.5},{transform:"none",opacity:1}],{duration:185})})),o&&j.classList.add("arrive"),r&&!o&&!ee&&y('[data-slider="'+r+'"]',j)?.focus({preventScroll:!0});const h=nt.indexOf(t);cn.innerHTML=`<span class="credit">物理化学 / 熵 / § 3.3<span class="speaker">${t<3?"引言":t>=me(18)?"小结":Ie[Ke(t)]}</span></span>${i.back?v("↩ 返回第 "+D(i.back)+" 幕","return",!1,"major"):h<0?"":v("继续直读 →","next")+v("记录 "+D(h+1)+" 并回总览","record",!1,"major")}<b class="mono">${D(t)} / ${X}</b>`,y("#progress").style.width=100*t/X+"%",In=t,qe()}function V(){ce&&(cancelAnimationFrame(fn),ce=!1);const e=y("[data-a=play]",j);e&&(e.textContent=i.phase===1?"重新演示 ▷":i.contact===0?"接通并运行 ▷":"继续传热 ▷")}function we(e,n=e>0?1:0){i.phase=_(e,0,1),i.contact=_(n,0,1);const t=S.pair(i.hot,i.sink,i.phase),o=y('[data-slider="phase"]',j);if(o&&(o.value=i.phase),le()===3)y(".en-info",j).innerHTML=Dn(t)+Yn(t),y(".en-transfer",j).innerHTML=Kn(t),y(".cn-machine>svg",j).innerHTML=Jn(t),ae(".cn-phase button",j).forEach((a,r)=>a.classList.toggle("sel",i.phase===r/2)),ce||V();else if(le()===16){y(".en-info",j).innerHTML=Vn(t);const a=y(".cn-plot>svg",j);a.innerHTML=Bn().replace(/^<svg[^>]*>|<\/svg>$/g,""),y("[data-a=undo]",j).disabled=!de.length}}function Xn(){if(ce)return V();if(i.phase>=1&&we(0),xe.matches)return we(1);ce=!0;const e=performance.now(),n=i.phase,t=i.contact,o=(1-t)*850;y("[data-a=play]",j).textContent="暂停";const a=r=>{if(!ce)return;const s=Math.max(0,r-e),h=_(s/850+t,0,1);if(s<o?we(0,h):we(i.hot===i.sink?1:n+(s-o)/8800,1),i.phase===1)return V();fn=requestAnimationFrame(a)};fn=requestAnimationFrame(a)}let sn="",$n=null;function En(){if(F.startsWith("scan")&&sn){const e=sn;return sn="",Mn(e)}qn(),$n?.focus?.({preventScroll:!0}),$n=null}function Mn(e){F||($n=document.activeElement),e.startsWith("scan")&&(sn=F),V(),F=e,pe.classList.remove("up"),j.inert=cn.inert=pe.inert=!0;const n=i.p,t=ue[n-1],o=r=>`<div class="between"><h2>${r}</h2>${v("关闭　Esc","close")}</div>`;let a="";if(e==="restart"&&(a=`<section class="panel confirm"><h2>重新演示</h2><p>清空本节预测、实验和进度，回到封面。</p><div class="group">${v("取消","close")}${v("从头开始","fresh",!1,"major")}</div></section>`),e.startsWith("scan")){const r=e==="scan:1",s=r?Hn():kn(!0,1);a=`<section class="panel origBox sfFig"><div class="between"><h2>${r?"可逆循环的分割":"不可逆去程与可逆回程"}</h2><div class="group">${v("放大 +","zoomFigure",!1,"",'aria-pressed="false"')}${v("关闭　Esc","close")}</div></div>
   <div class="figure-window" tabindex="0"><div class="original">${s}</div></div><small>据教材 § 3.3　/　${r?"第 99 页　图 3.3.1":"第 101 页　图 3.3.2"} 重绘。数值为示例。放大后可拖动。</small></section>`}e==="g"&&(a=`<section class="index">${o("全页索引　/　"+X+" 幕")}<div class="grid">${R.pages.map(({page:r,title:s})=>`<div tabindex="0" role="button" data-a="go:${r}" class="thumb ${r===n?"now":""}"><div inert class="mini"><div class="surface ${Ln(r)}">${Tn(r)}</div></div><span>${r>=3&&r<me(18)&&i.done[Ie[Ke(r)]]?"● ":""}${D(r)}　${s}</span></div>`).join("")}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`),e==="n"&&(a=o("讲稿　/　"+D(n))+`<h3>${t.title}</h3><p>${t.body}</p><h3>演示与讲解</h3><p>${t.note}</p><h3>追问　/　${t.q}</h3><p>${t.a}</p>${n<X?"<h3>下一幕</h3><p>"+ue[n].title+"</p>":""}${v("教材依据 ↗","r")}`),e==="q"&&(a=o("课堂问答")+`<div class="group">${["当前内容","全部问题"].map(r=>v(r,"filter:"+r,r===gn)).join("")}</div>`+ue.map((r,s)=>gn==="当前内容"&&r.route!==t.route?"":`<details ${s===n-1?"open":""}><summary>${r.q}</summary><p>${r.a}</p>${v("回到第 "+D(s+1)+" 幕 ↗","go:"+(s+1))}</details>`).join("")),e==="r"&&(a=o("教材与演示依据")+`<h3>本幕　/　第 ${t.source} 页</h3><p>天津大学物理化学教研室编《物理化学》第七版上册，第三章 § 3.3，第 98–102 页。式（3.3.1）至（3.3.7），图 3.3.1 与图 3.3.2。</p>
 <h3>符号与边界</h3><p>吸热为正，外界对系统做功为正。δQᵣ 表示可逆热量微元。实际热温商用热源温度，温度用 K。熵变单位是 J/K。涉及熵增判据时，需说明整体的约束。</p>
 <h3>自拟演示</h3><p>图形依据原书关系重绘。双量热体模型、数值例题、位置计数和自由膨胀为补充演示。绝热箱中两块金属各有恒定热容 C = 100 J/K，忽略热胀功、桥的热容和外界交换。每块用可逆替代路径算 ΔS = ∫ C dT/T = C ln(T末/T初)。</p>
 <h3>图解</h3><div class="group">${v("循环分割 ↗","scan:1")}${v("去程与回程 ↗","scan:2")}</div>`),ke.innerHTML=["n","q","r"].includes(e)?`<section class="drawer">${a}</section>`:a,ke.dataset.kind=e,ke.querySelector("button")?.focus({preventScroll:!0})}function Te(e){V(),qn(),re?.close(),ee="",J=null,le()===2&&!i.frozen&&e!==me(2)&&(i.step[Ee(X)]=0),le()===2&&e!==me(2)&&Object.keys(i.guess).length&&(i.frozen=!0),i.back===e&&(i.back=0),i.p=_(e,1,X),H()}function Sn(e){const n=le();n in ve&&(e=i.step[n]=_(e,0,ve[n]),H(!0))}const Un=()=>({hot:i.hot,sink:i.sink,phase:i.phase,contact:i.contact});function Xe(){de.push(Un()),de.length>60&&de.shift()}function Oe(e,n,t=!1,o=!1){if(!Ye[e]||!Number.isFinite(n))return;["hot","sink"].includes(e)&&!t&&Xe();const[a,r,s]=Ye[e];i[e]=+_(n,a,r).toFixed(s),["count","opened"].includes(e)&&(i.pattern=0),ee="",H(!o,o?e:"");const h=y("[data-a=undo]",j);h&&(h.disabled=!de.length)}function Et(){V(),ee="";const e=le(),n=dn(),t={2:["guess","frozen"],3:["phase","contact","vector","hot","sink","lock"],5:["strip","cells"],7:["isot"],8:["count","opened","pattern"],11:["eta"],12:["loss"],14:["ratio"],16:["hot","sink","phase","contact","lock"],17:["flip","boundary"],18:["quiz","revealed"]};for(const o of t[e]||[])i[o]=n[o];(e===16||e===3)&&(de=[]),i.step[e]=0,H()}function G(e){const[n,t,o]=e.split(":"),a=i.p;switch(n){case"close":return En();case"prev":return Te(a-1);case"next":return Te(a+1);case"go":return Te(+t);case"review":return i.back=a,Te(me(+t));case"return":return Te(i.back);case"room":return bn();case"vector":V(),i.vector=!i.vector,H();return;case"guess":return i.frozen||(i.guess[t]=["能","不能","存疑"][o]),H();case"unlock":return i.frozen?(i.frozen=!1,i.guess={},i.step[Ee(X)]=0):Qn.forEach((r,s)=>i.guess[s]??="存疑"),H();case"quiz":return i.quiz[t]=+o,delete i.revealed[t],H();case"reveal":return i.revealed[t]=!0,H(!0);case"jump":return Sn(+t);case"step":return Sn(ne()+ +t);case"record":return i.done[Ie[Ke(a)]]=!0,Te(me(2));case"shuffle":return i.pattern=(i.pattern+1)%2**i.count,H(!0);case"phase":return a===16&&Xe(),V(),we(+t);case"play":return Xn();case"origin":return V(),we(0);case"set":return Oe(t,+o);case"lock":return i.lock=i.lock?null:Un(),H(!0);case"undo":return de.length&&Object.assign(i,de.pop()),ee="",H(!0);case"edit":ee=t,H(),y("#num",j)?.select();return;case"commit":{let r=y("#num",j);return!r||!Number.isFinite(r.valueAsNumber)?r?.focus():Oe(ee,r.valueAsNumber)}case"zoomFigure":{const r=y(".figure-window",ke),s=y("[data-a=zoomFigure]",ke),h=r.classList.toggle("magnified");s.textContent=h?"还原 −":"放大 +",s.setAttribute("aria-pressed",h),r.scrollTo((r.scrollWidth-r.clientWidth)/2,(r.scrollHeight-r.clientHeight)/2);return}case"filter":return gn=t,Mn("q");case"n":case"q":case"g":case"r":case"scan":case"restart":return Mn(e);case"reset":return le()===2&&(i.step[Ee(X)]=0),Et();case"fresh":return V(),i=dn(),de=[],Te(1),bn();case"d":document.body.classList.toggle("dark"),qe();return;case"f":return document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled&&!N.classList.contains("focus")?document.documentElement.requestFullscreen().catch(()=>{N.classList.toggle("focus"),qe()}):(N.classList.toggle("focus"),qe())}}let Gn=0,Ue="";N.addEventListener("click",e=>{if(e.target===ke)return G("close");const n=e.target.closest("[data-a],[data-digit]");if(!(!n||n.disabled||n.closest(".mini"))){if(n.dataset.digit){performance.now()>Gn&&G("edit:"+n.dataset.digit);return}n.closest("#hud")&&(n.blur(),wn()),G(n.dataset.a)}}),N.addEventListener("input",e=>{const n=e.target.dataset.slider;if(n){if(n==="phase"){le()===16&&Ue!==n&&Xe(),Ue=n,V(),we(+e.target.value);return}Oe(n,+e.target.value,Ue===n,!0),Ue=n}}),N.addEventListener("change",()=>Ue="");function Zn(e,n){const t=e.clientX,o=e.clientY;if(n.type==="curve"){const a=new DOMPoint(t,o).matrixTransform(n.mat);we((a.x-91)/375)}else if(n.type==="cylinder")we(n.phase+(t-n.x)/n.width);else if(n.type==="digit"){const a=Math.trunc((n.y-o)/(Be?12:15));a!==n.v&&(n.v=a,Gn=performance.now()+420,Oe(n.key,n.start+a*n.inc,!0))}}N.addEventListener("pointerdown",e=>{if(F||!e.isPrimary||e.button!==0||e.target.closest(".v-trigger,#hud"))return;const n=e.target.closest("[data-drag],[data-digit]"),t={type:"swipe",id:e.pointerId,x:e.clientX,y:e.clientY};if(n?.dataset.digit)Object.assign(t,{type:"digit",key:n.dataset.digit,start:i[n.dataset.digit],inc:+n.dataset.inc,v:0}),t.key!=="eta"&&Xe();else if(n?.dataset.drag)V(),t.type=n.dataset.drag,t.type==="curve"?(Xe(),t.mat=y("svg",n).getScreenCTM().inverse(),Zn(e,t)):Object.assign(t,{phase:i.phase,width:n.getBoundingClientRect().width*.68});else if(e.target.closest("button,a,input,summary,#layer"))return;J=t,(t.type==="curve"||t.type==="cylinder")&&N.setPointerCapture(t.id)}),window.addEventListener("pointermove",e=>{if(J&&J.id===e.pointerId)return Zn(e,J);!F&&!re&&e.pointerType==="mouse"&&e.clientY>innerHeight-108&&!e.target.closest("button,input,[data-drag],.cn-steps,.cn-legend")&&wn()}),window.addEventListener("pointerup",e=>{const n=J;if(!(!n||e.pointerId!==n.id)&&(J=null,n.type==="swipe")){const t=n.x-e.clientX,o=n.y-e.clientY;Math.abs(t)>42&&Math.abs(t)>Math.abs(o)*1.2?G(t>0?"next":"prev"):Math.abs(o)>47&&Math.abs(o)>Math.abs(t)*1.2?G(o>0?"next":"prev"):Math.hypot(t,o)<7&&(Math.abs(e.clientX-innerWidth/2)>innerWidth*.4?G(e.clientX>innerWidth/2?"next":"prev"):wn())}}),window.addEventListener("pointercancel",()=>J=null);let _n=0;N.addEventListener("wheel",e=>{if(F||e.metaKey||e.ctrlKey)return;const n=e.target.closest("[data-digit]");if(n){e.preventDefault(),Oe(n.dataset.digit,i[n.dataset.digit]-Math.sign(e.deltaY)*+n.dataset.inc);return}Math.abs(e.deltaY)>12&&performance.now()-_n>610&&(_n=performance.now(),G(e.deltaY>0?"next":"prev"))},{passive:!1});function Mt(e){const n=le(),t=ne();if(ve[n]!=null&&(e?t>0:t<ve[n]))return Sn(t+(e?-1:1));if(n===3&&!e&&(ce||i.phase!==1))return Xn();Te(i.p+(e?-1:1))}window.addEventListener("keydown",e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||y(".v-lab[open]"))return;const n=e.key.toLowerCase(),t=e.target;if(n==="escape"){if(F)return En();if(ee)return ee="",H();N.classList.remove("focus"),qe(),pe.classList.remove("up"),t.blur?.();return}if(t.id==="num"){n==="enter"&&G("commit");return}if(t.matches("input[type=range]")&&["arrowleft","arrowright","arrowup","arrowdown","home","end"].includes(n))return;if(t.dataset.digit&&["arrowup","arrowdown"].includes(n)){e.preventDefault();const{digit:a,inc:r}=t.dataset;Oe(a,i[a]+(n==="arrowup"?1:-1)*+r),ae(".digit",j).find(s=>s.dataset.digit===a&&s.dataset.inc===r)?.focus({preventScroll:!0});return}if((n==="enter"||n===" ")&&t.matches("[role=button][data-a]"))return e.preventDefault(),G(t.dataset.a);if(F){n===F?En():["g","q","r","n","d","f"].includes(n)&&G(n);return}if(n===" "&&t.matches("button:focus-visible"))return;if(n===" "){e.preventDefault(),e.repeat||Mt(e.shiftKey);return}const o={arrowleft:"prev",arrowright:"next",pageup:"prev",pagedown:"next",home:"go:1",end:"go:"+X,g:"g",n:"n",q:"q",r:"r",d:"d",f:"f"}[n];o&&(e.preventDefault(),e.repeat||G(o))}),document.addEventListener("visibilitychange",()=>{N.classList.toggle("paused",document.hidden),document.hidden&&V()}),document.addEventListener("fullscreenchange",()=>{qe(),vn()}),window.addEventListener("resize",vn),vn(),it(),H(),bn(),window.__studio={kind:"en",get state(){return i},get step(){return ne()},get overlay(){return F},get playing(){return ce},get room(){return!!re},act:G,stop(){ce&&(V(),H())}}})(),(()=>{const ln=document.createElement("style");ln.textContent=".backTopic{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--ink);text-decoration:none;font-weight:700;padding:4px 2px}.backTopic:hover{color:var(--signal)}.backTopic:focus-visible{outline:2px solid var(--signal)}.backRoom{position:fixed;z-index:42;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));color:#eeede8;background:#0d0d0d;border:1px solid #64645f;font-size:13px;padding:9px 13px;opacity:.9}.backRoom:hover{color:#ff6840}body:not(:has(#jt-room)) .backRoom{display:none}.credit .backTopic{color:var(--signal)}.narrow .credit .backTopic{font-size:19px;padding-block:0}.focus .backTopic{display:none}",document.head.append(ln);const ue=se=>{const S=document.createElement("a");return S.href="./",S.className="backTopic "+se,S.textContent="← 目录",S.setAttribute("aria-label","返回物理化学主题目录"),S};document.body.append(ue("backRoom"));const R=()=>{const se=document.querySelector("#foot .credit");!se||se.querySelector(".backTopic")||(se.firstChild?.nodeType===3&&(se.firstChild.nodeValue=se.firstChild.nodeValue.replace(/^物理化学/,"")),se.prepend(ue("")))};R(),new MutationObserver(R).observe(document.querySelector("#foot"),{childList:!0})})(),window.dispatchEvent(new Event("studio-ready"))})();
