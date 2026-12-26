(()=>{document.title="熵变的计算 · 物理化学 § 3.4";const hn=document.createElement("style");hn.textContent=`/*Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'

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
@font-face{font-family:JTText;src:url(assets/JTText-100-normal.ea7739bb2f2735c3.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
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
.ec-work{flex:1;display:flex;flex-direction:column;justify-content:center;gap:7px;min-height:0}
#page.cn.entropy .ec-work .cn-eq{min-height:46px;font-size:24px;line-height:1.22;text-align:center}
.ec .cn-key{display:inline-block;max-width:100%}
.ec .cn-expression{max-width:100%}
#stage.narrow #page.cn .ec-work .cn-eq{font-size:29px;min-height:48px}
.ec-live .hint{margin-top:12px}
.ec .cn-side .hint{font-size:17px}
.ec .cn-machine{touch-action:none}
.ec .cn-side .between button{padding-inline:12px}
.ec .cn-left .cn-head button{font-size:16px}
.ec .cn-left>.group button{flex:1}
`,document.head.append(hn),document.body.insertAdjacentHTML("beforeend",`
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<marker id="end" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 4 0 8Z" fill="var(--ink)"/></marker>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V8" stroke="var(--soft)" stroke-width="1.2" opacity=".55"/></pattern>
</defs></svg>
<main id="stage">
<section id="page" aria-label="熵变的计算"></section>
<footer id="foot"></footer><div id="progress"></div><nav id="hud"></nav><aside id="layer"></aside></main>
`),(()=>{"use strict";const Ye={edition:"public"},re=[{source:"103",en:"ENTROPY CHANGE",title:"熵变的计算",body:"同样经历绝热膨胀，气体的熵就一定不变吗？",note:"先指给学生看封闭的缸壁和可移动的活塞，再问能量从哪里离开。",q:"热量为零，功也为零吗？",a:"不一定。活塞可以把能量以功的形式传给外界。",id:"E01"},{source:"103–111",en:"PREDICTIONS",title:"先对三个过程做个预判",body:"先凭直觉作答，拿不准的也可以保留疑问。学完之后，再用算出的数值来检验自己的判断。",note:"让学生把系统圈出来，暂不宣布答案。三段可按顺序走，也可分别探究。",q:"计算前先写什么？",a:"先确定研究对象、初末态、过程约束和环境。",id:"E02"},{source:"104",en:"INSULATED CYLINDER",title:"隔热壁究竟挡住了什么",body:"松开活塞，让气体顶着恒定外压膨胀。调低外压后再试，对比两次停稳时的温度与体积。",note:"例一。气缸内有两摩尔双原子理想气体。初压二百千帕，初温四百开。锁定一次结果再变外压。",q:"膨胀时气体为什么降温？",a:"系统绝热，对外做功消耗内能。活塞最终停稳，气体压强等于外压。",id:"E03",route:"状态变化"},{source:"103",en:"FUNDAMENTAL RELATIONS",title:"同一份熵变，怎么写出两种形式",body:"先为相同的两个端态构造一条可逆路径。沿着这条路径，把热量微元改写成状态量的组合。",note:"固定组成、封闭、简单可压缩系统，仅有体积功。先写第一定律，再对焓的定义求微分。",q:"为什么实际过程不可逆也能用？",a:"熵是状态函数。能借用的是相同端态间的熵差，实际热量不能随路径替换。",id:"E04",route:"状态变化"},{source:"103",en:"TEMPERATURE AND VOLUME",title:"已知温度和体积，熵变怎么算",body:"对于理想气体，内能只随温度变化。用状态方程消去压强，再分别积分求解。",note:"沿等容变温和等温变容两步走。横轴体积，纵轴温度。热容随温度变时保留积分。",q:"体积增大时这一项是什么符号？",a:"体积比大于一，对数为正。总熵变还要加上温度项。",id:"E05",route:"状态变化"},{source:"103",en:"TEMPERATURE AND PRESSURE",title:"压力比为什么会倒过来",body:"这次改用焓来计算。留意压强项前面的负号，观察它怎样改变对数里两个压力的位置。",note:"用同一组端态，先等压变温，再等温变压。两种路线都不是实际过程。",q:"可以用表压吗？",a:"要用绝对压力。对数的真数必须是同量纲量的比值。",id:"E06",route:"状态变化"},{source:"104",en:"PRESSURE AND VOLUME",title:"只知道压强和体积，又该怎么算",body:"先把温度比拆成压力比与体积比的乘积。展开对数后，两个热容各自留在哪一项？",note:"学生容易把两个系数对调。先保留所有含气体常数的项，再合并。",q:"三式为什么给出同一结果？",a:"同一物质的量的理想气体满足状态方程，三个端态比值只有两个独立。",id:"E07",route:"状态变化"},{source:"104",en:"ISENTROPIC LIMIT",title:"哪种绝热膨胀才会等熵",body:"让同一缸气体膨胀到相同的末压。对比缓慢可逆卸载和一次卸载，它们的末温会相同吗？",note:"可逆绝热过程逐渐改变外压。固定外压下的有限压差会引起耗散。比较末态时请固定末压。",q:"能直接用绝热指数求恒外压膨胀的末温吗？",a:"不能。常见的等熵关系还要求可逆，且这里取理想气体和恒定热容。",id:"E08",route:"状态变化"},{source:"104",en:"ENERGY BALANCE",title:"如何先用实际功求出末温",body:"气体顶着恒定外压做功。把两端的体积改写成温度与压强，看看能量方程如何化简到只剩一个未知数。",note:"例一。注意初态的气体压强与卸载后的外压不同，不要把功写成内压积分。",q:"外界对气体做功的符号怎样定？",a:"膨胀时体积增加，外界对系统做负功，内能减少。",id:"E09",route:"状态变化"},{source:"104",en:"ENTROPY BALANCE",title:"降温和膨胀，哪一项更大",body:"代入刚算出的末温计算熵变。当两项接近时，留意提前舍入如何明显影响最后一位。",note:"让学生复算书上的末温舍入值，再对比保留全精度的结果。两者符号一致。",q:"温度下降为什么熵还会增加？",a:"在这次恒外压膨胀中，减压的正贡献超过降温的负贡献。",id:"E10",route:"状态变化"},{source:"105",en:"HEAT CAPACITY",title:"固体升温时，也要算压力项吗",body:"先对比恒容与恒压两种情况，再观察凝聚态物质在一般压力变化下的近似处理。",note:"恒容用定容热容，恒压用定压热容。图中热容函数是演示数据，阴影面积代表一摩尔的熵变。",q:"热容不是常数怎么办？",a:"把热容函数除以热力学温度再积分。若有相变则要分段。",id:"E11",route:"状态变化"},{source:"105",en:"REAL FLUIDS",title:"压强对熵的影响藏在哪里",body:"在同一温度下增压，对比理想气体与铜块的熵，看看各自对压力有多敏感。",note:"此式为教材提前引用的热力学关系，推导见后续基本方程。以定温下的压力变化隔离第二项。",q:"真实气体的修正从哪里来？",a:"由实测体积随温度的变化率，或从相应状态方程计算。凝聚态近似也有适用范围。",id:"E12",route:"状态变化"},{source:"105–106",en:"MIXING",title:"抽掉隔板后，各自占多大体积",body:"两侧各有两摩尔气体，温度相同、体积也相同。抽掉隔板，追踪每种气体能够到达的空间。",note:"例二。绝热刚性容器不做功。不同理想气体混合无内能效应，温度不变。",q:"每种气体最后只占一半吗？",a:"每种都能遍及整个容器。按压力算则各用自己的分压。",id:"E13",route:"气体混合"},{source:"106–107",en:"COMPRESSION",title:"把混合气压回一半会怎样",body:"观察等温压缩能抵消多少混合熵。接着把氧气换成与左侧同状态的氮气，再抽一次隔板看变化。",note:"例二后两问。两种气体压缩后各自的分压等于对应纯气初压，仍然没有分开。",q:"同种气体抽板一定没有熵变吗？",a:"只有两侧状态相同时才无宏观变化。若初温或初压不同，还会有平衡过程。",id:"E14",route:"气体混合"},{source:"107",en:"ADIABATIC MIXING",title:"冷热气体混合后会到几度",body:"两种气体在恒压下绝热混合。先做焓衡算，观察哪一种气体更能左右末温。",note:"例三。两摩尔单原子气体与五摩尔双原子气体，初温分别为零摄氏度与一百五十摄氏度。",q:"为什么不取算术平均？",a:"各自温差要按总定压热容加权。热容较大的一方温度变化较小。",id:"E15",route:"气体混合"},{source:"107–108",en:"PARTIAL PRESSURES",title:"总压没变，分压却变了",body:"分别为每种气体计算变温和变压的贡献，再用内能变化核对功的方向。",note:"例三续。每种气体初压都是总压，混合后用摩尔分数乘总压。温度项可能为负。",q:"绝热且焓变为零，内能也不变吗？",a:"不一定。恒压混合可改变体积，内能变化等于外界对系统所做的功。",id:"E16",route:"气体混合"},{source:"108",en:"PHASE EQUILIBRIUM",title:"沸腾时温度不变，熵会怎样",body:"在沸点缓慢汽化，传入的热量用来改变相态。拖动汽化比例，观察熵怎样逐步积累。",note:"例四。标准大气压下，水和蒸气处于相平衡。用摩尔汽化焓乘实际汽化的物质的量。",q:"只知道另一温度的相变焓怎么办？",a:"先用两相定压热容之差做焓的温度校正。用焓除以温度求熵变仍要求相平衡。",id:"E17",route:"相变与环境"},{source:"108–109",en:"SUPERCOOLING",title:"过冷水结冰，能直接除以温度吗",body:"水和冰都处于零下十摄氏度。由于真实凝固不可逆，改走一条可以逐段计算的路径。",note:"例五。压力保持一个标准大气压。先画原过程，再绕到冰点，最后回到要求的温度。",q:"为什么特意绕到冰点？",a:"在给定压力的平衡温度，可以让水与冰可逆共存并完成相变。",id:"E18",route:"相变与环境"},{source:"109",en:"REVERSIBLE DETOUR",title:"绕行的三段怎么加起来",body:"先让液态水升温，接着在冰点凝固，再让冰降温。逐项核对温度比与相变焓的符号。",note:"例五续。过冷区把液态水视作亚稳态。用一系列温差趋于零的热源实现可逆变温。",q:"水和冰走过相同温差，为什么不能相消？",a:"它们的摩尔热容不同。液态水升温的熵增比冰降温的熵减绝对值大。",id:"E19",route:"相变与环境"},{source:"109–110",en:"SURROUNDINGS",title:"环境实际收到多少热量",body:"把视线转向恒温大热源。留意环境收到的是实际传出的热量，计算时分母取环境的温度。",note:"先画系统边界，约定吸热为正。若环境温度也明显改变，要分段或积分。",q:"环境的熵变为什么有负号？",a:"因为系统吸收的热量恰好是环境失去的热量。符号来自能量交换。",id:"E20",route:"相变与环境"},{source:"110",en:"TOTAL ENTROPY",title:"结冰时，谁的熵增加了",body:"先把凝固焓校正到实际温度。接着把系统与热源划入同一条边界内，再判断过程方向。",note:"例六。固定压力且仅有体积功，实际热量等于焓变。把过冷度调到零，检验相平衡极限。",q:"水结冰时熵下降，违反第二定律吗？",a:"环境吸热产生的熵增更大。系统与热源合计的熵变为正。",id:"E21",route:"相变与环境"},{source:"110–111",en:"COOLING",title:"氢气冷却时，两个温度怎么用",body:"观察气缸里的氢气向大气放热。过程中气体温度一路下降，大气温度则近似不变。",note:"例七。三摩尔氢气恒压冷却。比较气体的对数项和大气的热温商，调低初温观察极限。",q:"对系统和环境可以用同一个分母吗？",a:"不能。气体变温要积分，只有恒温热源可以直接用实际吸热量除以温度。",id:"E22",route:"相变与环境"},{source:"103–111",en:"CHECK",title:"换个条件，还能这样判断吗",body:"先独立作出判断，再回到对应的实验或推导过程，核查可能遗漏的条件。",note:"让学生在核对前先说出使用的公式和适用条件。",q:"怎样快速检查结果？",a:"检查热量符号、绝对温度、对数比值和无变化极限。",id:"E23"},{source:"103–111",en:"REVISIT",title:"回头检验最初的三个判断",body:"逐项揭晓结果，看看哪一次改判来自计算，哪一次来自重新划定系统边界。",note:"请学生完整解释一次不可逆过程，分清真实的能量衡算与可逆计算路径。",q:"一道熵变题从哪里下手？",a:"先定系统和端态，用真实过程求未知量，沿可逆路径求系统熵差，最后补上环境。",id:"E24"}],C={topic:"3.4",total:24,pages:[{id:"E01",title:"熵变的计算",page:1,review:null},{id:"E02",title:"先对三个过程做个预判",page:2,review:null},{id:"E03",title:"隔热壁究竟挡住了什么",page:3,review:null},{id:"E04",title:"同一份熵变，怎么写出两种形式",page:4,review:null},{id:"E05",title:"已知温度和体积，熵变怎么算",page:5,review:null},{id:"E06",title:"压力比为什么会倒过来",page:6,review:null},{id:"E07",title:"只知道压强和体积，又该怎么算",page:7,review:null},{id:"E08",title:"哪种绝热膨胀才会等熵",page:8,review:null},{id:"E09",title:"如何先用实际功求出末温",page:9,review:null},{id:"E10",title:"降温和膨胀，哪一项更大",page:10,review:null},{id:"E11",title:"固体升温时，也要算压力项吗",page:11,review:null},{id:"E12",title:"压强对熵的影响藏在哪里",page:12,review:null},{id:"E13",title:"抽掉隔板后，各自占多大体积",page:13,review:null},{id:"E14",title:"把混合气压回一半会怎样",page:14,review:null},{id:"E15",title:"冷热气体混合后会到几度",page:15,review:null},{id:"E16",title:"总压没变，分压却变了",page:16,review:null},{id:"E17",title:"沸腾时温度不变，熵会怎样",page:17,review:null},{id:"E18",title:"过冷水结冰，能直接除以温度吗",page:18,review:null},{id:"E19",title:"绕行的三段怎么加起来",page:19,review:null},{id:"E20",title:"环境实际收到多少热量",page:20,review:null},{id:"E21",title:"结冰时，谁的熵增加了",page:21,review:null},{id:"E22",title:"氢气冷却时，两个温度怎么用",page:22,review:null},{id:"E23",title:"换个条件，还能这样判断吗",page:23,review:null},{id:"E24",title:"回头检验最初的三个判断",page:24,review:null}],routes:[{id:"状态变化",pages:[3,4,5,6,7,8,9,10,11,12]},{id:"气体混合",pages:[13,14,15,16]},{id:"相变与环境",pages:[17,18,19,20,21,22]}]},Z="assets/adiabat.3dadaf0be2d86f0f.webp",M=(()=>{const n=Math.log;function t(r,l=1){const u=400*(2.5+r/200)/3.5,m=2*8.314*400/200,g=2*8.314*u/r,p=58.198*n(u/400),v=2*8.314*n(200/r);return{P:r,T:u,V:g,V0:m,a:p,b:v,s:p+v,tv:41.57*n(u/400)+2*8.314*n(g/m),pv:58.198*n(g/m)+41.57*n(r/200),rev:400*(r/200)**(2/7),W:-r*(g-m),v:m+(g-m)*l}}function o(r){const l=273.15-r,c=75.3*n(273.15/l),x=-6008/273.15,u=37.6*n(l/273.15),m=-6008+37.7*r;return{T:l,a:c,b:x,c:u,q:m,s:c+x+u,env:-m/l,sum:c+x+u-m/l}}function a(r){const l=273.15+17.5*r/22.5,c=2*8.314*(2.5*n(l/273.15)+n(7/2)),x=5*8.314*(3.5*n(l/(273.15+r))+n(7/5));return{t:l,a:c,b:x,s:c+x,w:8.314*(3*(l-273.15)+12.5*(l-273.15-r))}}function i(r){const l=87.3*(300-r),c=87.3*n(300/r);return{q:l,s:c,env:-l/300,sum:c-l/300}}return{gas:t,ice:o,mix:a,cool:i,R:8.314}})(),w=(e,n=document)=>n.querySelector(e),_=(e,n=document)=>[...n.querySelectorAll(e)],E=w("#page"),A=w("#stage"),de=w("#layer"),ee=w("#hud"),Be=w("#foot"),ie=matchMedia("(prefers-reduced-motion:reduce)"),K=e=>String(e).padStart(2,"0"),W=(e,n,t)=>Math.max(n,Math.min(t,e)),ct=!0,ve=e=>Number(C.pages[e-1].id.slice(1)),se=e=>C.pages.find(n=>n.id==="E"+K(e)).page,pe=()=>ve(s.p),ye=C.routes.map(e=>e.id),Ln=C.routes.map(e=>e.pages.at(-1)),Me=e=>Math.max(0,C.routes.findIndex(n=>n.pages.includes(e))),Je=()=>({p:1,get scene(){return C.pages[this.p-1].id},done:Object.fromEntries(ye.map(e=>[e,!1])),guess:{},frozen:!1,step:{},phase:0,contact:0,vector:!1,press:150,cold:10,temp:400,delta:150,portion:10,same:0,ratio:2,lock:null,quiz:{},revealed:{},back:0,most:0});let s=Je(),ge=1,Ne=!1,L="",Ue="当前内容",We=0,ne=!1,Ge=0,q=null,G="",fn=0,te=[];const ke=(e=pe())=>s.step[e]||0,Fe=(e,n=1,t=!0)=>{let o=Number(Math.abs(e).toFixed(n));return o===0?"0":(e<0?"−":t?"+":"")+o.toFixed(n)},b=(e,n,t=!1,o="",a="")=>`<button type="button" data-a="${n}" class="${t?"sel ":""}${o}" ${a}>${e}</button>`,Fn=(e,n,t)=>`<div class="group">${e.map(([o,a])=>b(a,`set:${n}:${o}`,o===t)).join("")}</div>`,un=(e,n,t,o=1,a="")=>`<input type="range" aria-label="${a||e}" data-slider="${e}" min="${n}" max="${t}" step="${o}" value="${s[e]}">`,Xe=e=>`<div class="hint">${e}</div>`,dt=e=>`<span class="math">${e}</span>`,On=(e,n)=>`<span class="frac"><span>${e}</span><span>${n}</span></span>`,gt=(e,n,t,o="")=>`<span class="partial" ${o?'tabindex="0" data-tip="'+o+'" title="'+o+'"':""}><span>(</span>${On("∂"+e,"∂<i>"+n+"</i>")}<span>)</span><sub>${t}</sub></span>`,ht='<span class="obscure"> — — — </span>',Oe=(e,n,t,o="")=>`<svg viewBox="0 0 ${e} ${n}" xmlns="http://www.w3.org/2000/svg" ${o}>${t}</svg>`,le=(e,n,t,o,a=1,i="",r="currentColor",l="")=>`<line x1="${e}" y1="${n}" x2="${t}" y2="${o}" stroke="${r}" stroke-width="${a}" stroke-dasharray="${i||"none"}" ${l}/>`,Ie=(e,n,t,o,a=2,i="")=>le(e,n,t,o,a,i,"currentColor",'marker-end="url(#end)"'),Qe=(e,n,t,o="",a="middle",i="")=>`<text x="${e}" y="${n}" text-anchor="${a}" class="${o}" ${i}>${t}</text>`,ae=(e,n,t=6,o="currentColor",a=1.8,i="")=>`<circle cx="${e}" cy="${n}" r="${t}" stroke="currentColor" stroke-width="${a}" stroke-dasharray="${i||"none"}" fill="${o}"/>`,V=(e,n,t,o,a="none",i=1,r="currentColor")=>`<rect x="${e}" y="${n}" width="${t}" height="${o}" fill="${a}" stroke="${r}" stroke-width="${i}"/>`,Ze=(e,n=2,t="currentColor",o="none",a="")=>`<path d="${e}" fill="${o}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-dasharray="${a||"none"}"/>`,ft=(e,n,t,o=74)=>V(e-o/2,n-16,o,26,"var(--ink)",0)+Qe(e,n+2,t,"tag"),_e=(e,n)=>`<g style="color:var(--signal)">${ae(e,n,14,"none",1.8,"3 3")+ae(e,n,8,"var(--signal)")+ae(e,n,3,"var(--white)",0)}</g>`,he=(e,n)=>Array.from({length:e},(t,o)=>n(o)).join(""),ut=(e,n="")=>`<figure class="panel plot">${e}${n?"<figcaption>"+n+"</figcaption>":""}</figure>`,xt=(e,n)=>`<div class="two">${e}<section class="panel padded spread">${n}</section></div>`,qn=(e,n)=>`<div class="between"><span class="label">${e}</span>${n}</div>`,Ce={press:[130,200,0,"kPa",3],cold:[0,20,0,"K",2],temp:[300,500,0,"K",3],delta:[0,200,0,"K",3],portion:[0,10,0,"mol",2],same:[0,1,0],ratio:[1,4,1,"倍",1]};function Hn(e){let[n,t,o,a,i]=Ce[e],r=s[e].toFixed(o).padStart(i+(o?1+o:0),"0");return G===e?`<div class="drum"><input type="number" min="${n}" max="${t}" step="${10**-o}" aria-label="输入${a}" value="${s[e]}" id="num">${a}${b("确定","commit",!1,"edit")}</div>`:`<div class="drum">${[...r].map((l,c)=>l==="."?".":`<button class="digit" data-digit="${e}" data-inc="${10**(i-c-1+(c>i?1:0))}" aria-label="${a} 第${c+1}位" title="滚轮或上下拖动这一位，单击可输入">${l}</button>`).join("")}<small>${a}</small>${b("输入","edit:"+e,!1,"edit")}</div>`}function xn(){return window.self===window.top||document.fullscreenElement?0:Math.min(Math.round(innerHeight*.25),innerWidth<700?166:84)}function Pn(){const e="#ff4f1f",n="#0d0d0d",t="#eeede8",o=(p,v,h)=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} ${v}" preserveAspectRatio="none">${h}</svg>`,a=(p,v,h,T,$,N,d="")=>`<text x="${v}" y="${h}" textLength="${T}" lengthAdjust="spacingAndGlyphs" style="font:900 ${$}px var(--sans);fill:${N};${d}">${p}</text>`,i=(p,v,h,T,$)=>a(p,v,h,T,23,$,"font-family:var(--mono);font-weight:700"),r=(p,v,h,T,$)=>`<rect x="${p}" y="${v}" width="${h}" height="${T}" fill="${$}"/>`,l=(p,v)=>Array.from({length:p},(h,T)=>v(T)).join(""),c=(p,v,h)=>r(p-12,v-2,24,4,h)+r(p-2,v-12,4,24,h),x=o(1600,900,r(0,0,1600,900,n)+i("PHYSICAL CHEMISTRY",44,52,298,t)+i("THERMODYNAMICS",1314,52,242,t)+c(800,43,e)+a("ENTROPY",40,286,1520,268,t)+r(0,319,1600,581,e)+i("§ 3.4",44,390,116,n)+i("ENTROPY  /  04",1270,390,288,n)+a("CHANGE",48,614,1504,273,n)+a("ΔS",48,840,1504,273,n)),u=o(1600,900,r(0,0,1600,900,n)+r(0,0,1600,302,e)+a("Q",117,213,221,223,n,"font-family:var(--math);font-style:italic")+a("T",657,226,220,247,n,"font-family:var(--math);font-style:italic")+a("S",1171,227,312,238,n,"font-family:var(--math);font-style:italic")+[515,1062].map(p=>`<path fill="${n}" d="M${p} 70h22l-62 162h-22z"/>`).join("")+r(0,311,1600,260,t)+a("ΔS",278,517,198,211,n,"font-family:var(--math);font-style:italic")+a("1",520,540,67,106,n)+r(647,433,132,19,n)+r(703,380,19,126,n)+a("ΔS",793,517,198,211,n,"font-family:var(--math);font-style:italic")+a("2",1005,540,66,106,n)+r(1114,401,109,17,n)+r(1114,453,109,17,n)+a("?",1288,523,111,218,n)+[100,1450].map(p=>l(5,v=>r(p+v*20,360,8,163,n))).join("")+a("熵变怎么算",116,827,1248,208,t)+a("？",1378,830,181,213,e));function m(p){const v=p?t:n,h=p?n:t,T=p?"02":"01",$=415,N=408;let d=l(81,k=>{const S=(k-40)*3.375,z=k%10===0?47:k%5===0?30:16;return`<path transform="rotate(${S} ${$} ${N})" stroke="${h}" stroke-width="${k%10===0?8:3}" d="M${$} 133v${z}"/>`}),j=`<g transform="rotate(${p?-31:31} ${$} ${N})"><path fill="${e}" d="M394 197L415 112 436 197Z"/></g>`;return o(830,900,r(0,0,830,900,v)+i(p?"(02)  FINAL":"(01)  START",41,58,224,h)+a(p?"末状态":"初状态",651,60,133,36,h,"font-weight:700")+r(40,87,746,3,h)+'<g class="jt-meter">'+d+j+`<circle cx="415" cy="408" r="292" stroke="${h}" stroke-width="2" fill="none"/>`+a("T",274,487,209,350,h,"font-family:var(--math);font-style:italic;font-weight:700")+a(p?"2":"1",484,524,86,148,h)+r(56,643,718,223,v)+'</g><g class="jt-h-value">'+a("状态",77,821,274,119,h,"font-weight:800")+a(T,401,830,348,212,h)+'</g><g class="jt-v-value">'+a("状态",225,672,380,86,h,"font-weight:700")+a(T,154,828,522,155,h)+"</g>"+r(44,863,742,4,h)+[56,772].map(k=>c(k,405,h)).join(""))}const g=o(720,720,l(120,p=>`<path transform="rotate(${p*3} 360 360)" d="M360 18v${p%10===0?24:p%5===0?15:7}" stroke="${p%30===0?e:"#777774"}" stroke-width="${p%10?1.4:2.8}"/>`)+'<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>');return`<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${x}</div><div class="jt-wall jt-bottom">${u}</div>
  <div class="jt-wall jt-l">${m(!1)}</div><div class="jt-wall jt-r">${m(!0)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${g}</div></div>
   <div class="jt-bar"><span><b></b> § 3.4</span><span>熵变的计算</span></div>
   <div class="jt-headline">熵变</div>
   <div class="jt-engine">${yn(1,!0)}</div>
   <div class="jt-enter">进入实验 <span>→</span></div>
  </div>
 </div>
 <div class="jt-shutter" aria-hidden="true"><div class="jt-mark">${l(9,p=>`<b style="--k:${[0,1,2,7,8,3,6,5,4][p]}"></b>`)}</div></div>`}let X=null;function en(){if(s.p!==1||L||X)return;const e=document.createElement("section");e.id="jt-room",e.setAttribute("role","button"),e.setAttribute("aria-label","熵，熵变的计算。按空格或回车进入实验，Esc 跳过开场。"),e.tabIndex=0,e.innerHTML=Pn();const n=w(".jt-space",e),t=w(".jt-rear",e),o=w(".jt-engine",e),a=w(".jt-headline",e),i=new AbortController,r=(f,R,O,ce={})=>f.addEventListener(R,O,{...ce,signal:i.signal}),l=(f,R)=>n.style.setProperty("--"+f,R);let c=0,x=0,u=0,m=0,g=0,p=0,v=0,h="wait",T=0,$=0,N=null,d=0,j=!1,k=0,S=0;const z=f=>W(f,0,1),Y=f=>f*f*(3-2*f);function Ee(){l("z",(g*p).toFixed(3)+"px"),l("ox",(50+c*7*(1-p)).toFixed(3)+"%"),l("oy",(50+x*7*(1-p)).toFixed(3)+"%")}function Ve(){if(h==="match")return P();const f=xn();e.style.bottom=f+"px",e.style.boxShadow=f?"0 "+f+"px 0 var(--b)":"none";const R=e.clientWidth,O=e.clientHeight,ce=R/O,Q=ce<.84,Le=Q?.565:ce<1.32?.49:.43,De=.95*O;g=De*(1/Le-1),l("f",De+"px"),l("d",g+"px"),l("u",Math.min(O/720,R/1280)+"px"),l("unit",Math.min(O/720,R/860)+"px"),e.classList.toggle("is-portrait",Q),Ee()}function F(){!v&&!j&&(v=requestAnimationFrame(oe))}function oe(f){v=0;const R=W(f-S,1,40);if(S=f,h==="scrub"){p+=(k-p)*(1-Math.exp(-R/110)),Ee(),Math.abs(k-p)>5e-4&&F();return}if(h==="move"||h==="home"){const O=z((f-$)/(h==="move"?1060*Math.max(.46,1-T):360));let ce=Y(O),Q=1/(1+(1-T)*g/(.95*e.clientHeight)),Le=Q+ce*((h==="move"?1:1/(1+g/(.95*e.clientHeight)))-Q);if(p=z(1-(1/Le-1)*(.95*e.clientHeight)/g),Ee(),O===1){if(h==="move")return $e();h="wait"}else return F()}if(h==="wait"){const O=1-Math.exp(-R/164);c+=(u-c)*O,x+=(m-x)*O,Ee(),Math.abs(u-c)+Math.abs(m-x)>.001&&F()}}function $e(){if(j)return;p=1,Ee(),h="match",e.classList.add("docked");const f=w("#page.p1 .plate .rig"),R=w("#page.p1 .hero");if(!f||!R||ie.matches||!a.animate)return P();const O={duration:760,easing:"cubic-bezier(.65,0,.19,1)",fill:"both"},ce=(Q,Le,De)=>{const Se=Q.getBoundingClientRect(),Ae=Le.getBoundingClientRect(),st=Ae.x+Ae.width/2-Se.x-Se.width/2,pt=Ae.y+Ae.height/2-Se.y-Se.height/2,lt=`translate(${st}px,${pt}px) scale(${Ae.width/Se.width},${Ae.height/Se.height})`;Q.animate([{transform:"none"},{transform:lt}],O),De&&Q.animate([{opacity:1},{opacity:0}],{duration:150,delay:550,fill:"both"})};ce(a,R,!0),ce(o,f,!1),t.animate([{backgroundColor:"#0d0d0d"},{backgroundColor:"transparent"}],O),a.animate([{color:"#eeede8"},{color:getComputedStyle(R).color}],O);for(const Q of _(".jt-instrument,.jt-bar,.jt-enter,.jt-flow",e))Q.animate([{opacity:1},{opacity:0}],{duration:255,fill:"both"});A.classList.add("jt-landing"),e.animate([{opacity:1},{opacity:0}],{duration:170,delay:665,fill:"both"}).finished.then(P,P)}function P(){j||(j=!0,i.abort(),cancelAnimationFrame(v),clearTimeout(d),e.remove(),X=null,A.inert=!1,A.classList.remove("jt-waiting","jt-landing"),ee.classList.remove("up"),s.p===1&&(E.setAttribute("tabindex","-1"),E.focus({preventScroll:!0}),E.removeAttribute("tabindex")))}function Re(){if(!(j||h==="match"||h==="move")){if(ie.matches)return P();clearTimeout(d),e.classList.add("in-flight"),T=p,$=performance.now(),h="move",F()}}function it(f){if(ie.matches){f>0&&P();return}if(clearTimeout(d),h!=="scrub"&&(k=p,S=performance.now()),k=z(k+f),k>=.33)return Re();h="scrub",F(),d=setTimeout(()=>{if(f>0&&k>.018)return Re();h="home",T=p,$=performance.now(),F()},138)}r(window,"keydown",f=>{if(f.altKey||f.metaKey||f.ctrlKey)return;let R=f.key.toLowerCase();if(["g","n","q","r","end","home"].includes(R)){P();return}if(!["f","d"].includes(R)&&[" ","enter","arrowright","arrowleft","arrowdown","arrowup","pagedown","pageup","escape"].includes(R)&&(f.preventDefault(),f.stopImmediatePropagation(),!f.repeat)){if(R==="escape")return P();["arrowleft","arrowup","pageup"].includes(R)||f.shiftKey||Re()}},{capture:!0}),r(e,"pointermove",f=>{ie.matches||h!=="wait"||f.pointerType==="touch"||(u=W(2*f.clientX/e.clientWidth-1,-1,1),m=W(2*f.clientY/e.clientHeight-1,-1,1),F())}),r(e,"pointerleave",()=>{u=m=0,h==="wait"&&F()}),r(e,"pointerdown",f=>{f.isPrimary&&(N=[f.clientX,f.clientY])}),r(e,"pointerup",f=>{!N||!f.isPrimary||(Math.max(N[0]-f.clientX,N[1]-f.clientY)>32&&Re(),N=null)}),r(e,"click",Re),r(e,"wheel",f=>{if(f.ctrlKey||f.metaKey||(f.preventDefault(),h==="match"||!f.deltaY)||h==="move"&&(p>.82||f.deltaY>=-6))return;const R=f.deltaY*(f.deltaMode===1?18:f.deltaMode===2?e.clientHeight:1);Math.abs(R)<1.2||it(R/Math.max(360,e.clientHeight*.78))},{passive:!1}),r(window,"resize",Ve),r(ie,"change",()=>{ie.matches&&P()}),X={close:P,enter:Re},A.inert=!0,A.classList.add("jt-waiting"),ee.classList.remove("up"),document.body.appendChild(e),Ve(),e.focus({preventScroll:!0})}function Kn(){return Oe(640,640,'<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>'+he(144,e=>`<path transform="rotate(${e*2.5} 320 320)" stroke="${e%12?"var(--soft)":"var(--signal)"}" opacity="${e%12?.47:1}" stroke-width="${e%12?1.1:3}" d="M320 22v${e%12?e%3?6:12:22}"/>`)+Ze("M0 320H640M320 0V640",.8,"var(--line)","none","10 7")+ae(320,320,240,"none",.65,"1 8"),'class="dialImprint" aria-hidden="true"')}function Vn(){const t={g:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',n:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 7h8M8 11.5h8M8 16h4"/>',q:'<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9.4 8.1a2.6 2.6 0 1 1 4.3 2c-1 .8-1.7.9-1.7 2"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/>',d:'<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" stroke="none" fill="currentColor"/>'},o='.v-lab,button,a,input,textarea,select,summary,[contenteditable],[data-a],[data-digit],[data-tip],[data-drag],[data-slider],#hud,#layer,[role="slider"]';let a=null,i=null,r=null,l=null,c=0;const x=(d,j)=>window.addEventListener(d,j,!0),u=d=>{d.cancelable&&d.preventDefault(),d.stopImmediatePropagation()};function m(){a&&clearTimeout(a.timer),a=null}function g(d){m(),i&&(i.remove(),i=r=null,X?w("#jt-room").inert=!1:A.inert=!1,l?.focus?.({preventScroll:!0}),l=null,d&&(X?.close(),U(d)))}function p(){if(!a||L||G||a.p!==s.p||a.room!==X||q&&q.type!=="swipe"||w("#jt-room.in-flight"))return m();q?.id===a.id&&(q=null),clearTimeout(We),ee.classList.remove("up");const d=[["g","总览"],["q","问答"],["d",document.body.classList.contains("dark")?"浅色":"深色"],["n","备注"]];i=document.createElement("div"),i.id="jt-wheel-mask",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","快捷菜单");const j=([z,Y])=>'<button type="button" data-wheel="'+z+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+t[z]+"</svg>"+Y+"</span></button>";i.innerHTML='<div class="jt-wheel-area"><div id="jt-wheel">'+d.map(j).join("")+'<button type="button" class="jt-wheel-center" aria-label="关闭快捷菜单，第 '+s.p+" 幕，共 "+C.total+' 幕">'+s.p+" / "+C.total+"</button></div></div>",l=document.activeElement,document.body.appendChild(i),r=w("#jt-wheel",i);const k=r.parentElement.getBoundingClientRect(),S=r.offsetWidth/2;r.style.left=W(a.x-k.left-S,0,k.width-2*S)+"px",r.style.top=W(a.y-k.top-S,0,k.height-2*S)+"px",a.open=!0,(X?w("#jt-room"):A).inert=!0,w(".jt-wheel-center",i).focus({preventScroll:!0}),i.addEventListener("click",z=>{u(z),g(z.target.closest("[data-wheel]")?.dataset.wheel)})}function v(d){const j=r.getBoundingClientRect(),k=j.width/2,S=d.clientX-j.left-k,z=d.clientY-j.top-k,Y=Math.hypot(S,z);return Y<=k*.285||Y>k+10?"":Math.abs(S)>Math.abs(z)?S>0?"q":"n":z>0?"d":"g"}function h(d){if(c=0,!d.isPrimary||a){a&&q?.type==="swipe"&&(q=null),g();return}i||d.button!==0||!["touch","pen"].includes(d.pointerType)||L||G||q||d.target.closest(o)||d.target.closest("#jt-room.in-flight,#jt-room.preparing")||(a={id:d.pointerId,x:d.clientX,y:d.clientY,room:X,p:s.p,timer:setTimeout(p,440)})}function T(d){if(!a||d.pointerId!==a.id)return;const j=Math.hypot(d.clientX-a.x,d.clientY-a.y)>11;if(!a.open){j&&m();return}if(u(d),j&&(a.dragged=!0),a.dragged){const k=v(d);if(k===a.over)return;a.over=k;for(const S of _("[data-wheel]",r))S.classList.toggle("aim",S.dataset.wheel===k)}}function $(d){if(!(!a||d.pointerId!==a.id)){if(!a.open){m();return}if(u(d),c=performance.now()+650,d.type==="pointercancel")return g();if(a.dragged||Math.hypot(d.clientX-a.x,d.clientY-a.y)>11)return g(v(d));m()}}x("pointerdown",h),x("pointermove",T),x("pointerup",$),x("pointercancel",$),x("click",d=>{d.detail&&performance.now()<c&&u(d)}),x("contextmenu",d=>{(a||i||d.pointerType==="touch"&&performance.now()<c)&&u(d)}),x("keydown",d=>{if(!i){m();return}const j=d.key.toLowerCase();if(j==="tab"){const k=_("button",r),S=k.indexOf(document.activeElement);u(d),k[(S+(d.shiftKey?-1:1)+k.length)%k.length].focus({preventScroll:!0});return}if(j==="enter"||j===" "){u(d),g(document.activeElement?.dataset.wheel);return}u(d),j==="escape"?g():t[j]&&g(j)});const N=()=>{a?.open&&(c=performance.now()+650),g()};for(const d of["blur","resize","orientationchange","pagehide"])window.addEventListener(d,N);document.addEventListener("visibilitychange",()=>{document.hidden&&N()})}function nn(){const e=document.documentElement.clientWidth,n=document.documentElement.clientHeight;Ne=e/n<.84;let t=xn(),o=Ne?760:1280,a=Ne?1320:720;ge=Math.min(e/o,(n-t)/a),A.classList.toggle("narrow",Ne),A.style.cssText=`width:${o}px;height:${a}px;top:${(n-t-ge*a)/2}px;left:${(e-ge*o)/2}px;transform:scale(${ge})`}function mt(){let e=w(".expression",E);e&&(e.style.transform="",e.scrollWidth>e.clientWidth&&(e.style.transform="scale("+Math.min(1,(e.clientWidth-8)/(2*e.scrollWidth-e.clientWidth))+")"))}function ze(){let e=!!document.fullscreenElement;ee.innerHTML=[["←","prev"],[K(s.p)+" / "+C.total,"g"],["→","next"],["G 索引","g"],["N 讲稿","n"],["Q 问答","q"],["R 依据","r"],["D "+(document.body.classList.contains("dark")?"浅色":"深色"),"d"],["F "+(e?"退出全屏":A.classList.contains("focus")?"退出专注":document.fullscreenEnabled?"全屏":"专注"),"f"],["复原本页","reset"],["重新演示","restart"]].map(([n,t])=>b(n,t)).join("")}function tn(){L||(ee.classList.add("up"),clearTimeout(We),We=setTimeout(()=>ee.classList.remove("up"),2100))}function mn(){de.innerHTML="",L="",E.inert=Be.inert=ee.inert=!1}de.addEventListener("pointerdown",e=>{const n=e.target.closest(".figure-window.magnified");if(!n||e.pointerType!=="mouse"||e.button!==0)return;const t=e.clientX,o=e.clientY,a=n.scrollLeft,i=n.scrollTop;n.setPointerCapture(e.pointerId),n.onpointermove=r=>n.scrollTo(a-(r.clientX-t)/ge,i-(r.clientY-o)/ge),n.onlostpointercapture=()=>{n.onpointermove=null,n.onlostpointercapture=null}});const B=C.total,Dn=re.map(e=>e.en),bn=e=>"cn entropy p"+e+(e===1?" isPoster":""),qe=(e,n,t="")=>`<div class="cn-head"><span>${e}　/　${n}</span>${t}</div>`,vn=(e,n,t="")=>`<div class="cn-split ${t}"><div class="cn-left panel">${e}</div><div class="cn-side panel">${n}</div></div>`,Yn=(e,n)=>`<div><small>${e}</small><strong>${n}</strong></div>`,wn=(e,n,t=1)=>`<div class="cn-param">${qn(n,Hn(e))}${un(e,Ce[e][0],Ce[e][1],t,n)}</div>`,Bn=(e,n=0,t=1)=>`<span class="cn-key" data-term="${e}">${n||e}</span>`,Jn=(e,n="",t="")=>`<div class="cn-eq ${t}"><div class="cn-expression">${e}</div>${n?`<small>（3.4.${n}）</small>`:""}</div>`,yn=()=>Oe(1e3,485,`<image href="${Z}" width="1000" height="485" preserveAspectRatio="xMidYMid meet"/>`,'class="rig" role="img" aria-label="绝热气缸与活塞"');function Un(){return`<div class="opening poster posterMain"><div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">物理化学　/　第三章</div><div class="hero">熵变</div><div class="subtitle">的计算</div><div class="en">ENTROPY<br>CHANGE</div></div>
 <div class="posterArt">${Kn()}<div class="plate">${yn()}</div><div class="plateLabel"><span>§ 3.4　 /　 ENTROPY</span><b>绝热气缸</b></div></div>
 <div class="posterBottom"><span>物理化学　 /　 第七版 · 上册</span><b>Q　 /　 T　 /　 S</b></div></div>`}const D="currentColor",J="var(--signal)",kn="var(--paper)",Wn="var(--line)",bt="var(--soft)",fe=(e,n,t=360)=>Oe(620,t,n,`class="en-fig" role="img" aria-label="${e}"`),y=(e,n,t,o="",a="middle")=>Qe(e,n,t,"en-"+(o||"label"),a),He=(e,n,t,o=J)=>ae(e,n,16,o,0)+Qe(e,n+6,t,"en-id"),Pe=(e,n,t,o,a,i)=>Ie(e,n,t,n,1.7)+Ie(e,n,e,o,1.7)+y(t,n+28,a,"math")+y(e-16,o+7,i,"math","end"),an=(e,n=48)=>Array.from({length:n+1},(t,o)=>e(o/n)),zn=e=>e.map(([n,t])=>n.toFixed(2)+" "+t.toFixed(2)).join("L"),on=(e,n=2,t=D,o="")=>Ze("M"+zn(e),n,t,"none",o),Gn=(e,n="url(#hatch)")=>Ze("M"+zn(e)+"Z",0,D,n);function vt(e,n,t=J,o=7){const a=Math.atan2(n[1]-e[1],n[0]-e[0]);return`<path d="M -${o} -${o*.64} L ${o} 0 -${o} ${o*.64} Z" transform="translate(${n.join(" ")}) rotate(${180*a/Math.PI})" fill="${t}"/>`}function Tn(e){const n=60+9*e.v;return V(41,54,503,148,"url(#hatch)",2)+V(60,68,486,120,kn,2)+V(n,69,18,118,D)+V(n+18,117,583-n-18,22,"url(#hatch)",2)+he(65,t=>ae(71+(n-85)*(t*71%101)/101,80+t*59%97,3.6,t%8?D:J,0))+he(51,t=>le(60+t*9,211,60+t*9,t%10?218:226,1)+(t%10?"":y(60+t*9,249,t)))+y(561,247,"L","math")+Ie(580,90,n+30,90)+y(500,39,e.P+" kPa")+y(127,39,"Q = 0","accent")+le(n,190,n,231,3,"",J)}function we(e,n){const t=230/Math.max(...e.map(o=>Math.abs(o[1])),.001);return fe(n,y(310,33,n)+he(21,o=>le(60+o*25,47,60+o*25,320,o===10?2:1,o===10?"":"3 5",o===10?D:Wn))+e.map(([o,a],i)=>{const r=98+i*94,l=a*t;return y(48,r-7,o,"label","start")+y(572,r-7,Fe(a,3),"accent","end")+V(310+Math.min(0,l),r+8,Math.abs(l),19,i===e.length-1?J:"url(#hatch)",1.6)}).join(""))}function Xn(e,n,t){if(e===10)return we([["变温",t.a],["等温降压",t.b],["合计",t.s]],"ΔS   /   J K⁻¹");if(e===8){const l=(c,x)=>[82+(200-c)*6.6,70+(400-x)*4.3];return fe("同末压比较",Pe(82,300,570,45,"p ↓","T")+on(an(c=>l(200-c*70,M.gas(200-c*70).T)),3,J)+on(an(c=>l(200-c*70,M.gas(200-c*70).rev)),2,D,"6 5")+_e(...l(t.P,t.T))+ae(...l(t.P,t.rev),5)+y(398,52,"恒外压末态   "+t.T.toFixed(2)+" K","accent")+y(264,278,"可逆末态   "+t.rev.toFixed(2)+" K")+y(90,332,"200")+y(450,332,"130 kPa"))}if(e===9)return fe("边界功",Pe(80,295,567,36,"V","pₑ")+V(148,295-t.P,22*(t.V-t.V0),t.P,"url(#hatch)")+le(80,295-t.P,537,295-t.P,3,"",J)+y(308,266,Fe(t.W,1)+" J","accent")+y(317,63,"pₑ = "+t.P+" kPa")+y(211,334,"V₁ = 33.26 L")+y(444,334,"V₂ = "+t.V.toFixed(2)+" L"));const o=e===6,a=e===7,i=138+(o?(200-t.P)*5.3:(t.V-t.V0)*26),r=80+(a?(200-t.P)*2.65:(400-t.T)*4.65);return fe("端态与可逆路径",Pe(79,300,560,36,o?"−p":"V",a?"p":"T")+le(138,80,i,r,1.5,"5 5")+le(138,80,138,r,3,"",n?J:D)+le(138,r,i,r,3,"",n>1?J:D)+ae(138,80)+_e(i,r)+y(148,53,"①   400 K")+y(369,327,"②   "+t.T.toFixed(2)+" K    /    "+t.V.toFixed(2)+" L","accent")+y(419,82,a?"pV = nRT":o?"恒压 → 恒温":"恒容 → 恒温","label")+y(421,115,a?"恒容 → 恒压":"可逆替代路径"))}function rn(e,n){const t=e===14&&s.same,o=e===13?n>0:n!==0||!t,a=e===14&&n>0&&!t,i=a?240:480;return fe("隔板与气体",V(53,77,514,202,"url(#hatch)",2)+V(67,91,486,174,kn,2)+(a?V(307,91,13,174,D)+V(320,166,264,22,"url(#hatch)"):o?"":V(307,42,6,224,D))+he(96,r=>{let l=r%2,c=Math.floor(r/2)*17%48*2+(r%2+Math.floor(r/2)*7%5)%2,x=c%12,u=Math.floor(c/12),m=Math.sin(r*123)*4;const g=82+l*242+Math.floor(x/2)*41+m,p=o?83+x*(i-31)/11+m:g,v=105+u*20+Math.cos(r*21)*5;return'<g class="en-atom" style="--start:'+(e===13&&n===1?g-p:a&&n===1?x*240/11:0)+'px"><g class="en-molecule m'+r%3+'" style="--dx:'+Math.sin(r)*4+"px;--dy:"+Math.cos(r)*3+'px">'+ae(p,v,5,l&&!t?J:D,0)+"</g></g>"})+y(169,53,"N₂   /   2 mol")+y(446,53,(t?"N₂":"O₂")+"   /   2 mol",t?"label":"accent")+y(310,322,a?"1 dm³　 /　 300 K":o?"2 dm³　 /　 300 K":"1 dm³　　　 │　　　 1 dm³"))}function sn(e,n){const t=n.T.toFixed(2)+" K";return fe("可逆绕行",Ie(135,253,484,253,2,"5 6")+y(310,238,n.T===273.15?"平衡凝固":"直接凝固")+[[106,230,106,119],[137,93,482,93],[512,119,512,230]].map((o,a)=>'<g style="color:'+(a<e?J:D)+'">'+Ie(...o,3)+"</g>").join("")+He(106,93,"B")+He(512,93,"C")+He(106,253,"A",D)+He(512,253,"D",D)+y(105,48,"水  273.15 K")+y(512,48,"冰  273.15 K")+y(310,74,"②  平衡凝固","accent")+y(185,177,"①  升温")+y(439,177,"③  降温")+y(108,304,"水  "+t)+y(512,304,"冰  "+t))}function jn(e,n){const t=e===11,o=i=>{const r=300+i*(n-300);return[92+2.1*(r-300),302-235*(t?19+.02*r:87.3)*300/r/(t?25:87.3)]},a=an(o);return fe("热容积分",Pe(80,302,572,40,"T","C/T")+Gn([[92,302],...a,[o(1)[0],302]])+on(a,3,J)+_e(...o(1))+y(325,338,"300 K　 —　 "+n+" K")+y(324,251,t?"升温　 /　 面积为正":"冷却　 /　 面积取负"))}function Qn(){const e=10-s.portion;return fe("相平衡",V(166,49,288,253,"none",3)+V(167,301-e*24,286,e*24,"url(#hatch)",0)+he(s.portion*6,n=>ae(179+n*59%259,63+n*47%Math.max(1,226-e*24),4,J,0))+he(11,n=>le(454,301-n*24,470,301-n*24,2))+y(309,33,"373.15 K　 /　 101.325 kPa")+y(310,339,"液 "+e+" mol　　 /　　 汽 "+s.portion+" mol","accent"))}const ue=Object.fromEntries(Zn(4,22).concat(24).map(e=>[e,3]));function Zn(e,n){return Array.from({length:n-e+1},(t,o)=>o+e)}const En=[["绝热膨胀时，气体的熵能增加吗？","能","存在有限压差时，绝热膨胀仍可产生熵。",10],["不同理想气体混合后，能靠等温压缩抵消这份熵增吗？","能","例二压回一半，系统熵变合计为零，气体仍混合。",14],["水自发结冰时，自身的熵能减少吗？","能","环境吸热，增加的熵超过水减少的熵。",21]],_n=[["恒压、仅做体积功，就能直接用实际焓变除以末温求系统熵变。",!1,"恒压只能说明此时 Qₚ = ΔH。求熵变要沿可逆路径，把每一小份热除以当时的温度再相加。",22],["两侧都是相同温度和压力的纯氮气，抽去隔板时熵变为零。",!0,"相同粒子无法按原来所在的一侧区分。",14],["在平衡凝固点可逆结冰时，水和环境合计的熵变为零。",!0,"把过冷度调到零，两项大小相等、符号相反。",21]],$n=e=>e<=10?"press":e===11||e===22?"temp":e===12?"ratio":e===14?"same":e===13?null:e<17?"delta":e===17?"portion":"cold",et=(...e)=>'<div class="cn-metrics">'+e.map(n=>Yn(...n)).join("")+"</div>";function Rn(e){return et(["体积 / L",e.v.toFixed(2)],["功 / J",Fe(-e.P*(e.v-e.V0),1)],["温度 / K",s.phase===1?e.T.toFixed(2):s.phase?"—":"400"])+Xe(s.lock?"已锁定　"+s.lock.press+" kPa　 /　 末温 "+M.gas(s.lock.press).T.toFixed(2)+" K":"绝热　Q = 0　 /　拖动活塞观察体积变化")}function nt(){const e=M.gas(s.press,s.phase);return vn(qe("例一","双原子理想气体　2 mol",b(s.vector?"三维装置":"切换线稿","vector",s.vector))+'<div class="cn-machine" data-drag="cylinder">'+Oe(620,263,Tn(e),'class="rig en-fig" aria-label="气缸剖面"')+'</div><div class="ec-live">'+Rn(e)+"</div>",qe("初态","400 K　·　200 kPa")+wn("press","恒定外压")+'<div class="cn-phase"><div>'+["初态","一半","停稳"].map((n,t)=>b(n,"phase:"+t/2)).join("")+"</div>"+un("phase",0,1,.001,"活塞行程")+'</div><div class="between">'+b(ne?"暂停":s.phase===1?"重新演示 ▷":s.phase?"继续膨胀 ▷":"释放活塞 ▷","play",!1,"major")+b("复原","origin")+b(s.lock?"解锁":"锁定末温","lock",!!s.lock)+b("撤销","undo",!1,"",te.length?"":"disabled")+"</div>"+Xe("保持外压不变，等活塞停稳。中途只跟踪体积和功，末态再读温度。"),"en-lab ec")}function tt(e){if(e===3)return nt();const n=ke(e),t=$n(e),o=M.gas(s.press),a=M.mix(s.delta),i=M.ice(s.cold),r=s.temp,l=M.cool(r),c=s.ratio,x=4*M.R*Math.log(2),u=M.R*Math.log(c),m=s.portion*40700/373.15,g=(F,oe=3)=>Fe(F,oe),p=(F,oe=2)=>F.toFixed(oe),v=p(o.T),h=p(a.t),T="ln(T₂/T₁)",$="ln(V₂/V₁)",N="ln(p₁/p₂)";let d,j,k,S;function z(F,oe,$e,P){d=F,j=oe,k=$e,S=P}const Y=()=>Xn(e,n,o);switch(e){case 4:z("端态与可逆路径",Y(),["dS = δQᵣ/T，δQᵣ = dU + p dV","T dS = dU + p dV","dH = dU + p dV + V dp","T dS = dH − V dp"],"固定组成、仅有体积功。两式都联系相邻平衡态，实际热量未必等于 T dS。");break;case 5:z("理想气体　/　T，V",Y(),["dS = (dU + p dV) / T","dU = nCᵥ dT， p / T = nR / V","dS = nCᵥ dT/T + nR dV/V","ΔS = nCᵥ "+T+" + nR "+$],"热容恒定才能直接提出积分号。变温时第一项一般为 n∫ Cᵥ(T) dT/T。");break;case 6:z("理想气体　/　T，p",Y(),["dS = (dH − V dp) / T","dH = nCₚ dT， V / T = nR / p","−ln(p₂/p₁) = ln(p₁/p₂)","ΔS = nCₚ "+T+" + nR "+N],"恒热容近似下，降压项为正。横轴向右表示压强降低。");break;case 7:z("理想气体　/　p，V",Y(),["T₂/T₁ = p₂V₂ / (p₁V₁)",T+" = "+$+" − "+N,"Cᵥ + R = Cₚ","ΔS = nCₚ "+$+" − nCᵥ "+N],"同一对端态，三式算得 ΔS = "+g(o.pv)+" J/K。压强比倒转时，符号也随之改变。");break;case 8:z("两组末态　/　T 对末压",Y(),["δQᵣ = 0   ⇒   ΔS = 0","Cₚ "+T+" = R ln(p₂/p₁)","T₂/T₁ = (p₂/p₁)²⁄⁷","T₂,可逆 = "+p(o.rev)+" K"],"双原子气体 Cₚ = 7R/2。可逆绝热还满足 TV<sup>γ−1</sup> 为常数，γ = Cₚ/Cᵥ。图中曲线连接各次实验的末态。");break;case 9:z("例一　/　外压与边界功",Y(),["Q = 0， W = −p₂(V₂ − V₁)","nCᵥ(T₂ − T₁) = W","3.5 T₂ = (2.5 + p₂/p₁) T₁","T₂ = "+v+" K"],"2 mol，初温 400 K，初压 200 kPa。Cᵥ = 2.5R。1 kPa·L = 1 J。");break;case 10:z("例一　/　两项相加",Y(),["ΔS = 7R "+T+" + 2R "+N,"7R ln("+v+"/400) ≈ "+g(o.a),"2R ln(200/"+o.P+") ≈ "+g(o.b),"ΔS = "+g(o.s,4)+" J/K"],o.P===150?"教材取 371.4 K，得到约 0.466 J/K。这里用未舍入的末温相加。":"把外压调回 150 kPa 可对照教材。调到 200 kPa，压差和熵产生一起消失。");break;case 11:z("示例　/　1 mol 恒压升温",jn(e,r),["恒容　ΔS = n∫ Cᵥ dT/T","恒压　ΔS = n∫ Cₚ dT/T","Cₚ(T) = 19 + 0.02 T","ΔS = "+g(19*Math.log(r/300)+.02*(r-300))+" J/K"],"示例热容单位为 J/(mol·K)。从 300 K 积分，得 19 ln(T/300) + 0.02(T−300)。");break;case 12:z("等温增压　/　1 mol",we([["理想气体",-u],["铜 · 近似",0],["差值大小",u]],"压力贡献   /   J K⁻¹"),["dS = nCₚ dT/T − (∂V/∂T)ₚ dp","理想气体　(∂V/∂T)ₚ = nR/p","ΔS = −R ln "+p(c,1),"ΔS ≈ "+g(-u)+" J/K"],"普通压差下，铜等凝聚态物质可近似忽略压力项。高压或热膨胀明显时要保留它。");break;case 13:z("例二　/　刚性绝热容器",rn(e,n),["Q = W = ΔU = 0","T₂ = T₁ = 300 K","ΔSᵢ = 2R ln 2 = "+p(x/2,3),"ΔS混 = 4R ln 2 = "+p(x)+" J/K"],"两种理想气体各 2 mol，初温均为 300 K，各占 1 dm³。移板后每种都占 2 dm³，熵变可按可逆等温膨胀计算。");break;case 14:z("例二　/　对照实验",rn(e,n),s.same?["T₁ = T₂， p₁ = p₂","N₂  +  N₂   →   N₂","ΔV总 = 0","ΔS移板 = 0"]:["ΔS混 = "+g(x,2)+" J/K","ΔS压 = 4R ln(1/2)","ΔS压 = "+g(-x,2)+" J/K","ΔS合计 = 0"],s.same?"只移除隔板。相同气体不能按来源重复计数。":"将混合气体从 2 dm³ 等温压到 1 dm³。熵回到原值，但两种气体仍混在一起。");break;case 15:z("例三　/　100 kPa 恒压混合",we([["单原子　2 mol",5*M.R*(a.t-273.15)],["双原子　5 mol",17.5*M.R*(a.t-273.15-s.delta)],["合计",0]],"ΔH   /   J"),["Qₚ = ΔH = 0","5R(T − 273.15) + 17.5R(T − "+p(273.15+s.delta)+") = 0","T = 273.15 + (17.5/22.5) ΔT","T = "+h+" K"],"绝热且只做体积功。两侧定压热容分别为 2 × 2.5R 和 5 × 3.5R，末温更接近热容较大一侧的初温。");break;case 16:z("例三　/　分压与变温",we([["单原子",a.a],["双原子",a.b],["合计",a.s]],"ΔS   /   J K⁻¹"),["pᵢ = xᵢ p， x₁ = 2/7， x₂ = 5/7","ΔSᵢ = nᵢ[Cₚᵢ ln(T/Tᵢ) − R ln xᵢ]","ΔS = "+g(a.s,2)+" J/K","W = ΔU = "+g(a.w,2)+" J"],"两种初压都是 100 kPa，末温 "+h+" K。由 Σ nᵢCᵥᵢ(T−Tᵢ) 核对功。负号表示气体对外做功。");break;case 17:z("例四　/　10 mol 水",Qn(),["ΔS相变 = Qᵣ / T相变","Qᵣ = n Δ汽化Hₘ","Qᵣ = "+s.portion+" × 40700 J","ΔS = "+g(m,1)+" J/K"],"相平衡时才能直接用相变焓除以相变温度。逆向凝结时，焓变与熵变同时反号。");break;case 18:z("例五　/　101.325 kPa",sn(n,i),["A → D　水 → 冰","A → B　T → 273.15 K","B → C　ΔH = −6008 J","C → D　273.15 K → "+p(i.T)+" K"],"1 mol 水，默认过冷度 10 K。两条路的状态函数变化相同，沿可逆绕行计算熵差。");break;case 19:z("例五　/　三段可逆路径",sn(n+1,i),["75.3 ln(273.15/T) = "+g(i.a),"−6008 / 273.15 = "+g(i.b),"37.6 ln(T/273.15) = "+g(i.c),"ΔS水 = "+g(i.s)+" J/K"],"液态水与冰的热容分别取 75.3 和 37.6 J/(mol·K)。过冷度为零时，两段变温的熵变都为零。");break;case 20:z("例六　/　恒温环境",we([["水",i.q],["热源",-i.q],["合计",0]],"Q   /   J"),["Q环境 = −Q系统","ΔS环境 = Q环境 / T环境","T环境 = "+p(i.T)+" K","ΔS环境 = "+g(i.env)+" J/K"],"系统与恒温热源交换热量。若环境也变温，就要沿环境的可逆路径积分。下一幕核算实际放热量。");break;case 21:z("例六　/　水与热源",we([["系统",i.s],["环境",i.env],["合计",i.sum]],"ΔS   /   J K⁻¹"),["ΔH(T) = ΔH(273.15) + ∫ ΔCₚ dT","Qₚ = −6008 + 37.7 × "+s.cold+" = "+p(i.q,1)+" J","ΔS总 = "+g(i.s)+" + "+p(i.env,3),"ΔS总 = "+g(i.sum)+" J/K"],"冰的热容比水小 37.7 J/(mol·K)。从冰点向低温积分，两个负号相消，所以焓变要加上修正项。");break;case 22:z("例七　/　3 mol 氢气",n<2?jn(e,r):we([["氢气",l.s],["大气",l.env],["合计",l.sum]],"ΔS   /   J K⁻¹"),["Qₚ = 3 × 29.1(300 − "+r+") J","ΔS气 = 87.3 ln(300/"+r+") = "+g(l.s),"ΔS环境 = "+p(-l.q,1)+" / 300 = "+p(l.env,3),"ΔS总 = "+g(l.sum)+" J/K"],"大气保持 300 K。氢气的摩尔定压热容取 29.1 J/(mol·K)。初温越接近环境，熵产生越小。");break}const Ve=e===14?Fn([[0,"异种　/　压缩"],[1,"同种　/　移板"]],"same",s.same):e===13?b(n?"放回隔板":"移开隔板",n?"jump:0":"jump:1"):wn(t,{press:"末压",temp:e===11?"末温":"初温",ratio:"压力比 p₂ / p₁",delta:"两气体初温差",portion:"已汽化",cold:"过冷度"}[t],t==="ratio"?.1:1);return vn(qe(K(e),d,b("重置","reset"))+'<div class="en-plate">'+j+"</div>"+Ve,qe("推演",K(n+1)+"　/　04")+'<div class="ec-work">'+k.slice(0,n+1).map((F,oe)=>Jn(F.split(/(ln\([^)]*\)|ΔS|T₂|Cₚ|Cᵥ|dS|dH|dU)/g).map(($e,P)=>P%2?Bn(oe+"-"+P,$e):$e).join(""),"",oe===n?"cn-result":"")).join("")+"</div>"+Xe(S)+Sn(e),"ec")}function at(e){const n=e===2,t=e===23,o=ke(e),a=(t?_n:En).map(([r,l,c,x],u)=>{const m=t?s.revealed[u]:u<o,g=t?s.quiz[u]:s.guess[u],p=t?g===+l:g===l,v=(t?["不成立","成立"]:["能","不能","存疑"]).map((h,T)=>b(h,(t?"quiz:":"guess:")+u+":"+T,t?g===T:g===h,"",n&&s.frozen?"disabled":"")).join("");return`<div class="cn-question"><strong>${K(u+1)}</strong><div><h3>${r}</h3>${m?`<p><b>${t?p?"正确":"再想一想":l}</b>　${c}</p>`:""}</div><div class="cn-choices">${n||t?`<div class="group">${v}</div>`:`<small>初猜　${g??"未作答"}</small>`}
  ${t?m?b("回到证据 ↗","review:"+x):b("核对","reveal:"+u,!1,"major",g==null?"disabled":""):n?"":b(m?"回看证据 ↗":"揭晓 →",m?"review:"+x:"jump:"+(u+1))}</div></div>`}).join(""),i=n?`<div class="cn-routes">${C.routes.map((r,l)=>b(`<span>${s.done[r.id]?"✓":K(l+1)}</span>${r.id}　→`,"go:"+r.pages[0],s.done[r.id])).join("")}</div><div class="between">${b(s.frozen?"重做初猜":"标记存疑项","unlock")}${ye.every(r=>s.done[r])?b("核对初猜 →","go:"+B,!1,"major"):b("按顺序开始 →","go:"+C.routes[0].pages[0],!1,"major")}</div>`:t?`<div class="between"><strong>已核对　${Object.keys(s.revealed).length} / 3</strong>${b("回看初猜 →","go:"+B,!1,"major")}</div>`:`<div class="between"><b>${o===3?"先定端态，再选路径，最后核对系统边界。":"先说出理由，再揭晓下一项。"}</b>${Sn(e)}</div>`;return`<div class="cn-review"><div class="panel cn-questions">${a}</div>${i}</div>`}function Sn(e){const n=ke(e);return`<div class="cn-steps">${b("←","step:-1",!1,"",'aria-label="上一步" '+(n?"":"disabled"))}<div>${he(ue[e]+1,t=>b(K(t+1),"jump:"+t,t===n,"",'aria-label="第'+(t+1)+'步"'))}</div>${n===ue[e]&&e===ve(B)?b("返回主线","go:"+se(2),!1,"major"):b(n===ue[e]?"下一幕 →":"下一步 →",n===ue[e]?"next":"step:1",!1,"major")}</div>`}function pn(e){const n=ve(e);if(n===1)return Un();const t=[2,23,ve(B)].includes(n)?at(n):tt(n);return`<header><div class="corner"><span>§ 3.4　/　${K(e)} — ${Dn[n-1]}</span><strong>${n===2?"主线总览":e>=se(23)?"课堂小结":"第"+"一二三"[Me(e)]+"段　/　"+ye[Me(e)]}</strong></div><h1><span>${re[e-1].title}</span></h1><p>${re[e-1].body}</p></header><div class="content">${t}</div>`}function H(e=!1,n=""){const t=s.p,o=t!==fn,a=new Map;!o&&!ie.matches&&e&&_("[data-term],.cn-eq,.cn-question",E).forEach((c,x)=>a.set(c.dataset.term||c.className+x,c.getBoundingClientRect()));const i=document.activeElement?.dataset?.slider,r=_(".digit",E).map(c=>c.textContent);if(E.className=bn(t),n){const c=document.createElement("div");c.innerHTML=pn(t);const x=w(".cn-split",E),u=w(".cn-split",c);for(const m of _(".cn-left,.cn-side",x)){const g=w("."+m.classList[0],u);m.querySelector('[data-slider="'+n+'"]')?[...m.children].forEach((p,v)=>{const h=g.children[v];if(p.matches('[data-slider="'+n+'"]')||p.querySelector('[data-slider="'+n+'"]')){const T=w('[data-slider="'+n+'"]',p);if(T)for(const $ of[...p.children])$!==T&&!$.contains(T)&&($.innerHTML=h.children[[...p.children].indexOf($)].innerHTML)}else p.innerHTML=h.innerHTML}):m.replaceChildren(...g.childNodes)}return}E.innerHTML=pn(t),t===1&&E.insertAdjacentHTML("beforeend",'<div class="jt-actions">'+b("先做判断 →","go:"+se(2))+b("↻  重播开场","room")+"</div>"),e&&!ie.matches&&(_("[data-term],.cn-eq,.cn-question",E).forEach((c,x)=>{const u=a.get(c.dataset.term||c.className+x),m=c.getBoundingClientRect(),g=u?"translate("+(u.x-m.x)/ge+"px,"+(u.y-m.y)/ge+"px)":"translateY(12px)";c.animate([{transform:g,opacity:c.dataset.term?.length&&u?1:.17},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.2,.72,.28,1)"})}),_(".cn-stack i,.cn-bar i",E).forEach(c=>c.animate([{transform:"scaleX(.3)"},{transform:"none"}],{duration:360})),_(".digit",E).forEach((c,x)=>{r[x]!==c.textContent&&c.animate([{transform:"translateY(9px)",opacity:.5},{transform:"none",opacity:1}],{duration:185})})),o&&E.classList.add("arrive"),i&&!o&&!G&&w('[data-slider="'+i+'"]',E)?.focus({preventScroll:!0});const l=Ln.indexOf(t);Be.innerHTML=`<span class="credit">物理化学 / 熵变的计算 / § 3.4<span class="speaker">${t<3?"引言":t>=se(23)?"小结":ye[Me(t)]}</span></span>${s.back?b("↩ 返回第 "+K(s.back)+" 幕","return",!1,"major"):l<0?"":b("继续直读 →","next")+b("记录 "+K(l+1)+" 并回总览","record",!1,"major")}<b class="mono">${K(t)} / ${B}</b>`,w("#progress").style.width=100*t/B+"%",fn=t,ze()}function I(){ne&&(cancelAnimationFrame(Ge),ne=!1);const e=w("[data-a=play]",E);e&&(e.textContent=s.phase===1?"重新演示 ▷":s.contact===0?"释放活塞 ▷":"继续膨胀 ▷")}function xe(e){s.phase=W(e,0,1),s.contact=+!!s.phase;const n=M.gas(s.press,s.phase);w(".cn-machine>svg.rig",E).innerHTML=Tn(n),w(".ec-live",E).innerHTML=Rn(n),w("[data-slider=phase]",E).value=s.phase,ne||I()}function An(){if(ne)return I();if(be(),s.phase>=1&&xe(0),ie.matches)return xe(1);ne=!0;const e=performance.now(),n=s.phase;w("[data-a=play]",E).textContent="暂停";const t=o=>{if(ne){if(xe(n+(o-e)/5500),s.phase===1)return I();Ge=requestAnimationFrame(t)}};Ge=requestAnimationFrame(t)}let Ke="",ln=null;function cn(){if(L.startsWith("scan")&&Ke){const e=Ke;return Ke="",dn(e)}mn(),ln?.focus?.({preventScroll:!0}),ln=null}function dn(e){L||(ln=document.activeElement),e.startsWith("scan")&&(Ke=L),I(),L=e,ee.classList.remove("up"),E.inert=Be.inert=ee.inert=!0;const n=s.p,t=re[n-1],o=i=>`<div class="between"><h2>${i}</h2>${b("关闭　Esc","close")}</div>`;let a="";if(e==="restart"&&(a=`<section class="panel confirm"><h2>重新演示</h2><p>清空本节预测、实验和进度，回到封面。</p><div class="group">${b("取消","close")}${b("从头开始","fresh",!1,"major")}</div></section>`),e.startsWith("scan")){const i=e==="scan:1",r=i?rn(13,3):sn(3,M.ice(10));a=`<section class="panel origBox sfFig"><div class="between"><h2>${i?"气体混合":"过冷水凝固"}</h2><div class="group">${b("放大 +","zoomFigure",!1,"",'aria-pressed="false"')}${b("关闭　Esc","close")}</div></div>
   <div class="figure-window" tabindex="0"><div class="original">${r}</div></div><small>据教材 § 3.4　/　${i?"第 106 页":"第 109 页"} 重绘。数值为示例。放大后可拖动。</small></section>`}e==="g"&&(a=`<section class="index">${o("全页索引　/　"+B+" 幕")}<div class="grid">${C.pages.map(({page:i,title:r})=>`<div tabindex="0" role="button" data-a="go:${i}" class="thumb ${i===n?"now":""}"><div inert class="mini"><div class="surface ${bn(i)}">${pn(i)}</div></div><span>${i>=3&&i<se(23)&&s.done[ye[Me(i)]]?"● ":""}${K(i)}　${r}</span></div>`).join("")}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`),e==="n"&&(a=o("讲稿　/　"+K(n))+`<h3>${t.title}</h3><p>${t.body}</p><h3>演示与讲解</h3><p>${t.note}</p><h3>追问　/　${t.q}</h3><p>${t.a}</p>${n<B?"<h3>下一幕</h3><p>"+re[n].title+"</p>":""}${b("教材依据 ↗","r")}`),e==="q"&&(a=o("课堂问答")+`<div class="group">${["当前内容","全部问题"].map(i=>b(i,"filter:"+i,i===Ue)).join("")}</div>`+re.map((i,r)=>Ue==="当前内容"&&i.route!==t.route?"":`<details ${r===n-1?"open":""}><summary>${i.q}</summary><p>${i.a}</p>${b("回到第 "+K(r+1)+" 幕 ↗","go:"+(r+1))}</details>`).join("")),e==="r"&&(a=o("教材与演示依据")+`<h3>本幕　/　第 ${t.source} 页</h3><p>天津大学物理化学教研室编《物理化学》第七版上册，第三章 § 3.4，第 103–111 页，例一至例七。</p>
 <h3>计算约定</h3><p>吸热为正，外界对系统做功为正。温度用 K，熵变用 J/K。Cₚ、Cᵥ 在本节公式中表示摩尔热容，R = 8.314 J/(mol·K)。默认值对应教材，滑动后各幕沿用同组参数。中间结果保留精度。</p>
 <h3>模型边界</h3><p>活塞行程仅示意体积变化。只有初末态给出平衡温度。混合粒子表示不同组分，数量不代表实际分子数。相变图按物质的量示意。</p>
 <div class="group">${b("混合 ↗","scan:1")}${b("过冷水 ↗","scan:2")}</div>`),de.innerHTML=["n","q","r"].includes(e)?`<section class="drawer">${a}</section>`:a,de.dataset.kind=e,de.querySelector("button")?.focus({preventScroll:!0})}function me(e){I(),mn(),X?.close(),G="",q=null,pe()===2&&!s.frozen&&e!==se(2)&&(s.step[ve(B)]=0),pe()===2&&e!==se(2)&&Object.keys(s.guess).length&&(s.frozen=!0),s.back===e&&(s.back=0),je="",s.p=W(e,1,B),H()}function gn(e){const n=pe();n in ue&&(e=s.step[n]=W(e,0,ue[n]),H(!0))}const Mn=()=>({press:s.press,phase:s.phase,contact:s.contact});function be(){if(pe()!==3)return;const e=Mn(),n=te.at(-1);if(n&&Object.keys(e).every(o=>e[o]===n[o]))return;te.push(e),te.length>60&&te.shift();const t=w("[data-a=undo]",E);t&&(t.disabled=!1)}function Te(e,n,t=!1,o=!1){if(!Ce[e]||!Number.isFinite(n))return;const[a,i,r]=Ce[e];!t&&s[e]!==+W(n,a,i).toFixed(r)&&be(),s[e]=+W(n,a,i).toFixed(r),e==="press"&&pe()===3&&(I(),s.phase=s.contact=0),G="",H(!o,o?e:"");const l=w("[data-a=undo]",E);l&&(l.disabled=!te.length)}function ot(){I(),G="";const e=pe(),n=Je(),t={2:["guess","frozen"],3:["phase","contact","vector","press","lock"],23:["quiz","revealed"]};for(const o of t[e]||[$n(e),...e===14?["same"]:[]])o&&(s[o]=n[o]);e===3&&(te=[]),s.step[e]=0,H()}function U(e){const[n,t,o]=e.split(":"),a=s.p;switch(n){case"close":return cn();case"prev":return me(a-1);case"next":return me(a+1);case"go":return me(+t);case"review":return s.back=a,me(se(+t));case"return":return me(s.back);case"room":return en();case"vector":I(),s.vector=!s.vector,H();return;case"guess":return s.frozen||(s.guess[t]=["能","不能","存疑"][o]),H();case"unlock":return s.frozen?(s.frozen=!1,s.guess={},s.step[ve(B)]=0):En.forEach((i,r)=>s.guess[r]??="存疑"),H();case"quiz":return s.quiz[t]=+o,delete s.revealed[t],H();case"reveal":return s.revealed[t]=!0,H(!0);case"jump":return gn(+t);case"step":return gn(ke()+ +t);case"record":return s.done[ye[Me(a)]]=!0,me(se(2));case"phase":return+t!==s.phase&&be(),I(),xe(+t);case"play":return An();case"origin":return I(),s.phase&&be(),xe(0);case"set":return Te(t,+o);case"lock":return I(),s.lock=s.lock?null:Mn(),H(!0);case"undo":return I(),te.length&&Object.assign(s,te.pop()),G="",H(!0);case"edit":G=t,H(),w("#num",E)?.select();return;case"commit":{let i=w("#num",E);return!i||!Number.isFinite(i.valueAsNumber)?i?.focus():Te(G,i.valueAsNumber)}case"zoomFigure":{const i=w(".figure-window",de),r=w("[data-a=zoomFigure]",de),l=i.classList.toggle("magnified");r.textContent=l?"还原 −":"放大 +",r.setAttribute("aria-pressed",l),i.scrollTo((i.scrollWidth-i.clientWidth)/2,(i.scrollHeight-i.clientHeight)/2);return}case"filter":return Ue=t,dn("q");case"n":case"q":case"g":case"r":case"scan":case"restart":return dn(e);case"reset":return pe()===2&&(s.step[ve(B)]=0),ot();case"fresh":return I(),s=Je(),te=[],me(1),en();case"d":document.body.classList.toggle("dark"),ze();return;case"f":return document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled&&!A.classList.contains("focus")?document.documentElement.requestFullscreen().catch(()=>{A.classList.toggle("focus"),ze()}):(A.classList.toggle("focus"),ze())}}let Nn=0,je="";A.addEventListener("click",e=>{if(e.target===de)return U("close");const n=e.target.closest("[data-a],[data-digit]");if(!(!n||n.disabled||n.closest(".mini"))){if(n.dataset.digit){performance.now()>Nn&&U("edit:"+n.dataset.digit);return}n.closest("#hud")&&(n.blur(),tn()),U(n.dataset.a)}}),A.addEventListener("input",e=>{const n=e.target.dataset.slider;if(n){if(n==="phase"){je!==n&&be(),je=n,I(),xe(+e.target.value);return}Te(n,+e.target.value,je===n,!0),je=n}}),A.addEventListener("change",()=>je="");function In(e,n){const t=e.clientX,o=e.clientY;if(n.type==="curve"){const a=new DOMPoint(t,o).matrixTransform(n.mat);xe((a.x-91)/375)}else if(n.type==="cylinder"){const a=W(n.phase+(t-n.x)/n.width,0,1);!n.moved&&s.phase!==a&&(be(),n.moved=!0),xe(a)}else if(n.type==="digit"){const a=Math.trunc((n.y-o)/(Ne?12:15));a!==n.v&&(n.moved||(be(),n.moved=!0),n.v=a,Nn=performance.now()+420,Te(n.key,n.start+a*n.inc,!0))}}A.addEventListener("pointerdown",e=>{if(L||!e.isPrimary||e.button!==0||e.target.closest(".v-trigger,#hud"))return;const n=e.target.closest("[data-drag],[data-digit]"),t={type:"swipe",id:e.pointerId,x:e.clientX,y:e.clientY};if(n?.dataset.digit)Object.assign(t,{type:"digit",key:n.dataset.digit,start:s[n.dataset.digit],inc:+n.dataset.inc,v:0});else if(n?.dataset.drag)I(),t.type=n.dataset.drag,t.type==="curve"?(be(),t.mat=w("svg",n).getScreenCTM().inverse(),In(e,t)):Object.assign(t,{phase:s.phase,width:n.getBoundingClientRect().width*.68});else if(e.target.closest("button,a,input,summary,#layer"))return;q=t,(t.type==="curve"||t.type==="cylinder")&&A.setPointerCapture(t.id)}),window.addEventListener("pointermove",e=>{if(q&&q.id===e.pointerId)return In(e,q);!L&&!X&&e.pointerType==="mouse"&&e.clientY>innerHeight-108&&!e.target.closest("button,input,[data-drag],.cn-steps,.cn-legend")&&tn()}),window.addEventListener("pointerup",e=>{const n=q;if(!(!n||e.pointerId!==n.id)&&(q=null,n.type==="swipe")){const t=n.x-e.clientX,o=n.y-e.clientY;Math.abs(t)>42&&Math.abs(t)>Math.abs(o)*1.2?U(t>0?"next":"prev"):Math.abs(o)>47&&Math.abs(o)>Math.abs(t)*1.2?U(o>0?"next":"prev"):Math.hypot(t,o)<7&&(Math.abs(e.clientX-innerWidth/2)>innerWidth*.4?U(e.clientX>innerWidth/2?"next":"prev"):tn())}}),window.addEventListener("pointercancel",()=>q=null);let Cn=0;A.addEventListener("wheel",e=>{if(L||e.metaKey||e.ctrlKey||e.target.closest("input"))return;const n=e.target.closest("[data-digit]");if(n){e.preventDefault(),Te(n.dataset.digit,s[n.dataset.digit]-Math.sign(e.deltaY)*+n.dataset.inc);return}Math.abs(e.deltaY)>12&&performance.now()-Cn>610&&(Cn=performance.now(),U(e.deltaY>0?"next":"prev"))},{passive:!1});function rt(e){const n=pe(),t=ke();if(ue[n]!=null&&(e?t>0:t<ue[n]))return gn(t+(e?-1:1));if(n===3&&!e&&(ne||s.phase!==1))return An();me(s.p+(e?-1:1))}window.addEventListener("keydown",e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||w(".v-lab[open]"))return;const n=e.key.toLowerCase(),t=e.target;if(n==="escape"){if(L)return cn();if(G)return G="",H();A.classList.remove("focus"),ze(),ee.classList.remove("up"),t.blur?.();return}if(t.id==="num"){n==="enter"&&U("commit");return}if(t.matches("input[type=range]")&&["arrowleft","arrowright","arrowup","arrowdown","home","end"].includes(n))return;if(t.dataset.digit&&["arrowup","arrowdown"].includes(n)){e.preventDefault();const{digit:a,inc:i}=t.dataset;Te(a,s[a]+(n==="arrowup"?1:-1)*+i),_(".digit",E).find(r=>r.dataset.digit===a&&r.dataset.inc===i)?.focus({preventScroll:!0});return}if((n==="enter"||n===" ")&&t.matches("[role=button][data-a]"))return e.preventDefault(),U(t.dataset.a);if(L){n===L?cn():["g","q","r","n","d","f"].includes(n)&&U(n);return}if(n===" "&&t.matches("button:focus-visible"))return;if(n===" "){e.preventDefault(),e.repeat||rt(e.shiftKey);return}const o={arrowleft:"prev",arrowright:"next",pageup:"prev",pagedown:"next",home:"go:1",end:"go:"+B,g:"g",n:"n",q:"q",r:"r",d:"d",f:"f"}[n];o&&(e.preventDefault(),e.repeat||U(o))}),document.addEventListener("visibilitychange",()=>{A.classList.toggle("paused",document.hidden),document.hidden&&I()}),document.addEventListener("fullscreenchange",()=>{ze(),nn()}),window.addEventListener("resize",nn),nn(),Vn(),H(),en(),window.__studio={kind:"ec",get state(){return s},get step(){return ke()},get overlay(){return L},get playing(){return ne},get room(){return!!X},act:U,stop(){ne&&(I(),H())}}})(),(()=>{const Ye=document.createElement("style");Ye.textContent=".backTopic{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--ink);text-decoration:none;font-weight:700;padding:4px 2px}.backTopic:hover{color:var(--signal)}.backTopic:focus-visible{outline:2px solid var(--signal)}.backRoom{position:fixed;z-index:42;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));color:#eeede8;background:#0d0d0d;border:1px solid #64645f;font-size:13px;padding:9px 13px;opacity:.9}.backRoom:hover{color:#ff6840}body:not(:has(#jt-room)) .backRoom{display:none}.credit .backTopic{color:var(--signal)}.narrow .credit .backTopic{font-size:19px;padding-block:0}.focus .backTopic{display:none}",document.head.append(Ye);const re=Z=>{const M=document.createElement("a");return M.href="./",M.className="backTopic "+Z,M.textContent="← 目录",M.setAttribute("aria-label","返回物理化学主题目录"),M};document.body.append(re("backRoom"));const C=()=>{const Z=document.querySelector("#foot .credit");!Z||Z.querySelector(".backTopic")||(Z.firstChild?.nodeType===3&&(Z.firstChild.nodeValue=Z.firstChild.nodeValue.replace(/^物理化学/,"")),Z.prepend(re("")))};C(),new MutationObserver(C).observe(document.querySelector("#foot"),{childList:!0})})(),window.dispatchEvent(new Event("studio-ready"))})();
